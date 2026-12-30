# PRD.md — Spesifikasi Hasil Akhir Produk (Kopi Titik Temu)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Kopi Titik Temu |
| **Kategori Industri** | Kedai Kopi & Roastery |
| **Tagline** | Ruang temu rasa, cerita, dan secangkir kopi terbaik. |
| **Slug URL** | `kopi-titik-temu` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 09.45.53 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-titik-temu |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-titik-temu&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website untuk kedai kopi dan roastery saya bernama **Kopi Titik Temu**.
Fitur yang dibutuhkan:
1. Beranda & Menu Kafe: perkenalan singkat tentang biji kopi pilihan, daftar menu Espresso Based, Manual Brew, Non-Kopi, dan Makanan Ringan dengan harga yang jelas.
2. Reservasi Meja & Pre-Order Kopi: pengunjung bisa pilih area duduk (Indoor/Outdoor/VIP), tanggal, jam, jumlah orang, sekaligus pesan minuman lebih awal agar tidak perlu antre. Setelah dikirim, muncul kartu bukti reservasi yang bisa diunduh.
3. Kasir & Rekap Kedai: daftar reservasi & pesanan masuk yang bisa diubah statusnya, plus ringkasan total pengunjung dan pendapatan kedai hari ini.
Tampilannya hangat, estetik, modern minimalis dengan warna cokelat tua, krem susu, dan hitam elegan.
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola antrean pesanan, reservasi meja secara manual, serta pencatatan rekapitulasi omzet kedai harian.
- **Target Pasar Utama:** Penikmat kopi modern, pekerja remote, mahasiswa, dan komunitas urban yang mencari tempat nongkrong estetik serta efisiensi waktu pemesanan.
- **Tujuan & Konversi Utama:** Katalog menu interaktif, sistem reservasi meja dengan pilihan area (Indoor/Outdoor/VIP) dan pre-order minuman, kartu bukti reservasi digital, serta dashboard kasir untuk rekap pesanan dan pendapatan harian.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, estetik, dan kasual
- **Hero Badge:** Ruang Ngopi Estetik & Produktif
- **Hero Headline:** Temukan Momen Terbaikmu Bersama Secangkir Kopi Pilihan
- **Hero Subheadline:** Pesan meja favoritmu dan nikmati pre-order kopi tanpa antre di Kopi Titik Temu.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Reservasi & Pre-Order` → `https://wa.me/6281234567890?text=Halo%20Kopi%20Titik%20Temu%2C%20saya%20tertarik%20dengan%20katalog%20menu%20interaktif%2C%20sistem%20reservasi%20meja%20dengan%20pilihan%20area%20(indoor%2Foutdoor%2Fvip)%20dan%20pre-order%20minuman%2C%20kartu%20bukti%20reservasi%20digital%2C%20serta%20dashboard%20kasir%20untuk%20rekap%20pesanan%20dan%20pendapatan%20harian.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pilih Paket Sistem & Perangkat Kopi Titik Temu
- **Deskripsi Modul:** Susun paket aplikasi kasir, perangkat printer, dan pelatihan tim sesuai skala usaha Anda.

### Langkah Alur Transaksi End-to-End
1. Pilih Paket Aplikasi / Hardware
2. Cek Estimasi Biaya di Keranjang
3. Isi Nama Usaha & Jumlah Cabang
4. Checkout & Jadwalkan Aktivasi via WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Es Kopi Susu Titik Temu** | Espresso Based | Rp 28.000 / cup | Tersedia |
| 2 | **V60 Manual Brew Single Origin** | Manual Brew | Rp 35.000 / cup | Tersedia |
| 3 | **Matcha Velvet Latte** | Non-Kopi | Rp 32.000 / cup | Tersedia |
| 4 | **Croissant Butter Classic** | Makanan Ringan | Rp 25.000 / pcs | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang Kopi Titik Temu)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Katalog menu interaktif** (Prioritas Utama) — Dirancang khusus di Kopi Titik Temu untuk mendukung katalog menu interaktif secara cepat, rapi, dan nyaman bagi penikmat kopi modern.
2. **Sistem reservasi meja dengan pilihan area (Indoor/Ou** (Siap Pakai) — Dirancang khusus di Kopi Titik Temu untuk mendukung sistem reservasi meja dengan pilihan area (indoor/outdoor/vip) secara cepat, rapi, dan nyaman bagi penikmat kopi modern.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **warm editorial**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `booking`
  - **Prefix Kode Transaksi:** `BKG-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor WhatsApp (`customerphone`, `text`, wajib), Tanggal Kedatangan (`bookingdate`, `date`, wajib), Pilihan Area (`areachoice`, `select`, wajib), Jumlah Orang (`guestcount`, `number`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
