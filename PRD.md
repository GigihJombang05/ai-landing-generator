# PRD.md — Spesifikasi Hasil Akhir Produk (CetakKilat Studio)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | CetakKilat Studio |
| **Kategori Industri** | Percetakan Digital & Kemasan Custom |
| **Tagline** | Cetak Kilat, Kualitas Hebat, Bisnis Melesat |
| **Slug URL** | `cetakkilat-studio` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 11.14.39 |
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
- **Masalah / Tantangan yang Diselesaikan:** Banyak pelanggan percetakan digital kesulitan mendapatkan transparansi harga secara cepat dan sering bingung menentukan spesifikasi bahan serta finishing kemasan yang tepat.
- **Target Pasar Utama:** Pelaku UMKM, pemilik brand kuliner/retail yang butuh kemasan custom, panitia event, serta korporat yang membutuhkan layanan cetak cepat dan berkualitas.
- **Tujuan & Konversi Utama:** Kalkulator estimasi harga cetak real-time interaktif, upload link file desain Google Drive/Canva, integrasi tombol konfirmasi order ke WhatsApp, galeri portofolio, dan tabel perbandingan bahan.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Transparan, & Solutif
- **Hero Badge:** Buka Hari Ini • Kalkulator & Pesan Instan
- **Hero Headline:** Cetak Kilat, Kualitas Hebat, Bisnis Melesat
- **Hero Subheadline:** Solusi percetakan digital dan kemasan custom terpercaya untuk UMKM, brand kuliner, dan kebutuhan korporat dengan estimasi harga transparan.
- **Metrik Social Proof:** **100%** (Transparansi Harga) • **24 Jam** (Proses Kilat Tersedia) • **5.000+** (UMKM & Brand Dilayani)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Admin` → `https://wa.me/6281234567890?text=Halo%20CetakKilat%20Studio%2C%20saya%20ingin%20konsultasi%20dan%20memesan%20produk%20percetakan%2Fkemasan%20custom.%20Mohon%20info%20lebih%20lanjut.`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Kalkulator & Katalog Produk Custom
- **Deskripsi Modul:** Pilih produk, tentukan spesifikasi bahan, hitung estimasi harga, dan pesan langsung via WhatsApp
- **Slot Jam Operasional:** `Senin - Jumat: 08:00 - 20:00 WIB`, `Sabtu: 09:00 - 17:00 WIB`, `Minggu: Layanan Chat Bot / Konsultasi Online`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis produk cetak atau kemasan custom yang Anda butuhkan
2. Tentukan ukuran, jenis bahan, dan opsi finishing tambahan
3. Gunakan kalkulator estimasi harga atau konsultasikan spesifikasi
4. Kirim file desain dan konfirmasi pesanan melalui WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Box Kemasan Makanan (Food Pail / Box Burger)** | Kemasan Custom | Rp 750 / pcs (Min. 500 pcs) | Estimasi 3-4 Hari Kerja |
| 2 | **Paper Bag / Tas Kertas Usaha** | Kemasan & Merchandise | Rp 2.500 / pcs (Min. 200 pcs) | Estimasi 4-5 Hari Kerja |
| 3 | **Stiker Label Produk (Vinyl / Chromo)** | Percetakan Digital | Rp 15.000 / lembar A3+ (Kiss Cut) | Pengerjaan 1 Hari Kilat |
| 4 | **Buku Menu / Katalog Produk Binder** | Corporate & Kuliner | Rp 35.000 / buku | Estimasi 3 Hari Kerja |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang CetakKilat Studio)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Pengerjaan Super Kilat** (Tepat Waktu) — Layanan cetak ekspres untuk kebutuhan mendesak tanpa menurunkan kualitas hasil cetakan.
2. **Bahan Premium & Food Grade** (Kualitas Terbaik) — Pilihan bahan kertas dan kemasan aman untuk makanan, tahan minyak, serta kokoh untuk retail.
3. **Cek Harga Real-Time** (Transparan) — Gunakan kalkulator interaktif kami untuk menghitung total biaya sesuai ukuran dan kuantitas.
4. **Hasil Cetak Tajam** (Warna Tajam) — Didukung mesin digital printing dan offset modern beresolusi tinggi untuk warna akurat.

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
