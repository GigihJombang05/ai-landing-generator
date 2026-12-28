# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 13.16.10 |
| **Brand / Produk Klien** | Fitness Zone Arena |
| **Slug Proyek** | `fitness-zone-arena` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=fitness-zone-arena |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=fitness-zone-arena&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website pusat kebugaran dan booking studio olahraga bernama Fitness Zone Arena dengan tampilan higienis modern, daftar sesi kelas & tarif, kalender cek slot jam real-time, profil trainer, dan kode booking BKG via WhatsApp.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Fitness Zone Arena
- **Tantangan Bisnis:** Calon member sering kesulitan melihat jadwal kelas yang kosong secara real-time dan memesan sesi trainer pribadi secara efisien tanpa harus datang langsung ke lokasi.
- **Target Pasar:** Professional muda, ekspatriat, dan pegiat kebugaran di perkotaan yang mencari pusat kebugaran modern dengan fasilitas lengkap dan kemudahan reservasi digital.
- **Kebutuhan / Alur Utama:** Daftar sesi kelas & tarif, kalender cek slot jam real-time, profil trainer profesional, serta sistem booking instan dengan kode unik BKG via WhatsApp.
- **Nuansa & Warna:** Nuansa higienis modern yang bersih dengan kombinasi putih bersih, abu-abu terang, dan aksen hijau mint yang energik.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Fitness Zone Arena** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa higienis modern yang bersih dengan kombinasi putih bersih, abu-abu terang, dan aksen hijau mint yang energik.*.
- **Target Audiens:** Professional muda, ekspatriat, dan pegiat kebugaran di perkotaan yang mencari pusat kebugaran modern dengan fasilitas lengkap dan kemudahan reservasi digital..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk Fitness Zone Arena.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Fitness Zone Arena.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
