# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 09.58.27 |
| **Brand / Produk Klien** | Kopi Nalar |
| **Slug Proyek** | `kopi-nalar` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-nalar |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-nalar&mode=live |

---

## 2. Prompt Asli Klien

> "Saya mau buka kedai kopi bernama Kopi Nalar di kota Jombang. Konsepnya adalah coffee shop sekaligus co-working space kecil yang nyaman buat mahasiswa nugas, freelancer kerja, atau komunitas berdiskusi.
> Saya ingin website dengan suasana hangat, minimalis, dan estetik menggunakan palet warna krem, cokelat kopi, dan sentuhan hijau tua.
> Bagian yang harus ada:
> Hero Section: Foto suasana kedai kopi yang cozy dengan kalimat 'Tempat Terbaik untuk Kopi, Karya, dan Cerita'.
> Tentang Kami: Cerita singkat bahwa kami menyajikan biji kopi lokal pilihan dengan fasilitas Wi-Fi kencang dan stopkontak di setiap meja.
> Daftar Menu Favorit: Terbagi menjadi kategori Coffee, Non-Coffee, dan Camilan/Makanan Ringan beserta harga.
> Fasilitas & Suasana: Informasi jam buka, kapasitas meja untuk rapat kecil, dan ruang outdoor.
> Reservasi Meja: Form sederhana untuk memesan tempat (nama, jumlah orang, tanggal, dan jam kedatangan) beserta peta/alamat lokasi kedai."

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Kopi Nalar
- **Tantangan Bisnis:** Menarik mahasiswa, freelancer, dan komunitas di Jombang untuk mengetahui fasilitas co-working space dan menu kedai kopi yang nyaman.
- **Target Pasar:** Mahasiswa, freelancer, pekerja remote, dan komunitas lokal di Jombang yang membutuhkan tempat kerja dan diskusi yang nyaman.
- **Kebutuhan / Alur Utama:** Hero section estetik, cerita tentang kafe & fasilitas Wi-Fi, katalog menu favorit (coffee, non-coffee, camilan) dengan harga, informasi fasilitas & jam buka, serta form reservasi meja sederhana.
- **Nuansa & Warna:** Nuansa hangat, minimalis, dan estetik menggunakan warna krem, cokelat kopi, dan sentuhan hijau tua.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Kopi Nalar** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa hangat, minimalis, dan estetik menggunakan warna krem, cokelat kopi, dan sentuhan hijau tua.*.
- **Target Audiens:** Mahasiswa, freelancer, pekerja remote, dan komunitas lokal di Jombang yang membutuhkan tempat kerja dan diskusi yang nyaman..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk Kopi Nalar.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Kopi Nalar.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
