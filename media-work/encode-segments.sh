#!/bin/bash
# Segment-Encoder: 30s Video in 6×5s-Stücken rendern (watchdog-sicher),
# via MPEG-TS concat zusammenfügen, dann Original-Audio muxen.
# Aufruf: encode-segments.sh 1x1|16x9
set -e
SRC=/home/z/my-project/public/melek-werbung.mp4
W=/home/z/my-project/media-work
FMT="$1"

case "$FMT" in
  1x1)  O=1080:1080 ;;
  16x9) O=1920:1080 ;;
  *) echo "Usage: $0 1x1|16x9"; exit 1 ;;
esac

FILTER="[0:v]split[bgsrc][fgsrc];[bgsrc]scale=${O}:force_original_aspect_ratio=increase,crop=${O},boxblur=16:2[bg];[fgsrc]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2"

mkdir -p "$W/seg-$FMT"
rm -f "$W/seg-$FMT"/*.ts "$W/seg-$FMT"/all.ts

for i in 0 1 2 3 4 5; do
  SS=$((i * 5))
  timeout 300 ffmpeg -y -v error -ss $SS -t 5 -i "$SRC" -filter_complex "$FILTER" \
    -c:v libx264 -preset ultrafast -crf 20 -pix_fmt yuv420p -r 30 -an \
    -muxdelay 0 -muxpreload 0 "$W/seg-$FMT/seg$i.ts" || true
  if [ ! -s "$W/seg-$FMT/seg$i.ts" ]; then
    echo "  ✗ Segment $i fehlgeschlagen — Abbruch"; exit 1
  fi
  echo "  ✓ Segment $i ($((SS+1))–$((SS+5))s)"
done

cat "$W/seg-$FMT"/seg*.ts > "$W/seg-$FMT"/all.ts

timeout 120 ffmpeg -y -v error -fflags +genpts -r 30 -i "$W/seg-$FMT/all.ts" -i "$SRC" \
  -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart -t 30 \
  "$W/out-$FMT.mp4" || true

DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$W/out-$FMT.mp4")
echo "═══ out-$FMT.mp4 FERTIG: ${DUR}s ═══"
