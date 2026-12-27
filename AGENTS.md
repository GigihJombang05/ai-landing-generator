# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 03.58.57 |
| **Brand / Produk Klien** | LivingSpace Co-Living |
| **Slug Proyek** | `livingspace-co-living` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=livingspace-co-living |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=livingspace-co-living&mode=live |

---

## 2. Prompt Asli Klien

> Buat website kos dengan konsep hangat dan ramah komunitas menggunakan palet warna terracotta, krem, dan cokelat kayu. Desain beranda menonjolkan suasana kebersamaan dan fasilitas bersama, dilengkapi halaman galeri foto sudut-sudut kos, kalkulator estimasi biaya sewa, serta formulir pendaftaran penghuni baru berbasis langkah demi langkah (step-by-step wizard).

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** LivingSpace Co-Living
- **Tantangan Bisnis:** Calon penghuni kesulitan menemukan kos dengan suasana ramah komunitas yang transparan biaya sewa dan fasilitas bersamanya.
- **Target Pasar:** Mahasiswa dan pekerja muda urban yang mencari hunian nyaman, berfasilitas lengkap, dan menjunjung tinggi interaksi sosial.
- **Kebutuhan / Alur Utama:** Kalkulator estimasi biaya sewa, galeri foto sudut kos, dan formulir pendaftaran penghuni baru step-by-step wizard.
- **Nuansa & Warna:** Hangat dan ramah komunitas dengan palet warna terracotta, krem, dan cokelat kayu.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **LivingSpace Co-Living** dengan palet **Sunset Energetic** (`sunset` — Primary `#EA580C`, Secondary `#F59E0B`) dan nuansa *Hangat dan ramah komunitas dengan palet warna terracotta, krem, dan cokelat kayu.*.
- **Target Audiens:** Mahasiswa dan pekerja muda urban yang mencari hunian nyaman, berfasilitas lengkap, dan menjunjung tinggi interaksi sosial..
- **Keputusan Terakhir:** Palet "Sunset Energetic" & arsitektur 9 section dirancang khusus untuk LivingSpace Co-Living.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk LivingSpace Co-Living.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
