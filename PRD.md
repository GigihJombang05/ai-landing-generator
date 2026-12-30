# PRD.md — Spesifikasi Hasil Akhir Produk (IndoMart Point POS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | IndoMart Point POS |
| **Kategori Industri** | Kasir Minimarket Enterprise & POS |
| **Tagline** | Sistem POS Kasir Cepat, Offline-First, dan Kontrol Shift Ketat Tanpa Selisih |
| **Slug URL** | `indomart-point-pos` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 4 revisi |
| **Terakhir Disinkronkan** | 31 Desember 2026 pukul 01.00.50 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buat website enterprise POS 'IndoMart Point POS' kategori Kasir Minimarket Enterprise dengan 2 role: Kasir Terminal (Fitur: Penjualan POS, Scan Barcode, Hold Transaction 5 Slot dengan token struk sementara, Kalkulator Kembalian Visual, Sinkronisasi LocalStorage offline-first) dan Supervisor & Manager (Fitur: Audit Stok Opname dengan validasi selisih, Laporan Laba Rugi, Rekonsiliasi Shift blind count, Manajemen Promo & Otorisasi PIN Void/Diskon). Gaya visual: Corporate Deep Navy (#003E7E), Electric Blue (#1D4ED8), Amber Yellow (#EAB308), Background #090d16, Surface #111827, teks putih/terang, tipografi Plus Jakarta Sans dan JetBrains Mono. Alur flowchart: Buka sesi -> Scan/Hold transaksi -> Sinkronisasi & rekonsiliasi shift -> Laporan keuangan. Jawab audit klien: konflik stok offline ditangani antrean timestamp + validasi supervisor, void/diskon wajib PIN supervisor, rekonsiliasi shift memakai blind count fisik.
- **Masalah / Tantangan yang Diselesaikan:** Mengelola transaksi kasir yang cepat secara offline-first serta meminimalkan risiko selisih stok dan kecurangan shift melalui kontrol supervisor yang ketat.
- **Target Pasar Utama:** Kasir terminal, supervisor minimarket, dan manajer operasional enterprise
- **Tujuan & Konversi Utama:** Penjualan POS scan barcode, hold transaction, sinkronisasi offline-first, audit stok opname, rekonsiliasi shift blind count, dan otorisasi PIN void/diskon

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Berteknologi Tinggi, Aman
- **Hero Badge:** Enterprise POS & Shift Audit System
- **Hero Headline:** Solusi Kasir Cepat Berbasis Offline-First dan Kontrol Supervisor Ketat
- **Hero Subheadline:** Optimalkan transaksi harian minimarket Anda dengan scan barcode instan, manajemen hold transaksi, serta rekonsiliasi shift blind count anti-selisih.
- **Metrik Social Proof:** **100%** (Produk Berkualitas) • **Same Day** (Proses Kirim Cepat) • **4.9/5** (Ulasan Pembeli)
- **CTA WhatsApp Aktif:** `Uji Coba Demo POS` → `https://wa.me/6281234567890?text=Halo%20IndoMart%20Point%20POS%2C%20saya%20tertarik%20dengan%20penjualan%20pos%20scan%20barcode%2C%20hold%20transaction%2C%20sinkronisasi%20offline-first%2C%20audit%20stok%20opname%2C%20rekonsiliasi%20shift%20blind%20count%2C%20dan%20otorisasi%20pin%20void%2Fdiskon.%20Boleh%20minta%20informasi%20lengkapnya%3F`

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
| 1 | **Scan Barcode POS Terminal** | Kasir Terminal | Rp 1.500.000 / bulan | Tersedia |
| 2 | **Offline-First Sync Engine** | Infrastruktur | Rp 750.000 / bulan | Tersedia |
| 3 | **Audit Stok Opname** | Supervisor | Rp 1.200.000 / bulan | Tersedia |
| 4 | **Rekonsiliasi Shift Blind Count** | Manajemen Keuangan | Rp 900.000 / bulan | Tersedia |
| 5 | **Otorisasi PIN Void & Diskon** | Keamanan | Rp 500.000 / bulan | Tersedia |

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
1. **Penjualan POS scan barcode** (Prioritas Utama) — Dirancang khusus di IndoMart Point POS untuk mendukung penjualan pos scan barcode secara cepat, rapi, dan nyaman bagi kasir terminal.
2. **Hold transaction** (Siap Pakai) — Dirancang khusus di IndoMart Point POS untuk mendukung hold transaction secara cepat, rapi, dan nyaman bagi kasir terminal.
3. **Kurasi Produk Terpilih** (Quality Check) — Setiap produk melalui pengecekan kualitas terlebih dahulu sebelum dikirim ke pelanggan.
4. **Checkout Keranjang Cepat** (Praktis) — Susun pesanan dalam sekali klik dan langsung terima invoice beserta konfirmasi WhatsApp.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[01.00]** "HAPUS total halaman hero/landing page ("Solusi Kasir Cepat Berbasis Offline-First" dan kartu "Terminal Shift A-01"). Saya TIDAK mau ada landing page.

Ganti seluruh isi `customHtml` dari awal `<!DOCTYPE html>` sampai `</html>` agar **langsung terbuka ke aplikasi IndoMart Point POS** (bukan landing page) dengan aturan wajib berikut:

1. **Header Sticky (Biru `#0052A5`, garis bawah Kuning `#FACC15`):**
   - Kiri: Logo kotak putih `IM`, judul `IndoMart Point POS`, badge merah `Live`, info `Shift Pagi • Kasir: Rina Wulandari`.
   - Kanan: Jam WIB real-time, `Cabang Surabaya Gubeng #042`, dan **Role Switcher** (`Kasir` / `Supervisor`).
   - Baris bawah header: Tab navigasi sesuai role aktif.
2. **Pemisahan Halaman (Tanpa Hero):**
   - Default saat dibuka langsung tampil **Halaman Kasir** → tab **`Kasir POS & Katalog`** (split-screen: kiri katalog 19 produk + scan barcode + filter kategori, kanan keranjang belanja + Member PoinKu + Hold/Resume + Tebus Murah + Bayar Sekarang).
   - Tab Kasir lainnya: **`Layanan PPOB & Keuangan`** dan **`Shift & Tutup Laci`**.
   - Saat klik **`Supervisor`** di header, semua section Kasir disembunyikan (`hidden`) dan langsung tampil tab **`Dashboard Toko`**, **`Katalog & Inventaris Stok`**, **`Promo & Tebus Murah`**, dan **`Riwayat & Laporan Keuangan`**.
3. **Wajib Bebas Error JS (Supaya Semua Tombol Bisa Diklik):**
   - Jangan gunakan `printWindow.document.write(...)`. Gunakan `window.print()` dengan CSS `@media print`.
   - Jangan gunakan backtick atau tag `</script>` di dalam string JavaScript.
   - Daftarkan semua fungsi klik ke `window.*` (`window.switchRole`, `window.switchTab`, `window.selectCategory`, `window.addToCartById`, `window.changeCartQty`, `window.openCheckoutModal`, `window.completeTransaction`, dll.).
   - Jalankan inisialisasi di `window.addEventListener('DOMContentLoaded', ...)`." → Hapus total hero/landing page, langsung buka IndoMart Point POS, Header Sticky Biru (#0052A5) dengan garis bawah Kuning (#FACC15), pemisahan halaman Kasir & Supervisor, dan perbaikan tombol interaktif
2. **[00.58]** "Tolong perbarui struktur `customHtml` website **IndoMart Point POS** agar **halaman Kasir dan halaman Supervisor benar-benar terpisah** namun tetap berbagi data state yang sama (katalog 19 produk, stok, transaksi, mutasi, promo, member PoinKu, dan shift) dengan desain persis seperti `indomart_point_pos_final_2.html` (Light Mode: Biru `#0052A5`, Biru Gelap `#003E7E`, Kuning `#FACC15`, Merah `#DC2626`, latar `#F1F5F9`, font `Plus Jakarta Sans` & `JetBrains Mono`).

### 1. Pemisahan Halaman Kasir & Supervisor:
- Sediakan **Role Switcher** (`Kasir` / `Supervisor`) di pojok kanan atas header (plus sinkronisasi URL query/hash seperti `#kasir` dan `#supervisor` sehingga pengguna bisa langsung membuka halaman masing-masing secara terpisah).
- **Saat di Halaman Kasir (`#kasir`):**
  - Sembunyikan seluruh section Supervisor dari DOM tampilan aktif.
  - Tampilkan hanya navigasi tab milik Kasir:
    1. **Kasir POS & Katalog** (split-screen 7/8 kolom katalog + 5/4 kolom keranjang, scan barcode `Enter` + tombol `Coba Barcode`, filter kategori, 19 produk minimarket lengkap dengan promo `Beli 2 Gratis 1`, `Diskon %`, `Harga Spesial`, *Member PoinKu* + *Tukar Poin*, *Hold / Resume*, *Tebus Murah* otomatis `>= Rp50.000`, kantong belanja `+Rp2.000`, DPP & PPN 11%, modal pembayaran Tunai/QRIS/Debit/E-Wallet, serta struk vertikal dengan **Cetak Struk `@media print`**, **Unduh PNG**, dan **Kirim ke WhatsApp**).
    2. **Layanan PPOB & Keuangan** (Top-Up E-Wallet, Pulsa & Data, Token PLN, Bayar Tagihan, Tarik/Setor Tunai dengan tombol cepat nominal & tambah ke keranjang).
    3. **Shift & Tutup Laci** (Buka Shift & Modal Awal `Rp500.000`, Tutup Shift & rekonsiliasi uang fisik vs saldo sistem + rekap QRIS/Debit/E-Wallet).
- **Saat di Halaman Supervisor (`#supervisor`):**
  - Sembunyikan seluruh section Kasir dari DOM tampilan aktif.
  - Tampilkan hanya navigasi tab milik Supervisor:
    1. **Dashboard Toko** (4 KPI cards: Omzet Hari Ini, Total Transaksi, Rata-rata per Struk, Peringatan Stok Menipis; grafik batang Penjualan per Kategori; daftar Produk Paling Laris).
    2. **Katalog & Inventaris Stok** (tabel master produk SKU/Nama/Kategori/Hrg Beli/Hrg Jual/Margin/Stok/Status, modal Tambah/Edit Produk, modal Restock/Opname, dan tabel Riwayat Mutasi Inventaris).
    3. **Promo & Tebus Murah** (ubah minimal belanja Tebus Murah & atur promo per produk).
    4. **Riwayat & Laporan Keuangan** (Total Penjualan Kotor, Total HPP, Laba Kotor Harian, filter pencarian/metode, dan tombol **Lihat Struk**).

### 2. Keamanan & Stabilitas Kode (Wajib):
- Jangan pernah menulis `printWindow.document.write(...)` yang berisi tag `</script>` atau `</html>`. Gunakan `window.print()` dengan CSS `@media print` khusus `#printable-receipt` (lebar `80mm`).
- Ekspos seluruh fungsi event handler ke `window.*` (`window.switchRole`, `window.switchTab`, `window.addToCartById`, `window.completeTransaction`, dll.) dan jalankan inisialisasi di `DOMContentLoaded`." → Pemisahan halaman Kasir dan Supervisor via Role Switcher, URL hash router (#kasir dan #supervisor), serta sinkronisasi state global tanpa merusak fitur POS, PPOB, PoinKu, dan cetak struk.
3. **[00.55]** "Tolong perbaiki total `customHtml` website **IndoMart Point POS** ini agar **tampilan dan seluruh fiturnya sama persis dengan versi terang (Light Mode) khas minimarket modern** dan **semua tombol 100% bisa diklik tanpa ada kode JavaScript yang bocor ke tampilan**.

### 1. Perbaikan Bug Kritis (WAJIB):
- **Hapus seluruh penggunaan `printWindow.document.write(...)`** yang berisi tag `</script>` atau `</html>` karena itu menyebabkan kode JavaScript terpotong/bocor sebagai teks di bawah footer dan membuat semua tombol tidak berfungsi.
- Ganti fitur cetak struk menggunakan **`window.print()`** dengan CSS **`@media print`** khusus `#printable-receipt` (lebar `80mm`).
- Pastikan seluruh fungsi interaktif diekspos ke `window.*` (misalnya `window.switchRole`, `window.switchTab`, `window.addToCartById`, `window.changeCartQty`, `window.completeTransaction`, dll.) dan diinisialisasi di dalam `DOMContentLoaded`.

### 2. Tema & Desain (Light Mode Khas Minimarket):
- Gunakan **Tailwind CSS CDN**, **Lucide Icons CDN**, dan Google Fonts **`Plus Jakarta Sans`** (UI) + **`JetBrains Mono`** (struk).
- Palet warna: Biru Utama **`#0052A5`**, Biru Gelap **`#003E7E`**, Kuning Aksen **`#FACC15`**, Merah Diskon **`#DC2626`**, latar belakang **`#F1F5F9`**, kartu putih **`#FFFFFF`**.
- **Header Sticky:** Logo `IM` + `IndoMart Point POS` + badge `Live`, info shift & kasir (`Shift Pagi • Kasir: Rina Wulandari`), jam real-time WIB, nama cabang (`Cabang Surabaya Gubeng #042`), dan **Role Switcher** (`Kasir` / `Supervisor`).

### 3. Fitur Lengkap Dual Role:
**A. Role Kasir:**
1. **Tab Kasir POS & Katalog:**
   - Layout split-screen (kiri 7/8 kolom katalog, kanan 5/4 kolom keranjang).
   - Input scan barcode / pencarian produk (`Enter` untuk langsung tambah) + tombol **`Coba Barcode`** + filter kategori (`Semua`, `Makanan & Snack`, `Minuman Dingin`, `Sembako`, `Kebutuhan Rumah Tangga`, `Perawatan Tubuh`, `Produk Segar / Roti`).
   - Minimal **19 produk minimarket Indonesia** (Indomie Goreng, Chitato, Oreo, SilverQueen, Aqua, Teh Botol, Ultra Milk, Kopi Kenangan, Beras Ramos 5kg, Minyak Bimoli 2L, Gulaku, Telur, Sunlight, Rinso, Tissue Paseo stok 0, Lifebuoy, Pepsodent, Sari Roti Tawar, Sari Roti Sobek) lengkap dengan badge promo **Beli 2 Gratis 1**, **Diskon %**, dan **Harga Spesial**.
   - **Keranjang Belanja:** tombol **Hold** / **Daftar Hold (Resume)**, hapus item, kosongkan keranjang, **Member PoinKu** (contoh HP `081234567890` - Budi Santoso Gold 450 poin, opsi *Tukar Poin*), **Tebus Murah otomatis terbuka** saat belanja `>= Rp50.000`, opsi kantong belanja `+Rp2.000`, serta rincian DPP & PPN 11%.
   - **Modal Pembayaran:** pilihan `Tunai`, `QRIS`, `Debit/Kredit`, `E-Wallet`, tombol cepat uang pas/10rb/20rb/50rb/100rb, hitung kembalian otomatis.
   - **Modal Struk Vertikal:** **Cetak Struk** (`@media print`), **Unduh PNG** (pakai Canvas API), dan **Kirim ke WhatsApp** (`target="_blank"`).
2. **Tab Layanan PPOB & Keuangan:**
   - Pilihan `Top-Up E-Wallet` (admin Rp2.500), `Pulsa & Paket Data` (Rp1.500), `Token Listrik PLN` (Rp3.000), `Bayar Tagihan` (Rp3.500), dan `Tarik / Setor Tunai` (Rp4.000) dengan tombol cepat nominal dan tombol **Masukkan ke Keranjang Kasir**.
3. **Tab Shift & Tutup Laci:**
   - Form Buka Shift & Modal Awal (`Rp500.000`) + kalkulasi otomatis Tutup Shift (Modal Awal + Penjualan Tunai - Tarik Tunai), rekap Non-Tunai (QRIS/Debit/E-Wallet), serta input uang fisik untuk cek status selisih (`PAS`, `LEBIH`, atau `KURANG`).

**B. Role Supervisor:**
1. **Tab Dashboard Toko:** 4 KPI cards (`Omzet Hari Ini`, `Total Transaksi`, `Rata-rata per Struk`, `Peringatan Stok Menipis`), grafik batang `Penjualan per Kategori`, dan daftar `Produk Paling Laris`.
2. **Tab Katalog & Inventaris Stok:** Tabel master produk lengkap (SKU, Nama, Kategori, Hrg Beli, Hrg Jual, Margin, Stok, Status `Aman/Menipis/Habis`), modal **Tambah/Edit Produk**, modal **Restock / Opname**, dan tabel **Riwayat Mutasi Inventaris**.
3. **Tab Promo & Tebus Murah:** Ubah minimal belanja Tebus Murah dan atur promo per produk (`Normal`, `Diskon %`, `Harga Spesial`, `Beli 2 Gratis 1`).
4. **Tab Riwayat & Laporan Keuangan:** Ringkasan `Total Penjualan Kotor`, `Total HPP`, `Laba Kotor Harian`, filter pencarian/metode pembayaran, dan tombol **Lihat Struk** untuk cetak ulang." → Ubah tema total ke Light Mode khas minimarket modern (latar #F1F5F9, kartu #FFFFFF, teks gelap tajam); Ganti mekanisme cetak/struk murni menggunakan CSS @media print dan window.print() tanpa printWindow.document.write; Pastikan 100% tombol interaktif aman, terhubung ke window.*, dan siap iframe
4. **[00.52]** "Fokus Revisi (Integrasi UI/UX Full-Featured POS & PostgreSQL Sync):
- TERAPKAN seluruh UI, layout, dan fitur POS dari file indomart_point_pos_dark_full.html ke dalam website aktif.
- Gunakan palet dark ocean #090D16, aksen biru #0052A5 dan kuning #FACC15, tipografi Plus Jakarta Sans & JetBrains Mono, serta…
- UI/UX: Menyesuaikan layout grid kasir 12 kolom dengan panel katalog 7 kolom dan keranjang 5 kolom, menggunakan palet…
- Frontend: Mengimplementasikan fitur barcode scanner interaktif, manajemen kategori, keranjang belanja real-time, hold…
- Backend: Mendaftarkan endpoint PostgreSQL POST /api/sites untuk konfigurasi kasir, public.business_orders untuk…
- Lampiran referensi: indomart_point_pos_dark_full.html (113 KB)" → Integrasi UI/UX POS enterprise gelap penuh, manajemen katalog, keranjang real-time, hold transaksi 5 slot, audit stok opname, rekonsiliasi blind count, dan sinkronisasi PostgreSQL /api/sites & public.business_orders.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **dark bold**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor WhatsApp (`customerphone`, `text`, wajib), Paket / Modul POS (`item`, `select`, wajib), Nomor Shift / Terminal (`shiftid`, `text`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
