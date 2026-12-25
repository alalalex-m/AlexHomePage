# AlexHomePage

Personal homepage built as a **single monorepo** that combines a Zola static site with a Rust edge API on Cloudflare Workers. Content lives in Markdown, state lives in Cloudflare KV, and every push to `main` is checked and deployed by GitHub Actions.

```
AlexHomePage/
├── site/                    # Page layer: Zola static site (Markdown + Tera)
│   ├── config.toml          # Site metadata, zh/en translations, birthday, social links
│   ├── content/             # zh-CN default + .en.md English translations
│   ├── data/                # portrait.toml (120x144 RGBA), projects.toml, taglines.toml, taglines.en.toml
│   ├── templates/           # base, index, section, page, 404 (Tera)
│   ├── static/              # Native CSS, vanilla JS, portrait & brand assets
│   └── public/              # Build output (gitignored; bound as Workers Assets)
├── worker/                  # Logic layer: Rust Cloudflare Worker (workers-rs)
│   ├── Cargo.toml
│   └── src/lib.rs           # /api/* routes backed by KV
├── scripts/
│   ├── encode_portrait.py   # JPEG -> 120x144 RGBA color halftone -> Zola TOML
│   └── encode_projects.py   # project icons -> 38x38 RGBA dot grids -> Zola TOML
├── .github/workflows/
│   └── ci-deploy.yml        # Quality gates + Cloudflare deployment
├── wrangler.toml            # Assets + KV bindings, single Worker entry
└── README.md                # Architecture notes and ADR
```

## Architecture

```
                  push to main
                       │
              ┌────────▼────────┐
              │ GitHub Actions  │
              │  zola check     │
              │  zola build     │
              │  cargo test     │
              │  clippy/fmt     │
              │  worker-build   │
              └────────┬────────┘
                       │ wrangler deploy
                       ▼
        ┌──────────────────────────────┐
        │ Cloudflare Worker (Rust/WASM)│
        │  /api/*   → KV               │
        │  /*       → ASSETS (Zola)    │
        └──────────────────────────────┘
```

One Worker serves both the static site and the API. Requests to `/api/*` go to the Rust router; everything else is delegated to the `ASSETS` binding, which serves `site/public` from Cloudflare's edge cache. There is no origin server, no database to operate, and no Node runtime in production.

### Edge API

| Method | Path | Behavior |
| --- | --- | --- |
| `GET` | `/api/health` | Service version and KV binding status |
| `GET` | `/api/visits` | Atomically increments and returns the visit counter (`stats:visits`) |
| `GET` | `/api/guestbook` | Returns the latest entries (`guestbook:entries`, capped at 50) |
| `POST` | `/api/guestbook` | Validates input, enforces a 10s per-IP rate limit, appends an entry |

The frontend (`site/static/js/api.js`) treats the edge API as progressive enhancement: when the site is opened locally or hosted on plain static hosting, the API calls fail gracefully and the page still renders fully.

## Local development

Prerequisites: Python 3 + Pillow, [Zola](https://www.getzola.org/) 0.23.x, Rust stable + `wasm32-unknown-unknown`, `worker-build`, Node 20+ (for Wrangler).

```bash
# 1. Regenerate halftone data after replacing portrait or project icons
python3 scripts/encode_portrait.py
python3 scripts/encode_portrait.py --check
python3 scripts/encode_projects.py
python3 scripts/encode_projects.py --check

# 2. Build & validate the static site
cd site && zola check && zola build && cd ..

# 3. Test the Rust edge logic
cd worker && cargo fmt --check && cargo clippy --all-targets -- -D warnings && cargo test && cd ..

# 4. Build the WASM worker shim
cd worker && worker-build --release && cd ..

# 5. Preview locally (Wrangler reads wrangler.toml from the repo root)
npx wrangler dev
```

## Cloudflare & GitHub setup

1. Create the KV namespaces once and paste their IDs into `wrangler.toml`:

   ```bash
   npx wrangler kv namespace create "KV"
   npx wrangler kv namespace create "KV" --preview
   ```

2. Add GitHub repository secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts:Edit + KV:Edit) and `CLOUDFLARE_ACCOUNT_ID`.
3. Push to `main`. The `ci-deploy` workflow runs both quality jobs, then deploys with `cloudflare/wrangler-action@v3`.
4. Set `base_url` in `site/config.toml` to your final domain (default: `https://alex-homepage.pages.dev`).

