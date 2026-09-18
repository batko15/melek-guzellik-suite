/**
 * ══════════════════════════════════════════════════════════════════
 *  ⚙️  MERKEZİ YAPILANDIRMA  /  ZENTRALE KONFIGURATION
 *  MELEK'ÇE GÜZELLİK — MARKEN-WEBSITE
 * ══════════════════════════════════════════════════════════════════
 *
 *  🔧 HIER ALLES ÄNDERN — nur diese eine Datei bearbeiten!
 *  Alle Texte, Preise, Links, Videos und Bilder der ganzen Seite
 *  stehen in diesem Objekt. Die Seite (page.tsx) liest alles
 *  automatisch von hier. Nach dem Speichern ist die Seite sofort
 *  aktualisiert.
 *
 *  ✏️  METİNLERİ BURADAN DEĞİŞTİR — tek dosya yeterli!
 * ══════════════════════════════════════════════════════════════════
 */

export const site = {
  /** ─── Marka / Marka bilgisi ─────────────────────────────────── */
  brand: {
    name: "MELEK'ÇE GÜZELLİK",
    logoSrc: "/logo-wing.jpg", // Logo im Header
    badge: "NAIL ARTIST · SINCE 2022 · GELİBOLU",
  },

  /** ─── Hero (oberster Bereich) ───────────────────────────────── */
  hero: {
    titleTop: "MELEK'ÇE",
    titleBottom: "GÜZELLİK",
    // Herzstück-Text: was die Kundin hier findet
    subtitle:
      "Tırnak sanatında zarafet — Gelibolu'daki güzellik stüdyomuzda jel manikürden nail art'a uzanan bir dünya sizi bekliyor. Randevunuzu bir dakikadan kısa sürede online alabilirsiniz.",
    backgroundSrc: "/bg-dark.jpg", // Hero-Hintergrundbild
    primaryCta: {
      label: "Randevu Al",
      href: "/randevu",
    },
    secondaryCta: { label: "Tanıtım Videomuzu İzle", href: "#video" },
    // Vertrauens-Zahlen (frei änderbar / Zeile löschen = ausblenden)
    stats: [
      { value: "17+", label: "Uygulama" },
      { value: "1.000+", label: "Mutlu misafir" },
      { value: "4.9", label: "Ortalama puan" },
    ],
  },

  /** ─── Tanıtım Videosu ───────────────────────────────────────── */
  // Drei Formate, ein Player: unten am Player umgeschaltet werden.
  videos: {
    heading: "Tanıtım Videomuz",
    eyebrow: "STÜDYO FİLMİ · 30 SANİYE",
    intro:
      "Stüdyomuzu, hizmetlerimizi ve randevu deneyimimizi 30 saniyede keşfedin. Videoyu telefonunuz için dikey, akışınız için kare veya YouTube için yatay izleyebilirsiniz.",
    items: [
      {
        id: "9x16",
        title: "Dikey",
        format: "9:16 · 1080×1920",
        usage: "Instagram Reels · TikTok · Stories",
        fileName: "melekce-tanitim-dikey.mp4",
        src: "/melek-werbung.mp4",
        poster: "/nails-hero.jpg",
        featured: true,
      },
      {
        id: "1x1",
        title: "Kare",
        format: "1:1 · 1080×1080",
        usage: "Instagram & Facebook akışı",
        fileName: "melekce-tanitim-kare.mp4",
        src: "/melek-werbung-1x1.mp4",
        poster: "/nails-hero.jpg",
        featured: false,
      },
      {
        id: "16x9",
        title: "Yatay",
        format: "16:9 · 1920×1080",
        usage: "YouTube · Web · TV",
        fileName: "melekce-tanitim-yatay.mp4",
        src: "/melek-werbung-16x9.mp4",
        poster: "/nails-hero.jpg",
        featured: false,
      },
    ],
    downloadLabel: "Videoyu İndir",
  },

  /** ─── Hizmetler (Services) ──────────────────────────────────── */
  // price: boş string "" = fiyat gösterilmez (kendiniz doldurabilirsiniz)
  services: {
    eyebrow: "HİZMETLER & FİYATLAR",
    heading: "Hizmetlerimiz",
    intro:
      "Steril set, kaliteli malzeme ve özenli işçilik — her uygulamada standart bizde. Tüm güncel fiyatlar randevu sayfamızda.",
    items: [
      {
        icon: "gem",
        name: "Jel Manikür",
        desc: "Uzun ömürlü, yüksek kaliteli jel ile kusursuz manikür — doğal görünümlü parlaklık.",
        price: "600 ₺",
      },
      {
        icon: "wand",
        name: "Jel Uzatma",
        desc: "İstediğiniz şekil ve boyda, kendi tırnağınız gibi hafif jel uzatma.",
        price: "1.200 ₺",
      },
      {
        icon: "layers",
        name: "Dolgu (Refil)",
        desc: "Yeni çıkan tırnakların doldurulması ve formun yeniden şekillendirilmesi.",
        price: "900 ₺",
      },
      {
        icon: "droplet",
        name: "Kalıcı Oje",
        desc: "Haftalarca ilk günkü gibi duran, çatlamayan kalıcı oje uygulaması.",
        price: "",
      },
      {
        icon: "palette",
        name: "Nail Art",
        desc: "Fransız'dan ombre'ye, taşlardan el işçiliği desenlere özel tasarımlar.",
        price: "",
      },
      {
        icon: "footprints",
        name: "Pedikür",
        desc: "Bakımlı ve dinlenmiş ayaklar için hijyenik pedikür deneyimi.",
        price: "",
      },
    ],
  },

  /** ─── Galeri — einfach Bilder ergänzen/entfernen ───────────── */
  gallery: {
    eyebrow: "İŞLERİMİZDEN KARELER",
    heading: "Galeri",
    intro:
      "Misafirlerimize uyguladığımız gerçek tasarımlar — ilham almak için kaydırın, beğendiğinizi randevuda isteyin.",
    items: [
      { title: "İmza Görünüm", file: "/nails-hero.jpg", desc: "Altın simul ojeler" },
      { title: "Kapak Kartı", file: "/kapak-intro.png", desc: "Tanıtım filmi kapağımız" },
      { title: "Kapanış Kartı", file: "/kapak-outro.png", desc: "Randevu bilgileri" },
      { title: "Siyah İpek", file: "/bg-dark.jpg", desc: "Stüdyo atmosferi" },
      { title: "Altın Mermer", file: "/bg-outro.png", desc: "Marka dokumuz" },
    ],
    // dezenter Gesamtpaket-Link unter der Galerie
    zipNote: {
      text: "Tüm videolar ve görseller tek pakette:",
      button: "Medya Kitini İndir",
      file: "/medya-paketi.zip",
      fileName: "melekce-guzellik-medya-paketi.zip",
    },
  },

  /** ─── İmza Şişemiz (3D-Flakon) ──────────────────────────────── */
  model: {
    eyebrow: "MARKA DENEYİMİ",
    heading: "İmza Oje Şişemiz",
    intro:
      "Melek'çe Güzellik'in imzasını taşıyan şişeyi yakından keşfedin: derin siyah cam, altın yansımalar ve zarif detaylar — tamamen markamızın rengiyle tasarlandı.",
    hint: "Döndürmek için sürükleyin · Yakınlaştırmak için kaydırın",
    detailsTitle: "Tasarım Detayları",
    details: [
      "Derin siyah cam gövde — zarafetin simgesi",
      "Marka rengimiz altın: sıvı çekirdek ve kapak detayları",
      "Cinzel yazısıyla işlenmiş zarif marka etiketi",
      "Işıkla oyun oynayan altın parıltılar",
      "Serbest keşif: döndürün, yakınlaştırın, inceleyin",
    ],
  },

  /** ─── İletişim / Kontakt ────────────────────────────────────── */
  contact: {
    eyebrow: "ŞİMDİ RANDEVU ALIN",
    heading: "İletişim & Stüdyo",
    cards: [
      {
        key: "booking",
        title: "Çevrimiçi Randevu",
        desc: "Canlı müsaitlikle 3 adımda randevu — bir dakikadan kısa sürede tamamlanır, üyelik gerekmez.",
        link: { label: "Çevrimiçi Randevu Sistemi", href: "/randevu" },
      },
      {
        key: "studio",
        title: "Stüdyo",
        desc: "Hoca Hamza Mah. 1023. Sk Nr. 2\nVilla Tunçaydın\n17500 Gelibolu / Çanakkale",
      },
      {
        key: "direkt",
        title: "Doğrudan İletişim",
        phone: "+90 536 572 66 10",
        phoneHref: "tel:+905365726610",
        instagram: "@melekce_guzellik17",
        instagramHref: "https://instagram.com/melekce_guzellik17",
      },
    ],
  },

  /** ─── Footer ────────────────────────────────────────────────── */
  footer: {
    quote: "„Her kadın bir melek gibi güzeldir.“",
    line: "Nail Artist Since 2022 · Gelibolu / Çanakkale · © 2025",
    mediaKitLabel: "Medya Kitini İndir (ZIP)",
    mediaKitHref: "/medya-paketi.zip",
  },
} as const;

/** Brand-Farben (auch in globals.css verwendbar) */
export const colors = {
  gold: "#D4AF37",
  goldLight: "#E8C96A",
  cream: "#F5EFE0",
  grey: "#BFB8A8",
  dark: "#0D0B08",
} as const;
