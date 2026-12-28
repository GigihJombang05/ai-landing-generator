# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 09.23.10 |
| **Brand / Produk Klien** | Living Space Kos |
| **Slug Proyek** | `living-space-kos` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=living-space-kos |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=living-space-kos&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website landing page kos dengan tema Modern Minimalis bernuansa Earthy Warm (krem, putih, aksen kayu). Fitur utama: Banner hero foto kamar terbaik, tombol 'Cek Ketersediaan', filter tipe kamar (AC/Non-AC), daftar fasilitas lengkap dengan ikon, kalkulator estimasi harga bulanan, dan tombol CTA WhatsApp untuk konfirmasi survei langsung.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Living Space Kos
- **Tantangan Bisnis:** Calon penyewa sering kesulitan mendapatkan informasi real-time mengenai ketersediaan kamar, rincian fasilitas, dan estimasi biaya sewa bulanan secara transparan.
- **Target Pasar:** Mahasiswa dan pekerja profesional muda yang mencari hunian kos nyaman dengan fasilitas lengkap di lokasi strategis.
- **Kebutuhan / Alur Utama:** Banner hero foto kamar, filter tipe kamar (AC/Non-AC), daftar fasilitas berikon, kalkulator estimasi harga bulanan, tombol Cek Ketersediaan, dan tombol CTA WhatsApp untuk konfirmasi survei langsung.
- **Nuansa & Warna:** Earthy Warm (krem, putih bersih, dan aksen kayu natural)

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Living Space Kos** dengan palet **Sunset Energetic** (`sunset` — Primary `#EA580C`, Secondary `#F59E0B`) dan nuansa *Earthy Warm (krem, putih bersih, dan aksen kayu natural)*.
- **Target Audiens:** Mahasiswa dan pekerja profesional muda yang mencari hunian kos nyaman dengan fasilitas lengkap di lokasi strategis..
- **Keputusan Terakhir:** Palet "Sunset Energetic" & arsitektur 8 section dirancang khusus untuk Living Space Kos.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Living Space Kos.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
