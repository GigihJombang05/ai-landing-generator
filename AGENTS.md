# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 09.53.55 |
| **Brand / Produk Klien** | PrintLab Modern |
| **Slug Proyek** | `printlab-modern` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printlab-modern |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printlab-modern&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan landing page e-commerce percetakan modern dengan warna dasar dark gray dan aksen neon cyan. Fitur utama: katalog produk cetak (banner, stiker, kartu nama), kalkulator harga otomatis berdasarkan ukuran dan kuantitas, tombol upload file desain pelanggan (.pdf/.cdr/.ai), serta integrasi keranjang belanja dan checkout pembayaran otomatis via Midtrans.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** PrintLab Modern
- **Tantangan Bisnis:** Kesulitan mengelola pesanan cetak custom dengan spesifikasi ukuran dan file desain yang bervariasi tanpa proses konfirmasi manual yang memakan waktu.
- **Target Pasar:** Pelaku UMKM, desainer grafis, corporate procurement, dan penyelenggara event yang membutuhkan layanan cetak cepat secara online.
- **Kebutuhan / Alur Utama:** Katalog produk cetak interaktif, kalkulator harga otomatis berdasarkan ukuran dan kuantitas, fitur upload file desain (.pdf/.cdr/.ai), serta integrasi keranjang belanja dan checkout otomatis via Midtrans.
- **Nuansa & Warna:** Dark gray modern dengan aksen neon cyan yang futuristis dan profesional

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **PrintLab Modern** dengan palet **Sunset Energetic** (`sunset` — Primary `#EA580C`, Secondary `#F59E0B`) dan nuansa *Dark gray modern dengan aksen neon cyan yang futuristis dan profesional*.
- **Target Audiens:** Pelaku UMKM, desainer grafis, corporate procurement, dan penyelenggara event yang membutuhkan layanan cetak cepat secara online..
- **Keputusan Terakhir:** Palet "Sunset Energetic" & arsitektur 9 section dirancang khusus untuk PrintLab Modern.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk PrintLab Modern.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
