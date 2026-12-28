# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 14.51.13 |
| **Brand / Produk Klien** | NexaForge Studio |
| **Slug Proyek** | `nexaforge-studio` |
| **Jenis Alur Bisnis** | Reservasi & Janji Temu (`appointment`) |
| **Status Publikasi** | Published (Siap Live) |
| **Total Revisi** | 2 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nexaforge-studio |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nexaforge-studio&mode=live |

---

## 2. Prompt Asli Klien

> Buat website agency jasa pembuatan web profesional dengan tema Dark Mode modern (Background abu-abu gelap, aksen Cyan dan Neon Hijau). Fitur utama: Hero section dengan animasi 3D, kalkulator estimasi biaya pembuatan web/app interaktif secara real-time, portofolio grid interaktif dengan filter kategori, serta tombol Call-to-Action 'Jadwalkan Konsultasi Gratis' yang terintegrasi dengan form pemesanan multi-langkah.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** NexaForge Studio
- **Tantangan Bisnis:** Banyak agensi digital gagal menampilkan kredibilitas visual yang kuat dan transparansi harga, membuat calon klien ragu untuk memulai konsultasi.
- **Target Pasar:** Startup founder, pemilik UMKM berkembang, dan enterprise yang membutuhkan solusi web/app kustom berstandar tinggi.
- **Kebutuhan / Alur Utama:** Kalkulator estimasi biaya real-time, portofolio interaktif dengan filter kategori, hero section futuristik, dan form pemesanan multi-langkah.
- **Nuansa & Warna:** Dark Mode modern dengan background abu-abu gelap, dikombinasikan dengan aksen Cyan terang dan Neon Hijau yang futuristik.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **NexaForge Studio** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Dark Mode modern dengan background abu-abu gelap, dikombinasikan dengan aksen Cyan terang dan Neon Hijau yang futuristik.*.
- **Target Audiens:** Startup founder, pemilik UMKM berkembang, dan enterprise yang membutuhkan solusi web/app kustom berstandar tinggi..
- **Keputusan Terakhir:** Palet "Obsidian Gold Luxury" & arsitektur 10 section dirancang khusus untuk NexaForge Studio.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Reservasi & Janji Temu (`appointment`)
- **Instruksi Teknis:** Render pemilihan layanan/treatment, kalender tanggal & slot jam kedatangan, form keluhan/catatan, dan kartu reservasi (`APT-...`) ke `/api/orders`.
- **Status Implementasi:** 5 blok komponen responsif (Desktop & Mobile) berhasil dirakit spesifik untuk NexaForge Studio.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (2)

### Revisi #2 — 14.45 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Implementasikan form modal pop-up multi-langkah (tahap pilih layanan, isi detail singkat, lalu konfirmasi); arahkan aksi akhir submit atau tombol chat langsung ke nomor WhatsApp 082179783208 dengan format pesan pre-filled yang mencakup nama dan jenis layanan yang dipilih klien; tambahkan indikator step pada modal pop-up."
- **Perubahan Diterapkan:**
  - Pesan otomatis WhatsApp diperbarui

### Revisi #1 — 14.44 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Ubah semua formulir appointment dan konsultasi menjadi modal pop-up yang muncul saat tombol diklik; ganti seluruh nomor WhatsApp pada tombol, tautan, dan floating widget menjadi 082179783208; sesuaikan teks pesan otomatis WhatsApp menjadi 'Halo NexaForge Studio, saya ingin menjadwalkan konsultasi proyek digital'; pastikan tombol modal responsif di perangkat mobile."
- **Perubahan Diterapkan:**
  - Tombol Masuk Portal ditambahkan ke Navbar
  - Nomor WhatsApp: 6281234567890 → 6282179783208
  - Pesan otomatis WhatsApp diperbarui
  - Kuota "Konsultasi Dokter & Skin Mapping": - → 12 seat
  - Kuota "Hydro Glow Facial Treatment": - → 12 seat
  - Kuota "Acne Calm Laser & Medical Peel": - → 12 seat
  - Kuota "Glass Skin DNA Salmon Booster": - → 12 seat
  - Daftar pertanyaan FAQ diperbarui
  - Daftar Keunggulan / Fitur diperbarui (4 item)
