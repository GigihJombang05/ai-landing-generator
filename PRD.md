# PRD.md — Spesifikasi Hasil Akhir Produk (Living Space Kos)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Living Space Kos |
| **Kategori Industri** | Properti Kos & Hunian Eksklusif |
| **Tagline** | Temukan Hunian Nyaman dan Strategis Sesuai Gaya Hidup Anda |
| **Slug URL** | `living-space-kos` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 09.23.11 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=living-space-kos |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=living-space-kos&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website landing page kos dengan tema Modern Minimalis bernuansa Earthy Warm (krem, putih, aksen kayu). Fitur utama: Banner hero foto kamar terbaik, tombol 'Cek Ketersediaan', filter tipe kamar (AC/Non-AC), daftar fasilitas lengkap dengan ikon, kalkulator estimasi harga bulanan, dan tombol CTA WhatsApp untuk konfirmasi survei langsung.
- **Masalah / Tantangan yang Diselesaikan:** Calon penyewa sering kesulitan mendapatkan informasi real-time mengenai ketersediaan kamar, rincian fasilitas, dan estimasi biaya sewa bulanan secara transparan.
- **Target Pasar Utama:** Mahasiswa dan pekerja profesional muda yang mencari hunian kos nyaman dengan fasilitas lengkap di lokasi strategis.
- **Tujuan & Konversi Utama:** Banner hero foto kamar, filter tipe kamar (AC/Non-AC), daftar fasilitas berikon, kalkulator estimasi harga bulanan, tombol Cek Ketersediaan, dan tombol CTA WhatsApp untuk konfirmasi survei langsung.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Ramah, Hangat, Transparan, dan Profesional
- **Hero Badge:** Buka Setiap Hari • Survei Kamar Langsung
- **Hero Headline:** Temukan Hunian Nyaman dan Strategis Sesuai Gaya Hidup Anda
- **Hero Subheadline:** Living Space Kos menyediakan kamar eksklusif berfasilitas lengkap dengan harga transparan untuk mahasiswa dan profesional muda.
- **Metrik Social Proof:** **100%** (Fasilitas Wi-Fi Cepat) • **24 Jam** (Keamanan & CCTV) • **0 Rupiah** (Biaya Tersembunyi)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Admin` → `https://wa.me/6281234567890?text=Halo%20Admin%20Living%20Space%20Kos%2C%20saya%20ingin%20menanyakan%20ketersediaan%20kamar%20dan%20menjadwalkan%20survei%20lokasi.`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Pilih Tipe Kamar & Jadwalkan Survei
- **Deskripsi Modul:** Pilih hunian ideal Anda dan konfirmasi ketersediaan kamar secara instan via WhatsApp
- **Slot Jam Operasional:** `09:00 - 10:00 WIB`, `13:00 - 14:00 WIB`, `16:00 - 17:00 WIB`, `19:00 - 20:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih tipe kamar kos yang sesuai kebutuhan (AC / Non-AC / VIP)
2. Gunakan kalkulator estimasi untuk melihat rincian biaya sewa
3. Klik tombol Cek Ketersediaan untuk terhubung ke WhatsApp Admin
4. Atur jadwal survei langsung ke lokasi bersama pengelola

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kamar Standar Non-AC** | Ekonomis | Rp 1.200.000 / bulan | Sisa 3 kamar |
| 2 | **Kamar Deluxe AC** | Favorit | Rp 1.800.000 / bulan | Sisa 2 kamar |
| 3 | **Kamar VIP Eksklusif** | Premium | Rp 2.500.000 / bulan | Sisa 1 kamar |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang Living Space Kos)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Keamanan 24 Jam** (Aman & Tenang) — Dilengkapi kamera CCTV di area publik dan penjaga kos yang siaga untuk keamanan Anda.
2. **Wi-Fi Super Cepat** (Anti Lemot) — Koneksi internet stabil berkecepatan tinggi untuk kuliah online, kerja remote, dan streaming.
3. **Kebersihan Terjaga** (Bersih & Higienis) — Layanan kebersihan area umum secara rutin demi menjaga kesehatan dan kenyamanan penghuni.
4. **Akses Fleksibel 24/7** (Bebas Jam Malam) — Kemudahan akses keluar masuk kos bagi penghuni dengan sistem kunci gerbang mandiri yang aman.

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
