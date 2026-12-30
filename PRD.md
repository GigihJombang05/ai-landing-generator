# PRD.md — Spesifikasi Hasil Akhir Produk (IndoMart Point POS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | IndoMart Point POS |
| **Kategori Industri** | Sistem Kasir & Retail Minimarket |
| **Tagline** | Revolusi Kasir Cerdas & Manajemen Inventaris Minimarket Tanpa Hambatan |
| **Slug URL** | `indomart-point-pos` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 5 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 22.46.41 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buat aplikasi web 'IndoMart Point POS' untuk sistem kasir minimarket modern dengan gaya visual Warm Editorial & Neon (Primary #FF3366, Background #0D0F18, Tipografi Plus Jakarta Sans & JetBrains Mono). Sediakan switcher role di bar atas untuk 2 role: 1) Kasir (Frontliner) dengan fitur Scan Barcode & Quick POS, Promo Otomatis, Hold & Suspend Transaksi pakai token, serta Void item via PIN Supervisor. 2) Supervisor / Kepala Toko dengan fitur Manajemen Stok & Harga, Pengaturan Promo, Monitoring Shift Kasir, Input Kas Fisik untuk Audit Selisih, dan Laporan Penjualan harian/bulanan. Ikuti alur flowchart dari shift kasir, pembayaran, monitoring supervisor, hingga manajemen stok barang secara mulus.
- **Masalah / Tantangan yang Diselesaikan:** Mengelola transaksi kasir yang cepat, kontrol inventaris minimarket yang akurat, serta pengawasan shift kasir dan audit selisih kas secara transparan.
- **Target Pasar Utama:** Kasir minimarket, supervisor toko, dan kepala toko modern yang membutuhkan sistem POS responsif dengan manajemen shift dan kontrol akses berbasis role.
- **Tujuan & Konversi Utama:** Fitur Scan Barcode & Quick POS, Promo Otomatis, Hold & Suspend Transaksi, Void Item via PIN Supervisor, Manajemen Stok, Monitoring Shift, dan Laporan Penjualan.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Merah Crimson Bold (`crimson`) — Berani, Energik & Penuh Semangat
  - Primary: `#DC2626` | Secondary: `#EF4444` | Accent: `#F59E0B`
- **Gaya Tata Letak & Tone:** `standard` — Modern, Cepat, Efisien, dan Futuristik
- **Hero Badge:** Sistem POS Minimarket Generasi Terbaru
- **Hero Headline:** Kecepatan Kasir Maksimal, Kontrol Stok Tanpa Celah.
- **Hero Subheadline:** Optimalkan transaksi harian, audit shift transparan, dan kelola inventaris minimarket Anda dalam satu platform berkinerja tinggi.
- **Metrik Social Proof:** **100%** (Produk Berkualitas) • **Same Day** (Proses Kirim Cepat) • **4.9/5** (Ulasan Pembeli)
- **CTA WhatsApp Aktif:** `Buka Terminal POS` → `https://wa.me/6281234567890?text=Halo%20IndoMart%20Point%20POS%2C%20saya%20tertarik%20dengan%20fitur%20scan%20barcode%20%26%20quick%20pos%2C%20promo%20otomatis%2C%20hold%20%26%20suspend%20transaksi%2C%20void%20item%20via%20pin%20supervisor%2C%20manajemen%20stok%2C%20monitoring%20shift%2C%20dan%20laporan%20penjualan.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Katalog Produk & Keranjang Belanja IndoMart Point POS
- **Deskripsi Modul:** Pilih produk berkualitas, tambahkan ke keranjang, dan selesaikan pesanan dengan pengiriman cepat atau ambil di toko.

### Langkah Alur Transaksi End-to-End
1. Pilih Produk & Varian di Katalog
2. Tambahkan ke Keranjang Belanja
3. Pilih Ambil di Toko atau Pengiriman
4. Checkout & Konfirmasi Invoice via WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Minyak Goreng Premium 2L** | Sembako | Rp 38.500 / pouch | Tersedia |
| 2 | **Beras Setra Ramos 5kg** | Sembako | Rp 64.000 / sak | Tersedia |
| 3 | **Mie Instan Goreng Special** | Makanan Ringan | Rp 3.100 / bungkus | Tersedia |
| 4 | **Susu UHT Cokelat 1L** | Minuman | Rp 18.500 / kotak | Tersedia |
| 5 | **Air Mineral 600ml** | Minuman | Rp 3.500 / botol | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang IndoMart Point POS)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Scan Barcode & Quick POS** (Prioritas Utama) — Dirancang khusus di IndoMart Point POS untuk mendukung scan barcode & quick pos secara cepat, rapi, dan nyaman bagi kasir minimarket.
2. **Promo Otomatis** (Siap Pakai) — Dirancang khusus di IndoMart Point POS untuk mendukung promo otomatis secara cepat, rapi, dan nyaman bagi kasir minimarket.
3. **Kurasi Produk Terpilih** (Quality Check) — Setiap produk melalui pengecekan kualitas terlebih dahulu sebelum dikirim ke pelanggan.
4. **Checkout Keranjang Cepat** (Praktis) — Susun pesanan dalam sekali klik dan langsung terima invoice beserta konfirmasi WhatsApp.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[22.46]** "Fokus Revisi (Restrukturisasi Full-Stack POS dengan Modal Konfirmasi &…):
- Perbaiki seluruh tombol pada sistem IndoMart Point POS agar responsif dengan modal konfirmasi.
- Implementasikan React state penuh untuk katalog, PPOB, shift laci, dan integrasikan endpoint PostgreSQL untuk penyimpanan data…
- UI/UX: Menambahkan modal popup konfirmasi pembayaran dan dialog sukses cetak struk dengan transisi halus pada layout…
- Frontend: Menggunakan React hooks (useState, useEffect, useReducer) untuk mengelola seluruh interaksi tombol navigasi, tab…
- Backend: Membuat API /api/payment-proofs dan /api/orders untuk mencatat setiap klik tombol bayar menjadi data…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg,…" → Restrukturisasi Full-Stack POS dengan Modal Konfirmasi & Dialog Sukses Struk; Integrasi PostgreSQL API /api/orders & /api/payment-proofs; Desain UI/UX Kelas SaaS Premium berorientasi Kasir Modern & Mobile PWA Responsive
2. **[22.41]** "Fokus Revisi (Redesign Arsitektur Interaksi Tombol dengan Quick Action…):
- Implementasikan floating action bar untuk tombol utama POS dan optimalkan seluruh tombol agar merespons klik dengan cepat.
- Hubungkan tombol aksi katalog, keranjang, PPOB, dan laporan ke endpoint backend POST /api/orders dan pastikan status tombol…
- UI/UX: Menambahkan floating dock tombol utama di bagian bawah layar POS untuk aksesibilitas kasir yang lebih cepat,…
- Frontend: Membangun custom hooks untuk menangani touch/click events pada perangkat tablet/desktop POS, validasi form…
- Backend: Mengoptimalkan payload API /api/sites dan /api/orders dengan penanganan error handling interaktif dan…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg,…" → Redesain arsitektur interaksi POS dengan Floating Action Dock di bagian bawah layar; Integrasi backend endpoint POST /api/orders dan /api/sites dengan error handling interaktif; Penambahan custom hooks touch/click responsif dan optimasi kecepatan respon tombol katalog & pembayaran
3. **[22.37]** "Fokus Revisi (Aktivasi Penuh Event Handler Tombol Kasir & Supervisor…):
- Perbaiki dan aktifkan seluruh event handler tombol pada halaman Kasir Frontliner, Layanan PPOB, Shift & Laci, dan Supervisor…
- Pastikan tombol '+ Tambah' memasukkan produk ke keranjang, tombol 'F10 - BAYAR SEKARANG' memicu modal pembayaran dan mencatat…
- UI/UX: Memperjelas state visual tombol saat diklik (active/hover effect), menambahkan modal konfirmasi pembayaran…
- Frontend: Mengimplementasikan React useState & useContext untuk tombol '+ Tambah', 'F10 - Bayar Sekarang', dropdown…
- Backend: Menghubungkan endpoint POST /api/orders untuk transaksi retail, POST /api/ppob untuk transaksi…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg,…" → Aktivasi Penuh Event Handler Tombol Kasir & Supervisor; Integrasi Keranjang, Barcode Scan, PPOB, Modal Pembayaran, & Backend API; Peningkatan UI/UX Glassmorphism & State Tombol
4. **[22.25]** "Fokus Revisi (Aktivasi Penuh Event Handler Tombol Kasir & Supervisor…):
- Perbaiki dan aktifkan seluruh event handler tombol pada halaman Kasir Frontliner, Layanan PPOB, Shift & Laci, dan Supervisor…
- Pastikan tombol '+ Tambah' memasukkan produk ke keranjang, tombol 'F10 - BAYAR SEKARANG' memicu modal pembayaran dan mencatat…
- UI/UX: Memperjelas state visual tombol saat diklik (active/hover effect), menambahkan modal konfirmasi pembayaran…
- Frontend: Mengimplementasikan React useState & useContext untuk tombol '+ Tambah', 'F10 - Bayar Sekarang', dropdown…
- Backend: Menghubungkan endpoint POST /api/orders untuk transaksi retail, POST /api/ppob untuk transaksi…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg,…" → Gagal merevisi customHtml via gemini-3.5-flash-lite: Server Gemini API sedang padat sementara (HTTP 503). Sistem sudah melakukan retry otomatis (jeda 2d → 5d) — silakan klik Coba Lagi beberapa saat lagi.. Silakan coba kirim ulang.
5. **[22.23]** "Fokus Revisi (Full-Stack Kasir POS & Supervisor Store Dashboard (Sesuai…):
- Terapkan sistem IndoMart Point POS secara menyeluruh sesuai 7 referensi gambar: aktifkan tab Beranda Kasir (dengan banner Tebus…
- UI/UX: Gunakan skema warna dark mode dengan aksen crimson, layout dual-panel desktop dengan preview mobile PWA di…
- Frontend: Implementasikan interaksi keranjang belanja real-time, pencarian barcode/SKU, form PPOB (Top-Up E-Wallet, Pulsa,…
- Backend: Simpan state transaksi ke public.business_orders dengan kode transaksi ORD-/INV-/BKG-/REG-, catat…
- 7 lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2.jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (1).jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2 (2).jpeg (+4 file lainnya)" → Integrasi penuh sistem IndoMart Point POS dengan Banner Tebus Murah, Layanan PPOB interaktif (Pulsa/PLN/E-Wallet), Dual-Panel Desktop & PWA Mobile Preview, serta Backend State Simulation ke public.business_orders dengan kode ORD-/INV-/BKG-/REG-

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **dark bold**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Scan Barcode / SKU (`barcode`, `text`, wajib), Jumlah Beli (`quantity`, `number`, wajib), Metode Pembayaran (`payment_method`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
