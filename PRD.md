# PRD.md — Spesifikasi Hasil Akhir Produk (SenyumRapi Dental Care)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | SenyumRapi Dental Care |
| **Kategori Industri** | Klinik Gigi & Estetika Medis |
| **Tagline** | Senyum Sehat dan Percaya Diri Dimulai dari Sini |
| **Slug URL** | `senyumrapi-dental-care` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 10.15.53 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=senyumrapi-dental-care |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=senyumrapi-dental-care&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website untuk klinik gigi modern bernama "SenyumRapi Dental Care".

Nuansa visual: terang, higienis, ramah, dan menenangkan dengan kombinasi warna putih bersih, hijau mint/teal lembut, dan abu-abu gelap untuk teks.

Fitur dan alur bisnis utama:
1. Hero bersih dengan judul "Perawatan Gigi Nyaman & Modern untuk Seluruh Keluarga" dan indikator "Buka Hari Ini: 09.00 - 21.00 WIB".
2. Daftar layanan beserta estimasi durasi dan harga:
   - Scaling & Pembersihan Karang Gigi (45 menit - Rp 250.000)
   - Tambal Gigi Estetik (45 menit - Rp 300.000)
   - Bleaching / Pemutihan Gigi (60 menit - Rp 1.500.000)
   - Konsultasi & Pemasangan Behel (60 menit - mulai Rp 4.500.000)
3. Fitur Booking Jadwal 3 langkah: pilih layanan, pilih tanggal & slot jam tersedia, lalu isi nama dan nomor WhatsApp untuk mendapatkan kode booking.
4. Profil singkat tim dokter gigi (3 dokter), testimoni pasien, FAQ singkat, dan lokasi klinik lengkap dengan tombol arah peta.
- **Masalah / Tantangan yang Diselesaikan:** Memberikan kemudahan bagi pasien dalam mengakses informasi layanan kesehatan gigi yang transparan, melihat estimasi harga dan durasi, serta melakukan booking jadwal secara online tanpa antre.
- **Target Pasar Utama:** Keluarga modern, pekerja profesional, dan masyarakat umum yang mengutamakan kesehatan dan estetika gigi dengan pelayanan yang nyaman serta higienis.
- **Tujuan & Konversi Utama:** Fitur booking jadwal 3 langkah (pilih layanan, tanggal/slot jam, konfirmasi WhatsApp), katalog layanan lengkap dengan harga dan durasi, profil dokter gigi, testimoni pasien, serta informasi lokasi klinik.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, higienis, ramah, dan menenangkan
- **Hero Badge:** Buka Hari Ini • Booking Jadwal Tanpa Antre
- **Hero Headline:** Senyum Sehat dan Percaya Diri Dimulai dari Sini
- **Hero Subheadline:** Klinik gigi modern dengan peralatan steril higienis, dokter spesialis berpengalaman, dan layanan perawatan gigi tanpa rasa sakit.
- **Metrik Social Proof:** **15+** (Tahun Pengalaman) • **10.000+** (Pasien Senyum Puas) • **100%** (Steril & Higienis)
- **CTA WhatsApp Aktif:** `Booking Jadwal via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20SenyumRapi%20Dental%20Care%2C%20saya%20ingin%20melakukan%20booking%20jadwal%20konsultasi%2Fperawatan%20gigi.`

---

## 4. Alur Bisnis Fungsional Produksi (`appointment`)

- **Judul Modul:** Pilih Layanan & Jadwal Kunjungan Anda
- **Deskripsi Modul:** Pilih tindakan perawatan gigi, tentukan jadwal kunjungan bersama dokter gigi berpengalaman tanpa antre.
- **Slot Jam Operasional:** `09:00 - 10:00 WIB`, `11:00 - 12:00 WIB`, `13:00 - 14:00 WIB`, `15:00 - 16:00 WIB`, `17:00 - 18:00 WIB`, `19:00 - 20:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis layanan perawatan gigi yang Anda butuhkan
2. Tentukan tanggal dan slot jam kedatangan yang tersedia
3. Klik tombol booking untuk konfirmasi instan via WhatsApp
4. Datang ke klinik sesuai jadwal tanpa perlu antre lama

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Pembersihan Karang Gigi (Scaling)** | Perawatan Preventif | Rp 250.000 / sesi | Durasi: 45 Menit |
| 2 | **Pemasangan Behel / Orthodontic** | Estetika Gigi | Rp 4.500.000 / paket awal | Durasi: 60 Menit |
| 3 | **Pemutihan Gigi (Teeth Bleaching)** | Estetika Gigi | Rp 1.800.000 / sesi | Durasi: 60 Menit |
| 4 | **Penambalan Gigi Estetik (Composite Filling)** | Konservasi Gigi | Rp 350.000 / gigi | Durasi: 45 Menit |
| 5 | **Pencabutan Gigi (Tooth Extraction)** | Bedah Minor | Rp 300.000 / gigi | Durasi: 30 Menit |
| 6 | **Konsultasi Dokter Gigi Umum & Spesialis** | Konsultasi | Rp 100.000 / sesi | Durasi: 30 Menit |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — appointment)
4. Tentang Kami / About (#about — Tentang SenyumRapi Dental Care)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Sterilisasi Medis Ketat** (Standar Medis) — Protokol higienis berstandar internasional untuk menjamin keamanan setiap pasien.
2. **Dokter Spesialis Ramah** (Dokter Profesional) — Ditangani langsung oleh dokter gigi berpengalaman yang sabar dan komunikatif.
3. **Booking Tanpa Antre** (Hemat Waktu) — Pilih jadwal kunjungan Anda dengan mudah melalui sistem online instan.
4. **Peralatan Canggih** (Teknologi Modern) — Teknologi dental terkini untuk hasil perawatan yang akurat dan estetik maksimal.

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
