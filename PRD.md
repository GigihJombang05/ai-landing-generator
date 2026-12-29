# PRD.md — Spesifikasi Hasil Akhir Produk (RestoPOS & KDS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | RestoPOS & KDS |
| **Kategori Industri** | Point of Sale & Kitchen Display System |
| **Tagline** | Sistem Kasir Pintar & Dapur Terintegrasi Real-Time |
| **Slug URL** | `restopos-kds` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 1 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 23.16.53 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web **POS (Point of Sale) / Kasir Restoran**, **Kitchen Display System (KDS)**, dan **Rekap Finansial** dalam satu halaman (Single Page Application) yang modern, responsif, dan siap pakai menggunakan **HTML5, Tailwind CSS CDN, Lucide Icons CDN, dan Vanilla JavaScript**.

### Desain & Arah Visual (UI/UX):
- Gunakan gaya **modern clean SaaS** dengan font **Plus Jakarta Sans** (Google Fonts), nuansa warna utama **emerald/teal** atau **slate-indigo**, latar bersih (`#F8FAFC`), kartu putih dengan *subtle border* dan *soft shadow*.
- **Header Sticky:** Logo & nama aplikasi (**RestoPOS & KDS**), navigasi tab (**Kasir POS**, **Dapur KDS**, **Rekap Finansial**) dengan *badge* jumlah antrean dapur aktif, serta jam digital real-time.
- Gunakan ikon dari **Lucide Icons** untuk seluruh tombol dan indikator (jangan mengandalkan emoji berlebihan).
- Wajib responsif penuh: nyaman digunakan di layar **tablet/desktop kasir** maupun **smartphone**.

### 1. Modul Kasir / Front of House (FOH):
- **Layout Split 2 Kolom** (kiri: katalog menu ±65%, kanan: keranjang pesanan sticky ±35%).
- **Daftar Menu Interaktif (10–12 item):** Minimal mencakup kategori **Makanan** (Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng), **Minuman** (Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral), dan **Paket** (Paket Lele + Es Teh, Paket Ayam Bakar + Es Jeruk). Setiap kartu menampilkan kategori, visual/ikon menarik, nama, harga Rupiah terformat, dan tombol **+ Tambah**.
- **Pencarian & Filter Real-Time:** Kotak pencarian nama menu + tombol tab filter (**Semua, Makanan, Minuman, Paket**).
- **Keranjang Pesanan Dinamis:**
  - Multi-menu sekaligus, kontrol kuantitas (`-` / `+`), hapus item, kolom catatan singkat per item (misal: *"pedas sedang, tanpa es"*), dan tombol **Reset Keranjang**.
  - Kalkulasi otomatis: **Subtotal**, **Pajak Resto (10%)**, dan **Total Pembayaran**.
- **Nomor Meja & Pembayaran:**
  - Pilihan **Nomor Meja** (Meja 01 s/d Meja 12 atau *Takeaway*).
  - Pilihan metode pembayaran: **Tunai (Cash)**, **Transfer Bank**, dan **QRIS**.
  - Khusus **Tunai**: tampilkan tombol nominal cepat (**Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000**), input nominal manual, validasi jika uang kurang, dan hitung **kembalian otomatis**.
- **Checkout & Preview Struk Thermal:**
  - Validasi minimal 1 item & nomor meja sebelum checkout.
  - Saat **Selesai / Checkout** diklik: buat **nomor invoice unik** (`INV-XXXX`), tampilkan **modal preview struk printer thermal (58mm/80mm)** yang rapi lengkap dengan tombol **Cetak Struk** (`window.print()`), lalu otomatis kirim pesanan ke **Dapur KDS** dan **Rekap Finansial**.

### 2. Modul Dashboard Dapur & Rekap Produksi Massal (KDS):
- **Panel Rekap Produksi Otomatis (Batch Cooking Summary):** Agregasi otomatis seluruh item dari semua invoice berstatus **Antre** dan **Dimasak** (contoh: jika Meja 01 pesan 3 Lele, Meja 04 pesan 7 Lele, Meja 07 pesan 6 Lele, Meja 09 pesan 1 Lele → sistem menampilkan kartu besar **"Lele Goreng Kriuk: 17 porsi perlu digoreng"** dan total minuman yang perlu dibuat sekaligus).
- **Papan Antrean Per Invoice / Meja:** Kartu tiap invoice menampilkan nomor invoice, meja, waktu masuk, daftar item beserta catatan, serta tombol transisi status (**Antre → Dimasak → Siap Antar → Selesai**). Saat status diubah ke **Siap Antar / Selesai**, angka pada **Batch Summary** otomatis berkurang.
- Sertakan **3 data contoh invoice awal** yang sedang antre/dimasak agar fitur agregasi produksi massal langsung terlihat bekerja saat halaman pertama kali dibuka.

### 3. Modul Rekap Finansial:
- **Kartu KPI Ringkasan:** **Total Omzet**, **Total Transaksi**, **Rata-rata Nilai Invoice**, dan **Menu Terlaris** (semuanya ter-update otomatis setiap ada transaksi baru).
- **Rincian Per Metode Pembayaran:** Pemisahan total pemasukan dari **Tunai**, **Transfer Bank**, dan **QRIS**.
- **Tabel Riwayat Invoice:** Menampilkan seluruh transaksi (invoice, meja, ringkasan item, metode bayar, status dapur, dan total tagihan) lengkap dengan dukungan `overflow-x-auto` untuk layar kecil.

