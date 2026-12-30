# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 09.57.56 |
| **Brand / Produk Klien** | Kopi Titik Temu |
| **Slug Proyek** | `kopi-titik-temu` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-titik-temu |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-titik-temu&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website untuk kedai kopi dan roastery saya bernama **Kopi Titik Temu**.
> Fitur yang dibutuhkan:
> 1. Beranda & Menu Kafe: perkenalan singkat tentang biji kopi pilihan, daftar menu Espresso Based, Manual Brew, Non-Kopi, dan Makanan Ringan dengan harga yang jelas.
> 2. Reservasi Meja & Pre-Order Kopi: pengunjung bisa pilih area duduk (Indoor/Outdoor/VIP), tanggal, jam, jumlah orang, sekaligus pesan minuman lebih awal agar tidak perlu antre. Setelah dikirim, muncul kartu bukti reservasi yang bisa diunduh.
> 3. Kasir & Rekap Kedai: daftar reservasi & pesanan masuk yang bisa diubah statusnya, plus ringkasan total pengunjung dan pendapatan kedai hari ini.
> Tampilannya hangat, estetik, modern minimalis dengan warna cokelat tua, krem susu, dan hitam elegan.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Kopi Titik Temu
- **Tantangan Bisnis:** Kedai kopi dan roastery membutuhkan sistem digital terintegrasi untuk menampilkan menu, memfasilitasi reservasi meja beserta pre-order minuman, serta memudahkan manajemen rekap pesanan dan pendapatan harian kasir.
- **Target Pasar:** Penikmat kopi urban, pekerja kreatif, komunitas lokal, dan pengunjung yang ingin memesan tempat serta minuman terlebih dahulu untuk menghindari antrean.
- **Kebutuhan / Alur Utama:** Menampilkan menu kafe lengkap (Espresso Based, Manual Brew, Non-Kopi, Makanan Ringan), sistem reservasi meja (Indoor/Outdoor/VIP) dengan pre-order kopi & unduh bukti reservasi, serta dashboard kasir & rekap pendapatan kedai harian.
- **Nuansa & Warna:** Hangat, estetik, dan modern minimalis dengan dominasi warna cokelat tua, krem susu, serta hitam elegan.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Kopi Titik Temu** dengan palet **Sunset Energetic** (`sunset` — Primary `#EA580C`, Secondary `#F59E0B`) dan nuansa *Hangat, estetik, dan modern minimalis dengan dominasi warna cokelat tua, krem susu, serta hitam elegan.*.
- **Target Audiens:** Penikmat kopi urban, pekerja kreatif, komunitas lokal, dan pengunjung yang ingin memesan tempat serta minuman terlebih dahulu untuk menghindari antrean..
- **Keputusan Terakhir:** Design system "warm editorial" (#18181B) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (64 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk Kopi Titik Temu.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
