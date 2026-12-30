# PRD.md — Spesifikasi Hasil Akhir Produk (Dapur Manis)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Dapur Manis |
| **Kategori Industri** | Bakery & Artisan Pastry |
| **Tagline** | Freshly Baked Happiness for Every Special Moment |
| **Slug URL** | `dapur-manis` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 09.42.59 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapur-manis |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapur-manis&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web untuk toko kue dan roti pre-order saya bernama **Dapur Manis**.
Fitur yang dibutuhkan:
1. Katalog Kue: tampilkan menu Roti Sobek, Brownies Panggang, Kue Tart Ulang Tahun, Nastar, Donat Kentang, dan Snack Box dengan filter kategori dan pencarian.
2. Keranjang & Pre-Order: pembeli bisa pilih beberapa kue, atur jumlah, tulis catatan (misalnya ucapan di kue tart), pilih tanggal pengambilan/pengiriman, metode bayar (Transfer/QRIS/COD), lalu unduh nota pesanan.
3. Daftar Pesanan & Rekap: tabel pesanan masuk yang bisa diubah statusnya (Baru → Diproses → Siap Ambil → Selesai) beserta ringkasan omzet dan kue terlaris.
Tampilannya hangat, estetik, warna krem lembut dan cokelat karamel.
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola pesanan kue pre-order secara manual via chat WhatsApp, mulai dari pencatatan tanggal pengiriman, catatan khusus ucapan tart, hingga rekap omzet harian.
- **Target Pasar Utama:** Pecinta kuliner, ibu rumah tangga, dan masyarakat urban yang membutuhkan kue dan roti segar untuk acara keluarga, ulang tahun, arisan, maupun konsumsi harian.
- **Tujuan & Konversi Utama:** Katalog kue interaktif, sistem keranjang pre-order dengan pilihan tanggal pengiriman dan catatan khusus, metode pembayaran QRIS/Transfer/COD, serta panel rekap status pesanan untuk penjual.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, ramah, dan menggugah selera
- **Hero Badge:** Freshly Baked Daily
- **Hero Headline:** Kue dan Roti Artisan Lezat untuk Setiap Momen Spesial Anda
- **Hero Subheadline:** Pesan langsung dari oven kami. Dibuat dari bahan premium pilihan tanpa bahan pengawet.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Pesan Kue Sekarang` → `https://wa.me/6281234567890?text=Halo%20Dapur%20Manis%2C%20saya%20tertarik%20dengan%20katalog%20kue%20interaktif%2C%20sistem%20keranjang%20pre-order%20dengan%20pilihan%20tanggal%20pengiriman%20dan%20catatan%20khusus%2C%20metode%20pembayaran%20qris%2Ftransfer%2Fcod%2C%20serta%20panel%20rekap%20status%20pesanan%20untuk%20penjual.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Jadwalkan Survei Lokasi & Cek Tipe Unit
- **Deskripsi Modul:** Pilih tipe unit di Dapur Manis dan atur jadwal kunjungan langsung bersama konsultan resmi kami.
- **Slot Jam Operasional:** `09:00`, `11:00`, `13:30`, `15:00`, `16:30`

### Langkah Alur Transaksi End-to-End
1. Pilih Tipe Unit / Cluster
2. Pilih Tanggal & Jam Survei
3. Isi Nama & Nomor WhatsApp
4. Terima Konfirmasi Jadwal Survei

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kue Tart Ulang Tahun Custom** | Tart | Rp 250.000 / loyang | Tersedia |
| 2 | **Brownies Panggang Fudgy** | Brownies | Rp 85.000 / box | Tersedia |
| 3 | **Roti Sobek Klasik** | Roti | Rp 45.000 / bungkus | Tersedia |
| 4 | **Snack Box Arisan** | Paket | Rp 25.000 / pax | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang Dapur Manis)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Katalog kue interaktif** (Prioritas Utama) — Dirancang khusus di Dapur Manis untuk mendukung katalog kue interaktif secara cepat, rapi, dan nyaman bagi pecinta kuliner.
2. **Sistem keranjang pre-order dengan pilihan tanggal pe** (Siap Pakai) — Dirancang khusus di Dapur Manis untuk mendukung sistem keranjang pre-order dengan pilihan tanggal pengiriman secara cepat, rapi, dan nyaman bagi pecinta kuliner.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **warm editorial**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor WhatsApp (`customerphone`, `text`, wajib), Tanggal Pengambilan / Kirim (`deliverydate`, `date`, wajib), Catatan Khusus / Ucapan Tart (`specialnotes`, `textarea`), Metode Pembayaran (`paymentmethod`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
