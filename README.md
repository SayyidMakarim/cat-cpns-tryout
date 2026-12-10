# Simulasi CAT CPNS (SKD + SKB) - React + Vite

Web app demo untuk tryout/simulasi CAT CPNS.

## Fitur
- Simulasi **SKD** (TWK, TIU, TKP) dan **SKB** (paket bidang, contoh: Pranata Komputer/TI)
- Timer hitung mundur
- Navigasi nomor soal (terjawab / ragu-ragu / belum)
- Penilaian otomatis
  - TWK/TIU: benar +5, salah/kosong 0
  - TKP: skor 1-5 per opsi
  - SKB: skor persen berdasarkan jawaban benar
- Review jawaban + pembahasan
- Riwayat tryout (localStorage)

## Penting (disclaimer)
- Ini **bukan aplikasi resmi BKN**.
- Paket soal bawaan adalah **soal demo/contoh**, bukan soal resmi ujian dan bukan bocoran.
- BKN **tidak menyediakan database soal resmi/API publik** untuk diambil bebas. Untuk bank soal nyata, gunakan soal latihan yang Anda miliki lalu impor/tambahkan ke data.

## Jalankan lokal
`ash
npm install
npm run dev
`

## Build
`ash
npm run build
`
Hasil build ada di folder dist/ (static) dan bisa di-host di InfinityFree / Cloudflare Pages.

## Struktur data soal
- SKD: src/data/skd.js (SKD_META, SKD_QUESTIONS)
- SKB: src/data/skb.js (SKB_PACKS)

Format soal SKD (TWK/TIU):
`js
{
  id: "TIU-1",
  section: "TIU", // TWK | TIU | TKP
  question: "Pertanyaan...",
  options: [{ key: "A", text: "..." }, ...],
  answer: "B",
  explanation: "Pembahasan..."
}
`

Format soal TKP:
`js
{
  id: "TKP-1",
  section: "TKP",
  question: "Pertanyaan...",
  options: [
    { key: "A", text: "...", score: 1 },
    { key: "B", text: "...", score: 5 }
  ],
  explanation: "Pembahasan..."
}
`

## Catatan Cloudflare D1 + Hosting
- Frontend React+Vite ini **static**.
- **Cloudflare D1** tidak bisa diakses langsung dari frontend. Butuh API (Cloudflare Workers / Pages Functions).
- Opsi disarankan: **Cloudflare Pages + Pages Functions + D1**.
- Jika tetap mau InfinityFree: host frontend static di InfinityFree, API tetap di Cloudflare Workers (atur CORS/auth).

## Rencana pengembangan (opsional)
- Import soal dari JSON/CSV/Excel
- Login & simpan riwayat ke D1
- Mode ujian full (110 soal SKD) + paket soal banyak
- Admin panel bank soal
