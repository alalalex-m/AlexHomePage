+++
title = "Why Zola + workers-rs + KV"
date = 2026-12-23
summary = "Architecture decision record for a personal site that stays static where it can and reaches for Rust at the edge only where state is needed."
+++

A personal homepage is mostly content. Turning it into a full application adds operational cost without improving the reader's experience. The architecture here draws a hard line between **pages** and **state**.

## Layers

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Pages | Zola (Tera + Markdown) | Render HTML, RSS, and print-ready resume view |
| Edge API | Rust + workers-rs (`wasm32-unknown-unknown`) | `/api/health`, `/api/visits`, `/api/guestbook` |
| State | Cloudflare KV | Visit counter, guestbook entries, rate-limit markers |
| Delivery | GitHub Actions + Wrangler | Quality gates, build, preview and production deploy |

## Why not a Rust static site generator?

A Rust generator can build the HTML, but authoring copy in Rust data structures fights Markdown. Zola gives content-first authoring, built-in sections, RSS, and template inheritance in a single binary with no JavaScript runtime or plugin ecosystem to maintain.

## Why Rust at the edge?

The dynamic surface is small but security-sensitive: input validation, rate limiting, and bounded KV writes. `workers-rs` compiles to a compact WASM module with typed bindings and shares the same language as the local tooling. The cold start is negligible compared to network latency.

## Why KV?

KV is eventually consistent, which is fine for a visit counter and a guestbook. When strong consistency is required, the migration path is a Durable Object without touching the client contract.

## Failure mode

Static assets are served directly by Cloudflare's asset binding. If the Worker is disabled or the API returns an error, `static/js/api.js` degrades to a quiet "edge api offline" label; the hero, experience, projects, writing, and PDF export all keep working.
