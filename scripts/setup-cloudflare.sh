#!/usr/bin/env bash
# Create the Cloudflare KV namespaces and print the IDs to paste into wrangler.toml.
set -euo pipefail

cd "$(dirname "$0")/.."

if ! command -v npx >/dev/null 2>&1; then
  echo "npx is required (Node 20+)" >&2
  exit 1
fi

echo "Creating production KV namespace..."
npx wrangler kv namespace create "KV"

echo "Creating preview KV namespace..."
npx wrangler kv namespace create "KV" --preview

cat <<'EOF'

Copy the returned "id" and "preview_id" into [[kv_namespaces]] in wrangler.toml,
then add CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID to GitHub Actions secrets.
EOF
