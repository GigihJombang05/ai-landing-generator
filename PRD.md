# PRD.md — Spesifikasi Hasil Akhir Produk (HealSmart Clinic)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | HealSmart Clinic |
| **Kategori Industri** | Klinik Pratama & Apotek Terpadu |
| **Tagline** | Layanan Kesehatan Modern & Pengelolaan Antrean Real-Time |
| **Slug URL** | `healsmart-clinic` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 09.00.25 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=healsmart-clinic |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=healsmart-clinic&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web untuk klinik dan apotek saya bernama **HealSmart Clinic**.
Fitur yang saya butuhkan:
1. Pendaftaran pasien baru (nama, usia, no HP, pilih dokter umum/anak/gigi, keluhan) yang langsung dapat nomor antrean.
2. Halaman apotek untuk memilih obat, menghitung total biaya obat + jasa dokter, lalu cetak nota/kwitansi.
3. Halaman rekap untuk melihat total pasien hari ini, obat yang terjual, dan total pemasukan klinik.
Tampilannya ingin bersih, modern, warna biru-hijau medis, dan enak dibuka dari laptop maupun HP.
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola antrean pasien secara efisien, pencatatan resep obat yang masih manual, serta rekapitulasi harian keuangan dan layanan medis yang sering terlambat.
- **Target Pasar Utama:** Pasien umum, keluarga yang membutuhkan layanan dokter anak/gigi/umum, serta staf administrasi dan apotek klinik
- **Tujuan & Konversi Utama:** Pendaftaran pasien baru dengan nomor antrean real-time, katalog obat apotek dengan kalkulator total biaya dan cetak nota, serta dashboard rekapitulasi harian pasien dan pemasukan

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Steril, Empatik, dan Cekatan
- **Hero Badge:** Layanan Medis Terpadu & Apotek Modern
- **Hero Headline:** Solusi Kesehatan Terpadu dengan Sistem Antrean Digital Real-Time
- **Hero Subheadline:** Daftar pemeriksaan dokter dengan cepat, ambil nomor antrean instan, dan kelola resep obat dalam satu platform terintegrasi.
- **Metrik Social Proof:** **12.000+** (Sesi Treatment Sukses) • **100%** (Produk Teruji BPOM) • **4.95/5** (Kepuasan Pasien)
- **CTA WhatsApp Aktif:** `Daftar Antrean Pasien` → `https://wa.me/6281234567890?text=Halo%20HealSmart%20Clinic%2C%20saya%20tertarik%20dengan%20pendaftaran%20pasien%20baru%20dengan%20nomor%20antrean%20real-time%2C%20katalog%20obat%20apotek%20dengan%20kalkulator%20total%20biaya%20dan%20cetak%20nota%2C%20serta%20dashboard%20rekapitulasi%20harian%20pasien%20dan%20pemasukan.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Reservasi Treatment & Janji Dokter
- **Deskripsi Modul:** Pilih perawatan wajah di HealSmart Clinic, tentukan tanggal & jam kedatangan, lalu terima tiket reservasi instan.
- **Slot Jam Operasional:** `09:00`, `10:30`, `13:00`, `14:30`, `16:00`, `18:30`

### Langkah Alur Transaksi End-to-End
1. Pilih Layanan Treatment
2. Pilih Tanggal & Jam Kunjungan
3. Isi Data Pasien & Keluhan Kulit
4. Terima Kartu Reservasi & Konfirmasi WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Pemeriksaan Dokter Umum** | Layanan Medis | Rp 75.000 / sesi | Tersedia |
| 2 | **Pemeriksaan Dokter Anak** | Layanan Medis | Rp 100.000 / sesi | Tersedia |
| 3 | **Konsultasi & Perawatan Gigi** | Layanan Medis | Rp 125.000 / sesi | Tersedia |
| 4 | **Paket Obat Resep & Racik** | Apotek | Rp 50.000 / resep | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang HealSmart Clinic)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Pendaftaran pasien baru dengan nomor antrean real-ti** (Prioritas Utama) — Dirancang khusus di HealSmart Clinic untuk mendukung pendaftaran pasien baru dengan nomor antrean real-time secara cepat, rapi, dan nyaman bagi pasien umum.
2. **Katalog obat apotek dengan kalkulator total biaya** (Siap Pakai) — Dirancang khusus di HealSmart Clinic untuk mendukung katalog obat apotek dengan kalkulator total biaya secara cepat, rapi, dan nyaman bagi pasien umum.
3. **Ditangani Dokter Tersertifikasi** (Medical Grade) — Setiap prosedur diawasi langsung oleh tim medis estetika berpengalaman sesuai standar klinis.
4. **Personal Skin Mapping** (100% Personal) — Rekomendasi perawatan disesuaikan dengan jenis kulit sensitif, berjerawat, maupun anti-aging.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **clean corporate**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `booking`
  - **Prefix Kode Transaksi:** `CQT-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Usia (`customerage`, `number`, wajib), Nomor WhatsApp (`customerphone`, `text`, wajib), Pilih Dokter / Poli (`doctortype`, `select`, wajib), Keluhan Utama (`complaint`, `textarea`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
