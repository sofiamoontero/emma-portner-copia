#!/bin/sh
set -eu

for film in mr-banana riverland; do
  cat media-parts/"$film".part-* > "dist/media/$film.mp4"
done
