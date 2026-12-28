# PRD.md — Spesifikasi Hasil Akhir Produk (SmashArena Badminton Center)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | SmashArena Badminton Center |
| **Kategori Industri** | Olahraga & Sewa Lapangan |
| **Tagline** | Booking Lapangan Badminton Instan, Tanpa Bentrok, Langsung Main! |
| **Slug URL** | `smasharena-badminton-center` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 11.35.42 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton-center |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton-center&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola jadwal booking lapangan secara manual yang sering terjadi bentrok waktu antar pemain dan proses konfirmasi pembayaran yang lambat.
- **Target Pasar Utama:** Komunitas badminton lokal, klub latihan privat, pekerja kantoran yang mencari tempat olahraga sepulang kerja, dan mahasiswa.
- **Tujuan & Konversi Utama:** Sistem booking lapangan real-time, pilihan kalender tanggal & slot jam, kalkulasi harga otomatis berdasarkan jam prime-time/reguler, dan generate kode booking via WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Energetik, Sporty, Cepat, dan Profesional
- **Hero Badge:** Buka Setiap Hari • Booking Online Instan
- **Hero Headline:** Booking Lapangan Badminton Tanpa Bentrok, Langsung Main!
- **Hero Subheadline:** Sistem reservasi real-time khusus untuk komunitas, klub privat, dan pencinta bulu tangkis di SmashArena Badminton Center.
- **Metrik Social Proof:** **4** (Lapangan Standar Internasional) • **100%** (Anti Bentrok & Real-Time) • **15K+** (Pemain & Member Puas)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Admin` → `https://wa.me/6281234567890?text=Halo%20Admin%20SmashArena%20Badminton%20Center%2C%20saya%20ingin%20booking%20lapangan%20badminton%20untuk%20tanggal%20%5BPilih%20Tanggal%5D%20pada%20pukul%20%5BPilih%20Jam%5D.%20Mohon%20info%20ketersediaannya.`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Pilih Lapangan & Slot Jam Sparing Anda
- **Deskripsi Modul:** Pilih jenis lapangan, tentukan tanggal, pilih jam main, lalu amankan jadwal lewat WhatsApp.
- **Slot Jam Operasional:** `08:00 - 10:00 (Reguler)`, `10:00 - 12:00 (Reguler)`, `14:00 - 16:00 (Reguler)`, `17:00 - 19:00 (Prime-Time)`, `19:00 - 21:00 (Prime-Time)`, `21:00 - 23:00 (Prime-Time)`

### Langkah Alur Transaksi End-to-End
1. Pilih lapangan & kategori waktu (Reguler / Prime-Time)
2. Tentukan durasi bermain (per jam)
3. Klik tombol booking dan sistem otomatis merangkum pesanan
4. Kirim format ke WhatsApp Admin untuk konfirmasi kode booking

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Lapangan 1 (Karpet Vinyl Premium)** | Reguler (Pagi - Siang) | Rp 60.000 / jam | Sisa 3 slot hari ini |
| 2 | **Lapangan 2 (Karpet Interlock Standar Turnamen)** | Prime-Time (Malam) | Rp 95.000 / jam | Sisa 1 slot prime-time |
| 3 | **Lapangan 3 (VIP Court)** | Prime-Time (Malam) | Rp 110.000 / jam | Sisa 2 slot |
| 4 | **Lapangan 4 (Reguler)** | Reguler (Sore) | Rp 75.000 / jam | Sisa 4 slot |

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
1. **Booking Real-Time** (100% Akurat) — Pilih tanggal dan jam kosong secara instan tanpa takut jadwal bentrok.
2. **Karpet Interlock & Vinyl** (Standar BWF) — Permukaan lapangan anti-slip berstandar turnamen untuk kenyamanan lutut Anda.
3. **Prime-Time & Reguler** (08:00 - 23:00) — Pilihan jam fleksibel dari pagi hingga malam hari sesuai kebutuhan latihan Anda.
4. **Fasilitas Pendukung Lengkap** (Nyaman & Bersih) — Tersedia area parkir luas, ruang ganti bersih, toilet, dan kantin sehat.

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
