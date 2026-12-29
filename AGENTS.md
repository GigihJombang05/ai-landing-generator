# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 09.48.18 |
| **Brand / Produk Klien** | Nismara Living |
| **Slug Proyek** | `nismara-living` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nismara-living |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nismara-living&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan saya website Kos

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Nismara Living
- **Tantangan Bisnis:** Kesulitan memasarkan kamar kosong secara online dan minimnya informasi transparan bagi calon penyewa terkait fasilitas, harga sewa, serta ketersediaan kamar secara real-time.
- **Target Pasar:** Mahasiswa rantau, pekerja profesional muda, dan pasangan pasutri baru yang mencari hunian kos eksklusif dan strategis.
- **Kebutuhan / Alur Utama:** Katalog foto kamar 360/galeri, informasi fasilitas lengkap, cek ketersediaan kamar real-time, dan tombol booking/survei langsung via WhatsApp.
- **Nuansa & Warna:** Hangat, bersih, dan homey dengan sentuhan warna terakota dan krem modern

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Nismara Living** dengan palet **Sunset Energetic** (`sunset` — Primary `#EA580C`, Secondary `#F59E0B`) dan nuansa *Hangat, bersih, dan homey dengan sentuhan warna terakota dan krem modern*.
- **Target Audiens:** Mahasiswa rantau, pekerja profesional muda, dan pasangan pasutri baru yang mencari hunian kos eksklusif dan strategis..
- **Keputusan Terakhir:** Palet "Sunset Energetic" & arsitektur 8 section dirancang khusus untuk Nismara Living.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Nismara Living.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
