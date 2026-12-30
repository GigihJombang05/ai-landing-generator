# PRD.md — Spesifikasi Hasil Akhir Produk (SmashArena Badminton Center)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | SmashArena Badminton Center |
| **Kategori Industri** | Booking Lapangan & Arena Olahraga |
| **Tagline** | Revolusi Booking Lapangan Bulu Tangkis Tanpa Bentrok |
| **Slug URL** | `smasharena-badminton-center` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 31 Desember 2026 pukul 01.41.06 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton-center |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton-center&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola jadwal booking secara manual sering menyebabkan bentrok jadwal, antrean panjang di kasir, dan hilangnya potensi pendapatan saat jam-jam sibuk.
- **Target Pasar Utama:** Komunitas badminton lokal, klub latihan privat, pekerja kantoran yang rutin bermain di akhir pekan, dan penyelenggara turnamen amatir
- **Tujuan & Konversi Utama:** Sistem booking real-time interaktif, pemilihan tanggal dan slot jam fleksibel, kalkulasi harga otomatis berdasarkan jam prime-time/reguler, serta generator kode booking otomatis via WhatsApp

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Energetik, Sporty, Profesional, Presisi
- **Hero Badge:** Real-Time Court Reservation System
- **Hero Headline:** Amankan Lapangan Impian Anda Tanpa Antre dan Bebas Bentrok
- **Hero Subheadline:** Sistem booking real-time dengan pilihan slot jam fleksibel, kalkulasi otomatis prime-time, dan konfirmasi instan via WhatsApp.
- **Metrik Social Proof:** **99.8%** (Akurasi Pencatatan Stok) • **3 Detik** (Proses Cetak Struk) • **Otomatis** (Rekap Laporan Harian)
- **CTA WhatsApp Aktif:** `Booking Lapangan Sekarang` → `https://wa.me/6281234567890?text=Halo%20SmashArena%20Badminton%20Center%2C%20saya%20tertarik%20dengan%20sistem%20booking%20real-time%20interaktif%2C%20pemilihan%20tanggal%20dan%20slot%20jam%20fleksibel%2C%20kalkulasi%20harga%20otomatis%20berdasarkan%20jam%20prime-time%2Freguler%2C%20serta%20generator%20kode%20booking%20otomatis%20via%20whatsapp.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Cek Jadwal & Booking Lapangan Bulu Tangkis
- **Deskripsi Modul:** Pilih lapangan bulu tangkis, tanggal main, dan slot jam kosong secara real-time di SmashArena Badminton Center.
- **Slot Jam Operasional:** `08:00 - 09:00`, `09:00 - 10:00`, `10:00 - 11:00`, `13:00 - 14:00`, `15:00 - 16:00`, `16:00 - 17:00`, `18:00 - 19:00`, `19:00 - 20:00`, `20:00 - 21:00`, `21:00 - 22:00`

### Langkah Alur Transaksi End-to-End
1. Pilih Lapangan & Tanggal Main
2. Pilih Slot Jam Tersedia
3. Isi Nama & Nomor WhatsApp
4. Terima Kode Booking Instan

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Court A - International Grade** | Karpet Vinyl Standar BWF | Rp 120.000 / jam | Tersedia |
| 2 | **Court B - Standard Pro** | Karpet Vinyl Premium | Rp 95.000 / jam | Tersedia |
| 3 | **Court C - Academy Arena** | Kayu Parquet + Vinyl | Rp 85.000 / jam | Tersedia |
| 4 | **VIP Tournament Court (Court 1)** | Full Arena Eksklusif | Rp 175.000 / jam | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang SmashArena Badminton Center)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Booking real-time interaktif** (Prioritas Utama) — Dirancang khusus di SmashArena Badminton Center untuk mendukung booking real-time interaktif secara cepat, rapi, dan nyaman bagi komunitas badminton lokal.
2. **Pemilihan tanggal** (Siap Pakai) — Dirancang khusus di SmashArena Badminton Center untuk mendukung pemilihan tanggal secara cepat, rapi, dan nyaman bagi komunitas badminton lokal.
3. **Kasir Cepat & Cetak Struk Instan** (3 Detik/Transaksi) — Antarmuka kasir ringan untuk melayani banyak transaksi harian tanpa antrean panjang.
4. **Kontrol Stok Real-Time Anti Selisih** (Zero Selisih) — Peringatan stok menipis otomatis dan riwayat keluar-masuk barang yang transparan.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `booking`
  - **Prefix Kode Transaksi:** `BKG-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor WhatsApp (`customer_phone`, `text`, wajib), Pilih Lapangan (`court_selection`, `select`, wajib), Tanggal Main (`booking_date`, `date`, wajib), Slot Jam (`time_slot`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
