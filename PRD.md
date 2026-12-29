# PRD.md — Spesifikasi Hasil Akhir Produk (Nismara Living)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Nismara Living |
| **Kategori Industri** | Properti & Hunian Kos Eksklusif |
| **Tagline** | Temukan Hunian Nyaman Serasa di Rumah Sendiri |
| **Slug URL** | `nismara-living` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 09.48.19 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nismara-living |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nismara-living&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan saya website Kos
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan memasarkan kamar kosong secara online dan minimnya informasi transparan bagi calon penyewa terkait fasilitas, harga sewa, serta ketersediaan kamar secara real-time.
- **Target Pasar Utama:** Mahasiswa rantau, pekerja profesional muda, dan pasangan pasutri baru yang mencari hunian kos eksklusif dan strategis.
- **Tujuan & Konversi Utama:** Katalog foto kamar 360/galeri, informasi fasilitas lengkap, cek ketersediaan kamar real-time, dan tombol booking/survei langsung via WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, ramah, transparan, dan meyakinkan
- **Hero Badge:** Buka Setiap Hari • Survey & Booking Instan
- **Hero Headline:** Temukan Hunian Nyaman Serasa di Rumah Sendiri Bersama Nismara Living
- **Hero Subheadline:** Kost eksklusif dan strategis untuk mahasiswa, pekerja profesional muda, serta pasangan baru dengan fasilitas lengkap dan transparan.
- **Metrik Social Proof:** **100%** (Fasilitas Terawat) • **24/7** (Keamanan & CCTV) • **5 Menit** (Ke Area Perkantoran & Kampus)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Admin` → `https://wa.me/6281234567890?text=Halo%20Admin%20Nismara%20Living%2C%20saya%20ingin%20menanyakan%20ketersediaan%20kamar%20dan%20menjadwalkan%20survey%20lokasi.`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Pilih Kamar & Jadwalkan Survey
- **Deskripsi Modul:** Pilih tipe kamar impian Anda, cek ketersediaan real-time, lalu book langsung via WhatsApp.
- **Slot Jam Operasional:** `09:00 - 11:00 WIB`, `13:00 - 15:00 WIB`, `16:00 - 18:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih tipe kamar eksklusif yang Anda inginkan
2. Cek detail fasilitas dan sisa kuota kamar
3. Tentukan jadwal survey atau langsung booking
4. Konfirmasi pemesanan cepat via WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kamar Standard Deluxe (Single)** | Kosan Eksklusif | Rp 1.750.000 / bulan | Sisa 3 Kamar |
| 2 | **Kamar Superior King (Luas)** | Kosan Eksklusif | Rp 2.500.000 / bulan | Sisa 2 Kamar |
| 3 | **Kamar Suite Pasutri (Couple Room)** | Kosan Pasutri | Rp 3.200.000 / bulan | Sisa 1 Kamar |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang Nismara Living)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Keamanan 24 Jam** (Aman & Tenang) — Dilengkapi sistem keamanan CCTV dan akses gerbang satu pintu untuk ketenangan Anda.
2. **Wi-Fi Super Cepat** (Anti Lemot) — Koneksi internet fiber optic unlimited untuk mendukung produktivitas kerja dan kuliah.
3. **Kamar Fully Furnished** (Siap Huni) — Kasur premium, AC, lemari pakaian, meja kerja, dan kamar mandi dalam yang bersih.
4. **Dapur Bersama & Lounge** (Nyaman & Luas) — Area komunal yang hangat dan bersih untuk bersantai atau memasak hidangan favorit.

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
