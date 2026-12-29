# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 13.17.01 |
| **Brand / Produk Klien** | DapurPOS Pro |
| **Slug Proyek** | `dapurpos-pro` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapurpos-pro |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapurpos-pro&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web POS dan Kitchen Display System (KDS) responsif dengan fitur: 1. Halaman Kasir (POS): Pemilihan menu makanan/minuman, pemilihan nomor meja interaktif, metode pembayaran (Tunai, Transfer, QRIS). Untuk metode Tunai, sediakan tombol nominal uang cepat (Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000) dan kalkulator kembalian. 2. Tombol Checkout yang otomatis memicu print struk thermal via browser/printer dan mengirim data ke Dashboard Dapur. 3. Dashboard Dapur/Produksi: Mengagregasi seluruh item dari multiple invoice (contoh: total lele, total es teh) untuk efisiensi produksi masal, lalu memisahkannya kembali per invoice saat pesanan siap disajikan ke meja.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** DapurPOS Pro
- **Tantangan Bisnis:** Restoran dan kafe sering mengalami lambatnya alur komunikasi antara kasir dan dapur yang menyebabkan kesalahan pesanan dan penumpukan antrean saat jam sibuk.
- **Target Pasar:** Pemilik restoran, kafe, kedai kopi, dan pemilik usaha kuliner F&B yang membutuhkan sistem POS dan KDS yang efisien
- **Kebutuhan / Alur Utama:** Halaman POS interaktif, pemilihan nomor meja, metode pembayaran tunai/non-tunai dengan kalkulator kembalian, print struk thermal otomatis, dan Dashboard Dapur (KDS) agregasi item untuk efisiensi produksi masal
- **Nuansa & Warna:** Modern, profesional, dan bersih dengan dominasi warna biru laut dan aksen hijau untuk efisiensi operasional

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **DapurPOS Pro** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Modern, profesional, dan bersih dengan dominasi warna biru laut dan aksen hijau untuk efisiensi operasional*.
- **Target Audiens:** Pemilik restoran, kafe, kedai kopi, dan pemilik usaha kuliner F&B yang membutuhkan sistem POS dan KDS yang efisien.
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk DapurPOS Pro.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk DapurPOS Pro.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
