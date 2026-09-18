#!/bin/bash
# ═══════════════════════════════════════════════════════════
#  Hierarchisches XFade-Merging (2-Stream-Schritte)
#  Ebenen: 4+4 → 2+2 → 1 → +Outro
# ═══════════════════════════════════════════════════════════
set -e
C=/home/z/my-project/media-work/clips
T=/home/z/my-project/media-work/tmp
mkdir -p "$T"
X="xfade=transition=fade:duration=0.6"

echo "── Ebene 1 (Paare) ──"
ffmpeg -y -v error -i "$C/card-intro.mp4" -i "$C/s02-hero.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=5.9[v]" -map "[v]" \
  -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 "$T/m1.mp4" && echo "  ✓ m1 (10.4s)"

ffmpeg -y -v error -i "$C/s03-buchung1.mp4" -i "$C/s04-buchung2.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=3.4[v]" -map "[v]" \
  -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 "$T/m2.mp4" && echo "  ✓ m2 (7.4s)"

ffmpeg -y -v error -i "$C/s05-buchung3.mp4" -i "$C/s06-nailstudio.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=3.4[v]" -map "[v]" \
  -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 "$T/m3.mp4" && echo "  ✓ m3 (9.9s)"

ffmpeg -y -v error -i "$C/s07-galerie.mp4" -i "$C/s08-kontakt.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=3.9[v]" -map "[v]" \
  -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 "$T/m4.mp4" && echo "  ✓ m4 (8.4s)"

echo "── Ebene 2 ──"
ffmpeg -y -v error -i "$T/m1.mp4" -i "$T/m2.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=9.8[v]" -map "[v]" \
  -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 "$T/m12.mp4" && echo "  ✓ m12 (17.2s)"

ffmpeg -y -v error -i "$T/m3.mp4" -i "$T/m4.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=9.3[v]" -map "[v]" \
  -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 "$T/m34.mp4" && echo "  ✓ m34 (17.7s)"

echo "── Ebene 3 ──"
ffmpeg -y -v error -i "$T/m12.mp4" -i "$T/m34.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=16.6[v]" -map "[v]" \
  -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 "$T/m1234.mp4" && echo "  ✓ m1234 (34.3s)"

echo "── Ebene 4 (Video-Only Final) ──"
ffmpeg -y -v error -i "$T/m1234.mp4" -i "$C/card-outro.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=33.7[v]" -map "[v]" \
  -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 "$T/video-only.mp4" && echo "  ✓ video-only (40.0s)"

echo "── Audio-Mix (Voiceover + Musik) ──"
ffmpeg -y -v error \
  -i /home/z/my-project/media-work/audio/voiceover-de.wav \
  -i /home/z/my-project/media-work/audio/music.wav \
  -filter_complex "\
[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay=700|700[voice];\
[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.40[mus];\
[voice][mus]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95,atrim=0:40[aout]" \
  -map "[aout]" -c:a aac -b:a 192k -ar 48000 "$T/audio-only.m4a" && echo "  ✓ audio-only"

echo "── Finaler Mux (stream copy) ──"
ffmpeg -y -v error -i "$T/video-only.mp4" -i "$T/audio-only.m4a" \
  -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart -t 40 \
  /home/z/my-project/media-work/melek-werbe-video.mp4
echo "═══ FERTIG ═══"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 /home/z/my-project/media-work/melek-werbe-video.mp4
