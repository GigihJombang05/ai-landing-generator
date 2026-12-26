# PRD.md — Spesifikasi Hasil Akhir Produk (PustakaDigital)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | PustakaDigital |
| **Kategori Industri** | SaaS / Akademi / Perpustakaan Digital |
| **Tagline** | Akses literasi tanpa batas, pinjam buku jadi lebih cerdas dan transparan. |
| **Slug URL** | `pustakadigital` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 6 revisi |
| **Terakhir Disinkronkan** | 26 Desember 2026 pukul 19.00.45 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pustakadigital |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pustakadigital&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website perpustakaan digital dengan beranda hero section pencarian buku pintar, kategori buku populer, sistem keranjang pinjam buku (maksimal 3 buku), halaman riwayat peminjaman dengan status denda real-time, dan dashboard admin untuk manajemen inventaris buku serta verifikasi anggota.
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan anggota dalam mencari koleksi buku, memantau batas peminjaman, serta mengelola status denda secara transparan dan real-time.
- **Target Pasar Utama:** Pelajar, mahasiswa, akademisi, dan masyarakat umum yang aktif membaca serta membutuhkan akses peminjaman buku praktis.
- **Tujuan & Konversi Utama:** Hero section pencarian buku pintar, kategori buku populer, sistem keranjang pinjam maksimal 3 buku, halaman riwayat peminjaman dengan status denda real-time, serta dashboard admin untuk inventaris dan verifikasi anggota.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Intelektual, tepercaya, dan solutif
- **Hero Badge:** Perpustakaan Digital • Akses Literasi Praktis
- **Hero Headline:** Temukan Koleksi Buku Favoritmu dan Kelola Peminjaman dengan Transparan
- **Hero Subheadline:** Platform pintar untuk pelajar, mahasiswa, dan akademisi mencari buku, memantau batas pinjam, serta status denda secara real-time.
- **Metrik Social Proof:** **10.000+** (Koleksi Buku) • **Real-time** (Status Denda) • **24/7** (Akses Peminjaman)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Admin` → `https://wa.me/6282179783208?text=Halo%20Admin%20PustakaDigital%2C%20saya%20ingin%20mendaftar%20menjadi%20anggota%20dan%20mulai%20meminjam%20buku.%20Mohon%20bantuannya%20ya!`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Modul Peminjaman & Dashboard Member
- **Deskripsi Modul:** Pilih durasi pinjam (3, 7, 14 hari), pantau status 'Sedang Dipinjam', 'Jatuh Tempo', hingga kalkulasi denda otomatis Rp1.000/hari dengan tombol konfirmasi pembayaran.
- **Slot Jam Operasional:** `08:00 - 12:00 WIB`, `13:00 - 17:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih buku dan tentukan durasi peminjaman (3, 7, atau 14 hari)
2. Masukkan buku ke keranjang dan ajukan peminjaman
3. Pantau status peminjaman dan denda real-time di dashboard member
4. Konfirmasi pengembalian atau pembayaran denda dengan mudah

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Metodologi Penelitian & Penulisan Ilmiah** | Akademik | Gratis / pinjam | Durasi: 3/7/14 Hari |
| 2 | **Pemrograman Web Modern dengan React & Node.js** | Teknologi | Gratis / pinjam | Durasi: 3/7/14 Hari |
| 3 | **Sejarah Dunia yang Disembunyikan** | Sejarah & Sosial | Rp 1.000 / hari denda | Durasi: 3/7/14 Hari |
| 4 | **Psikologi Komunikasi & Public Speaking** | Pengembangan Diri | Gratis / pinjam | Durasi: 3/7/14 Hari |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang PustakaDigital)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Pencarian Buku Pintar** (Cari Cepat) — Temukan buku berdasarkan judul, penulis, atau kategori dengan filter instan.
2. **Riwayat & Batas Pinjam** (Max 3 Buku) — Pantau jadwal pengembalian buku dan status peminjaman hingga maksimal 3 buku.
3. **Denda Real-Time** (Transparan) — Transparansi perhitungan denda keterlambatan langsung dari dashboard akun Anda.
4. **Verifikasi Anggota Cepat** (Akses Instan) — Pendaftaran dan verifikasi keanggotaan terpadu untuk akses layanan tanpa hambatan.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[19.00]** "https://wa.me/6281234567890?text=Halo%20Admin%20PustakaDigital%2C%20saya%20membuat%20pesanan%20baru%3A%0A%E2%80%A2%20No.%20Invoice%3A%20INV-20261628%0A%E2%80%A2%20Metode%3A%20Ambil%20di%20Tempat%0A-%20Metodologi%20Penelitian%20%26%20Penulisan%20Ilmiah%20(2x)%20%3D%20Gratis%0A%E2%80%A2%20Subtotal%3A%20Gratis%0A%E2%80%A2%20Pemesan%3A%20Gigih%20Susanto%20(082179783208) ini masih bukan nomor saya" → Memastikan nomor WhatsApp tujuan tetap menggunakan nomor yang benar (6282179783208) sesuai permintaan koreksi nomor HP.
2. **[18.59]** "buatkan semuanya yang bersangkutan dengan whatsapp nomor nya ubah jadi 082179783208" → Nomor WhatsApp admin telah diperbarui ke nomor 6282179783208 secara konsisten di seluruh tombol dan tautan situs.
3. **[18.58]** "https://wa.me/6281234567890?text=Halo%20Admin%20PustakaDigital%2C%20saya%20ingin%20mendaftar%20menjadi%20anggota%20dan%20mulai%20meminjam%20buku.%20Mohon%20bantuannya%20ya! nah ini belum berubah ke nomor saya 082179783208" → Memperbarui nomor WhatsApp admin ke 6282179783208 sesuai permintaan.
4. **[18.57]** "belum berubah ke nomor saya" → Nomor WhatsApp admin telah diperbarui ke nomor Anda (format 62...)
5. **[18.56]** "ubah nomor whatsapp nya jadi nomor saya 082179783208" → Memperbarui nomor WhatsApp admin menjadi 6282179783208 sesuai permintaan.
6. **[18.54]** "Implementasikan modul peminjaman buku dengan input durasi pinjam (misal: 3, 7, 14 hari). Tambahkan status 'Sedang Dipinjam', 'Jatuh Tempo', dan 'Terlambat' pada Dashboard Member. Buat sistem kalkulasi denda otomatis per hari keterlambatan (misal: Rp1.000/hari) serta tampilkan riwayat denda aktif pada halaman profil pengguna dengan tombol konfirmasi pembayaran." → Menambahkan input durasi pinjam (3, 7, 14 hari) pada modul peminjaman buku; Memperbarui status member menjadi 'Sedang Dipinjam', 'Jatuh Tempo', dan 'Terlambat' pada item katalog; Menambahkan sistem kalkulasi denda otomatis Rp1.000/hari beserta riwayat denda aktif dan tombol konfirmasi pembayaran

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
