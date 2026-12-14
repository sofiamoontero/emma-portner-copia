#!/bin/sh
set -eu

for film in mr-banana riverland daddy-evil; do
  cat media-parts/"$film".part-* > "dist/media/$film.mp4"
done

cp media-parts/daddy-evil-preview.mp4 media-parts/daddy-evil-poster.jpg dist/media/
