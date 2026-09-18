#!/bin/bash
# ═══════════════════════════════════════════════════════════
#  Ambient Luxury Musik-Bett (40s) — Dm → Bb → F → C
#  Sanfte Sine-Pads mit Chor & Echo, Black-Gold-Stimmung
# ═══════════════════════════════════════════════════════════
set -e
A=/home/z/my-project/media-work/audio
cd "$A"

# Pad-Generator: Grundton + Quinte + Terz + Sub + Detune-Chor
pad() {
  local f1=$1 f2=$2 f3=$3 sub=$4 out=$5
  ffmpeg -y -v error -f lavfi -i "aevalsrc=\
sin(2*PI*${sub}*t)*0.26+\
sin(2*PI*${f1}*t)*0.20+\
sin(2*PI*${f1}*t*1.003)*0.07+\
sin(2*PI*${f2}*t)*0.13+\
sin(2*PI*${f2}*t*0.997)*0.05+\
sin(2*PI*${f3}*t)*0.09+\
sin(2*PI*${f3}*t*1.005)*0.04:\
s=44100:d=11.5" \
    -af "tremolo=f=0.25:d=0.35,lowpass=f=1400,aecho=0.7:0.5:350|700:0.25|0.15,volume=0.9" \
    "$out"
  echo "   ✓ $out"
}

echo "── Musik-Segmente ──"
pad 146.83 220.00 349.23 73.42 pad-dm.wav     # D-Moll
pad 116.54 174.61 293.66 58.27 pad-bb.wav     # B-Dur
pad 174.61 261.63 349.23 87.31 pad-f.wav      # F-Dur
pad 130.81 196.00 329.63 65.41 pad-c.wav      # C-Dur

echo "── Crossfade → Master ──"
ffmpeg -y -v error \
  -i pad-dm.wav -i pad-bb.wav -i pad-f.wav -i pad-c.wav \
  -filter_complex "\
[0:a][1:a]acrossfade=d=1.5:c1=tri:c2=tri[m1];\
[m1][2:a]acrossfade=d=1.5:c1=tri:c2=tri[m2];\
[m2][3:a]acrossfade=d=1.5:c1=tri:c2=tri[m3];\
[m3]atrim=0:40.0,afade=t=in:st=0:d=2.5,afade=t=out:st=36.5:d=3.5,volume=0.85[out]" \
  -map "[out]" -ar 44100 music.wav
echo "   ✓ music.wav"

ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 music.wav
