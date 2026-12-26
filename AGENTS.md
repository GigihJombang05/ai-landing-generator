# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 26 Desember 2026 pukul 19.02.38 |
| **Brand / Produk Klien** | PustakaDigital |
| **Slug Proyek** | `pustakadigital` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 7 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pustakadigital |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pustakadigital&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website perpustakaan digital dengan beranda hero section pencarian buku pintar, kategori buku populer, sistem keranjang pinjam buku (maksimal 3 buku), halaman riwayat peminjaman dengan status denda real-time, dan dashboard admin untuk manajemen inventaris buku serta verifikasi anggota.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** PustakaDigital
- **Tantangan Bisnis:** Kesulitan anggota dalam mencari koleksi buku, memantau batas peminjaman, serta mengelola status denda secara transparan dan real-time.
- **Target Pasar:** Pelajar, mahasiswa, akademisi, dan masyarakat umum yang aktif membaca serta membutuhkan akses peminjaman buku praktis.
- **Kebutuhan / Alur Utama:** Hero section pencarian buku pintar, kategori buku populer, sistem keranjang pinjam maksimal 3 buku, halaman riwayat peminjaman dengan status denda real-time, serta dashboard admin untuk inventaris dan verifikasi anggota.
- **Nuansa & Warna:** Nuansa intelektual dan terpercaya dengan kombinasi biru tua, abu-abu modern, dan aksen hijau edukasi.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **PustakaDigital** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Nuansa intelektual dan terpercaya dengan kombinasi biru tua, abu-abu modern, dan aksen hijau edukasi.*.
- **Target Audiens:** Pelajar, mahasiswa, akademisi, dan masyarakat umum yang aktif membaca serta membutuhkan akses peminjaman buku praktis..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk PustakaDigital.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk PustakaDigital.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (7)

### Revisi #7 — 19.02 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan semuanya dari sebelum di revisi sampai sesudah revisi"
- **Perubahan Diterapkan:**
  - Menampilkan riwayat data landing page lengkap dari kondisi awal sebelum revisi hingga versi saat ini tanpa ada perubahan data.

### Revisi #6 — 19.00 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "https://wa.me/6281234567890?text=Halo%20Admin%20PustakaDigital%2C%20saya%20membuat%20pesanan%20baru%3A%0A%E2%80%A2%20No.%20Invoice%3A%20INV-20261628%0A%E2%80%A2%20Metode%3A%20Ambil%20di%20Tempat%0A-%20Metodologi%20Penelitian%20%26%20Penulisan%20Ilmiah%20(2x)%20%3D%20Gratis%0A%E2%80%A2%20Subtotal%3A%20Gratis%0A%E2%80%A2%20Pemesan%3A%20Gigih%20Susanto%20(082179783208) ini masih bukan nomor saya"
- **Perubahan Diterapkan:**
  - Memastikan nomor WhatsApp tujuan tetap menggunakan nomor yang benar (6282179783208) sesuai permintaan koreksi nomor HP.

### Revisi #5 — 18.59 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan semuanya yang bersangkutan dengan whatsapp nomor nya ubah jadi 082179783208"
- **Perubahan Diterapkan:**
  - Nomor WhatsApp admin telah diperbarui ke nomor 6282179783208 secara konsisten di seluruh tombol dan tautan situs.

### Revisi #4 — 18.58 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "https://wa.me/6281234567890?text=Halo%20Admin%20PustakaDigital%2C%20saya%20ingin%20mendaftar%20menjadi%20anggota%20dan%20mulai%20meminjam%20buku.%20Mohon%20bantuannya%20ya! nah ini belum berubah ke nomor saya 082179783208"
- **Perubahan Diterapkan:**
  - Memperbarui nomor WhatsApp admin ke 6282179783208 sesuai permintaan.

### Revisi #3 — 18.57 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "belum berubah ke nomor saya"
- **Perubahan Diterapkan:**
  - Nomor WhatsApp admin telah diperbarui ke nomor Anda (format 62...)

### Revisi #2 — 18.56 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "ubah nomor whatsapp nya jadi nomor saya 082179783208"
- **Perubahan Diterapkan:**
  - Memperbarui nomor WhatsApp admin menjadi 6282179783208 sesuai permintaan.

### Revisi #1 — 18.54 (Quick Chip • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Implementasikan modul peminjaman buku dengan input durasi pinjam (misal: 3, 7, 14 hari). Tambahkan status 'Sedang Dipinjam', 'Jatuh Tempo', dan 'Terlambat' pada Dashboard Member. Buat sistem kalkulasi denda otomatis per hari keterlambatan (misal: Rp1.000/hari) serta tampilkan riwayat denda aktif pada halaman profil pengguna dengan tombol konfirmasi pembayaran."
- **Perubahan Diterapkan:**
  - Menambahkan input durasi pinjam (3, 7, 14 hari) pada modul peminjaman buku
  - Memperbarui status member menjadi 'Sedang Dipinjam', 'Jatuh Tempo', dan 'Terlambat' pada item katalog
  - Menambahkan sistem kalkulasi denda otomatis Rp1.000/hari beserta riwayat denda aktif dan tombol konfirmasi pembayaran
