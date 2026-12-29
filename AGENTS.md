# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 11.14.38 |
| **Brand / Produk Klien** | CetakKilat Studio |
| **Slug Proyek** | `cetakkilat-studio` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=cetakkilat-studio |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=cetakkilat-studio&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website untuk usaha percetakan digital dan cetak kemasan bernama "CetakKilat Studio".
> Nuansa visual: tajam, modern, industrial bersih dengan warna putih, biru tua, dan aksen oranye hangat.
> Fitur dan alur bisnis utama:
> 1. Hero yang langsung menonjolkan keunggulan "Cetak Cepat, Warna Tajam, Harga Transparan" beserta panel Kalkulator Estimasi Harga interaktif.
> 2. Kalkulator harga real-time untuk produk custom: pilih jenis produk (Spanduk/Banner, Stiker Vinyl/Chromo, Brosur A5, Box Kemasan/Packaging, Kartu Nama), pilih ukuran/bahan, masukkan jumlah cetak (qty), pilih finishing (Laminasi Doff/Glossy/Potong Die-Cut), lalu tampilkan estimasi total harga otomatis.
> 3. Form kirim order dengan kolom link file desain (Google Drive/Canva) dan tombol lanjut konfirmasi ke WhatsApp.
> 4. Galeri hasil produksi/portofolio, tabel perbandingan bahan cetak, dan alur pemesanan 4 langkah (Hitung Harga → Kirim File → Proses Cetak → Ambil/Kirim).

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** CetakKilat Studio
- **Tantangan Bisnis:** Banyak pelanggan percetakan digital kesulitan mendapatkan transparansi harga secara cepat dan sering bingung menentukan spesifikasi bahan serta finishing kemasan yang tepat.
- **Target Pasar:** Pelaku UMKM, pemilik brand kuliner/retail yang butuh kemasan custom, panitia event, serta korporat yang membutuhkan layanan cetak cepat dan berkualitas.
- **Kebutuhan / Alur Utama:** Kalkulator estimasi harga cetak real-time interaktif, upload link file desain Google Drive/Canva, integrasi tombol konfirmasi order ke WhatsApp, galeri portofolio, dan tabel perbandingan bahan.
- **Nuansa & Warna:** Industrial bersih dengan dominasi warna putih, biru tua profesional, dan aksen oranye hangat yang mencerminkan kecepatan.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **CetakKilat Studio** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Industrial bersih dengan dominasi warna putih, biru tua profesional, dan aksen oranye hangat yang mencerminkan kecepatan.*.
- **Target Audiens:** Pelaku UMKM, pemilik brand kuliner/retail yang butuh kemasan custom, panitia event, serta korporat yang membutuhkan layanan cetak cepat dan berkualitas..
- **Keputusan Terakhir:** Palet "Sunset Energetic" & arsitektur 10 section dirancang khusus untuk CetakKilat Studio.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk CetakKilat Studio.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
