#!/usr/bin/env bash
# Simple smoke tests for local server
set -euo pipefail
BASE="http://localhost:5000"

echo "Checking server..."
if ! curl -sSf $BASE/ >/dev/null; then
  echo "Server root not reachable"
  exit 1
fi

echo "Checking /api/file..."
curl -s $BASE/api/file | jq .

echo "Checking /api/messages..."
curl -s $BASE/api/messages | jq .

echo "Smoke tests passed"
