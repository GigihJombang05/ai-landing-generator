# PRD.md — Spesifikasi Hasil Akhir Produk (TerasPOS Resto & Kitchen)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | TerasPOS Resto & Kitchen |
| **Kategori Industri** | Sistem POS & Manajemen Dapur Restoran |
| **Tagline** | Revolusi Kasir F&B: Dine-in Otomatis, Split Invoice Dapur, & Rekap Finansial Instan |
| **Slug URL** | `teraspos-resto-kitchen` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 20.37.17 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=teraspos-resto-kitchen |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=teraspos-resto-kitchen&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan saya aplikasi vos atau kasir yang metodenya adalah Customer datang kemudian dia memesan banyak menu kemudian diselamatkan banyak menu akan memilih meja Kemudian kami memilih meja dia akan memilih pembayarannya menggunakan tunai kemudian transfer atau juris yang tunai nanti membutuhkan juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10.000 Rp20.000 Rp20.000 Rp100.000 dengan adik model pembelajaran Kemudian pada saat saya pencet ee selesai atau check out maka akan masuk ke proses cetak printer thermal atau dan sekaligus masuk ke dashboard-nya saya untuk bisa itu akan mulai mengolah misalnya 10 invoice eee masing-masing voice lelenya itu ada tiga tujuh enam satu per info lebih beda-beda dan di dashboard-nya di-shot itu tidak langsung muncul otomatis untuk memisah dan mereka eee 10 itu sebenarnya butuh menggoreng lele berapa membuat SK berapa dan sebelumnya proses produksi menjadi lebih kecil karena tidak perlu memproduksi atau memproduksi Nah karena sudah per info seperti tadi eee Sehingga nantinya Setelah semua selesai maka dan saya akan memisah sesuai dengan invoice untuk diberikan ke media masing-masing seperti itu poes plus manajemen ee dapur dan juga layanan finansial rekab
- **Masalah / Tantangan yang Diselesaikan:** Restoran sering kewalahan mengelola pesanan dine-in manual, menghitung kembalian tunai/non-tunai, serta menyinkronkan antrean cetak struk thermal dengan rekapitulasi produksi dapur per meja secara akurat.
- **Target Pasar Utama:** Pemilik restoran, kafe, dan pemilik usaha kuliner F&B yang membutuhkan sistem POS terintegrasi manajemen dapur dan rekap keuangan otomatis.
- **Tujuan & Konversi Utama:** Sistem POS kasir, pemilihan meja & multi-menu dine-in, kalkulator uang pas/pecahan tunai & transfer, cetak struk printer thermal, serta dashboard manajemen dapur untuk rekap produksi pesanan per invoice.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Modern, Cepat, dan Profesional
- **Hero Badge:** Sistem POS & Manajemen Dapur F&B #1
- **Hero Headline:** Revolusi Kasir F&B: Dine-in Otomatis, Split Invoice Dapur, & Rekap Finansial Instan
- **Hero Subheadline:** Sistem kasir cerdas untuk kelola meja, split pembayaran tunai/non-tunai, cetak struk thermal, dan manajemen dapur anti-repot.
- **Metrik Social Proof:** **< 2 Detik** (Kecepatan Cetak Struk) • **100%** (Sinkronisasi Dapur) • **0 Selisih** (Rekap Keuangan Harian)
- **CTA WhatsApp Aktif:** `Coba Demo Kasir POS` → `https://wa.me/6281234567890?text=Halo%20TerasPOS%20Resto%20%26%20Kitchen%2C%20saya%20tertarik%20untuk%20mengimplementasikan%20sistem%20POS%20%26%20manajemen%20dapur%20untuk%20usaha%20saya.%20Mohon%20info%20lebih%20lanjut.`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pilih Menu & Meja Restoran
- **Deskripsi Modul:** Pesan menu favorit, tentukan nomor meja, dan proses pembayaran dengan cepat.
- **Slot Jam Operasional:** `Meja 01 - VIP`, `Meja 02 - Outdoor`, `Meja 03 - Indoor`, `Meja 04 - Family`

### Langkah Alur Transaksi End-to-End
1. Pilih menu makanan & minuman dine-in
2. Tentukan nomor meja pelanggan
3. Pilih metode pembayaran (Tunai/QRIS)
4. Checkout untuk cetak struk & kirim ke dapur

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Paket Nasi Ayam Bakar Madu** | Makanan Utama | Rp 45.000 / porsi | Ready Stock |
| 2 | **Es Kopi Susu Gula Aren** | Minuman | Rp 22.000 / cup | Ready Stock |
| 3 | **Mie Goreng Spesial Seafood** | Makanan Utama | Rp 38.000 / porsi | Ready Stock |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang TerasPOS Resto & Kitchen)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 3 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Pilih Meja & Multi-Menu** (Lebih Cepat 3x) — Atur nomor meja dine-in dengan mudah dan pilih puluhan menu dalam satu kali transaksi.
2. **Kalkulator Uang & QRIS** (Anti Salah Hitung) — Pilihan uang pas, nominal pecahan 50rb/100rb, hingga integrasi QRIS otomatis.
3. **Auto Kitchen Ticket** (Zero Miskomunikasi) — Pesanan langsung masuk ke monitor dapur terkelompok per invoice secara rapi.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nama Restoran / Kafe (`nama_restoran`, `text`, wajib), Jumlah Meja Dine-in (`jumlah_meja`, `number`, wajib), Metode Pembayaran Utama (`metode_pembayaran_utama`, `select`, wajib), Catatan Kebutuhan Khusus (`catatan_tambahan`, `textarea`)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
