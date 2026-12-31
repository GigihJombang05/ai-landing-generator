# PRD.md — Spesifikasi Hasil Akhir Produk (NusaPustaka Digital)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | NusaPustaka Digital |
| **Kategori Industri** | Sistem Informasi & Manajemen Perpustakaan |
| **Tagline** | Executive Command Center untuk Sirkulasi Buku & Kontrol Perpustakaan Modern |
| **Slug URL** | `nusapustaka-digital` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 2 revisi |
| **Terakhir Disinkronkan** | 31 Desember 2026 pukul 18.11.55 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nusapustaka-digital |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nusapustaka-digital&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web Single-Page Sistem Informasi Perpustakaan 'NusaPustaka Digital' berbasis Executive Command Center menggunakan HTML, Tailwind CSS CDN, Lucide Icons, dan JS modular. Sediakan 3 role: User (katalog, booking BKG-, cek denda), Kasir (peminjaman fisik, pengembalian, cetak struk 80mm), dan Admin (kelola buku, approval booking kurangi stok, laporan A4). Terapkan palet warna Slate #F8FAFC, Indigo #1E3A8A, Emerald #10B981, font Inter & Fira Code. Aturan: booking berlaku 48 jam, denda mutlak sistem (Rp1.000-Rp5.000/hari), dan stok berkurang saat admin approve booking. Buat UI interaktif dengan role switcher dan state tunggal.
- **Masalah / Tantangan yang Diselesaikan:** Mengelola sirkulasi buku fisik dan pemesanan digital secara terintegrasi dengan pencatatan denda otomatis serta pelaporan akurat untuk efisiensi operasional perpustakaan.
- **Target Pasar Utama:** Anggota perpustakaan, petugas sirkulasi atau kasir, serta kepala perpustakaan atau admin yang membutuhkan sistem kontrol terpusat.
- **Tujuan & Konversi Utama:** Executive Command Center 3 role (User, Kasir, Admin), sistem katalog dan booking online, manajemen peminjaman fisik, pencetakan struk 80mm, kalkulasi denda otomatis, dan laporan sirkulasi format A4.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Kredibel, & Efisien
- **Hero Badge:** Enterprise Library System
- **Hero Headline:** Transformasi Digital Manajemen Sirkulasi & Perpustakaan Modern
- **Hero Subheadline:** Kelola peminjaman fisik, booking digital, sanksi otomatis, dan pelaporan terpusat dalam satu Command Center multi-role.
- **Metrik Social Proof:** **24 Jam** (Estimasi Produksi Kilat) • **2.500+** (UMKM & Brand Terbantu) • **99.4%** (Pengiriman Tepat Deadline)
- **CTA WhatsApp Aktif:** `Akses Command Center` → `https://wa.me/6281234567890?text=Halo%20NusaPustaka%20Digital%2C%20saya%20tertarik%20dengan%20executive%20command%20center%203%20role%20(user%2C%20kasir%2C%20admin)%2C%20sistem%20katalog%20dan%20booking%20online%2C%20manajemen%20peminjaman%20fisik%2C%20pencetakan%20struk%2080mm%2C%20kalkulasi%20denda%20otomatis%2C%20dan%20laporan%20sirkulasi%20format%20a4.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Kalkulator Custom Order & Produksi NusaPustaka Digital
- **Deskripsi Modul:** Pilih produk cetak/manufaktur, atur spesifikasi ukuran, bahan, dan jumlah untuk melihat estimasi harga instan lalu konfirmasi order.

### Langkah Alur Transaksi End-to-End
1. Pilih Produk Custom
2. Atur Ukuran, Bahan & Jumlah
3. Cek Estimasi Harga Otomatis
4. Konfirmasi Order & Kirim WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Clean Code & Software Architecture Handbook** | Teknologi & Pemrograman | Gratis Stok: 5 Buku | Tersedia |
| 2 | **Strategic Enterprise Management & Leadership** | Bisnis & Manajemen | Gratis Stok: 3 Buku | Tersedia |
| 3 | **Modern UI/UX Design System Principles** | Desain & Kreatif | Gratis Stok: 4 Buku | Tersedia |
| 4 | **Advanced Data Analytics & AI for Business** | Sains & Data | Gratis Stok: 2 Buku | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang NusaPustaka Digital)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Executive Command Center 3 role (User** (Prioritas Utama) — Dirancang khusus di NusaPustaka Digital untuk mendukung executive command center 3 role (user secara cepat, rapi, dan nyaman bagi anggota perpustakaan.
2. **Kasir** (Siap Pakai) — Dirancang khusus di NusaPustaka Digital untuk mendukung kasir secara cepat, rapi, dan nyaman bagi anggota perpustakaan.
3. **Proses Kilat & Revisi Gesit** (Express Service) — Alur kerja ringkas dari brief hingga final artwork agar promo dan acara Anda tidak pernah terlambat.
4. **Warna Akurat & Bahan Premium** (HD Color Match) — Mesin cetak resolusi tinggi dengan pilihan kertas, stiker, dan kemasan yang kokoh serta rapi.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[18.11]** "semua tombol tombol dalam website ini tidak berfungsi" → Perbaikan event handler global window dan sinkronisasi fungsionalitas tombol booking, kasir, admin, dan pencarian
2. **[18.10]** "semua tombol dari website ini tidak berfungsi" → Gagal merevisi customHtml via gemini-3.5-flash-lite: Validasi sintaks JavaScript belum lolos setelah 0x sambung otomatis (Tag <script> belum tertutup (kode JavaScript terpotong sebelum </script>).). Coba kirim instruksi revisi yang lebih ringkas & spesifik untuk 1 bagian/fitur dulu.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **clean corporate**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `booking`
  - **Prefix Kode Transaksi:** `BKG-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Judul Buku (`book_title`, `select`, wajib), Nama Anggota (`borrower_name`, `text`, wajib), Tanggal Booking (`booking_date`, `date`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
