# PRD.md — Spesifikasi Hasil Akhir Produk (KasirKilat Pro)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | KasirKilat Pro |
| **Kategori Industri** | POS & Kitchen Display System |
| **Tagline** | Sistem Kasir Pintar & Dapur Terintegrasi untuk Restoran Modern |
| **Slug URL** | `kasirkilat-pro` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 22.41.50 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirkilat-pro |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirkilat-pro&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi POS Restoran dan KDS berteknologi tinggi dengan tema Dark Mode profesional dan aksen Amber. Sediakan grid menu interaktif dengan filter kategori, keranjang belanja dinamis ber-catatan, pemilihan nomor meja, modal pembayaran (Tunai dengan tombol cepat Uang Pas, 10rb, 20rb, 50rb, 100rb plus kalkulator kembalian otomatis, Transfer, QRIS), serta cetak struk thermal otomatis. Integrasikan dengan Dashboard KDS yang memiliki fitur Rekap Produksi Otomatis (Batch Summary total item antre) dan manajemen status pesanan (Antre, Dimasak, Siap Antar, Selesai). Lengkapi dengan halaman Rekap Finansial harian/bulanan berdasarkan metode pembayaran.

Rencana Teknis 3 Lapis:
- UI/UX: UI/UX: Layout 2 kolom (Grid menu kiri, keranjang dinamis & pembayaran kanan). Hero section POS full-screen tanpa scroll. Palet warna: Dark Slate (#0F172A), Accent Amber/Orange (#F59E0B) untuk tombol aksi cepat, Success Green (#10B981). Tipografi: Inter (sans-serif modern). Section: POS Utama, Grid KDS Dapur, Laporan Keuangan. Responsif penuh untuk Tablet Kasir & TV Layar Dapur.
- Frontend: Frontend: Keranjang belanja dinamis dengan state management (React Context/Zustand), kalkulator kembalian instan dengan tombol nominal cepat, modal cetak struk thermal CSS (@media print), dan tab status KDS (Antre -> Dimasak -> Siap Antar -> Selesai).
- Backend: Backend: PostgreSQL tables: public.sites, public.pos_orders (invoice unik, table_id, payment_method, status), public.order_items (item_id, qty, notes), public.kitchen_batch_summary. Endpoints: POST /api/orders, GET /api/orders/active, PATCH /api/orders/:id/status, GET /api/financial/summary. Prefix transaksi: INV-.

Permintaan Asli Klien: Buatkan aplikasi **POS (Point of Sale) / Kasir Restoran** yang terintegrasi dengan **Manajemen Dapur (Kitchen Display System / KDS)** dan **Rekap Finansial**.

### 1. Alur Pemesanan & Kasir (Front of House):
- Customer datang dan memesan banyak menu sekaligus (keranjang pesanan dinamis dengan jumlah/qty dan catatan per item).
- Setelah memilih menu, kasir memilih **nomor meja** tujuan.
- Pilih **metode pembayaran**:
  - **Tunai (Cash)**: sediakan tombol nominal cepat (**Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000**) plus input nominal manual dan perhitungan **kembalian otomatis**.
  - **Transfer Bank**.
  - **QRIS**.
- Saat tombol **Selesai / Checkout** ditekan:
  - Otomatis memicu tampilan **struk siap cetak untuk printer thermal** (58mm/80mm).
  - Pesanan langsung tersimpan sebagai **invoice unik** dan otomatis terkirim ke **Dashboard Dapur**.

### 2. Dashboard Dapur & Rekap Produksi Massal (KDS):
- Dapur menerima daftar seluruh invoice aktif (misalnya 10 invoice berbeda dengan jumlah pesanan lele masing-masing: 3, 7, 6, 1, dst.).
- Sediakan fitur **Rekap Produksi Otomatis (Batch Summary)**: sistem menjumlahkan otomatis total bahan/menu yang harus dimasak sekaligus dari seluruh invoice yang sedang antre (contoh: total berapa ekor lele yang harus digoreng, total berapa gelas es teh yang harus dibuat, dll.).
- Tujuannya agar proses produksi dapur jauh lebih cepat dan efisien (masak sekali untuk banyak pesanan), lalu setelah matang kasir/waiter tinggal **memisahkan kembali sesuai masing-masing invoice** untuk diantar ke **nomor meja** yang tepat.
- Sertakan tombol status per invoice (Antre → Dimasak → Siap Antar → Selesai).

### 3. Rekap Finansial:
- Ringkasan omzet harian/bulanan otomatis.
- Pemisahan total pemasukan berdasarkan metode pembayaran (**Tunai, Transfer, QRIS**).
- Riwayat invoice lengkap beserta jumlah menu terjual dan menu paling laris.
- **Masalah / Tantangan yang Diselesaikan:** Pencatatan penjualan dan stok barang masih manual sehingga rawan selisih serta sulit memantau omzet harian.
- **Target Pasar Utama:** Tombol aksi cepat
- **Tujuan & Konversi Utama:** Rekap Produksi Otomatis (Batch Summary total item antre) dan manajemen status pesanan (Antre

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Obsidian Gold Luxury (`obsidian`) — Mewah, Gelap & Eksekutif
  - Primary: `#D9A441` | Secondary: `#F5D07E` | Accent: `#38BDF8`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Akurat
- **Hero Badge:** Sistem Kasir & KDS Real-Time
- **Hero Headline:** Operasional Restoran Tanpa Hambatan dari Kasir hingga Dapur
- **Hero Subheadline:** Kelola pesanan meja, rekap produksi dapur massal, dan laporan omzet harian secara otomatis dalam satu layar.
- **Metrik Social Proof:** **99.8%** (Akurasi Pencatatan Stok) • **3 Detik** (Proses Cetak Struk) • **Otomatis** (Rekap Laporan Harian)
- **CTA WhatsApp Aktif:** `Buka Kasir POS` → `https://wa.me/6281234567890?text=Halo%20KasirKilat%20Pro%2C%20saya%20tertarik%20dengan%20rekap%20produksi%20otomatis%20(batch%20summary%20total%20item%20antre)%20dan%20manajemen%20status%20pesanan%20(antre.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pilih Paket Sistem & Perangkat KasirKilat Pro
- **Deskripsi Modul:** Susun paket aplikasi kasir, perangkat printer, dan pelatihan tim sesuai skala usaha Anda.

### Langkah Alur Transaksi End-to-End
1. Pilih Paket Aplikasi / Hardware
2. Cek Estimasi Biaya di Keranjang
3. Isi Nama Usaha & Jumlah Cabang
4. Checkout & Jadwalkan Aktivasi via WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Paket Lele Goreng Kremes** | Makanan Utama | Rp 25.000 / porsi | Tersedia |
| 2 | **Ayam Bakar Madu Spesial** | Makanan Utama | Rp 32.000 / porsi | Tersedia |
| 3 | **Es Teh Manis Jumbo** | Minuman | Rp 6.000 / gelas | Tersedia |
| 4 | **Jus Alpukat Kerok** | Minuman | Rp 18.000 / gelas | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang KasirKilat Pro)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Rekap Produksi Otomatis (Batch Summary total item an** (Prioritas Utama) — Dirancang khusus di KasirKilat Pro untuk mendukung rekap produksi otomatis (batch summary total item antre) secara cepat, rapi, dan nyaman bagi tombol aksi cepat.
2. **Manajemen status pesanan (Antre** (Siap Pakai) — Dirancang khusus di KasirKilat Pro untuk mendukung manajemen status pesanan (antre secara cepat, rapi, dan nyaman bagi tombol aksi cepat.
3. **Kasir Cepat & Cetak Struk Instan** (3 Detik/Transaksi) — Antarmuka kasir ringan untuk melayani banyak transaksi harian tanpa antrean panjang.
4. **Kontrol Stok Real-Time Anti Selisih** (Zero Selisih) — Peringatan stok menipis otomatis dan riwayat keluar-masuk barang yang transparan.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **dark bold**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor Meja (`table_id`, `select`, wajib), Metode Pembayaran (`payment_method`, `select`, wajib), Uang Diterima (Tunai) (`cash_tendered`, `number`)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
