# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 12.44.32 |
| **Brand / Produk Klien** | KasirKilat Pro |
| **Slug Proyek** | `kasirkilat-pro` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 2 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirkilat-pro |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirkilat-pro&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan saya aplikasi vos atau kasir yang metodenya adalah Customer datang kemudian dia memesan banyak menu kemudian diselamatkan banyak menu akan memilih meja Kemudian kami memilih meja dia akan memilih pembayarannya menggunakan tunai kemudian transfer atau juris yang tunai nanti membutuhkan juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10.000 Rp20.000 Rp20.000 Rp100.000 dengan adik model pembelajaran Kemudian pada saat saya pencet ee selesai atau check out maka akan masuk ke proses cetak printer thermal atau dan sekaligus masuk ke dashboard-nya saya untuk bisa itu akan mulai mengolah misalnya 10 invoice eee masing-masing voice lelenya itu ada tiga tujuh enam satu per info lebih beda-beda dan di dashboard-nya di-shot itu tidak langsung muncul otomatis untuk memisah dan mereka eee 10 itu sebenarnya butuh menggoreng lele berapa membuat SK berapa dan sebelumnya proses produksi menjadi lebih kecil karena tidak perlu memproduksi atau memproduksi Nah karena sudah per info seperti tadi eee Sehingga nantinya Setelah semua selesai maka dan saya akan memisah sesuai dengan invoice untuk diberikan ke media masing-masing seperti itu poes plus manajemen ee dapur dan juga layanan finansial rekab

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** KasirKilat Pro
- **Tantangan Bisnis:** Pencatatan penjualan dan stok barang masih manual sehingga rawan selisih serta sulit memantau omzet harian.
- **Target Pasar:** Memisah dan mereka eee 10 itu sebenarnya
- **Kebutuhan / Alur Utama:** Juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10
- **Nuansa & Warna:** Rose Pearl Aesthetic — Elegan, Lembut & Premium Beauty

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **KasirKilat Pro** dengan palet **Rose Pearl Aesthetic** (`rose` — Primary `#BE3E6A`, Secondary `#E07A9A`) dan nuansa *Rose Pearl Aesthetic — Elegan, Lembut & Premium Beauty*.
- **Target Audiens:** Memisah dan mereka eee 10 itu sebenarnya.
- **Keputusan Terakhir:** Palet "Rose Pearl Aesthetic" dan tone "Praktis, Akurat & Siap Skala Bisnis" ditetapkan sesuai industri KasirKilat Pro.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** 5 blok komponen responsif (Desktop & Mobile) berhasil dirakit spesifik untuk KasirKilat Pro.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (2)

### Revisi #2 — 12.44 (Mode Chat • Mode Lokal)
- **Instruksi Klien:** "Tambahkan promo diskon 20%, tampilkan section FAQ, tampilkan section Tentang Kami, dan ganti tombol WA jadi Pesan & Konsultasi via WA"
- **Perubahan Diterapkan:**
  - Banner Promo aktif: "DISKON 20% — Penawaran Terbatas: Dapatkan diskon 20% khusus pemesanan di KasirKilat Pro minggu ini!"
  - Tombol CTA: "Coba Demo via WhatsApp" → "Pesan & Konsultasi via WA"
  - Konten Tentang Kami (About) diperbarui

### Revisi #1 — 12.42 (Mode Chat • Mode Lokal)
- **Instruksi Klien:** "Tambahkan paket bundling best seller hemat di katalog menu/produk dan tambahkan promo gratis ongkir"
- **Perubahan Diterapkan:**
  - Banner Promo aktif: "GRATIS ONGKIR — Promo Spesial KasirKilat Pro: Nikmati Gratis Ongkir tanpa minimal order khusus minggu ini!"
  - 1 item/paket baru ditambahkan (Bundling Best Seller Hemat Di Katalog Menu/produk)
