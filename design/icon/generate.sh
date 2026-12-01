#!/bin/sh
# Regenerates every app icon / favicon from the SVG sources in this folder.
# Requires: rsvg-convert (librsvg) and magick (ImageMagick).
#   icon.svg        full-bleed app icon (PWA, maskable, Apple touch, tile, 1024 master)
#   favicon-16.svg  pixel-snapped, transparent favicon for 16px
#   favicon-32.svg  pixel-snapped, transparent favicon for 32px (also scaled to 48px for the .ico)
set -e
cd "$(dirname "$0")"
ROOT=../..
OUT=$ROOT/src/assets/icons

png() { rsvg-convert -w "$2" -h "$2" "$1" -o "$3"; }

png icon.svg 1024 $ROOT/icon-1024.png
png icon.svg 512  $OUT/android-chrome-512x512.png
png icon.svg 192  $OUT/android-chrome-192x192.png
png icon.svg 180  $OUT/apple-touch-icon.png
png icon.svg 150  $OUT/mstile-150x150.png
png favicon-32.svg 32 $OUT/favicon-32x32.png
png favicon-16.svg 16 $OUT/favicon-16x16.png

TMP=$(mktemp -d)
png favicon-32.svg 48 "$TMP/48.png"
magick $OUT/favicon-16x16.png $OUT/favicon-32x32.png "$TMP/48.png" $ROOT/src/assets/favicon.ico
rm -rf "$TMP"
echo "Icons regenerated."