## Architecture Decision Records (ADR)

### ADR-001 — Zola for the page layer
**Decision:** Content is Markdown + TOML front matter rendered by Zola/Tera; no JS framework, no hydration, no build-time Node toolchain.

**Rationale:** A personal homepage is content-heavy and read-mostly. Zola is a single static binary with a fast incremental build, built-in RSS/sections, and strict link checking (`zola check`), which makes broken content a CI failure instead of a production bug. Keeping CSS native and JS vanilla preserves the original halftone canvas engine verbatim and keeps the page instantly renderable.

### ADR-002 — workers-rs (Rust → WASM) for `/api/*`
**Decision:** The edge API is a Rust `cdylib` compiled to `wasm32-unknown-unknown` and run by Cloudflare Workers, rather than TypeScript or a serverless container.

**Rationale:** The API is small but security-sensitive (input validation, rate limiting, bounded KV writes). Rust gives compile-time guarantees and a single, testable unit-test suite that runs natively on the host without a JS runtime, while compiling to a compact WASM module at the edge. `worker-build` packages the JS glue and WASM into one deployable shim.

### ADR-003 — Cloudflare KV for lightweight state
**Decision:** Visits and guestbook entries live in a single KV namespace with fixed keys and explicit bounds; no relational database.

**Rationale:** The state is small, eventually consistent, and read often / written rarely. KV is globally replicated and requires no connection pooling or migrations. Bounded entry lists (`MAX_ENTRIES = 50`), TTL'd rate-limit keys, and strict input validation keep the data model safe without a database layer. If the guestbook ever needs strong consistency or moderation, migrating to D1 or Durable Objects is a localized change inside `worker/src/lib.rs`.

### ADR-004 — Single Worker with Assets binding
**Decision:** One Worker serves both static assets and `/api/*` instead of separate Pages + Worker projects.

**Rationale:** A single deployment unit gives one origin, same-origin `/api` calls (no CORS preflight), one `wrangler.toml`, and one CI deploy step. Static requests bypass Rust entirely via the `ASSETS` binding, so the hot path is served directly from Cloudflare's edge cache.

### ADR-005 — Monorepo + GitHub Actions
**Decision:** Site, worker, scripts, and deployment config live in one repository with a two-job CI pipeline gating one deploy job.

**Rationale:** Content and API schema evolve together; one PR can add a guestbook UI and its validation rule atomically. Caching Cargo dependencies and failing on `zola check`, `cargo test`, `clippy -D warnings`, and `cargo fmt --check` make the deployment reproducible and auditable.

### ADR-006 — Color halftone as generated data
**Decision:** `site/static/img/portrait.jpg` and each project's `emoji` icon are the sources of truth; `scripts/encode_portrait.py` and `scripts/encode_projects.py` derive RGBA byte streams into `site/data/portrait.toml` and `site/data/projects.toml`. Zola injects them as `window.__SITE__.portrait_b64` and `projects_halftone`, and `static/js/app.js` renders both through one shared color-batcher + 3D orb-intro engine.

**Rationale:** Generating dot grids at build time keeps human-editable images in the repo, avoids hand-editing base64, reuses the hero's visual language on every project card (orb assembly on scroll-in, hover ripple), and lets CI assert with `--check` that checked-in data always matches the source images.

### ADR-007 — Scroll-in dot assembly for every block, including text
**Decision:** `static/js/app.js` rasterizes each `.reveal` block's text (via `Range.getClientRects()` + computed typography) and logos into a color-dot grid on a fixed `#revealFx` canvas, then flies the dots in from above with a top-to-bottom stagger before fading in the real DOM. Blocks reset when they leave the viewport, so scrolling back up and down replays the assembly every time; the hero portrait and project thumbnails likewise restart their orb intro on re-entry. `base.html` sets `html.js` so content is only hidden when JS is active, and `prefers-reduced-motion` skips the effect.

**Rationale:** Keeps the hero/project halftone language consistent across the entire page without shipping a rasterized copy of the text — real DOM text stays selectable, searchable and accessible, while every scrolled-in section is literally assembled from flying dots.
