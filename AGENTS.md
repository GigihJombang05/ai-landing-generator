# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 09.20.38 |
| **Brand / Produk Klien** | TransGo Rental Indonesia |
| **Slug Proyek** | `transgo-rental-indonesia` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transgo-rental-indonesia |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transgo-rental-indonesia&mode=live |

---

## 2. Prompt Asli Klien

> Halo buatkan saya website penyewaan atau rental sepeda motor dan mobil

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** TransGo Rental Indonesia
- **Tantangan Bisnis:** Kesulitan wisatawan dan masyarakat urban dalam memesan kendaraan sewa (mobil dan motor) yang terpercaya, transparan, dan siap pakai secara cepat secara online.
- **Target Pasar:** Wisatawan domestik dan mancanegara, pelaku perjalanan bisnis, serta masyarakat lokal yang membutuhkan mobilitas fleksibel.
- **Kebutuhan / Alur Utama:** Katalog armada mobil dan motor lengkap dengan harga sewa per hari, sistem pilih tanggal booking, formulir pemesanan cepat via WhatsApp, dan informasi syarat rental.
- **Nuansa & Warna:** Nuansa dinamis, modern, dan terpercaya dengan kombinasi biru laut dan aksen oranye menyala.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **TransGo Rental Indonesia** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Nuansa dinamis, modern, dan terpercaya dengan kombinasi biru laut dan aksen oranye menyala.*.
- **Target Audiens:** Wisatawan domestik dan mancanegara, pelaku perjalanan bisnis, serta masyarakat lokal yang membutuhkan mobilitas fleksibel..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk TransGo Rental Indonesia.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk TransGo Rental Indonesia.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
