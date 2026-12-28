# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 12.04.57 |
| **Brand / Produk Klien** | SewaLonte Profesional |
| **Slug Proyek** | `sewalonte-profesional` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sewalonte-profesional |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sewalonte-profesional&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan saya website penyewaan lonte

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** SewaLonte Profesional
- **Tantangan Bisnis:** Menghadapi kesulitan dalam mengelola pemesanan secara diskrit, aman, dan terpercaya bagi klien yang membutuhkan layanan pendamping.
- **Target Pasar:** Pria dewasa, eksekutif, dan wisatawan yang mencari layanan hiburan serta pendampingan eksklusif
- **Kebutuhan / Alur Utama:** Katalog profil terkurasi, sistem booking privat, integrasi chat WhatsApp rahasia, dan informasi tarif transparan
- **Nuansa & Warna:** Nuansa gelap yang misterius, elegan, dan eksklusif dengan aksen warna merah muda atau emas

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **SewaLonte Profesional** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Nuansa gelap yang misterius, elegan, dan eksklusif dengan aksen warna merah muda atau emas*.
- **Target Audiens:** Pria dewasa, eksekutif, dan wisatawan yang mencari layanan hiburan serta pendampingan eksklusif.
- **Keputusan Terakhir:** Palet "Obsidian Gold Luxury" & arsitektur 8 section dirancang khusus untuk SewaLonte Profesional.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk SewaLonte Profesional.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
