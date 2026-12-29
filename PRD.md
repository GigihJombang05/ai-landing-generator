# PRD.md — Spesifikasi Hasil Akhir Produk (CetakKilat Studio)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | CetakKilat Studio |
| **Kategori Industri** | Percetakan & Manufaktur |
| **Tagline** | Cetak Kilat, Transparan, Tanpa Tunggu Lama |
| **Slug URL** | `cetakkilat-studio` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 11.24.39 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=cetakkilat-studio |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=cetakkilat-studio&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website untuk usaha percetakan digital dan cetak kemasan bernama "CetakKilat Studio".

Nuansa visual: tajam, modern, industrial bersih dengan warna putih, biru tua, dan aksen oranye hangat.

Fitur dan alur bisnis utama:
1. Hero yang langsung menonjolkan keunggulan "Cetak Cepat, Warna Tajam, Harga Transparan" beserta panel Kalkulator Estimasi Harga interaktif.
2. Kalkulator harga real-time untuk produk custom: pilih jenis produk (Spanduk/Banner, Stiker Vinyl/Chromo, Brosur A5, Box Kemasan/Packaging, Kartu Nama), pilih ukuran/bahan, masukkan jumlah cetak (qty), pilih finishing (Laminasi Doff/Glossy/Potong Die-Cut), lalu tampilkan estimasi total harga otomatis.
3. Form kirim order dengan kolom link file desain (Google Drive/Canva) dan tombol lanjut konfirmasi ke WhatsApp.
4. Galeri hasil produksi/portofolio, tabel perbandingan bahan cetak, dan alur pemesanan 4 langkah (Hitung Harga → Kirim File → Proses Cetak → Ambil/Kirim).
- **Masalah / Tantangan yang Diselesaikan:** Banyak pelanggan UMKM yang kesulitan mendapatkan estimasi harga cetak secara transparan dan cepat tanpa harus menunggu admin membalas chat satu per satu.
- **Target Pasar Utama:** Pelaku UMKM, pemilik online shop, event organizer, dan korporat yang membutuhkan layanan cetak digital serta kemasan custom dengan cepat.
- **Tujuan & Konversi Utama:** Kalkulator estimasi harga real-time berbasis produk dan spesifikasi, form upload link file desain, tabel perbandingan bahan, serta integrasi tombol order langsung ke WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Industrial bersih, modern, tajam, dan efisien
- **Hero Badge:** Buka Hari Ini • Cetak & Kemasan Custom
- **Hero Headline:** Solusi Cetak Digital & Kemasan Custom Kilat Transparan
- **Hero Subheadline:** Hitung estimasi harga instan, upload file desain Anda, dan wujudkan branding produk terbaik bersama CetakKilat Studio.
- **Metrik Social Proof:** **500+** (UMKM & Korporat Dilayani) • **1 Hari** (Pengerjaan Kilat Tersedia) • **100%** (Transparansi Harga Bahan)
- **CTA WhatsApp Aktif:** `Pesan Via WhatsApp Sekarang` → `https://wa.me/6281234567890?text=Halo%20CetakKilat%20Studio%2C%20saya%20ingin%20konsultasi%20dan%20memesan%20produk%20cetak%2Fkemasan%20custom%20sesuai%20spesifikasi%20kebutuhan%20bisnis%20saya.`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Kalkulator & Katalog Produk Cetak Custom
- **Deskripsi Modul:** Pilih produk, tentukan spesifikasi bahan, upload desain, dan langsung pesan via WhatsApp.
- **Slot Jam Operasional:** `Senin - Jumat: 08:00 - 20:00 WIB`, `Sabtu: 09:00 - 17:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih produk cetak atau kemasan custom yang Anda butuhkan
2. Tentukan spesifikasi ukuran, jenis bahan, dan jumlah kuantiti
3. Upload link file desain Anda pada form yang disediakan
4. Klik tombol order untuk terhubung langsung dengan admin WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Box Kemasan Produk Custom (Duplex/Kraft)** | Kemasan & Packaging | Rp 1.500 / pcs | Min. Order 500 pcs |
| 2 | **Cetak Brosur / Flyer A4 Art Paper** | Promosi & Marketing | Rp 750 / lbr | Min. Order 200 lbr |
| 3 | **Stiker Label Vinyl / Bontax Kiss Cut** | Label & Sticker | Rp 12.500 / lembar A3+ | Min. Order 10 lembar |
| 4 | **ID Card & Lanyard Printing Custom** | Corporate & Event | Rp 25.000 / set | Min. Order 10 set |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang CetakKilat Studio)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Estimasi Harga Instan** (Real-Time 24/7) — Hitung biaya cetak secara mandiri dan transparan detik ini juga tanpa menunggu lama.
2. **Bahan Premium & Food Grade** (Terbaik di Kelasnya) — Pilihan kertas art carton, kraft, hingga box corrugated berkualitas tinggi dan aman untuk makanan.
3. **Pengerjaan Tepat Waktu** (Garansi On-Time) — Mesin cetak digital dan offset berkecepatan tinggi memastikan deadline event atau toko terpenuhi.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
