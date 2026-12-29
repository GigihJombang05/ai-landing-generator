# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 10.14.31 |
| **Brand / Produk Klien** | Jombang Drive Rental |
| **Slug Proyek** | `jombang-drive-rental` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=jombang-drive-rental |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=jombang-drive-rental&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website untuk usaha penyewaan sepeda motor dan mobil bernama "Jombang Drive Rental" yang berlokasi di Jombang, Jawa Timur.
> Tampilan yang diinginkan: bersih, modern, profesional dengan nuansa warna biru navy, putih, dan aksen kuning emas.
> Fitur dan alur bisnis utama:
> 1. Hero dengan headline "Sewa Motor & Mobil Mudah, Bersih, dan Siap Jalan di Jombang" dan tombol aksi cepat ke katalog armada.
> 2. Pilihan Armada & Tarif Sewa (dipisah antara kategori Motor Matic dan Mobil):
>    - Honda Vario 160 (Rp 120.000 / 24 jam, lepas kunci)
>    - Yamaha NMAX 155 (Rp 150.000 / 24 jam, lepas kunci)
>    - Honda Scoopy Prestige (Rp 100.000 / 24 jam, lepas kunci)
>    - Toyota Avanza All New (Rp 350.000 / 24 jam, lepas kunci / + sopir)
>    - Toyota Innova Zenix (Rp 650.000 / 24 jam, termasuk sopir)
>    - Toyota Hiace Commuter (Rp 1.200.000 / hari, cocok rombongan)
> 3. Form pemesanan jadwal sewa interaktif: pilih unit, tanggal mulai, durasi sewa (hari), opsi Lepas Kunci atau Dengan Sopir, lalu langsung bisa konfirmasi via WhatsApp.
> 4. Section Syarat Sewa (KTP, SIM C/A aktif, jaminan ringan), Keunggulan (antar-jemput stasiun/terminal, unit terawat, helm bersih & jas hujan gratis), serta Cek Status Pesanan.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Jombang Drive Rental
- **Tantangan Bisnis:** Menyediakan layanan sewa motor dan mobil harian yang tepercaya, bersih, dan mudah diakses bagi pendatang maupun warga lokal di Jombang yang membutuhkan kendaraan siap jalan.
- **Target Pasar:** Wisatawan, pebisnis, perantau, dan keluarga di Jombang serta sekitarnya yang membutuhkan transportasi fleksibel untuk mobilitas harian maupun perjalanan ke luar kota.
- **Kebutuhan / Alur Utama:** Katalog armada terpisah (motor dan mobil), form pemesanan interaktif dengan durasi dan opsi sopir/lepas kunci, integrasi konfirmasi WhatsApp, serta informasi syarat sewa dan layanan antar-jemput stasiun.
- **Nuansa & Warna:** Biru navy profesional, putih bersih, dan aksen kuning emas yang elegan

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Jombang Drive Rental** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Biru navy profesional, putih bersih, dan aksen kuning emas yang elegan*.
- **Target Audiens:** Wisatawan, pebisnis, perantau, dan keluarga di Jombang serta sekitarnya yang membutuhkan transportasi fleksibel untuk mobilitas harian maupun perjalanan ke luar kota..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk Jombang Drive Rental.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Jombang Drive Rental.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
