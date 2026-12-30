# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 31 Desember 2026 pukul 01.51.44 |
| **Brand / Produk Klien** | PrintCepat Dengan Form Spesifikasi Ukuran |
| **Slug Proyek** | `printcepat-dengan-form-spesifikasi-ukuran` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat-dengan-form-spesifikasi-ukuran |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat-dengan-form-spesifikasi-ukuran&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website percetakan dan desain kemasan custom bernama PrintCepat dengan form spesifikasi ukuran, bahan, jumlah, dan estimasi harga otomatis

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** PrintCepat Dengan Form Spesifikasi Ukuran
- **Tantangan Bisnis:** Klien kesulitan mendapatkan hasil desain dan cetak yang presisi, cepat, serta tepat deadline.
- **Target Pasar:** Pemilik UMKM, brand lokal, panitia event, dan perusahaan
- **Kebutuhan / Alur Utama:** Permintaan penawaran harga cepat dan pemesanan cetak online
- **Nuansa & Warna:** Obsidian Gold Luxury — Mewah, Gelap & Eksekutif

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **PrintCepat Dengan Form Spesifikasi Ukuran** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Obsidian Gold Luxury — Mewah, Gelap & Eksekutif*.
- **Target Audiens:** Pemilik UMKM, brand lokal, panitia event, dan perusahaan.
- **Keputusan Terakhir:** Palet "Obsidian Gold Luxury" dan tone "Tegas, Presisi & Berorientasi Kualitas Produksi" ditetapkan sesuai industri PrintCepat Dengan Form Spesifikasi Ukuran.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** 5 blok komponen responsif (Desktop & Mobile) berhasil dirakit spesifik untuk PrintCepat Dengan Form Spesifikasi Ukuran.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
