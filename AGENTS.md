# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 10.16.54 |
| **Brand / Produk Klien** | Ruang Seduh Kopi |
| **Slug Proyek** | `ruang-seduh-kopi` |
| **Jenis Alur Bisnis** | Reservasi & Janji Temu (`appointment`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=ruang-seduh-kopi |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=ruang-seduh-kopi&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website toko online dan profil untuk kafe lokal modern bernama "Ruang Seduh Kopi".
> Nuansa visual: hangat, editorial, estetik dengan palet krem hangat, cokelat kopi tua, dan aksen hijau matcha.
> Fitur dan alur bisnis utama:
> 1. Navbar minimalis dilengkapi kolom pencarian menu dan ikon keranjang belanja dengan badge jumlah item.
> 2. Hero split layout: teks promosi hangat di kiri dan visual kopi susu signature di kanan.
> 3. Katalog menu dengan filter kategori (Semua, Kopi, Non-Kopi, Pastry & Makanan) berisi minimal 8 item seperti Kopi Susu Gula Aren, Americano Dingin, Matcha Latte, Cokelat Klasik, Butter Croissant, dan Rice Bowl Ayam Sambal Matah.
> 4. Setiap kartu menu punya foto relevan, deskripsi singkat, harga, dan tombol "+ Keranjang" yang langsung membuka slide-over Cart Drawer dengan pilihan Ambil di Tempat atau Delivery, catatan gula/es, dan checkout Invoice + WhatsApp.
> 5. Informasi jam operasional, fasilitas workspace (WiFi kencang, colokan tiap meja, ruang diskusi), dan alamat lokasi.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Ruang Seduh Kopi
- **Tantangan Bisnis:** Menjangkau pelanggan lokal lebih luas secara digital, mempermudah pemesanan menu kopi dan makanan secara online, serta memperkenalkan suasana workspace yang nyaman kepada pengunjung.
- **Target Pasar:** Anak muda, pekerja kreatif, mahasiswa, dan penikmat kopi yang mencari tempat nongkrong estetik atau workspace nyaman dengan layanan pesan-antar praktis.
- **Kebutuhan / Alur Utama:** Katalog menu interaktif dengan filter kategori, keranjang belanja (cart drawer) dengan opsi Ambil di Tempat atau Delivery serta catatan gula/es, integrasi checkout WhatsApp, serta informasi fasilitas workspace dan jam operasional.
- **Nuansa & Warna:** Hangat, editorial, estetik dengan palet krem hangat, cokelat kopi tua, dan aksen hijau matcha.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Ruang Seduh Kopi** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Hangat, editorial, estetik dengan palet krem hangat, cokelat kopi tua, dan aksen hijau matcha.*.
- **Target Audiens:** Anak muda, pekerja kreatif, mahasiswa, dan penikmat kopi yang mencari tempat nongkrong estetik atau workspace nyaman dengan layanan pesan-antar praktis..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk Ruang Seduh Kopi.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Reservasi & Janji Temu (`appointment`)
- **Instruksi Teknis:** Render pemilihan layanan/treatment, kalender tanggal & slot jam kedatangan, form keluhan/catatan, dan kartu reservasi (`APT-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Ruang Seduh Kopi.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
