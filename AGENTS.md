# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 26 Desember 2026 pukul 18.33.12 |
| **Brand / Produk Klien** | PrintCepat |
| **Slug Proyek** | `printcepat` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website percetakan dan desain kemasan custom bernama PrintCepat dengan form spesifikasi ukuran, bahan, jumlah, dan estimasi harga otomatis

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** PrintCepat
- **Tantangan Bisnis:** Sering kehabisan waktu dalam melayani konsultasi spesifikasi bahan dan estimasi harga kemasan custom secara manual melalui chat.
- **Target Pasar:** Pelaku UMKM, pemilik brand kuliner, dan online shop yang membutuhkan cetak kemasan custom berkualitas dengan cepat.
- **Kebutuhan / Alur Utama:** Form kalkulator spesifikasi ukuran, pilihan bahan, jumlah cetak, dan estimasi harga otomatis serta integrasi pemesanan WhatsApp.
- **Nuansa & Warna:** Profesional, dinamis, dan terpercaya dengan kombinasi warna biru tua, cyan, dan aksen putih bersih.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **PrintCepat** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Profesional, dinamis, dan terpercaya dengan kombinasi warna biru tua, cyan, dan aksen putih bersih.*.
- **Target Audiens:** Pelaku UMKM, pemilik brand kuliner, dan online shop yang membutuhkan cetak kemasan custom berkualitas dengan cepat..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 9 section dirancang khusus untuk PrintCepat.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk PrintCepat.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
