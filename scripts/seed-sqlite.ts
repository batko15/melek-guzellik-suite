#!/usr/bin/env bun
// ═══════════════════════════════════════════════════════════════════════════
//  SEED — SQLite (lokal/Sandbox): gleiche Grunddaten wie db-bootstrap (Postgres)
//  17 Hizmetler + 3 Paket + 23 Galerie + Ekip (Melek)
//  Idempotent: prüft zuerst, ob bereits Daten vorhanden sind.
// ═══════════════════════════════════════════════════════════════════════════
import { PrismaClient } from "@prisma/client"

const db = new PrismaClient()

const SERVICES = [
  { name: "Jel Manikür", category: "tirnak", description: "İstediğiniz renkte yüksek kaliteli jel cila ile temel bakım", durationMin: 75, priceChf: 600, popular: true, sortOrder: 1 },
  { name: "Jel Uzatma", category: "tirnak", description: "İstenen şekil ve boyda jel ile uzatma", durationMin: 120, priceChf: 1200, popular: true, sortOrder: 2 },
  { name: "Dolgu (Refil)", category: "tirnak", description: "Yeni çıkan tırnakların dolgusu ve yeniden mühürleme", durationMin: 90, priceChf: 900, sortOrder: 3 },
  { name: "Özel Tırnak Tasarımı", category: "tirnak", description: "Folyo, taş ve parıltı ile kişiye özel tasarım", durationMin: 45, priceChf: 450, sortOrder: 4 },
  { name: "Fransız Manikür", category: "tirnak", description: "Kusursuz beyaz uçlu klasik", durationMin: 30, priceChf: 350, sortOrder: 5 },
  { name: "Kalıcı Oje (Shellac)", category: "tirnak", description: "4 haftaya kadar süren parlak renk", durationMin: 45, priceChf: 500, popular: true, sortOrder: 6 },
  { name: "Klasik Manikür", category: "tirnak", description: "Kütikül bakımı, törpüleme, istediğiniz cila", durationMin: 40, priceChf: 400, sortOrder: 7 },
  { name: "Delüks Pedikür", category: "tirnak", description: "Peeling ve masajlı şımartan ayak bakımı", durationMin: 60, priceChf: 700, sortOrder: 8 },
  { name: "Kaş Şekillendirme", category: "guzellik", description: "Kusursuz kaşlar için hassas alma ve şekillendirme", durationMin: 20, priceChf: 250, popular: true, sortOrder: 10 },
  { name: "Kaş & Kirpik Boyama", category: "guzellik", description: "Etkileyici bakışlar için nazik boya", durationMin: 30, priceChf: 350, sortOrder: 11 },
  { name: "Delüks Cilt Bakımı", category: "guzellik", description: "Temizlik, peeling, maske ve bakım masajı", durationMin: 60, priceChf: 900, popular: true, sortOrder: 12 },
  { name: "İp ile Kaş Alma", category: "guzellik", description: "Geleneksel, özellikle nazik tüy alma yöntemi", durationMin: 20, priceChf: 300, sortOrder: 13 },
  { name: "Kına Kaş", category: "guzellik", description: "Daha dolgun kaşlar için doğal kına boyası", durationMin: 40, priceChf: 400, sortOrder: 14 },
  { name: "Kirpik Uzatma 1:1", category: "kirpik", description: "Her kirpiğe bir kılla klasik uzatma", durationMin: 90, priceChf: 1250, popular: true, sortOrder: 20 },
  { name: "Volume Kirpik Uzatma", category: "kirpik", description: "Maksimum etki için Rus volume tekniği", durationMin: 120, priceChf: 1500, sortOrder: 21 },
  { name: "Kirpik Dolgusu", category: "kirpik", description: "2–3 hafta sonra dolgu uygulaması", durationMin: 60, priceChf: 750, sortOrder: 22 },
  { name: "Lash Lift + Boyama", category: "kirpik", description: "Doğal kirpikler kusursuz kıvrımla", durationMin: 45, priceChf: 800, sortOrder: 23 },
]

const PACKAGES = [
  { name: "Manikür + Pedikür Düet Paketi", category: "paket", description: "Jel Manikür + Delüks Pedikür birlikte: normalde 1.300 ₺ → pakette 1.100 ₺ (200 ₺ tasarruf)", durationMin: 135, priceChf: 1100, popular: true, sortOrder: 30 },
  { name: "Kalıcı Oje + Kaş & Kirpik Boyama", category: "paket", description: "Kalıcı Oje (Shellac) + Kaş & Kirpik Boyama birlikte: normalde 850 ₺ → pakette 700 ₺ (150 ₺ tasarruf)", durationMin: 75, priceChf: 700, popular: false, sortOrder: 31 },
  { name: "Jel Uzatma + Lash Lift Paketi", category: "paket", description: "Jel Uzatma + Lash Lift & Boyama birlikte: normalde 2.000 ₺ → pakette 1.750 ₺ (250 ₺ tasarruf)", durationMin: 165, priceChf: 1750, popular: false, sortOrder: 32 },
]

