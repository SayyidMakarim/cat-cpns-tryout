# Simulasi CAT CPNS (SKD + SKB) - React + Vite

Web app demo untuk tryout/simulasi CAT CPNS dengan hosting **Cloudflare Pages + Pages Functions + Cloudflare D1**.

## Live
- **Cloudflare Pages (versi lengkap + riwayat cloud):** https://cat-cpns-tryout.pages.dev
- **GitHub Pages (preview statis):** https://sayyidmakarim.github.io/cat-cpns-tryout/

## Fitur
- Simulasi **SKD lengkap: 110 soal / 100 menit** (TWK 30, TIU 35, TKP 45) sesuai komposisi resmi
- Simulasi **SKB** (paket bidang, contoh: Pranata Komputer/TI)
- Timer hitung mundur + navigasi nomor soal (terjawab / ragu-ragu / belum)
- Penilaian otomatis
  - TWK/TIU: benar +5, salah/kosong 0
  - TKP: skor 1-5 per opsi
  - SKB: skor persen berdasarkan jawaban benar
- Review jawaban + pembahasan
- Riwayat tryout tersimpan di perangkat (localStorage)
- **Sinkronisasi riwayat otomatis ke Cloudflare D1**
  - Kode sinkronisasi dibuat otomatis saat tryout pertama selesai; tidak perlu klik tombol
  - Kode (mis. `CPNS-ABCD-EFGH-JKLM`) ditampilkan untuk membuka riwayat yang sama di perangkat lain
  - Tanpa login/email; kode berlaku sebagai kunci akses, jadi jangan dibagikan

## Penting (disclaimer)
- Ini **bukan aplikasi resmi BKN**.
- Paket soal bawaan adalah **soal latihan orisinal yang disusun mengikuti kisi-kisi SKD CPNS**, bukan reproduksi soal ujian BKN dan bukan bocoran.
- BKN **tidak menyediakan database soal resmi/API publik** untuk diambil bebas.

## Jalankan lokal
```bash
npm install
npm run dev
```

Untuk menjalankan sekaligus Pages Functions + D1 lokal:
```bash
npm run build
npx wrangler d1 execute cpns-tryout --local --file=./schema.sql
npx wrangler pages dev dist
```

## Build
```bash
npm run build
```
Hasil build ada di folder `dist/`.

## Deploy ke Cloudflare Pages
Prasyarat: login wrangler sekali (`npx wrangler login`) atau isi `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`.

```bash
npm run deploy
```

Atau langsung:
```bash
npm run build
npx wrangler pages deploy dist --project-name cat-cpns-tryout --branch main
```

Konfigurasi project ada di `wrangler.toml` (binding D1 `DB`). Project Cloudflare Pages: `cat-cpns-tryout`.

## Database D1
- Nama database: `cpns-tryout`
- UUID: `e8aab38a-f30c-45f5-a88f-d3797b40e620`
- Schema: `schema.sql` (tabel `players` dan `attempts`)

Terapkan schema ke database remote (cukup sekali):
```bash
npm run db:schema
```

## API (Pages Functions)
Semua endpoint ada di `functions/api/`:

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| GET | `/api/health` | Cek koneksi D1 |
| POST | `/api/sync/new` | Buat kode sinkronisasi baru |
| POST | `/api/sync/attach` | Validasi kode sinkronisasi |
| GET | `/api/history?code=...` | Ambil riwayat milik kode |
| POST | `/api/history` | Simpan satu hasil tryout (`{ code, entry }`) |
| DELETE | `/api/history?code=...` | Hapus semua riwayat milik kode |

Catatan keamanan: kode sinkronisasi bersifat rahasia (seperti password). Siapa pun yang punya kode bisa membaca/menghapus riwayat tersebut.

## Struktur data soal
- SKD: `src/data/skd.js` (`SKD_META`, `SKD_QUESTIONS`)
- SKB: `src/data/skb.js` (`SKB_PACKS`)

Format soal SKD (TWK/TIU):
```js
{
  id: "TIU-1",
  section: "TIU", // TWK | TIU | TKP
  question: "Pertanyaan...",
  options: [{ key: "A", text: "..." }],
  answer: "B",
  explanation: "Pembahasan..."
}
```

Format soal TKP:
```js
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
```

## Struktur project
```
functions/api/     Pages Functions (API riwayat + sinkronisasi)
src/lib/engine.js  Penilaian & riwayat lokal
src/lib/cloud.js   Klien API Cloudflare D1
schema.sql         Schema D1
wrangler.toml      Konfigurasi Pages + binding D1
```

## Rencana pengembangan (opsional)
- Import soal dari JSON/CSV/Excel
- Mode ujian full (110 soal SKD) + paket soal banyak
- Admin panel bank soal