### Standar Teknis Wajib:
- Seluruh navigasi tab (**Kasir POS**, **Dapur KDS**, **Rekap Finansial**) berpindah tampilan secara instan tanpa reload halaman.
- Simpan state sementara di memori / `localStorage` agar data menu, keranjang, dan transaksi terasa hidup.
- **Semua fungsi JavaScript** (`renderMenu`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, `renderFinancials`, `switchTab`) wajib dideklarasikan lengkap di scope global (`window`) di dalam `<script>` tanpa ada `ReferenceError`.
- Panggil fungsi inisialisasi (`renderMenu`, `renderKDS`, `renderFinancials`, `lucide.createIcons()`) secara langsung di akhir `<script>` dengan pengecekan `document.readyState` agar tampilan langsung ter-render di dalam `<iframe srcDoc>`.
- Pastikan seluruh kode HTML, CSS, dan JavaScript ditulis tuntas hingga tag penutup `</script></body></html>`.
- **Masalah / Tantangan yang Diselesaikan:** Mengoptimalkan operasional restoran dari kasir, manajemen antrean dapur, hingga rekap finansial harian dalam satu sistem yang cepat dan akurat.
- **Target Pasar Utama:** Pemilik restoran, kasir, dan chef/koki yang membutuhkan sistem POS dan KDS modern serta real-time.
- **Tujuan & Konversi Utama:** Modul kasir POS split layout, manajemen dapur KDS dengan rekap produksi massal, kalkulasi pajak otomatis, preview struk thermal, dan rekap finansial real-time.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Efisien
- **Hero Badge:** SaaS Restoran Modern
- **Hero Headline:** Operasional Resto Cepat dan Akurat dalam Satu Sistem
- **Hero Subheadline:** Kelola kasir FOH, manajemen antrean dapur KDS, dan rekap finansial secara real-time tanpa jeda.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Buka Kasir POS` → `https://wa.me/6281234567890?text=Halo%20RestoPOS%20%26%20KDS%2C%20saya%20tertarik%20dengan%20modul%20kasir%20pos%20split%20layout%2C%20manajemen%20dapur%20kds%20dengan%20rekap%20produksi%20massal%2C%20kalkulasi%20pajak%20otomatis%2C%20preview%20struk%20thermal%2C%20dan%20rekap%20finansial%20real-time.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pilih Paket Sistem & Perangkat RestoPOS & KDS
- **Deskripsi Modul:** Susun paket aplikasi kasir, perangkat printer, dan pelatihan tim sesuai skala usaha Anda.

### Langkah Alur Transaksi End-to-End
1. Pilih Paket Aplikasi / Hardware
2. Cek Estimasi Biaya di Keranjang
3. Isi Nama Usaha & Jumlah Cabang
4. Checkout & Jadwalkan Aktivasi via WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Lele Goreng Kriuk** | Makanan | Rp 18.000 / porsi | Tersedia |
| 2 | **Ayam Bakar Madu** | Makanan | Rp 28.000 / porsi | Tersedia |
| 3 | **Es Teh Manis Jumbo** | Minuman | Rp 5.000 / gelas | Tersedia |
| 4 | **Paket Lele + Es Teh** | Paket | Rp 22.000 / paket | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang RestoPOS & KDS)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Modul kasir POS split layout** (Prioritas Utama) — Dirancang khusus di RestoPOS & KDS untuk mendukung modul kasir pos split layout secara cepat, rapi, dan nyaman bagi pemilik restoran.
2. **Manajemen dapur KDS dengan rekap produksi massal** (Siap Pakai) — Dirancang khusus di RestoPOS & KDS untuk mendukung manajemen dapur kds dengan rekap produksi massal secara cepat, rapi, dan nyaman bagi pemilik restoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[23.16]** "Tampilan HTML dan CSS (Tailwind) halaman **RestoPOS & KDS** ini sudah sangat bagus, jangan ubah desainnya.

Masalahnya: seluruh JavaScript saat ini tidak berjalan (jam masih 00:00:00, badge Dapur KDS masih 0, daftar menu kosong, dan tombol tidak merespons).

Tolong perbaiki dengan cara menulis ulang blok `<script>...</script>` secara LENGKAP, RINGKAS, dan BEBAS ERROR sebelum `</body>`:
1. Pastikan array `menuItems` berisi 10 menu restoran (Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral, Paket Lele + Es Teh, Paket Ayam + Es Jeruk).
2. Pastikan array `orders` berisi 3 invoice awal berstatus `Antre` / `Dimasak` agar badge Dapur KDS langsung terisi dan fitur rekap produksi massal (batch cooking) langsung terlihat.
3. Jalankan `setInterval` untuk jam digital real-time di header (`00:00:00` → jam saat ini).
4. Deklarasikan semua fungsi di global scope (`window`): `switchTab`, `renderMenu`, `filterCategory`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `calculateChange`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, dan `renderFinancials`.
5. Pastikan elemen DOM target (`id`) yang dipanggil di JS benar-benar cocok dengan `id` elemen yang ada di HTML di atasnya.
6. Panggil semua fungsi inisialisasi (`renderMenu()`, `renderKDS()`, `renderFinancials()`, `updateClock()`) di baris terakhir script dan bungkus dengan `try { ... } catch(e) { console.error(e); }` agar aman." → Melengkapi seluruh blok JavaScript di global scope; Memperbaiki fungsi render menu, KDS, dan rekap finansial; Mengaktifkan jam real-time dan interaksi kasir

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor Meja (`table_number`, `select`, wajib), Metode Pembayaran (`payment_method`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
