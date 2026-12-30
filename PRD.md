# PRD.md — Spesifikasi Hasil Akhir Produk (IndoMart Point POS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | IndoMart Point POS |
| **Kategori Industri** | Retail Minimarket & PPOB Hub |
| **Tagline** | Sistem POS Ritel Modern dengan Kontrol Shift dan Otorisasi Ketat |
| **Slug URL** | `indomart-point-pos` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 5 revisi |
| **Terakhir Disinkronkan** | 31 Desember 2026 pukul 00.16.55 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website aplikasi 'IndoMart Point POS' untuk domain Retail Minimarket & PPOB Hub. Terapkan gaya visual Dark Executive (Background #090d16, Primary #1D4ED8, Secondary #FACC15, Accent #16A34A, font Plus Jakarta Sans & JetBrains Mono). Sediakan role switcher untuk 2 role: 1) Kasir (Frontliner) dengan fitur Katalog Produk, PPOB & E-Wallet, Floating Drawer Keranjang, dan Stepper Pembayaran multi-metode serta validasi PoinKu; 2) Supervisor / Manager dengan fitur Omzet Harian, Manajemen Restock, Mutasi Stok, dan otorisasi PIN Supervisor untuk void/limit shift. Ikuti alur flowchart dari inisiasi shift kasir, transaksi keranjang, pembayaran QRIS/Tunai, hingga monitoring laporan supervisor. Terapkan hasil audit klien: wajib PIN Supervisor untuk void PPOB, mutasi stok otomatis masuk laporan penyesuaian, dan limit transaksi harian per kasir.
- **Masalah / Tantangan yang Diselesaikan:** Mengelola transaksi ritel minimarket dan layanan PPOB yang cepat dengan kontrol otorisasi ketat untuk mencegah selisih kas dan kesalahan mutasi stok.
- **Target Pasar Utama:** Kasir minimarket, frontliner PPOB, serta Supervisor atau Manager operasional toko harian
- **Tujuan & Konversi Utama:** Role switcher instan Kasir dan Supervisor, katalog produk retail, PPOB & E-wallet, floating drawer keranjang, stepper pembayaran multi-metode, manajemen restock, mutasi stok otomatis, dan otorisasi PIN Supervisor untuk void transaksi.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, dan Berotoritas
- **Hero Badge:** Enterprise POS & PPOB Hub
- **Hero Headline:** Kelola Transaksi Ritel dan Mutasi Stok dengan Kecepatan Maksimal
- **Hero Subheadline:** Sistem Point of Sales tablet-first dengan role switcher instan, otorisasi PIN Supervisor, dan integrasi pembayaran multi-metode.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Buka Sesi Kasir` → `https://wa.me/6281234567890?text=Halo%20IndoMart%20Point%20POS%2C%20saya%20tertarik%20dengan%20role%20switcher%20instan%20kasir%20dan%20supervisor%2C%20katalog%20produk%20retail%2C%20ppob%20%26%20e-wallet%2C%20floating%20drawer%20keranjang%2C%20stepper%20pembayaran%20multi-metode%2C%20manajemen%20restock%2C%20mutasi%20stok%20otomatis%2C%20dan%20otorisasi%20pin%20supervisor%20untuk%20void%20transaksi.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pilih Paket Sistem & Perangkat IndoMart Point POS
- **Deskripsi Modul:** Susun paket aplikasi kasir, perangkat printer, dan pelatihan tim sesuai skala usaha Anda.

### Langkah Alur Transaksi End-to-End
1. Pilih Paket Aplikasi / Hardware
2. Cek Estimasi Biaya di Keranjang
3. Isi Nama Usaha & Jumlah Cabang
4. Checkout & Jadwalkan Aktivasi via WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Paket Sembako Keluarga (Beras 5kg + Minyak)** | Katalog Retail | Rp 85.000 / paket | Tersedia |
| 2 | **Token Listrik PLN 100.000** | PPOB & E-Wallet | Rp 102.500 / transaksi | Tersedia |
| 3 | **Top-up Saldo GoPay / OVO** | PPOB & E-Wallet | Rp 50.000 / topup | Tersedia |
| 4 | **Minuman Isotonik 500ml** | Katalog Retail | Rp 7.500 / botol | Tersedia |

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
1. **Role switcher instan Kasir** (Prioritas Utama) — Dirancang khusus di IndoMart Point POS untuk mendukung role switcher instan kasir secara cepat, rapi, dan nyaman bagi kasir minimarket.
2. **Supervisor** (Siap Pakai) — Dirancang khusus di IndoMart Point POS untuk mendukung supervisor secara cepat, rapi, dan nyaman bagi kasir minimarket.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[00.16]** "Fokus Revisi (Full POS & Minimarket Ecosystem (Ocean Dark Theme)):
- TERAPKAN arsitektur IndoMart Point POS sesuai file indomart_point_pos.html dan referensi gambar.
- Gunakan tema ocean dark (#0052A5, #FACC15), font Plus Jakarta Sans & JetBrains Mono.
- Bangun fitur lengkap: Kasir POS dengan barcode scanner & keranjang, manajemen inventaris stok, kelola promo & tebus murah,…
- UI/UX: Layout dual-pane POS kasir dengan kategori, keranjang belanja interaktif, indikator stok menipis, serta toggle…
- Frontend: Implementasi logika keranjang dinamis, kalkulator kembalian otomatis, fitur hold transaksi, pencarian barcode…
- Backend: Integrasi endpoint POST /api/sites untuk konfigurasi toko, public.business_orders untuk transaksi…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2…" → Tema Ocean Dark (#0052A5, #FACC15); Fitur POS Kasir Lengkap & Keranjang Dinamis; Kalkulator Kembalian Otomatis & Hold Transaksi; Integrasi PostgreSQL & API Sites
2. **[00.13]** "Fokus Revisi (Supervisor & Cashier Dual Dashboard POS):
- GELAR arsitektur Supervisor & Cashier Dashboard untuk IndoMart Point POS.
- Gunakan palet ocean dengan mode tampilan dual desktop & mobile PWA.
- Sediakan fitur Dashboard Omzet, Manajemen Stok & Mutasi, Shift & Tutup Laci Kasir, serta modul PPOB & Keuangan lengkap.
- UI/UX: Desain halaman supervisor dengan tab Dashboard Omzet, Katalog Inventaris Stok, Laporan Keuangan, dan Shift Tutup…
- Frontend: State management role switcher (Cashier vs Supervisor), grafik interaktif penjualan per kategori, filter metode…
- Backend: Penyimpanan data shift kasir, mutasi stok, laporan laba kotor, dan rekapitulasi transaksi harian di…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2 (6).jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2…" → Arsitektur Dual Dashboard POS ditingkatkan dengan mode Ocean Deep, toggle tampilan Desktop vs Mobile PWA preview interaktif, modul laporan keuangan laba kotor, manajemen stok mutasi & shift kasir live.
3. **[00.04]** "Fokus Revisi (Full POS & PPOB Mini-Market Suite (Classic IDM Blue &…):
- Build Full POS & PPOB Mini-Market Suite using Tailwind CSS with official IndoMart palette (IDM Blue #0052A5, IDM Yellow #FACC15,…
- Implement 2-column POS layout with active barcode scanner simulation, category pills, member PoinKu lookup, Hold/Recall…
- Connect all checkout actions to POST /api/orders with format REG-POS-[timestamp] and persist transaction logs in PostgreSQL table…
- UI/UX: Memakai palet ocean (IDM Blue #0052A5, IDM Yellow #FACC15, Red #DC2626) dengan mode dark/light yang bersih.…
- Frontend: Mengaktifkan state keranjang belanja real-time, fungsi scan barcode, kalkulator kembalian otomatis, tombol…
Backend: Menghubungkan tombol checkout ke tabel public.business_orders dengan format kode…" → Fix POS State & Barcode Scanner; Implement Full POS & PPOB Checkout flow to public.business_orders
4. **[23.40]** "Fokus Revisi (Pemisahan Role Dinamis berbasis Autentikasi Kasir &…):
- Terapkan pemisahan menu dinamis sesuai role: Role Kasir menampilkan tab Beranda Kasir, Layanan PPOB, dan Shift & Laci (seperti…
- Role Supervisor menampilkan tab Dashboard Toko, Katalog & Inventaris Stok, Promo & Tebus Murah, dan Riwayat & Laporan Keuangan…
- Gunakan palet ocean dark mode dan integrasikan state router berbasis otentikasi role.
- UI/UX: Membuat 2 layout terpisah: Layout Kasir dengan bilah atas (Beranda Kasir, Layanan PPOB, Shift & Laci) serta…
- Frontend: Implementasi state manajemen role (auth.role === 'cashier' | 'supervisor') yang mengatur render komponen React…
- Backend: Pembaruan endpoint PostgreSQL di /api/sites untuk menyimpan role-based configuration, pencatatan…
lampiran referensi: Gemini_Gen…" → Implementasi Pemisahan Role Dinamis (Kasir vs Supervisor); Palet Ocean Dark Mode & Layout Terpisah; Integrasi State Router Auth Role & Sub-tab Dinamis Sesuai Referensi
5. **[23.36]** "Fokus Revisi (Industrial Sharp Studio):
- Terapkan gaya referensi Industrial Sharp Studio untuk IndoMart Point POS: gunakan tema warna merah crimson kontras tinggi dengan…
- UI/UX: Gaya Industrial Sharp Studio: High-Contrast, komposisi Full-Bleed Banner, tipografi Space Grotesk + Mono.
- Frontend: Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya Industrial Sharp Studio secara…
- Backend: Simpan pembaruan paletteId (crimson), colorMode (light), dan fontPair ke PostgreSQL (POST /api/sites) &…" → Gaya Industrial Sharp Studio Crimson; Sinkronisasi Backend & State API POS

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **dark bold**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** ID Kasir (`cashier_id`, `text`, wajib), Metode Pembayaran (`payment_method`, `select`, wajib), PIN Supervisor (Jika Void) (`supervisor_pin`, `number`)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
