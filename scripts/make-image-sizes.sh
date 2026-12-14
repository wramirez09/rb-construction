#!/usr/bin/env bash
# Writes the WebP sizes that src/lib/imageLoader.ts serves for each home and
# service photo. Needs ImageMagick 7 or 6 with WebP support (`convert`).
set -euo pipefail
cd "$(dirname "$0")/.."
for f in public/images/home/*-hero.jpg public/images/services/*-hero.jpg; do
  base="${f%.jpg}"
  for w in 640 1080 1600; do
    convert "$f" -resize "${w}x" -strip -quality 74 -define webp:method=6 "$base-$w.webp"
  done
  convert "$f" -strip -quality 74 -define webp:method=6 "$base-max.webp"
done
