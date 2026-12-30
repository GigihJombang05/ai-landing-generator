# PRD.md — Spesifikasi Hasil Akhir Produk (Perpustakaan Cendekia)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Perpustakaan Cendekia |
| **Kategori Industri** | Pendidikan & Perpustakaan Digital |
| **Tagline** | Jelajahi Dunia Literasi dengan Kenyamanan Ruang Hijau & Sistem Modern |
| **Slug URL** | `perpustakaan-cendekia` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 5 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 14.12.29 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=perpustakaan-cendekia |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=perpustakaan-cendekia&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Bangun aplikasi web 'Perpustakaan Cendekia' (Perpustakaan Umum & Sekolah) dengan 2 role: 1. Anggota & Siswa (Fitur: Jelajah Koleksi 2000+ judul, Booking mandiri 24 jam, Riwayat Peminjaman, Kartu Anggota Digital ber-QR Code). 2. Pustakawan & Admin (Fitur: Sirkulasi Pinjam/Kembali, Kalkulasi denda otomatis, Kelola Inventaris buku termasuk status Rusak/Hilang & denda harga beli, Laporan & Buku Terpopuler, serta pengingat WA H-1). Gunakan tema Botanical / Quiet Sanctuary (Palet: #2b4c3f, #738678, #d4a373, #f4f1ea, Teks #2c3531), tipografi Lora + Plus Jakarta Sans, mode terang. Alur: Anggota cari & booking buku -> Pustakawan verifikasi sirkulasi -> Pengembalian & denda otomatis -> Laporan akhir.
- **Masalah / Tantangan yang Diselesaikan:** Mengelola sirkulasi peminjaman ribuan buku, inventaris fisik yang rawan rusak/hilang, serta pencatatan denda secara manual yang tidak efisien bagi anggota dan pustakawan.
- **Target Pasar Utama:** Siswa sekolah, masyarakat umum pembaca setia, serta tim pustakawan dan admin sekolah/daerah
- **Tujuan & Konversi Utama:** Jelajah koleksi 2000+ judul, booking mandiri 24 jam, kartu anggota digital ber-QR Code, sirkulasi pinjam-kembali, kalkulator denda otomatis, kelola inventaris, laporan buku terpopuler, dan integrasi pengingat WhatsApp H-1.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Botanical Quiet Sanctuary yang menenangkan
- **Hero Badge:** Perpustakaan Digital Terpadu 24/7
- **Hero Headline:** Temukan Koleksi Pustaka Terbaik dan Kelola Sirkulasi Tanpa Batas
- **Hero Subheadline:** Akses 2000+ judul buku, booking mandiri secara instan, dan nikmati kartu anggota digital ber-QR Code untuk kemudahan literasi Anda.
- **Metrik Social Proof:** **98%** (Tingkat Kepuasan Klien) • **3x** (Lebih Cepat & Efisien) • **24/7** (Dukungan Responsif)
- **CTA WhatsApp Aktif:** `Jelajah Koleksi Buku` → `https://wa.me/6281234567890?text=Halo%20Perpustakaan%20Cendekia%2C%20saya%20tertarik%20dengan%20jelajah%20koleksi%202000%2B%20judul%2C%20booking%20mandiri%2024%20jam%2C%20kartu%20anggota%20digital%20ber-qr%20code%2C%20sirkulasi%20pinjam-kembali%2C%20kalkulator%20denda%20otomatis%2C%20kelola%20inventaris%2C%20laporan%20buku%20terpopuler%2C%20dan%20integrasi%20pengingat%20whatsapp%20h-1.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`package_registration`)

- **Judul Modul:** Pilih Layanan & Mulai Konsultasi Perpustakaan Cendekia
- **Deskripsi Modul:** Pilih paket layanan yang sesuai kebutuhan Anda, isi data singkat, dan tim kami akan segera menghubungi Anda.

### Langkah Alur Transaksi End-to-End
1. Pilih Paket Layanan
2. Lengkapi Data & Kebutuhan
3. Kirim Permintaan Konsultasi
4. Terhubung Langsung via WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Filsafat & Peradaban Nusantara** | Sains & Humaniora | Gratis Pinjam 7 Hari | Tersedia |
| 2 | **Arsitektur Hijau Perkotaan** | Sains & Teknologi | Gratis Pinjam 7 Hari | Tersedia |
| 3 | **Sastra Klasik Indonesia** | Fiksi & Sastra | Gratis Pinjam 7 Hari | Tersedia |
| 4 | **Ekonomi Digital & UMKM** | Bisnis & Ekonomi | Gratis Pinjam 7 Hari | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — package_registration)
4. Tentang Kami / About (#about — Tentang Perpustakaan Cendekia)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Jelajah koleksi 2000** (Prioritas Utama) — Dirancang khusus di Perpustakaan Cendekia untuk mendukung jelajah koleksi 2000 secara cepat, rapi, dan nyaman bagi siswa sekolah.
2. **Judul** (Siap Pakai) — Dirancang khusus di Perpustakaan Cendekia untuk mendukung judul secara cepat, rapi, dan nyaman bagi siswa sekolah.
3. **Strategi Tepat Sasaran** (Tailored Plan) — Setiap rekomendasi dirancang mengikuti profil target pasar dan kebutuhan spesifik bisnis Anda.
4. **Eksekusi Cepat & Responsif** (Fast Delivery) — Respon cepat dan implementasi terukur agar Anda segera merasakan dampak positifnya.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[14.12]** "ubah nomor whatsapp nya jadi 082179783208, ubah semua yang bersangkutan dengan whatsapp" → Mengubah nomor WhatsApp default dan placeholder formulir menjadi 082179783208; Menyesuaikan fungsi submitOrderToBackend untuk nomor baru
2. **[14.08]** "ubah nomor whatsapp nya jadi nomor pemboking yang di masukan ke formulir booking tadi" → Mengarahkan nomor WhatsApp tujuan konfirmasi menggunakan nomor WhatsApp yang diinputkan pengguna pada formulir booking
3. **[13.56]** "buatkan langsung mengarah ke wa buka aplikasi wa" → Mengubah URL WhatsApp pada submit order agar langsung membuka aplikasi WhatsApp (wa.me) dengan format teks yang rapi
4. **[13.55]** "api.whatsapp.com diblokir.
api.whatsapp.com menolak untuk terhubung.
ERR_BLOCKED_BY_RESPONSE" → Mengganti domain api.whatsapp.com/wa.me yang diblokir dengan fallback aman wa.link atau mailto/copy clipboard interaktif; Memperbaiki fungsionalitas submit WhatsApp
5. **[13.53]** "di bagian pop upBooking Berhasil Dicatat buatkan di tombol Kirim Konfirmasi ke WhatsApp menuju ke nomor pembooking ( contoh Alex, WA : 082179783208 )" → Memperbarui tombol Kirim Konfirmasi ke WhatsApp di pop up booking agar mengarah ke nomor pembooking yang diinput (contoh: 082179783208)

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `booking`
  - **Prefix Kode Transaksi:** `REG-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Judul Buku Pilihan (`book_title`, `select`, wajib), Nomor Anggota / NIS (`member_id`, `text`, wajib), Tanggal Ambil / Booking (`borrow_date`, `date`, wajib), Nomor WhatsApp Aktif (`whatsapp_number`, `text`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
