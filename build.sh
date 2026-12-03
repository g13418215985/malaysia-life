#!/usr/bin/env bash
set -euo pipefail
node --check game.js
node --check sw.js
node test.cjs
mkdir -p public
cp index.html game.js manifest.webmanifest sw.js public/
base64 -d icon-192.b64 > public/icon-192.png
base64 -d icon-512.b64 > public/icon-512.png
echo 'ed5ab14641e214cb8006caed0792f80dcb3f2d5c0f78285d2e5fdf6179b60ba2  public/icon-192.png' | sha256sum -c -
echo 'a156264f6ed8346c539fb0424974b1ad05ced2c03690b548d720d4d7d9c1794a  public/icon-512.png' | sha256sum -c -
