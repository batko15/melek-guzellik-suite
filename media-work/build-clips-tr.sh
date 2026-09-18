#!/bin/bash
# ═══════════════════════════════════════════════════════════
#  MELEK'ÇE GÜZELLİK — REKLAM VİDEOSU (Türkçe, Ad-optimiert)
#  1080x1920 (9:16) · 30fps · Ziel: exakt 30.0s
#  Türkçe metin bantları + türkçe seslendirme
# ═══════════════════════════════════════════════════════════
W=/home/z/my-project/media-work
TXT=$W/txt
IMG=$W/img
SHOTS=$W/shots
CLIPS=$W/clips
FONT=$W/fonts
REPOF=/tmp/melek-src/melek-guzellik-suite-main/public/fonts
mkdir -p "$CLIPS"

GOLD=0xD4AF37
GOLDL=0xE8C96A
CREAM=0xF5EFE0
GREY=0xBFB8A8
DARK=0x0D0B08

CINZEL="$FONT/Cinzel.ttf"
PLAY="$FONT/Playfair.ttf"
INTER="$REPOF/Inter-600.ttf"
INTERB="$REPOF/Inter-700.ttf"

# ── ffmpeg-Wrapper: umgeht ffmpeg-Hang beim Beenden ──
# Wenn Timeout (124) aber Ausgabedatei korrekt → Erfolg zählen.
runff() {
  local kind="$1"; local outfile="$2"; local expect="$3"; shift 3
  [ "$1" = "ffmpeg" ] && shift   # doppeltes 'ffmpeg' im Aufruf ignorieren
  timeout 240 ffmpeg -y -v error "$@" >/dev/null 2>&1
  local rc=$?
  if [ $rc -eq 0 ]; then return 0; fi
  if [ $rc -eq 124 ] && [ -f "$outfile" ]; then
    if [ "$kind" = "dur" ]; then
      local d
      d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$outfile" 2>/dev/null)
      if [ -n "$d" ] && [ -n "$expect" ] && awk "BEGIN{exit !($d >= $expect-0.4 && $d <= $expect+0.4)}"; then
        echo "   (exit-hang umgangen — Datei vollständig: ${d}s)"; return 0
      fi
    else
      local sz
      sz=$(stat -c%s "$outfile" 2>/dev/null || echo 0)
      if [ "$sz" -gt 10000 ]; then echo "   (exit-hang umgangen — PNG ok)"; return 0; fi
    fi
  fi
  echo "   ✗ ffmpeg-Fehler (rc=$rc) für $outfile"; return 1
}

echo "── [1/4] Intro-Karte (Türkçe) ──"
runff png "$CLIPS/card-intro.png" 1 ffmpeg \
  -i "$IMG/nails-hero.png" -i "$IMG/logo.jpg" \
  -filter_complex "\
  [0:v]scale=-2:1920,crop=1080:1920,eq=brightness=-0.08:saturation=1.05[bg];\
  [1:v]scale=600:600[logo];\
  [bg][logo]overlay=(W-w)/2:430:format=auto,\
  drawbox=x=0:y=1180:w=1080:h=3:color=0xD4AF37@0.85:t=fill,\
  drawtext=fontfile=$CINZEL:textfile=$TXT/brand.txt:fontsize=88:fontcolor=$GOLDL:x=(w-text_w)/2:y=1240,\
  drawtext=fontfile=$INTER:text='NAIL ARTIST · TIRNAK SANATI & GÜZELLİK STÜDYOSU':fontsize=36:fontcolor=$CREAM:x=(w-text_w)/2:y=1380,\
  drawtext=fontfile=$CINZEL:text='SINCE 2022 · GELİBOLU · ÇANAKKALE':fontsize=40:fontcolor=$GOLD:x=(w-text_w)/2:y=1460,\
  format=yuv420p" \
  -frames:v 1 -q:v 2 "$CLIPS/card-intro.png" \
  && echo "   ✓ card-intro.png"

