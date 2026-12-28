# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 14.09.46 |
| **Brand / Produk Klien** | NexaForge Studio |
| **Slug Proyek** | `nexaforge-studio` |
| **Jenis Alur Bisnis** | Reservasi & Janji Temu (`appointment`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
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
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
