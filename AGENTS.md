# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 31 Desember 2026 pukul 01.55.35 |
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
- **Tantangan Bisnis:** Klien membutuhkan kemudahan dalam menghitung estimasi biaya cetak kemasan custom secara transparan dan akurat tanpa harus menunggu lama.
- **Target Pasar:** Pemilik UMKM kuliner, brand fashion, manajer purchasing perusahaan, dan panitia event yang membutuhkan kemasan custom
- **Kebutuhan / Alur Utama:** Form spesifikasi ukuran, pilihan bahan, kalkulator estimasi harga otomatis, dan tombol pemesanan langsung via WhatsApp
- **Nuansa & Warna:** Nuansa obsidian yang profesional dengan aksen warna cerah yang mencerminkan kreativitas dan ketepatan

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **PrintCepat** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Nuansa obsidian yang profesional dengan aksen warna cerah yang mencerminkan kreativitas dan ketepatan*.
- **Target Audiens:** Pemilik UMKM kuliner, brand fashion, manajer purchasing perusahaan, dan panitia event yang membutuhkan kemasan custom.
- **Keputusan Terakhir:** Design system "dark bold" (#3b82f6) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (61 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk PrintCepat.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
