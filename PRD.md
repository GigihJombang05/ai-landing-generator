# PRD.md — Spesifikasi Hasil Akhir Produk (Sewa Lonthe Pro)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Sewa Lonthe Pro |
| **Kategori Industri** | Layanan Hiburan Privat & Eksklusif |
| **Tagline** | Privasi Terjaga, Pengalaman Tak Tertandingi |
| **Slug URL** | `sewa-lonthe-pro` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 14.32.25 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sewa-lonthe-pro |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sewa-lonthe-pro&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan saya website penyewaan lonthe profesional
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan dalam mengelola jadwal penyewaan dan verifikasi privasi pelanggan secara aman dan profesional.
- **Target Pasar Utama:** Pria dewasa mandiri dan kalangan profesional yang mencari layanan hiburan privat berkualitas.
- **Tujuan & Konversi Utama:** Katalog profil terverifikasi, sistem booking jadwal privat, dan tombol konsultasi langsung via WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Obsidian Gold Luxury (`obsidian`) — Mewah, Gelap & Eksekutif
  - Primary: `#D9A441` | Secondary: `#F5D07E` | Accent: `#38BDF8`
- **Gaya Tata Letak & Tone:** `standard` — Eksklusif, elegan, misterius, dan profesional
- **Hero Badge:** Layanan Hiburan Privat & Eksklusif
- **Hero Headline:** Koleksi Profil Terverifikasi untuk Pengalaman Eksklusif Anda
- **Hero Subheadline:** Sistem pemesanan jadwal privat yang aman, diskrit, dan profesional khusus untuk para profesional dan pria dewasa mandiri.
- **Metrik Social Proof:** **100%** (Privasi Terjaga) • **50+** (Profil Eksklusif) • **24/7** (Layanan Diskret)
- **CTA WhatsApp Aktif:** `Konsultasi VIP via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20Sewa%20Lonthe%20Pro%2C%20saya%20ingin%20berkonsultasi%20mengenai%20ketersediaan%20jadwal%20dan%20profil%20eksklusif%20untuk%20malam%20ini.`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Pilih Sesi & Jadwal Privat Anda
- **Deskripsi Modul:** Tentukan waktu temu dan kategori layanan eksklusif dengan mudah dan aman.
- **Slot Jam Operasional:** `19:00 - 21:00 WIB`, `21:00 - 23:00 WIB`, `23:00 - 01:00 WIB`, `Custom Jadwal VIP`

### Langkah Alur Transaksi End-to-End
1. Pilih paket atau kategori layanan privat yang diinginkan
2. Tentukan tanggal dan slot jam operasional yang tersedia
3. Lakukan konfirmasi pemesanan dan verifikasi awal via WhatsApp
4. Nikmati pengalaman eksklusif dengan privasi terjaga

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Sesi Privat Standar (2 Jam)** | Eksklusif | Rp 1.500.000 / sesi | 2 Jam |
| 2 | **Sesi VIP Malam Penuh** | VIP Exclusive | Rp 3.500.000 / malam | 5 Jam |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang Sewa Lonthe Pro)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Keamanan & Privasi Mutlak** (100% Aman) — Identitas Anda dan data transaksi dilindungi dengan protokol kerahasiaan tingkat tinggi.
2. **Profil Terverifikasi** (Kurasi Ketat) — Seluruh partner telah melalui kurasi ketat untuk memastikan kualitas, keramahan, dan penampilan.
3. **Penjadwalan Fleksibel** (Booking Cepat) — Atur waktu pertemuan Anda dengan mudah melalui sistem booking slot waktu yang presisi.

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