echo "── [2/4] Outro-Karte (Türkçe CTA) ──"
runff png "$CLIPS/card-outro.png" 1 ffmpeg \
  -i "$IMG/bg-outro.png" -i "$IMG/logo-wing.jpg" \
  -filter_complex "\
  [0:v]scale=-2:1920,crop=1080:1920,eq=brightness=-0.10[bg];\
  [1:v]scale=380:380[wing];\
  [bg][wing]overlay=(W-w)/2:250:format=auto,\
  drawtext=fontfile=$CINZEL:textfile=$TXT/brand.txt:fontsize=76:fontcolor=$GOLDL:x=(w-text_w)/2:y=700,\
  drawtext=fontfile=$INTER:text='NAIL ARTIST · SINCE 2022':fontsize=34:fontcolor=$GREY:x=(w-text_w)/2:y=815,\
  drawbox=x=340:y=900:w=400:h=3:color=0xD4AF37@0.9:t=fill,\
  drawtext=fontfile=$CINZEL:text='HEMEN RANDEVU ALIN':fontsize=78:fontcolor=$GOLDL:x=(w-text_w)/2:y=980,\
  drawtext=fontfile=$INTERB:text='melek-guzellik-suite.vercel.app':fontsize=44:fontcolor=white:x=(w-text_w)/2:y=1120,\
  drawtext=fontfile=$INTER:text='Profildeki linke tıklayın':fontsize=30:fontcolor=$GOLD:x=(w-text_w)/2:y=1185,\
  drawtext=fontfile=$INTER:text='Hoca Hamza Mah. 1023. Sk Nr. 2 · Villa Tunçaydın':fontsize=28:fontcolor=$GREY:x=(w-text_w)/2:y=1255,\
  drawtext=fontfile=$INTER:text='17500 Gelibolu / Çanakkale':fontsize=28:fontcolor=$GREY:x=(w-text_w)/2:y=1300,\
  drawtext=fontfile=$INTERB:text='Tel. +90 536 572 66 10':fontsize=38:fontcolor=$GOLD:x=(w-text_w)/2:y=1370,\
  drawtext=fontfile=$INTERB:text='@melekce_guzellik17':fontsize=36:fontcolor=$CREAM:x=(w-text_w)/2:y=1445,\
  format=yuv420p" \
  -frames:v 1 -q:v 2 "$CLIPS/card-outro.png" \
  && echo "   ✓ card-outro.png"

echo "── [3/4] Szenen (Ken-Burns + Türkçe Textband) ──"

scene() {
  local src="$1"; out="$2"; dur="$3"; zoomin="$4"; yfocus="$5"
  shift 5
  local texts=("$@")
  local frames
  frames=$(awk "BEGIN{printf \"%d\", $dur*30}")
  local zf
  if [ "$zoomin" = "in" ]; then zf="1+0.14*on/$frames"; else zf="1.14-0.14*on/$frames"; fi
  local vf="scale=2160:3840:flags=lanczos,zoompan=z='$zf':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)*$yfocus':d=$frames:s=1080x1920:fps=30"
  vf+=",drawbox=x=0:y=1545:w=1080:h=375:color=0x0D0B08@0.78:t=fill"
  vf+=",drawbox=x=0:y=1545:w=1080:h=4:color=0xD4AF37@0.95:t=fill"
  for t in "${texts[@]}"; do
    IFS='|' read -r fp sz col ty talpha txt <<< "$t"
    vf+=",drawtext=fontfile=$fp:text='$txt':fontsize=$sz:fontcolor=$col:x=(w-text_w)/2:y=$ty:alpha='$talpha'"
  done
  vf+=",fade=t=in:st=0:d=0.5,fade=t=out:st=$(awk "BEGIN{print $dur-0.5}"):d=0.5,format=yuv420p"
  runff dur "$CLIPS/$out" "$dur" ffmpeg \
    -loop 1 -i "$src" -t "$dur" -vf "$vf" -r 30 \
    -c:v libx264 -preset fast -crf 19 "$CLIPS/$out" \
    && echo "   ✓ $out ($dur s)"
}

ALPHA="clip((t-0.45)/0.7,0,1)"

