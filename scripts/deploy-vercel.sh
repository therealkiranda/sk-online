#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if ! command -v npx >/dev/null 2>&1; then echo "Install Node.js 20+ first." >&2; exit 1; fi
npm install
npm run build
npx vercel --prod
