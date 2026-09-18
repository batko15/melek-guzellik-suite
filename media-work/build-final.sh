#!/bin/bash
# ═══════════════════════════════════════════════════════════
#  FINALES WERBEVIDEO — Melek'çe Güzellik
#  9 Szenen · 8 Gold-Blenden · Voiceover + Ambient-Musik
#  1080x1920 · 30fps · 40s · H.264 + AAC (Social-Media-ready)
# ═══════════════════════════════════════════════════════════
set -e
C=/home/z/my-project/media-work/clips
A=/home/z/my-project/media-work/audio
OUT=/home/z/my-project/media-work/melek-werbe-video.mp4

ffmpeg -y -v error \
  -i "$C/card-intro.mp4" \
  -i "$C/s02-hero.mp4" \
  -i "$C/s03-buchung1.mp4" \
  -i "$C/s04-buchung2.mp4" \
  -i "$C/s05-buchung3.mp4" \
  -i "$C/s06-nailstudio.mp4" \
  -i "$C/s07-galerie.mp4" \
  -i "$C/s08-kontakt.mp4" \
  -i "$C/card-outro.mp4" \
  -i "$A/voiceover-de.wav" \
  -i "$A/music.wav" \
  -filter_complex "\
[0:v][1:v]xfade=transition=fade:duration=0.6:offset=5.9[x1];\
[x1][2:v]xfade=transition=fade:duration=0.6:offset=9.8[x2];\
[x2][3:v]xfade=transition=fade:duration=0.6:offset=13.2[x3];\
[x3][4:v]xfade=transition=fade:duration=0.6:offset=16.6[x4];\
[x4][5:v]xfade=transition=fade:duration=0.6:offset=20.0[x5];\
[x5][6:v]xfade=transition=fade:duration=0.6:offset=25.9[x6];\
[x6][7:v]xfade=transition=fade:duration=0.6:offset=29.8[x7];\
[x7][8:v]xfade=transition=fade:duration=0.6:offset=33.7[vout];\
[9:a]aresample=48000,aformat=channel_layouts=stereo,adelay=700|700,apad[voice];\
[10:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.40[mus];\
[voice][mus]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95,aformat=sample_fmts=fltp:channel_layouts=stereo[aout]" \
  -map "[vout]" -map "[aout]" \
  -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 192k -ar 48000 \
  -movflags +faststart -t 40 \
  "$OUT"

echo "═══ FERTIG ═══"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$OUT"
