# PRD.md — Spesifikasi Hasil Akhir Produk (Aksara POS & Kitchen)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Aksara POS & Kitchen |
| **Kategori Industri** | Kafe & Kedai Kopi - Sistem POS Terintegrasi |
| **Tagline** | Revolusi Kasir & Manajemen Dapur Restoran Real-Time |
| **Slug URL** | `aksara-pos-kitchen` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 21.02.24 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=aksara-pos-kitchen |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=aksara-pos-kitchen&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan saya aplikasi vos atau kasir yang metodenya adalah Customer datang kemudian dia memesan banyak menu kemudian diselamatkan banyak menu akan memilih meja Kemudian kami memilih meja dia akan memilih pembayarannya menggunakan tunai kemudian transfer atau juris yang tunai nanti membutuhkan juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10.000 Rp20.000 Rp20.000 Rp100.000 dengan adik model pembelajaran Kemudian pada saat saya pencet ee selesai atau check out maka akan masuk ke proses cetak printer thermal atau dan sekaligus masuk ke dashboard-nya saya untuk bisa itu akan mulai mengolah misalnya 10 invoice eee masing-masing voice lelenya itu ada tiga tujuh enam satu per info lebih beda-beda dan di dashboard-nya di-shot itu tidak langsung muncul otomatis untuk memisah dan mereka eee 10 itu sebenarnya butuh menggoreng lele berapa membuat SK berapa dan sebelumnya proses produksi menjadi lebih kecil karena tidak perlu memproduksi atau memproduksi Nah karena sudah per info seperti tadi eee Sehingga nantinya Setelah semua selesai maka dan saya akan memisah sesuai dengan invoice untuk diberikan ke media masing-masing seperti itu poes plus manajemen ee dapur dan juga layanan finansial rekap
- **Masalah / Tantangan yang Diselesaikan:** Restoran sering mengalami kesulitan dalam mengelola pesanan multi-menu, pemilihan meja, dan sinkronisasi otomatis antara kasir, kalkulasi kembalian tunai/non-tunai, serta antrean produksi dapur secara real-time.
- **Target Pasar Utama:** Pemilik restoran, kafe, dan pemilik usaha kuliner yang membutuhkan sistem POS terintegrasi manajemen dapur dan rekap finansial.
- **Tujuan & Konversi Utama:** Sistem POS kasir multi-menu, manajemen pemilihan meja, kalkulator uang tunai pecahan cepat, cetak struk thermal otomatis, dan dashboard manajemen dapur untuk rekapitulasi produksi per invoice.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, efisien, modern, dan handal untuk operasional cepat F&B
- **Hero Badge:** Sistem POS & Dapur Terintegrasi #1 di Indonesia
- **Hero Headline:** Revolusi Kasir & Manajemen Dapur Restoran Real-Time
- **Hero Subheadline:** Kelola multi-menu, pemilihan meja, kalkulator pecahan tunai, dan rekapitulasi dapur otomatis dalam satu genggaman.
- **Metrik Social Proof:** **100%** (Sinkronisasi Kasir & Dapur) • **0.2s** (Kecepatan Cetak Struk) • **500+** (Kafe & Resto Bergabung)
- **CTA WhatsApp Aktif:** `Coba Demo Kasir POS` → `https://wa.me/6281234567890?text=Halo%20Aksara%20POS%20%26%20Kitchen%2C%20saya%20tertarik%20untuk%20mengimplementasikan%20sistem%20POS%20dan%20manajemen%20dapur%20di%20usaha%20saya.`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pilih Menu & Meja Favorit Anda
- **Deskripsi Modul:** Simulasikan pemesanan menu kafe dan restoran dengan mudah di bawah ini.
- **Slot Jam Operasional:** `Meja 01 (VIP)`, `Meja 02 (Indoor)`, `Meja 03 (Outdoor)`, `Meja 04 (Bar)`, `Meja 05 (Family)`

### Langkah Alur Transaksi End-to-End
1. Pilih item menu kopi atau makanan
2. Tentukan nomor meja pelanggan
3. Pilih metode pembayaran & hitung tunai
4. Checkout & cetak struk thermal otomatis

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Artisanal Specialty Coffee** | Minuman | Rp 35.000 / cup | Ready |
| 2 | **Gourmet Burger & Fries** | Makanan Utama | Rp 65.000 / porsi | 15 Menit |
| 3 | **Fresh Pastry Assortment** | Dessert | Rp 28.000 / pcs | Ready |
| 4 | **Thermal Receipt Bill** | Addon | Gratis / cetak | Instant |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang Aksara POS & Kitchen)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 3 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Multi-Menu & Meja Instan** (3x Lebih Cepat) — Pilih berbagai varian menu kopi dan makanan, lalu tentukan nomor meja pelanggan dengan mudah.
2. **Kalkulator Tunai Cepat** (Bebas Selisih) — Tombol nominal uang pas, Rp20.000, Rp50.000, hingga Rp100.000 untuk hitung kembalian kilat.
3. **Kitchen Display Otomatis** (Zero Miskomunikasi) — Dapur langsung menerima daftar produksi per invoice secara spesifik dan terorganisir.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige with dark operational efficiency**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor Meja (`nomor_meja`, `select`, wajib), Metode Pembayaran (`metode_pembayaran`, `select`, wajib), Nominal Uang Tunai / Bayar (`nominal_bayar`, `number`, wajib), Catatan Tambahan untuk Dapur (`catatan_pesanan`, `textarea`)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
