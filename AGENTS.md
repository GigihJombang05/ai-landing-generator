# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 22.30.50 |
| **Brand / Produk Klien** | Arena Smash Badminton |
| **Slug Proyek** | `arena-smash-badminton` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=arena-smash-badminton |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=arena-smash-badminton&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Arena Smash Badminton
- **Tantangan Bisnis:** Kesulitan mengelola jadwal booking lapangan secara manual yang sering berbenturan dan lambatnya konfirmasi ketersediaan slot jam bagi pelanggan.
- **Target Pasar:** Komunitas badminton lokal, pemain amatir, klub olahraga, dan pekerja kantoran yang mencari tempat sewa lapangan secara praktis.
- **Kebutuhan / Alur Utama:** Sistem jadwal booking lapangan real-time, pilihan tanggal dan slot jam interaktif, serta pembuatan kode booking otomatis via WhatsApp.
- **Nuansa & Warna:** Nuansa sporty dan segar dengan dominasi warna hijau lapangan dan biru toska energik.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Arena Smash Badminton** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa sporty dan segar dengan dominasi warna hijau lapangan dan biru toska energik.*.
- **Target Audiens:** Komunitas badminton lokal, pemain amatir, klub olahraga, dan pekerja kantoran yang mencari tempat sewa lapangan secara praktis..
- **Keputusan Terakhir:** Design system "clean corporate" (#0F766E) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Full customHtml interaktif (36 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk Arena Smash Badminton.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
