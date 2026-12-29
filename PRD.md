# PRD.md — Spesifikasi Hasil Akhir Produk (CetakKilat Studio)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | CetakKilat Studio |
| **Kategori Industri** | Percetakan & Kemasan Digital |
| **Tagline** | Cetak Kilat, Kualitas Hebat, Harga Tanpa Ribet |
| **Slug URL** | `cetakkilat-studio` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 10.35.08 |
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
- **Masalah / Tantangan yang Diselesaikan:** Banyak pelanggan UMKM dan korporat kesulitan mendapatkan estimasi harga cetak secara transparan dan proses pemesanan cepat tanpa harus bolak-balik chat WhatsApp.
- **Target Pasar Utama:** Pelaku UMKM, pemilik brand kuliner/produk, corporate event planner, dan desainer grafis freelance yang membutuhkan cetak kemasan dan atribut promosi cepat.
- **Tujuan & Konversi Utama:** Kalkulator estimasi harga cetak real-time untuk berbagai produk (spanduk, stiker, brosur, box packaging, kartu nama), form input link file desain, tabel perbandingan bahan, dan integrasi tombol checkout langsung ke WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Transparan, dan Efisien
- **Hero Badge:** Klinik Kecantikan & Kesehatan • Reservasi Instan
- **Hero Headline:** Wujudkan Kulit Sehat & Glowing Impian Anda Bersama Estetika Medis Profesional
- **Hero Subheadline:** Nikmati perawatan wajah, tubuh, dan konsultasi dokter kulit tersertifikasi dengan teknologi modern tanpa antre lama.
- **Metrik Social Proof:** **15.000+** (Pasien Puas & Glowing) • **100%** (Dokter Spesialis Tersertifikasi) • **4.9/5** (Rating Kepuasan Pelanggan)
- **CTA WhatsApp Aktif:** `Konsultasi & Booking WhatsApp` → `https://wa.me/6281234567890?text=Halo%20Admin%2C%20saya%20ingin%20melakukan%20konsultasi%20dan%20booking%20jadwal%20perawatan%20di%20klinik.%20Mohon%20informasikan%20slot%20kosong%20terdekat%20ya!`

---

## 4. Alur Bisnis Fungsional Produksi (`appointment`)

- **Judul Modul:** Pilih Perawatan & Jadwal Konsultasi Anda
- **Deskripsi Modul:** Tentukan jenis treatment kecantikan atau kesehatan kulit, lalu amankan jadwal kedatangan Anda secara instan.
- **Slot Jam Operasional:** `09:00 - 10:30 WIB`, `11:00 - 12:30 WIB`, `13:30 - 15:00 WIB`, `15:30 - 17:00 WIB`, `17:30 - 19:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis treatment atau paket perawatan yang Anda inginkan
2. Tentukan jam kunjungan yang tersedia di klinik kami
3. Klik tombol booking untuk konfirmasi otomatis ke WhatsApp
4. Datang ke klinik sesuai jadwal tanpa perlu antre panjang

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Ultimate Glowing Facial Treatment** | Perawatan Wajah | Rp 250.000 / sesi | Durasi 60 Menit |
| 2 | **Acne Laser & Rejuvenation** | Perawatan Medis | Rp 650.000 / sesi | Durasi 45 Menit |
| 3 | **Konsultasi Dokter & Skin Analysis** | Konsultasi | Rp 100.000 / sesi | Durasi 30 Menit |
| 4 | **Whitening Infus & Vitamin C Booster** | Perawatan Tubuh | Rp 450.000 / sesi | Durasi 45 Menit |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — appointment)
4. Tentang Kami / About (#about — Tentang Kinclong Aesthetic Clinic)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Steril & Higienis** (Standar Medis) — Peralatan medis disterilisasi dengan standar ketat untuk menjaga keamanan setiap pasien.
2. **Dokter Spesialis** (Ahli Terpercaya) — Ditangani langsung oleh dokter estetik dan dermatologis bersertifikat resmi.
3. **Teknologi Modern** (Teknologi Terkini) — Menggunakan mesin laser, HIFU, dan facial treatment tercanggih untuk hasil optimal.
4. **Tanpa Antre Lama** (Booking Cepat) — Pesan jadwal kunjungan dengan mudah melalui sistem appointment online kami.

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
