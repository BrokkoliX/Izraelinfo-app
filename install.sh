#!/usr/bin/env bash
set -euo pipefail

echo "== IzraelInfo RN MVP installer =="

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required. Install Node 18+ and retry."
  exit 1
fi

echo "Installing npm dependencies..."
npm install

echo "Starting Expo..."
npx expo start
