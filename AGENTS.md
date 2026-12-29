# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 20.37.15 |
| **Brand / Produk Klien** | TerasPOS Resto & Kitchen |
| **Slug Proyek** | `teraspos-resto-kitchen` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=teraspos-resto-kitchen |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=teraspos-resto-kitchen&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan saya aplikasi vos atau kasir yang metodenya adalah Customer datang kemudian dia memesan banyak menu kemudian diselamatkan banyak menu akan memilih meja Kemudian kami memilih meja dia akan memilih pembayarannya menggunakan tunai kemudian transfer atau juris yang tunai nanti membutuhkan juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10.000 Rp20.000 Rp20.000 Rp100.000 dengan adik model pembelajaran Kemudian pada saat saya pencet ee selesai atau check out maka akan masuk ke proses cetak printer thermal atau dan sekaligus masuk ke dashboard-nya saya untuk bisa itu akan mulai mengolah misalnya 10 invoice eee masing-masing voice lelenya itu ada tiga tujuh enam satu per info lebih beda-beda dan di dashboard-nya di-shot itu tidak langsung muncul otomatis untuk memisah dan mereka eee 10 itu sebenarnya butuh menggoreng lele berapa membuat SK berapa dan sebelumnya proses produksi menjadi lebih kecil karena tidak perlu memproduksi atau memproduksi Nah karena sudah per info seperti tadi eee Sehingga nantinya Setelah semua selesai maka dan saya akan memisah sesuai dengan invoice untuk diberikan ke media masing-masing seperti itu poes plus manajemen ee dapur dan juga layanan finansial rekab

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** TerasPOS Resto & Kitchen
- **Tantangan Bisnis:** Restoran sering kewalahan mengelola pesanan dine-in manual, menghitung kembalian tunai/non-tunai, serta menyinkronkan antrean cetak struk thermal dengan rekapitulasi produksi dapur per meja secara akurat.
- **Target Pasar:** Pemilik restoran, kafe, dan pemilik usaha kuliner F&B yang membutuhkan sistem POS terintegrasi manajemen dapur dan rekap keuangan otomatis.
- **Kebutuhan / Alur Utama:** Sistem POS kasir, pemilihan meja & multi-menu dine-in, kalkulator uang pas/pecahan tunai & transfer, cetak struk printer thermal, serta dashboard manajemen dapur untuk rekap produksi pesanan per invoice.
- **Nuansa & Warna:** Modern, cepat, dan profesional dengan dominasi warna hijau toska operasional dan abu-abu gelap untuk kejelasan visual kasir.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **TerasPOS Resto & Kitchen** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Modern, cepat, dan profesional dengan dominasi warna hijau toska operasional dan abu-abu gelap untuk kejelasan visual kasir.*.
- **Target Audiens:** Pemilik restoran, kafe, dan pemilik usaha kuliner F&B yang membutuhkan sistem POS terintegrasi manajemen dapur dan rekap keuangan otomatis..
- **Keputusan Terakhir:** Design system "emerald prestige" (#0F766E) & 9 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Konten asli & 9 section interaktif berhasil dirakit untuk TerasPOS Resto & Kitchen.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
