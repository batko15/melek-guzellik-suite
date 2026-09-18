#!/bin/bash
# ═══════════════════════════════════════════════════════════
#  Finale türkische Werbung: XFade-Merge (30.0s) + Audio-Mix
#  Dauern: intro4.5 s02-3.5 s03-3.0 s04-3.0 s05-3.0 s06-4.5
#          s07-3.5 s08-3.5 outro5.5  → 8×0.5s fades → 30.0s
# ═══════════════════════════════════════════════════════════
W=/home/z/my-project/media-work
C=$W/clips
T=$W/tmp
mkdir -p "$T"
X="xfade=transition=fade:duration=0.5"

runff() {
  local outfile="$1"; local expect="$2"; shift 2
  # Bereits vorhanden & gültig? → sofort überspringen
  if [ -f "$outfile" ]; then
    local d0
    d0=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$outfile" 2>/dev/null)
    if [ -n "$d0" ] && awk "BEGIN{exit !($d0 >= $expect-0.5 && $d0 <= $expect+0.5)}"; then
      echo "  ✓ $(basename $outfile) (${d0}s, bereits fertig)"; return 0
    fi
  fi
  # Bis zu 3 Versuche (Sandbox killt gelegentlich Prozesse)
  local try rc d
  for try in 1 2 3; do
    timeout 220 ffmpeg -y -v error "$@" >/dev/null 2>&1
    rc=$?
    if [ -f "$outfile" ]; then
      d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$outfile" 2>/dev/null)
      if [ -n "$d" ] && awk "BEGIN{exit !($d >= $expect-0.5 && $d <= $expect+0.5)}"; then
        echo "  ✓ $(basename $outfile) (${d}s)"; return 0
      fi
    fi
    echo "    … Versuch $try fehlgeschlagen (rc=$rc), nochmal"
    rm -f "$outfile"
  done
  echo "  ✗ FEHLER: $outfile nach 3 Versuchen unvollständig"; return 1
}

ENC="-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p -r 30"

echo "── Ebene 1 ──"
runff "$T/m1.mp4" 7.5 ffmpeg -i "$C/card-intro.mp4" -i "$C/s02-hero.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=4.0[v]" -map "[v]" $ENC "$T/m1.mp4" || exit 1
runff "$T/m2.mp4" 5.5 ffmpeg -i "$C/s03-buchung1.mp4" -i "$C/s04-buchung2.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=2.5[v]" -map "[v]" $ENC "$T/m2.mp4" || exit 1
runff "$T/m3.mp4" 7.0 ffmpeg -i "$C/s05-buchung3.mp4" -i "$C/s06-nailstudio.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=2.5[v]" -map "[v]" $ENC "$T/m3.mp4" || exit 1
runff "$T/m4.mp4" 6.5 ffmpeg -i "$C/s07-galerie.mp4" -i "$C/s08-kontakt.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=3.0[v]" -map "[v]" $ENC "$T/m4.mp4" || exit 1

echo "── Ebene 2 ──"
runff "$T/m12.mp4" 12.5 ffmpeg -i "$T/m1.mp4" -i "$T/m2.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=7.0[v]" -map "[v]" $ENC "$T/m12.mp4" || exit 1
runff "$T/m34.mp4" 13.0 ffmpeg -i "$T/m3.mp4" -i "$T/m4.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=6.5[v]" -map "[v]" $ENC "$T/m34.mp4" || exit 1

echo "── Ebene 3 ──"
runff "$T/m1234.mp4" 25.0 ffmpeg -i "$T/m12.mp4" -i "$T/m34.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=12.0[v]" -map "[v]" $ENC "$T/m1234.mp4" || exit 1

echo "── Ebene 4 (Video-Only 30.0s) ──"
runff "$T/video-only-tr.mp4" 30.0 ffmpeg -i "$T/m1234.mp4" -i "$C/card-outro.mp4" \
  -filter_complex "[0:v][1:v]$X:offset=24.5[v]" -map "[v]" $ENC "$T/video-only-tr.mp4" || exit 1

echo "── Audio-Mix (Türkçe Voiceover + Müzik) ──"
timeout 120 ffmpeg -y -v error \
  -i "$W/audio/voiceover-tr.wav" \
  -i "$W/audio/music.wav" \
  -filter_complex "\
[0:a]aresample=48000,aformat=channel_layouts=stereo,atempo=1.05,adelay=700|700[voice];\
[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.35,atrim=0:30,afade=t=out:st=26.5:d=3.2[mus];\
[voice][mus]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95,atrim=0:30,afade=t=out:st=29.2:d=0.8[aout]" \
  -map "[aout]" -c:a aac -b:a 192k -ar 48000 "$T/audio-tr.m4a" \
  && echo "  ✓ audio-tr.m4a" || exit 1

echo "── Finaler Mux → public/melek-werbung.mp4 ──"
timeout 120 ffmpeg -y -v error -i "$T/video-only-tr.mp4" -i "$T/audio-tr.m4a" \
  -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart -t 30 \
  /home/z/my-project/public/melek-werbung.mp4 \
  && echo "═══ FERTIG ═══"

ffprobe -v error -show_entries format=duration,size -of default=nw=1 /home/z/my-project/public/melek-werbung.mp4
