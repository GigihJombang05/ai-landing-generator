# PRD.md — Spesifikasi Hasil Akhir Produk (Pondok Pesantren As Salafiyyah As Syafiiyyah)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Pondok Pesantren As Salafiyyah As Syafiiyyah |
| **Kategori Industri** | Pesantren Modern & Portal Pendidikan Islam |
| **Tagline** | Membangun Generasi Qur'ani yang Unggul, Mandiri, dan Berwawasan Global |
| **Slug URL** | `pondok-pesantren-as-salafiyyah-as-syafiiyyah` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 09.44.40 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buat website portal resmi Pondok Pesantren As Salafiyyah As Syafiiyyah bergaya minimalis modern dengan warna toska segar dan putih bersih. Struktur halaman terbagi menjadi: 1. Pendaftaran Online Cepat (alur pendaftaran singkat dengan validasi NIK), 2. Dashboard Pembayaran (fitur riwayat pembayaran SPP/infaq via transfer bank dan VA), 3. E-Library Buku Santri (katalog interaktif buku panduan ibadah, yasin, tahlil, maulid diba', dan manaqib yang dilengkapi mode baca malam dan pencarian cepat). Pastikan UX sangat intuitif dan tombol CTA menonjol.
- **Masalah / Tantangan yang Diselesaikan:** Menyediakan portal digital terpadu untuk pendaftaran santri baru, transparansi pembayaran keuangan, dan akses literatur kitab secara online yang mudah diakses oleh wali santri.
- **Target Pasar Utama:** Orang tua/wali santri baru, calon santri, serta para santri aktif yang membutuhkan akses informasi dan literatur keagamaan secara cepat.
- **Tujuan & Konversi Utama:** Pendaftaran online cepat dengan validasi NIK, dashboard riwayat pembayaran SPP/infaq via transfer bank dan VA, serta E-Library buku santri interaktif dengan mode baca malam.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Religius, ramah keluarga, modern, dan menenangkan
- **Hero Badge:** Penerimaan Santri Baru • Tahun Ajaran 2024/2025
- **Hero Headline:** Membangun Generasi Qur'ani yang Unggul, Mandiri, dan Berwawasan Global
- **Hero Subheadline:** Portal digital terpadu Pondok Pesantren As Salafiyyah As Syafiiyyah untuk pendaftaran santri baru, transparansi keuangan, dan perpustakaan digital.
- **Metrik Social Proof:** **1.500+** (Santri Aktif Mukim) • **100%** (Transparansi Keuangan) • **500+** (Koleksi Kitab Digital)
- **CTA WhatsApp Aktif:** `Daftar Santri Baru Sekarang` → `https://wa.me/6281234567890?text=Halo%20Admin%20Pondok%20Pesantren%20As%20Salafiyyah%20As%20Syafiiyyah%2C%20saya%20ingin%20mendapatkan%20informasi%20lebih%20lanjut%20mengenai%20pendaftaran%20santri%20baru%20dan%20sistem%20pembayaran.`

---

## 4. Alur Bisnis Fungsional Produksi (`package_registration`)

- **Judul Modul:** Pilih Program & Jalur Pendaftaran Santri Baru
- **Deskripsi Modul:** Pilih jenjang pendidikan yang sesuai, lengkapi data diri, dan selesaikan administrasi dengan mudah
- **Slot Jam Operasional:** `Gelombang 1: Januari - April`, `Gelombang 2: Mei - Juli`, `Jalur Prestasi: Sepanjang Tahun`, `Jalur Reguler: Setiap Hari Kerja`

### Langkah Alur Transaksi End-to-End
1. Pilih jenjang pendidikan santri
2. Isi data diri & validasi NIK online
3. Lakukan pembayaran biaya pendaftaran
4. Unduh kartu ujian & bukti diterima

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Program Unggulan Tahfidz & Kitab Kuning (MTs)** | Tingkat Menengah Pertama | Rp 750.000 / pendaftaran | Sisa Kuota: 35 Santri |
| 2 | **Program Madrasah Aliyah (MA) Pesantren Modern** | Tingkat Menengah Atas | Rp 850.000 / pendaftaran | Sisa Kuota: 20 Santri |
| 3 | **Program Takhasus Kitab Salaf Murni** | Pendidikan Khusus | Rp 600.000 / pendaftaran | Sisa Kuota: 15 Santri |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — package_registration)
4. Tentang Kami / About (#about — Tentang Pondok Pesantren As Salafiyyah As Syafiiyyah)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Pendaftaran Online Cepat** (Proses Cepat) — Formulir pendaftaran santri baru yang praktis dilengkapi validasi NIK dan unduh bukti pendaftaran instan.
2. **Dashboard Keuangan SPP** (Transparan 24/7) — Wali santri dapat memantau tagihan bulanan, infaq, dan riwayat pembayaran secara real-time via VA.
3. **E-Library Kitab Digital** (Akses Tanpa Batas) — Perpustakaan digital interaktif berisi ratusan kitab salaf dan buku umum dengan mode baca malam yang nyaman.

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
