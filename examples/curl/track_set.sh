#!/usr/bin/env bash
# Track a LEGO Set – cURL example
# Usage: BRICKTRACK_API_KEY=your-key bash track_set.sh
set -euo pipefail

curl -sS --fail-with-body -X POST "https://www.bricktrack.dev/api/v1/products" \
  -H "Authorization: Bearer ${BRICKTRACK_API_KEY}" \
  -H "Content-Type: application/json" \
  --data '{"product": "75192", "marketplace": "com", "wait": true}'
