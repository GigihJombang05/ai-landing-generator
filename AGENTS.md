# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 14.26.57 |
| **Brand / Produk Klien** | SmashArena Badminton |
| **Slug Proyek** | `smasharena-badminton` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** SmashArena Badminton
- **Tantangan Bisnis:** Kesulitan mengelola jadwal booking secara manual yang sering berbenturan dan minimnya visibilitas slot jam kosong bagi calon penyewa.
- **Target Pasar:** Pecinta olahraga bulu tangkis, komunitas klub badminton, dan panitia turnamen lokal yang membutuhkan kemudahan sewa lapangan secara online.
- **Kebutuhan / Alur Utama:** Sistem kalender pemilihan tanggal, pilihan slot jam real-time, kalkulasi harga otomatis, dan generate kode booking via WhatsApp.
- **Nuansa & Warna:** Enerjik dan modern dengan kombinasi hijau lapangan, putih bersih, dan aksen biru gelap sporty.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **SmashArena Badminton** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Enerjik dan modern dengan kombinasi hijau lapangan, putih bersih, dan aksen biru gelap sporty.*.
- **Target Audiens:** Pecinta olahraga bulu tangkis, komunitas klub badminton, dan panitia turnamen lokal yang membutuhkan kemudahan sewa lapangan secara online..
- **Keputusan Terakhir:** Design system "emerald prestige with sporty blue accent" (#1E3A8A) & 9 section dinamis dirancang oleh gemini-3.8-flash.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Konten asli & 9 section interaktif berhasil dirakit untuk SmashArena Badminton.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
