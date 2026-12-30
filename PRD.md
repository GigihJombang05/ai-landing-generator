# PRD.md — Spesifikasi Hasil Akhir Produk (Kopi Senja)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Kopi Senja |
| **Kategori Industri** | Kafe & Kedai Kopi Spesialti |
| **Tagline** | Rasa Autentik di Setiap Tegukan Senja |
| **Slug URL** | `kopi-senja` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 1 revisi |
| **Terakhir Disinkronkan** | 31 Desember 2026 pukul 01.46.07 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp
- **Masalah / Tantangan yang Diselesaikan:** Menjangkau pelanggan lokal lebih luas secara online, memudahkan pemesanan menu secara digital, serta meningkatkan penjualan langsung via WhatsApp tanpa ribet.
- **Target Pasar Utama:** Anak muda, pekerja kantoran, dan pencinta kuliner kopi serta matcha di perkotaan yang menyukai suasana santai dan kepraktisan.
- **Tujuan & Konversi Utama:** Katalog menu interaktif, fitur keranjang belanja, dan tombol checkout pesanan langsung ke WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, santai, dan estetik
- **Hero Badge:** Specialty Coffee & Matcha Bar
- **Hero Headline:** Nikmati Kopi dan Matcha Terbaik Langsung di Genggaman Anda
- **Hero Subheadline:** Pesan menu favoritmu secara instan secara online dan nikmati kesegarannya tanpa perlu antre lama.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Jelajahi Menu` → `https://wa.me/6281234567890?text=Halo%20Kopi%20Senja%2C%20saya%20tertarik%20dengan%20katalog%20menu%20interaktif%2C%20fitur%20keranjang%20belanja%2C%20dan%20tombol%20checkout%20pesanan%20langsung%20ke%20whatsapp.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pemesanan Menu & Keranjang Kopi Senja
- **Deskripsi Modul:** Pilih menu favoritmu, atur jumlah di keranjang, dan kirim pesanan pre-order cepat langsung ke WhatsApp kasir.

### Langkah Alur Transaksi End-to-End
1. Pilih Menu Favorit
2. Atur Jumlah di Keranjang
3. Isi Nama & Catatan Pesanan
4. Checkout & Kirim ke WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Senja Matcha Latte** | Matcha Series | Rp 38.000 Cup | Tersedia |
| 2 | **Kopi Susu Senja** | Coffee | Rp 28.000 Cup | Tersedia |
| 3 | **Manual Brew V60** | Manual Brew | Rp 35.000 Cup | Tersedia |
| 4 | **Croissant Butter Classic** | Pastry | Rp 25.000 Pcs | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang Kopi Senja)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Katalog menu interaktif** (Prioritas Utama) — Dirancang khusus di Kopi Senja untuk mendukung katalog menu interaktif secara cepat, rapi, dan nyaman bagi anak muda.
2. **Fitur keranjang belanja** (Siap Pakai) — Dirancang khusus di Kopi Senja untuk mendukung fitur keranjang belanja secara cepat, rapi, dan nyaman bagi anak muda.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[01.46]** "buatkan halaman keranjang nya jadi modal pop up tampil di tengah" → Ubah drawer keranjang menjadi modal pop-up tampil di tengah layar

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **warm editorial**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor WhatsApp (`customerphone`, `number`, wajib), Tipe Pesanan (`ordertype`, `select`, wajib), Catatan Tambahan (`note`, `textarea`)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
