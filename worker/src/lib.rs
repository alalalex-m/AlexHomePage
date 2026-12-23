//! Cloudflare Worker edge API for AlexHomePage.
//!
//! Static assets are served by the Workers Assets binding (`ASSETS`).
//! Only `/api/*` is handled here, backed by a Cloudflare KV namespace (`KV`).

use serde::{Deserialize, Serialize};
use worker::*;

const KV_BINDING: &str = "KV";
const ASSETS_BINDING: &str = "ASSETS";
const VISITS_KEY: &str = "stats:visits";
const GUESTBOOK_KEY: &str = "guestbook:entries";
const RATE_LIMIT_WINDOW_SECS: u64 = 10;
const RATE_LIMIT_TTL_SECS: u64 = 60; // Cloudflare KV requires expiration_ttl >= 60
const MAX_NAME_LEN: usize = 32;
const MAX_MESSAGE_LEN: usize = 240;
const MAX_ENTRIES: usize = 50;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct Entry {
    pub name: String,
    pub message: String,
    pub created_at: u64,
}

#[derive(Debug, Deserialize)]
pub struct EntryInput {
    name: String,
    message: String,
}

#[derive(Debug, Serialize)]
struct Health {
    ok: bool,
    service: &'static str,
    version: &'static str,
    kv_bound: bool,
}

#[derive(Debug, Serialize)]
struct Visits {
    visits: u64,
}

#[derive(Debug, Serialize)]
struct Guestbook {
    entries: Vec<Entry>,
}

#[derive(Debug, Serialize)]
struct ApiError {
    error: &'static str,
}

fn json_response<T: Serialize>(value: &T, status: u16) -> Result<Response> {
    let headers = Headers::new();
    headers.set("Cache-Control", "no-store")?;
    headers.set("X-Content-Type-Options", "nosniff")?;
    Ok(Response::from_json(value)?
        .with_status(status)
        .with_headers(headers))
}

fn error_response(message: &'static str, status: u16) -> Result<Response> {
    json_response(&ApiError { error: message }, status)
}

/// Validate and normalize untrusted guestbook input.
pub fn validate_entry(input: &EntryInput) -> Result<(String, String), &'static str> {
    let name = input.name.trim();
    let message = input.message.trim();
    if name.is_empty() || message.is_empty() {
        return Err("name and message are required");
    }
    if name.chars().count() > MAX_NAME_LEN {
        return Err("name too long");
    }
    if message.chars().count() > MAX_MESSAGE_LEN {
        return Err("message too long");
    }
    if name.chars().any(|c| c.is_control()) || message.chars().any(|c| c.is_control()) {
        return Err("control characters are not allowed");
    }
    Ok((name.to_string(), message.to_string()))
}

/// Keep only the most recent `MAX_ENTRIES` records.
pub fn bounded(entries: &mut Vec<Entry>) {
    if entries.len() > MAX_ENTRIES {
        let drain = entries.len() - MAX_ENTRIES;
        entries.drain(..drain);
    }
}

/// Stable, dependency-free key derivation for the rate-limit namespace.
pub fn client_key(ip: &str) -> String {
    let mut hash: u64 = 0xcbf29ce484222325;
    for byte in ip.as_bytes() {
        hash ^= *byte as u64;
        hash = hash.wrapping_mul(0x100000001b3);
    }
    format!("rl:{:016x}", hash)
}

fn now_secs() -> u64 {
    (js_sys::Date::now() / 1000.0) as u64
}

