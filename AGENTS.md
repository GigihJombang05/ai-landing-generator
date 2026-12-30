# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 09.00.23 |
| **Brand / Produk Klien** | HealSmart Clinic |
| **Slug Proyek** | `healsmart-clinic` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=healsmart-clinic |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=healsmart-clinic&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web untuk klinik dan apotek saya bernama **HealSmart Clinic**.
> Fitur yang saya butuhkan:
> 1. Pendaftaran pasien baru (nama, usia, no HP, pilih dokter umum/anak/gigi, keluhan) yang langsung dapat nomor antrean.
> 2. Halaman apotek untuk memilih obat, menghitung total biaya obat + jasa dokter, lalu cetak nota/kwitansi.
> 3. Halaman rekap untuk melihat total pasien hari ini, obat yang terjual, dan total pemasukan klinik.
> Tampilannya ingin bersih, modern, warna biru-hijau medis, dan enak dibuka dari laptop maupun HP.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** HealSmart Clinic
- **Tantangan Bisnis:** Kesulitan mengelola antrean pasien secara efisien, pencatatan resep obat yang masih manual, serta rekapitulasi harian keuangan dan layanan medis yang sering terlambat.
- **Target Pasar:** Pasien umum, keluarga yang membutuhkan layanan dokter anak/gigi/umum, serta staf administrasi dan apotek klinik
- **Kebutuhan / Alur Utama:** Pendaftaran pasien baru dengan nomor antrean real-time, katalog obat apotek dengan kalkulator total biaya dan cetak nota, serta dashboard rekapitulasi harian pasien dan pemasukan
- **Nuansa & Warna:** Nuansa biru-hijau medis yang bersih, modern, steril, dan menenangkan

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **HealSmart Clinic** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Nuansa biru-hijau medis yang bersih, modern, steril, dan menenangkan*.
- **Target Audiens:** Pasien umum, keluarga yang membutuhkan layanan dokter anak/gigi/umum, serta staf administrasi dan apotek klinik.
- **Keputusan Terakhir:** Design system "clean corporate" (#0F766E) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (35 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk HealSmart Clinic.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
