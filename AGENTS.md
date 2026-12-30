# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 09.42.57 |
| **Brand / Produk Klien** | Dapur Manis |
| **Slug Proyek** | `dapur-manis` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapur-manis |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapur-manis&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web untuk toko kue dan roti pre-order saya bernama **Dapur Manis**.
> Fitur yang dibutuhkan:
> 1. Katalog Kue: tampilkan menu Roti Sobek, Brownies Panggang, Kue Tart Ulang Tahun, Nastar, Donat Kentang, dan Snack Box dengan filter kategori dan pencarian.
> 2. Keranjang & Pre-Order: pembeli bisa pilih beberapa kue, atur jumlah, tulis catatan (misalnya ucapan di kue tart), pilih tanggal pengambilan/pengiriman, metode bayar (Transfer/QRIS/COD), lalu unduh nota pesanan.
> 3. Daftar Pesanan & Rekap: tabel pesanan masuk yang bisa diubah statusnya (Baru → Diproses → Siap Ambil → Selesai) beserta ringkasan omzet dan kue terlaris.
> Tampilannya hangat, estetik, warna krem lembut dan cokelat karamel.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Dapur Manis
- **Tantangan Bisnis:** Kesulitan mengelola pesanan kue pre-order secara manual via chat WhatsApp, mulai dari pencatatan tanggal pengiriman, catatan khusus ucapan tart, hingga rekap omzet harian.
- **Target Pasar:** Pecinta kuliner, ibu rumah tangga, dan masyarakat urban yang membutuhkan kue dan roti segar untuk acara keluarga, ulang tahun, arisan, maupun konsumsi harian.
- **Kebutuhan / Alur Utama:** Katalog kue interaktif, sistem keranjang pre-order dengan pilihan tanggal pengiriman dan catatan khusus, metode pembayaran QRIS/Transfer/COD, serta panel rekap status pesanan untuk penjual.
- **Nuansa & Warna:** Hangat dan estetik dengan dominasi warna krem lembut serta cokelat karamel khas toko roti.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Dapur Manis** dengan palet **Sunset Energetic** (`sunset` — Primary `#EA580C`, Secondary `#F59E0B`) dan nuansa *Hangat dan estetik dengan dominasi warna krem lembut serta cokelat karamel khas toko roti.*.
- **Target Audiens:** Pecinta kuliner, ibu rumah tangga, dan masyarakat urban yang membutuhkan kue dan roti segar untuk acara keluarga, ulang tahun, arisan, maupun konsumsi harian..
- **Keputusan Terakhir:** Design system "warm editorial" (#8D5B4C) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (61 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk Dapur Manis.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
