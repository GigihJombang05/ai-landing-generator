# PRD.md — Spesifikasi Hasil Akhir Produk (Arena Smash Badminton)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Arena Smash Badminton |
| **Kategori Industri** | Sewa Lapangan Bulu Tangkis & Coaching |
| **Tagline** | Booking Lapangan Badminton Cepat, Real-Time, Tanpa Ribet |
| **Slug URL** | `arena-smash-badminton` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 22.30.53 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=arena-smash-badminton |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=arena-smash-badminton&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola jadwal booking lapangan secara manual yang sering berbenturan dan lambatnya konfirmasi ketersediaan slot jam bagi pelanggan.
- **Target Pasar Utama:** Komunitas badminton lokal, pemain amatir, klub olahraga, dan pekerja kantoran yang mencari tempat sewa lapangan secara praktis.
- **Tujuan & Konversi Utama:** Sistem jadwal booking lapangan real-time, pilihan tanggal dan slot jam interaktif, serta pembuatan kode booking otomatis via WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Energik, Profesional, Sportif
- **Hero Badge:** Respon Instan & Real-Time
- **Hero Headline:** Sewa Lapangan Bulu Tangkis Favorit Anda dalam Hitungan Detik
- **Hero Subheadline:** Pilih jadwal, cek ketersediaan slot jam secara langsung, dan dapatkan kode booking otomatis via WhatsApp.
- **Metrik Social Proof:** **6+ Court** (Karpet Standar Turnamen) • **06–23** (Jam Operasional Harian) • **Instan** (Konfirmasi Slot via WA)
- **CTA WhatsApp Aktif:** `Cek Jadwal Lapangan` → `https://wa.me/6281234567890?text=Halo%20Arena%20Smash%20Badminton%2C%20saya%20tertarik%20dengan%20sistem%20jadwal%20booking%20lapangan%20real-time%2C%20pilihan%20tanggal%20dan%20slot%20jam%20interaktif%2C%20serta%20pembuatan%20kode%20booking%20otomatis%20via%20whatsapp.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Cek Jadwal & Booking Lapangan Bulu Tangkis
- **Deskripsi Modul:** Pilih lapangan bulu tangkis, tanggal main, dan slot jam kosong secara real-time di Arena Smash Badminton.
- **Slot Jam Operasional:** `08:00 - 09:00`, `09:00 - 10:00`, `10:00 - 11:00`, `13:00 - 14:00`, `15:00 - 16:00`, `16:00 - 17:00`, `18:00 - 19:00`, `19:00 - 20:00`, `20:00 - 21:00`, `21:00 - 22:00`

### Langkah Alur Transaksi End-to-End
1. Pilih Lapangan & Tanggal Main
2. Pilih Slot Jam Tersedia
3. Isi Nama & Nomor WhatsApp
4. Terima Kode Booking Instan

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Lapangan VIP Interlock (Karpet Standar BWF)** | Sewa Per Jam | Rp 120.000 / jam | Tersedia |
| 2 | **Lapangan Reguler Vinyl** | Sewa Per Jam | Rp 85.000 / jam | Tersedia |
| 3 | **Sesi Sparring & Coaching Privat** | Pelatihan | Rp 150.000 / sesi | Tersedia |
| 4 | **Paket Member Bulanan (20 Jam)** | Langganan | Rp 1.600.000 / bulan | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang Arena Smash Badminton)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Jadwal booking lapangan real-time** (Prioritas Utama) — Dirancang khusus di Arena Smash Badminton untuk mendukung jadwal booking lapangan real-time secara cepat, rapi, dan nyaman bagi komunitas badminton lokal.
2. **Pilihan tanggal** (Siap Pakai) — Dirancang khusus di Arena Smash Badminton untuk mendukung pilihan tanggal secara cepat, rapi, dan nyaman bagi komunitas badminton lokal.
3. **Cek Slot & Booking Cepat** (Fast Booking) — Pesan jadwal main harian maupun rutin mingguan hanya dalam hitungan detik langsung ke admin.
4. **Karpet & Pencahayaan Standar Pro** (Pro Court) — Lantai empuk anti-cedera dan lampu LED anti-silau untuk pengalaman bermain lebih maksimal.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **clean corporate**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `booking`
  - **Prefix Kode Transaksi:** `BKG-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor WhatsApp (`customerphone`, `text`, wajib), Tanggal Main (`bookingdate`, `date`, wajib), Pilih Jam (`timeslot`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
