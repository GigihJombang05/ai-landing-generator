# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 14.32.24 |
| **Brand / Produk Klien** | Sewa Lonthe Pro |
| **Slug Proyek** | `sewa-lonthe-pro` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sewa-lonthe-pro |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sewa-lonthe-pro&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan saya website penyewaan lonthe profesional

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Sewa Lonthe Pro
- **Tantangan Bisnis:** Kesulitan dalam mengelola jadwal penyewaan dan verifikasi privasi pelanggan secara aman dan profesional.
- **Target Pasar:** Pria dewasa mandiri dan kalangan profesional yang mencari layanan hiburan privat berkualitas.
- **Kebutuhan / Alur Utama:** Katalog profil terverifikasi, sistem booking jadwal privat, dan tombol konsultasi langsung via WhatsApp.
- **Nuansa & Warna:** Nuansa malam yang eksklusif, elegan, dan misterius menggunakan kombinasi warna gelap dan aksen emas.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Sewa Lonthe Pro** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Nuansa malam yang eksklusif, elegan, dan misterius menggunakan kombinasi warna gelap dan aksen emas.*.
- **Target Audiens:** Pria dewasa mandiri dan kalangan profesional yang mencari layanan hiburan privat berkualitas..
- **Keputusan Terakhir:** Palet "Obsidian Gold Luxury" & arsitektur 8 section dirancang khusus untuk Sewa Lonthe Pro.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Sewa Lonthe Pro.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