fn api_router<'a>() -> Router<'a, ()> {
    Router::new()
        .get_async("/api/health", |_, ctx| async move {
            let kv_bound = ctx.kv(KV_BINDING).is_ok();
            json_response(
                &Health {
                    ok: true,
                    service: "alex-homepage-edge",
                    version: env!("CARGO_PKG_VERSION"),
                    kv_bound,
                },
                200,
            )
        })
        .get_async("/api/visits", |_, ctx| async move {
            let kv = ctx.kv(KV_BINDING)?;
            let current: u64 = kv.get(VISITS_KEY).json::<u64>().await?.unwrap_or(0);
            let next = current.saturating_add(1);
            kv.put(VISITS_KEY, next)?.execute().await?;
            json_response(&Visits { visits: next }, 200)
        })
        .get_async("/api/guestbook", |_, ctx| async move {
            let kv = ctx.kv(KV_BINDING)?;
            let entries: Vec<Entry> = kv
                .get(GUESTBOOK_KEY)
                .json::<Vec<Entry>>()
                .await?
                .unwrap_or_default();
            json_response(&Guestbook { entries }, 200)
        })
        .post_async("/api/guestbook", |mut req, ctx| async move {
            let input: EntryInput = match req.json::<EntryInput>().await {
                Ok(value) => value,
                Err(_) => return error_response("invalid JSON body", 400),
            };
            let (name, message) = match validate_entry(&input) {
                Ok(pair) => pair,
                Err(err) => return error_response(err, 400),
            };

            let kv = ctx.kv(KV_BINDING)?;
            let ip = req
                .headers()
                .get("CF-Connecting-IP")?
                .unwrap_or_else(|| "local".to_string());
            let rl_key = client_key(&ip);
            let last: Option<u64> = kv.get(&rl_key).json::<u64>().await?;
            let now = now_secs();
            if let Some(last) = last {
                if now.saturating_sub(last) < RATE_LIMIT_WINDOW_SECS {
                    return error_response("rate limited", 429);
                }
            }
            kv.put(&rl_key, now)?
                .expiration_ttl(RATE_LIMIT_TTL_SECS)
                .execute()
                .await?;

            let mut entries: Vec<Entry> = kv
                .get(GUESTBOOK_KEY)
                .json::<Vec<Entry>>()
                .await?
                .unwrap_or_default();
            let entry = Entry {
                name,
                message,
                created_at: now,
            };
            entries.push(entry.clone());
            bounded(&mut entries);
            kv.put(GUESTBOOK_KEY, &entries)?.execute().await?;

            json_response(&entry, 201)
        })
        .or_else_any_method_async("/api/*path", |_, _| async move {
            error_response("not found", 404)
        })
}

#[event(fetch)]
async fn main(req: Request, env: Env, _ctx: Context) -> Result<Response> {
    console_error_panic_hook::set_once();

    let path = req.url()?.path().to_string();
    if !path.starts_with("/api/") {
        let assets = env.assets(ASSETS_BINDING)?;
        return assets.fetch_request(req).await;
    }

    api_router().run(req, env).await
}

#[cfg(test)]
mod tests {
    use super::*;

    fn input(name: &str, message: &str) -> EntryInput {
        EntryInput {
            name: name.to_string(),
            message: message.to_string(),
        }
    }

    #[test]
    fn trims_and_accepts_valid_input() {
        let (name, message) = validate_entry(&input("  Alex  ", "  hello edge  ")).unwrap();
        assert_eq!(name, "Alex");
        assert_eq!(message, "hello edge");
    }

    #[test]
    fn rejects_empty_and_oversized_input() {
        assert!(validate_entry(&input(" ", "hi")).is_err());
        assert!(validate_entry(&input("Alex", " ")).is_err());
        assert!(validate_entry(&input(&"a".repeat(33), "hi")).is_err());
        assert!(validate_entry(&input("Alex", &"b".repeat(241))).is_err());
        assert!(validate_entry(&input("Al\nex", "hi")).is_err());
    }

    #[test]
    fn bounds_entry_list() {
        let mut entries: Vec<Entry> = (0..80)
            .map(|i| Entry {
                name: "A".into(),
                message: i.to_string(),
                created_at: i as u64,
            })
            .collect();
        bounded(&mut entries);
        assert_eq!(entries.len(), MAX_ENTRIES);
        assert_eq!(entries[0].message, "30");
        assert_eq!(entries.last().unwrap().message, "79");
    }

    #[test]
    fn router_patterns_are_valid() {
        let _ = api_router();
    }

    #[test]
    fn client_key_is_stable_and_scoped() {
        let a = client_key("203.0.113.10");
        let b = client_key("203.0.113.10");
        let c = client_key("203.0.113.11");
        assert_eq!(a, b);
        assert_ne!(a, c);
        assert!(a.starts_with("rl:"));
    }
}
