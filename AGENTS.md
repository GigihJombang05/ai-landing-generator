# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 31 Desember 2026 pukul 01.41.02 |
| **Brand / Produk Klien** | SmashArena Badminton Center |
| **Slug Proyek** | `smasharena-badminton-center` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton-center |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton-center&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** SmashArena Badminton Center
- **Tantangan Bisnis:** Kesulitan mengelola jadwal booking secara manual sering menyebabkan bentrok jadwal, antrean panjang di kasir, dan hilangnya potensi pendapatan saat jam-jam sibuk.
- **Target Pasar:** Komunitas badminton lokal, klub latihan privat, pekerja kantoran yang rutin bermain di akhir pekan, dan penyelenggara turnamen amatir
- **Kebutuhan / Alur Utama:** Sistem booking real-time interaktif, pemilihan tanggal dan slot jam fleksibel, kalkulasi harga otomatis berdasarkan jam prime-time/reguler, serta generator kode booking otomatis via WhatsApp
- **Nuansa & Warna:** Energetik, sporty, dan profesional dengan kombinasi warna hijau lapangan dan biru tua modern

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **SmashArena Badminton Center** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Energetik, sporty, dan profesional dengan kombinasi warna hijau lapangan dan biru tua modern*.
- **Target Audiens:** Komunitas badminton lokal, klub latihan privat, pekerja kantoran yang rutin bermain di akhir pekan, dan penyelenggara turnamen amatir.
- **Keputusan Terakhir:** Design system "emerald prestige" (#1E3A8A) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Full customHtml interaktif (67 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk SmashArena Badminton Center.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
