# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 26 Desember 2026 pukul 19.07.45 |
| **Brand / Produk Klien** | BersihPro Cleaning |
| **Slug Proyek** | `bersihpro-cleaning` |
| **Jenis Alur Bisnis** | Reservasi & Janji Temu (`appointment`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=bersihpro-cleaning |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=bersihpro-cleaning&mode=live |

---

## 2. Prompt Asli Klien

> saya ingin membuat website klining servis, untuk nomor whatsapp nya pakai nomor saya 082179783208

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** BersihPro Cleaning
- **Tantangan Bisnis:** Kesulitan mendapatkan kepercayaan pelanggan korporat dan rumah tangga untuk layanan kebersihan profesional yang tepercaya dan transparan.
- **Target Pasar:** Ibu rumah tangga sibuk, pemilik apartemen, dan manajer fasilitas kantor yang membutuhkan jasa cleaning service panggilan harian atau berkala.
- **Kebutuhan / Alur Utama:** Form pemesanan instan, kalkulator estimasi harga berdasarkan luas ruangan, pilihan layanan (deep cleaning, cuci sofa/kasur), dan tombol direct WhatsApp 082179783208
- **Nuansa & Warna:** Biru profesional dan putih bersih yang mencerminkan higienitas dan kepercayaan

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **BersihPro Cleaning** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Biru profesional dan putih bersih yang mencerminkan higienitas dan kepercayaan*.
- **Target Audiens:** Ibu rumah tangga sibuk, pemilik apartemen, dan manajer fasilitas kantor yang membutuhkan jasa cleaning service panggilan harian atau berkala..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk BersihPro Cleaning.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Reservasi & Janji Temu (`appointment`)
- **Instruksi Teknis:** Render pemilihan layanan/treatment, kalender tanggal & slot jam kedatangan, form keluhan/catatan, dan kartu reservasi (`APT-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk BersihPro Cleaning.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
