# PRD.md — Spesifikasi Hasil Akhir Produk (EduSmart Academy)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | EduSmart Academy |
| **Kategori Industri** | Akademi & Institusi Pendidikan |
| **Tagline** | Masa Depan Gemilang Dimulai dari Pendaftaran yang Mudah dan Transparan |
| **Slug URL** | `edusmart-academy` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 13.17.47 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=edusmart-academy |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=edusmart-academy&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan portal resmi institusi pendidikan bernama EduSmart Academy dengan layanan pendaftaran online PSB kode REG dan kuota seat otomatis, cek status pendaftar, unggah bukti pembayaran, serta jadwal harian & brosur.
- **Masalah / Tantangan yang Diselesaikan:** Orang tua calon siswa sering mengalami kesulitan dalam memantau sisa kuota kursi secara real-time, memverifikasi status kelulusan seleksi, dan mengunggah dokumen pendaftaran secara terpusat tanpa harus bolak-balik datang ke sekolah.
- **Target Pasar Utama:** Orang tua murid milenial dan calon siswa baru dari tingkat SD, SMP, hingga SMA/K yang mencari institusi pendidikan unggulan dengan sistem administrasi yang transparan, modern, dan serba digital.
- **Tujuan & Konversi Utama:** Formulir pendaftaran online PSB dengan kode unik REG dan kuota seat otomatis, sistem cek status pendaftar, fitur unggah bukti pembayaran, jadwal kegiatan harian, serta unduh brosur informasi sekolah.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Ungu Royal Tech (`royal`) — Inovatif, Futuristik & Eksklusif
  - Primary: `#6D28D9` | Secondary: `#8B5CF6` | Accent: `#EC4899`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, modern, terpercaya, dan informatif
- **Hero Badge:** Penerimaan Siswa Baru • Tahun Ajaran 2025/2026
- **Hero Headline:** Wujudkan Masa Depan Gemilang Buah Hati Bersama EduSmart Academy
- **Hero Subheadline:** Daftar sekolah online dengan sistem kuota seat real-time, transparansi seleksi, dan administrasi serba digital yang mudah.
- **Metrik Social Proof:** **100%** (Kurikulum Nasional Plus) • **15+** (Ekstrakurikuler Unggulan) • **98%** (Lulusan Masuk PTN Favorit)
- **CTA WhatsApp Aktif:** `Daftar PSB Online Sekarang` → `https://wa.me/6281234567890?text=Halo%20Admin%20EduSmart%20Academy%2C%20saya%20ingin%20mendaftarkan%20anak%20saya%20untuk%20PSB%20tahun%20ajaran%20ini%20dan%20ingin%20mengetahui%20panduan%20pengisian%20formulir%20dengan%20kode%20REG.`

---

## 4. Alur Bisnis Fungsional Produksi (`package_registration`)

- **Judul Modul:** Pilih Jenjang & Paket Pendaftaran PSB
- **Deskripsi Modul:** Pilih tingkat pendidikan, cek ketersediaan kuota kursi, dan amankan bangku sekolah pilihan Anda sekarang juga.
- **Slot Jam Operasional:** `Gelombang 1: 01 - 30 November 2024`, `Gelombang 2: 01 - 31 Desember 2024`, `Gelombang 3: 01 - 31 Januari 2025`

### Langkah Alur Transaksi End-to-End
1. Pilih jenjang sekolah (SD, SMP, atau SMA/K) yang diinginkan
2. Klik daftar dan lengkapi formulir online untuk mendapatkan kode REG
3. Lakukan pembayaran biaya pendaftaran & unggah bukti transfer
4. Pantau status seleksi dan tunggu jadwal tes masuk dari panitia

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Pendaftaran SD EduSmart Academy** | Tingkat Dasar | Rp 250.000 / pendaftar | Sisa 12 Kursi |
| 2 | **Pendaftaran SMP EduSmart Academy** | Tingkat Menengah Pertama | Rp 350.000 / pendaftar | Sisa 8 Kursi |
| 3 | **Pendaftaran SMA/K EduSmart Academy** | Tingkat Menengah Atas/Kejuruan | Rp 500.000 / pendaftar | Sisa 5 Kursi |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — package_registration)
4. Tentang Kami / About (#about — Tentang EduSmart Academy)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kode Unik REG Otomatis** (Real-time Tracking) — Setiap pendaftar mendapatkan nomor registrasi unik untuk melacak seluruh tahapan seleksi secara transparan.
2. **Cek Status Seleksi Instan** (Akses 24/7) — Orang tua dapat memantau hasil verifikasi berkas dan ujian masuk kapan saja tanpa harus datang ke sekolah.
3. **Upload Dokumen Terpusat** (Paperless System) — Unggah rapor, akta kelahiran, dan kartu keluarga langsung dari smartphone dengan aman dan praktis.
4. **Kuota Kursi Terbatas** (Eksklusif & Terjaga) — Sistem otomatis menutup pendaftaran kelas tertentu jika kuota sudah terpenuhi guna menjaga kualitas rasio kelas.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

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