# Hook — direkt ins Produkt
scene "$SHOTS/01-home-hero.png"        "s02-hero.mp4"      3.5 in  0.22 \
  "$CINZEL|62|$GOLDL|1600|$ALPHA|HOŞ GELDİNİZ" \
  "$INTER|36|$CREAM|1700|$ALPHA|Randevu 7/24 — tek tıkla"

# 3 Adım (Buchung)
scene "$SHOTS/07-booking-step1.png"    "s03-buchung1.mp4"  3.0 in  0.18 \
  "$CINZEL|48|$GOLD|1595|$ALPHA|ADIM 1" \
  "$PLAY|60|white|1665|$ALPHA|Hizmetini seç" \
  "$INTER|34|$GREY|1775|$ALPHA|Jel Manikür · Kalıcı Oje · Pedikür"

scene "$SHOTS/09-booking-time-selected.png" "s04-buchung2.mp4" 3.0 out 0.18 \
  "$CINZEL|48|$GOLD|1595|$ALPHA|ADIM 2" \
  "$PLAY|60|white|1665|$ALPHA|Tarih ve saat seç" \
  "$INTER|34|$GREY|1775|$ALPHA|Canlı müsaitlik — anında gör"

scene "$SHOTS/10-booking-step3.png"    "s05-buchung3.mp4"  3.0 in  0.18 \
  "$CINZEL|48|$GOLD|1595|$ALPHA|ADIM 3" \
  "$PLAY|60|white|1665|$ALPHA|Bilgilerini gir — bitti!" \
  "$INTER|34|$GREY|1775|$ALPHA|Onay kısa süre içinde geliyor"

# Nail Studio (Live-Designer)
scene "$SHOTS/04-nailstudio.png"       "s06-nailstudio.mp4" 4.5 in 0.18 \
  "$CINZEL|56|$GOLDL|1585|$ALPHA|NAIL STUDIO" \
  "$PLAY|56|white|1668|$ALPHA|Canlı tasarla" \
  "$INTER|34|$GREY|1760|$ALPHA|Şekil · Boy · Renk · Efekt · Nail Art" \
  "$INTER|34|$GOLD|1815|$ALPHA|Fiyat tahmini & hızlı randevu"

# Galerie
scene "$SHOTS/11-giftcards.png"        "s07-galerie.mp4"   3.5 out 0.30 \
  "$CINZEL|54|$GOLDL|1600|$ALPHA|GALERİ" \
  "$PLAY|58|white|1680|$ALPHA|Gerçek işlerimiz" \
  "$INTER|34|$GREY|1775|$ALPHA|14 tasarım + öncesi/sonrası"

# Kontakt
scene "$SHOTS/12-contact-footer.png"   "s08-kontakt.mp4"   3.5 in  0.30 \
  "$CINZEL|54|$GOLDL|1600|$ALPHA|GELİBOLU'DA" \
  "$PLAY|58|white|1680|$ALPHA|Stüdyomuzda buluşalım" \
  "$INTER|34|$GREY|1775|$ALPHA|Salı–Cumartesi açık · Yol tarifi sitede"

echo "── [4/4] Karten → Clips ──"
for c in card-intro card-outro; do
  case $c in
    card-intro) d=4.5; z="1+0.06*on/135"; fr=135;;
    card-outro) d=5.5; z="1.08-0.08*on/165"; fr=165;;
  esac
  runff dur "$CLIPS/$c.mp4" "$d" ffmpeg \
    -loop 1 -i "$CLIPS/$c.png" -t $d \
    -vf "scale=2160:3840:flags=lanczos,zoompan=z='$z':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=$fr:s=1080x1920:fps=30,fade=t=in:st=0:d=0.6,fade=t=out:st=$(awk "BEGIN{print $d-0.5}"):d=0.5,format=yuv420p" \
    -r 30 -c:v libx264 -preset fast -crf 19 "$CLIPS/$c.mp4" \
    && echo "   ✓ $c.mp4 ($d s)"
done

echo "═══ KLİPLER TAMAM — toplam hedef: 34.0s ham → 30.0s final ═══"
