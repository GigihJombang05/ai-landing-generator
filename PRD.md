# PRD.md — Spesifikasi Hasil Akhir Produk (HealSmart Clinic)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | HealSmart Clinic |
| **Kategori Industri** | Klinik & Apotek Terpadu |
| **Tagline** | Layanan Medis Modern & Terintegrasi untuk Kesehatan Keluarga |
| **Slug URL** | `healsmart-clinic` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 09.10.27 |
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
- **Masalah / Tantangan yang Diselesaikan:** Mengelola pendaftaran pasien, antrean dokter, transaksi apotek, dan rekapitulasi harian secara manual yang memakan waktu dan rentan kesalahan pencatatan.
- **Target Pasar Utama:** Pasien umum, orang tua pasien anak, serta tenaga medis dan staf administrasi klinik yang membutuhkan sistem operasional cepat dan transparan.
- **Tujuan & Konversi Utama:** Form pendaftaran pasien baru dengan pemilihan poli dan nomor antrean otomatis, sistem kasir/apotek terintegrasi dengan jasa dokter dan cetak nota, serta dashboard rekapitulasi harian pemasukan dan obat terjual.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Higienis, Terpercaya
- **Hero Badge:** Layanan Kesehatan 24/7
- **Hero Headline:** Solusi Pendaftaran Klinik & Apotek Digital Tanpa Antre Panjang
- **Hero Subheadline:** Daftar poli, pilih dokter, dan ambil obat dengan sistem terintegrasi yang cepat dan transparan.
- **Metrik Social Proof:** **12.000+** (Sesi Treatment Sukses) • **100%** (Produk Teruji BPOM) • **4.95/5** (Kepuasan Pasien)
- **CTA WhatsApp Aktif:** `Daftar Antrean Sekarang` → `https://wa.me/6281234567890?text=Halo%20HealSmart%20Clinic%2C%20saya%20tertarik%20dengan%20form%20pendaftaran%20pasien%20baru%20dengan%20pemilihan%20poli%20dan%20nomor%20antrean%20otomatis%2C%20sistem%20kasir%2Fapotek%20terintegrasi%20dengan%20jasa%20dokter%20dan%20cetak%20nota%2C%20serta%20dashboard%20rekapitulasi%20harian%20pemasukan%20dan%20obat%20terjual.%20Boleh%20minta%20informasi%20lengkapnya%3F`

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
| 1 | **Konsultasi Dokter Umum** | Poli Umum | Rp 75.000 / sesi | Tersedia |
| 2 | **Konsultasi Dokter Spesialis Anak** | Poli Anak | Rp 125.000 / sesi | Tersedia |
| 3 | **Pemeriksaan & Perawatan Gigi** | Poli Gigi | Rp 150.000 / tindakan | Tersedia |
| 4 | **Paket Obat & Vitamin Imun** | Apotek | Rp 55.000 / paket | Tersedia |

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
1. **Form pendaftaran pasien baru dengan pemilihan poli** (Prioritas Utama) — Dirancang khusus di HealSmart Clinic untuk mendukung form pendaftaran pasien baru dengan pemilihan poli secara cepat, rapi, dan nyaman bagi pasien umum.
2. **Nomor antrean otomatis** (Siap Pakai) — Dirancang khusus di HealSmart Clinic untuk mendukung nomor antrean otomatis secara cepat, rapi, dan nyaman bagi pasien umum.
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
  - **Field Form Dinamis:** Nama Lengkap Pasien (`patient_name`, `text`, wajib), Usia (`patient_age`, `number`, wajib), Nomor WhatsApp (`patient_phone`, `text`, wajib), Pilih Layanan Poli (`poli_choice`, `select`, wajib), Keluhan Kesehatan (`complaint`, `textarea`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