const GALLERY = [
  { title: "Bordo Kedi Gözü", category: "tirnak", imagePath: "/gallery/real/bordo-kedi-gozu.jpg", sortOrder: 1 },
  { title: "Bordo Ombre", category: "tirnak", imagePath: "/gallery/real/bordo-ombre.jpg", sortOrder: 2 },
  { title: "Pudra Pembe-Bordo", category: "tirnak", imagePath: "/gallery/real/pembe-bordo-isiltili.jpg", sortOrder: 3 },
  { title: "Kirpik Uzatma", category: "kirpik", imagePath: "/gallery/real/kirpik-uzatma.jpg", sortOrder: 4 },
  { title: "Kirpik Bakımı", category: "kirpik", imagePath: "/gallery/real/kirpik-bakim.jpg", sortOrder: 5 },
  { title: "Kaş Tasarımı", category: "guzellik", imagePath: "/gallery/real/kas-tasarimi.jpg", sortOrder: 6 },
  { title: "Özel Gün Dekoru", category: "tirnak", imagePath: "/gallery/real/ozel-gun-takimi.jpg", sortOrder: 7 },
  { title: "Marka Kimliğimiz", category: "studyo", imagePath: "/gallery/real/marka.jpg", sortOrder: 8 },
  { title: "Şampanya Altını", category: "tirnak", imagePath: "/gallery/hero.png", sortOrder: 9 },
  { title: "Stüdyomuz", category: "studyo", imagePath: "/gallery/salon-interior.png", sortOrder: 10 },
  { title: "Kirpik & Kaş Bakımı", category: "kirpik", imagePath: "/gallery/real/kirpik-kas-bakim.jpg", sortOrder: 11 },
  { title: "Zarif Kirpikler", category: "kirpik", imagePath: "/gallery/real/kirpik-zarif.jpg", sortOrder: 12 },
  { title: "Göz Makyajı", category: "guzellik", imagePath: "/gallery/real/goz-makyaj.jpg", sortOrder: 13 },
  { title: "Bordo Parlak", category: "tirnak", imagePath: "/gallery/real/bordo-parlak.jpg", sortOrder: 14 },
  { title: "Bordo Klasik", category: "tirnak", imagePath: "/gallery/real/bordo-klasik.jpg", sortOrder: 15 },
  { title: "Bordo Nail Art", category: "tirnak", imagePath: "/gallery/real/bordo-nailart.jpg", sortOrder: 16 },
  { title: "Yarı Jel & Tips French", category: "tirnak", imagePath: "/gallery/real/yari-jel-tips-french.jpg", sortOrder: 17 },
  { title: "Pembe Pırıltı Jel", category: "tirnak", imagePath: "/gallery/real/jel-guclendirme-pembe-pirilti.jpg", sortOrder: 18 },
  { title: "24K Altın Folyo", category: "tirnak", imagePath: "/gallery/real/turuncu-pembe-altin-folyo.jpg", sortOrder: 19 },
  { title: "Deniz Kabuğu French", category: "tirnak", imagePath: "/gallery/real/yeni-nesil-protez-deniz-kabugu.jpg", sortOrder: 20 },
  { title: "İnci Tozu Sarısı", category: "tirnak", imagePath: "/gallery/real/tereyagi-sarisi-inci-tozu.jpg", sortOrder: 21 },
  { title: "Nar Çiçeği Nail Art", category: "tirnak", imagePath: "/gallery/real/nar-cicegi-deniz-yildizi.jpg", sortOrder: 22 },
  { title: "Melek'çe Instagram Markası", category: "studyo", imagePath: "/gallery/real/melekce-instagram-markasi.jpg", sortOrder: 23 },
]

async function main() {
  const svcCount = await db.service.count()
  if (svcCount === 0) {
    await db.service.createMany({ data: [...SERVICES, ...PACKAGES] })
    console.log(`✓ ${SERVICES.length + PACKAGES.length} hizmet eklendi`)
  } else {
    console.log(`• Hizmetler zaten mevcut (${svcCount}) — atlandı`)
  }

  const galCount = await db.galleryItem.count()
  if (galCount === 0) {
    await db.galleryItem.createMany({ data: GALLERY })
    console.log(`✓ ${GALLERY.length} galeri fotoğrafı eklendi`)
  } else {
    console.log(`• Galeri zaten mevcut (${galCount}) — atlandı`)
  }

  const staffCount = await db.staffMember.count()
  if (staffCount === 0) {
    await db.staffMember.create({
      data: { name: "Melek", role: "İşletme Sahibi & Nail Artist", commissionRate: 45, phone: "+90 536 572 66 10", active: true },
    })
    console.log("✓ Ekip hesabı eklendi (Melek)")
  } else {
    console.log(`• Ekip zaten mevcut (${staffCount}) — atlandı`)
  }
}

main()
  .catch((e) => { console.error("SEED HATASI:", e); process.exit(1) })
  .finally(() => db.$disconnect())
