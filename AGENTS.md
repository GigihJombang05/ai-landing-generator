# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 14.52.52 |
| **Brand / Produk Klien** | PackCraft Studio |
| **Slug Proyek** | `packcraft-studio` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=packcraft-studio |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=packcraft-studio&mode=live |

---

## 2. Prompt Asli Klien

> Buat website pemesanan kemasan custom dengan tema Vibrant Creative, menggunakan palet warna Coral hangat dan Tosca segar. Fitur utama: Katalog visual berdasarkan industri (Kuliner, Fashion, Skincare), form spesifikasi order visual dengan ikon grafis interaktif untuk pilihan bahan dan ketebalan, simulasi estimasi grosir bertingkat, serta fitur konsultasi via live chat dan sistem tracking status cetak real-time.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** PackCraft Studio
- **Tantangan Bisnis:** Banyak UMKM dan brand lokal kesulitan menemukan produsen kemasan custom yang transparan, mudah diatur spesifikasinya secara online, dan memiliki estimasi harga grosir yang jelas.
- **Target Pasar:** Pemilik bisnis kuliner, brand fashion, dan industri skincare/kosmetik yang membutuhkan kemasan produk berkualitas tinggi dengan desain kustom.
- **Kebutuhan / Alur Utama:** Katalog visual berdasarkan industri, form spesifikasi order interaktif, simulasi estimasi grosir bertingkat, live chat konsultasi, dan tracking status cetak real-time.
- **Nuansa & Warna:** Vibrant Creative dengan kombinasi Coral hangat dan Tosca segar yang energik serta profesional.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **PackCraft Studio** dengan palet **Sunset Energetic** (`sunset` — Primary `#EA580C`, Secondary `#F59E0B`) dan nuansa *Vibrant Creative dengan kombinasi Coral hangat dan Tosca segar yang energik serta profesional.*.
- **Target Audiens:** Pemilik bisnis kuliner, brand fashion, dan industri skincare/kosmetik yang membutuhkan kemasan produk berkualitas tinggi dengan desain kustom..
- **Keputusan Terakhir:** Palet "Sunset Energetic" & arsitektur 10 section dirancang khusus untuk PackCraft Studio.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk PackCraft Studio.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
