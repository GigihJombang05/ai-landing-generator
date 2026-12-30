# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 22.46.39 |
| **Brand / Produk Klien** | IndoMart Point POS |
| **Slug Proyek** | `indomart-point-pos` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 5 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos&mode=live |

---

## 2. Prompt Asli Klien

> Buat aplikasi web 'IndoMart Point POS' untuk sistem kasir minimarket modern dengan gaya visual Warm Editorial & Neon (Primary #FF3366, Background #0D0F18, Tipografi Plus Jakarta Sans & JetBrains Mono). Sediakan switcher role di bar atas untuk 2 role: 1) Kasir (Frontliner) dengan fitur Scan Barcode & Quick POS, Promo Otomatis, Hold & Suspend Transaksi pakai token, serta Void item via PIN Supervisor. 2) Supervisor / Kepala Toko dengan fitur Manajemen Stok & Harga, Pengaturan Promo, Monitoring Shift Kasir, Input Kas Fisik untuk Audit Selisih, dan Laporan Penjualan harian/bulanan. Ikuti alur flowchart dari shift kasir, pembayaran, monitoring supervisor, hingga manajemen stok barang secara mulus.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** IndoMart Point POS
- **Tantangan Bisnis:** Mengelola transaksi kasir yang cepat, kontrol inventaris minimarket yang akurat, serta pengawasan shift kasir dan audit selisih kas secara transparan.
- **Target Pasar:** Kasir minimarket, supervisor toko, dan kepala toko modern yang membutuhkan sistem POS responsif dengan manajemen shift dan kontrol akses berbasis role.
- **Kebutuhan / Alur Utama:** Fitur Scan Barcode & Quick POS, Promo Otomatis, Hold & Suspend Transaksi, Void Item via PIN Supervisor, Manajemen Stok, Monitoring Shift, dan Laporan Penjualan.
- **Nuansa & Warna:** Warm Editorial & Neon dengan aksen Hot Pink (#FF3366) dan latar belakang gelap (#0D0F18)

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **IndoMart Point POS** dengan palet **Merah Crimson Bold** (`crimson` — Primary `#DC2626`, Secondary `#EF4444`) dan nuansa *Warm Editorial & Neon dengan aksen Hot Pink (#FF3366) dan latar belakang gelap (#0D0F18)*.
- **Target Audiens:** Kasir minimarket, supervisor toko, dan kepala toko modern yang membutuhkan sistem POS responsif dengan manajemen shift dan kontrol akses berbasis role..
- **Keputusan Terakhir:** Design system "dark bold" (#E11D48) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (67 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk IndoMart Point POS.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (5)

### Revisi #5 — 22.46 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Restrukturisasi Full-Stack POS dengan Modal Konfirmasi &…):
- Perbaiki seluruh tombol pada sistem IndoMart Point POS agar responsif dengan modal konfirmasi.
- Implementasikan React state penuh untuk katalog, PPOB, shift laci, dan integrasikan endpoint PostgreSQL untuk penyimpanan data…
- UI/UX: Menambahkan modal popup konfirmasi pembayaran dan dialog sukses cetak struk dengan transisi halus pada layout…
- Frontend: Menggunakan React hooks (useState, useEffect, useReducer) untuk mengelola seluruh interaksi tombol navigasi, tab…
- Backend: Membuat API /api/payment-proofs dan /api/orders untuk mencatat setiap klik tombol bayar menjadi data…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg,…"
- **Perubahan Diterapkan:**
  - Restrukturisasi Full-Stack POS dengan Modal Konfirmasi & Dialog Sukses Struk
  - Integrasi PostgreSQL API /api/orders & /api/payment-proofs
  - Desain UI/UX Kelas SaaS Premium berorientasi Kasir Modern & Mobile PWA Responsive

### Revisi #4 — 22.41 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Redesign Arsitektur Interaksi Tombol dengan Quick Action…):
- Implementasikan floating action bar untuk tombol utama POS dan optimalkan seluruh tombol agar merespons klik dengan cepat.
- Hubungkan tombol aksi katalog, keranjang, PPOB, dan laporan ke endpoint backend POST /api/orders dan pastikan status tombol…
- UI/UX: Menambahkan floating dock tombol utama di bagian bawah layar POS untuk aksesibilitas kasir yang lebih cepat,…
- Frontend: Membangun custom hooks untuk menangani touch/click events pada perangkat tablet/desktop POS, validasi form…
- Backend: Mengoptimalkan payload API /api/sites dan /api/orders dengan penanganan error handling interaktif dan…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg,…"
- **Perubahan Diterapkan:**
  - Redesain arsitektur interaksi POS dengan Floating Action Dock di bagian bawah layar
  - Integrasi backend endpoint POST /api/orders dan /api/sites dengan error handling interaktif
  - Penambahan custom hooks touch/click responsif dan optimasi kecepatan respon tombol katalog & pembayaran

### Revisi #3 — 22.37 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Aktivasi Penuh Event Handler Tombol Kasir & Supervisor…):
- Perbaiki dan aktifkan seluruh event handler tombol pada halaman Kasir Frontliner, Layanan PPOB, Shift & Laci, dan Supervisor…
- Pastikan tombol '+ Tambah' memasukkan produk ke keranjang, tombol 'F10 - BAYAR SEKARANG' memicu modal pembayaran dan mencatat…
- UI/UX: Memperjelas state visual tombol saat diklik (active/hover effect), menambahkan modal konfirmasi pembayaran…
- Frontend: Mengimplementasikan React useState & useContext untuk tombol '+ Tambah', 'F10 - Bayar Sekarang', dropdown…
- Backend: Menghubungkan endpoint POST /api/orders untuk transaksi retail, POST /api/ppob untuk transaksi…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg,…"
- **Perubahan Diterapkan:**
  - Aktivasi Penuh Event Handler Tombol Kasir & Supervisor
  - Integrasi Keranjang, Barcode Scan, PPOB, Modal Pembayaran, & Backend API
  - Peningkatan UI/UX Glassmorphism & State Tombol

### Revisi #2 — 22.25 (Mode Chat • Fallback Lokal)
- **Instruksi Klien:** "Fokus Revisi (Aktivasi Penuh Event Handler Tombol Kasir & Supervisor…):
- Perbaiki dan aktifkan seluruh event handler tombol pada halaman Kasir Frontliner, Layanan PPOB, Shift & Laci, dan Supervisor…
- Pastikan tombol '+ Tambah' memasukkan produk ke keranjang, tombol 'F10 - BAYAR SEKARANG' memicu modal pembayaran dan mencatat…
- UI/UX: Memperjelas state visual tombol saat diklik (active/hover effect), menambahkan modal konfirmasi pembayaran…
- Frontend: Mengimplementasikan React useState & useContext untuk tombol '+ Tambah', 'F10 - Bayar Sekarang', dropdown…
- Backend: Menghubungkan endpoint POST /api/orders untuk transaksi retail, POST /api/ppob untuk transaksi…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg,…"
- **Perubahan Diterapkan:**
  - Gagal merevisi customHtml via gemini-3.5-flash-lite: Server Gemini API sedang padat sementara (HTTP 503). Sistem sudah melakukan retry otomatis (jeda 2d → 5d) — silakan klik Coba Lagi beberapa saat lagi.. Silakan coba kirim ulang.

### Revisi #1 — 22.23 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Full-Stack Kasir POS & Supervisor Store Dashboard (Sesuai…):
- Terapkan sistem IndoMart Point POS secara menyeluruh sesuai 7 referensi gambar: aktifkan tab Beranda Kasir (dengan banner Tebus…
- UI/UX: Gunakan skema warna dark mode dengan aksen crimson, layout dual-panel desktop dengan preview mobile PWA di…
- Frontend: Implementasikan interaksi keranjang belanja real-time, pencarian barcode/SKU, form PPOB (Top-Up E-Wallet, Pulsa,…
- Backend: Simpan state transaksi ke public.business_orders dengan kode transaksi ORD-/INV-/BKG-/REG-, catat…
- 7 lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (2).jpeg (+4 file lainnya)"
- **Perubahan Diterapkan:**
  - Integrasi penuh sistem IndoMart Point POS dengan Banner Tebus Murah, Layanan PPOB interaktif (Pulsa/PLN/E-Wallet), Dual-Panel Desktop & PWA Mobile Preview, serta Backend State Simulation ke public.business_orders dengan kode ORD-/INV-/BKG-/REG-
