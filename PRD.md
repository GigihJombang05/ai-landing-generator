# PRD.md — Spesifikasi Hasil Akhir Produk (SewaLonte Profesional)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | SewaLonte Profesional |
| **Kategori Industri** | Layanan Pendampingan & Hiburan Eksklusif |
| **Tagline** | Kenyamanan dan Pendampingan Berkelas dalam Genggaman Privasi Penuh |
| **Slug URL** | `sewalonte-profesional` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 12.04.58 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sewalonte-profesional |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sewalonte-profesional&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan saya website penyewaan lonte
- **Masalah / Tantangan yang Diselesaikan:** Menghadapi kesulitan dalam mengelola pemesanan secara diskrit, aman, dan terpercaya bagi klien yang membutuhkan layanan pendamping.
- **Target Pasar Utama:** Pria dewasa, eksekutif, dan wisatawan yang mencari layanan hiburan serta pendampingan eksklusif
- **Tujuan & Konversi Utama:** Katalog profil terkurasi, sistem booking privat, integrasi chat WhatsApp rahasia, dan informasi tarif transparan

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Obsidian Gold Luxury (`obsidian`) — Mewah, Gelap & Eksekutif
  - Primary: `#D9A441` | Secondary: `#F5D07E` | Accent: `#38BDF8`
- **Gaya Tata Letak & Tone:** `standard` — Eksklusif, misterius, profesional, dan sangat menjaga privasi
- **Hero Badge:** Privasi 100% Terjaga • Konsultasi Eksklusif
- **Hero Headline:** Pendampingan Profesional dan Eksklusif untuk Eksekutif & Wisatawan
- **Hero Subheadline:** Temukan profil pendamping terkurasi terbaik dengan sistem pemesanan privat, aman, dan transparan sesuai kebutuhan Anda.
- **Metrik Social Proof:** **100%** (Kerahasiaan Klien) • **50+** (Pendamping Terkurasi) • **24/7** (Layanan Concierge)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Rahasia` → `https://wa.me/6281234567890?text=Halo%20SewaLonte%20Profesional%2C%20saya%20ingin%20berkonsultasi%20secara%20privat%20mengenai%20layanan%20pendampingan%20eksklusif.`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Sistem Pemesanan Privat
- **Deskripsi Modul:** Pilih jadwal dan layanan pendampingan eksklusif dengan 4 langkah mudah
- **Slot Jam Operasional:** `18:00 - 21:00`, `20:00 - 23:00`, `Full Day Eksekutif`

### Langkah Alur Transaksi End-to-End
1. Pilih profil pendamping atau paket layanan di katalog
2. Tentukan durasi dan jadwal pertemuan yang diinginkan
3. Konfirmasi pemesanan dan detail melalui WhatsApp rahasia
4. Nikmati layanan pendampingan profesional dengan privasi penuh

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Pendampingan Dinner & Acara Formal** | Eksklusif | Rp 1.500.000 / sesi | Durasi 3 Jam |
| 2 | **City Tour & Hiburan VIP** | Wisatawan | Rp 3.000.000 / hari | Durasi 6 Jam |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang SewaLonte Profesional)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Privasi Terjamin** (Keamanan 100%) — Seluruh data klien dan riwayat transaksi dijaga kerahasiaannya dengan sistem keamanan ketat.
2. **Profil Terkurasi** (Standar Tinggi) — Pendamping berpendidikan, beretika tinggi, dan siap menemani berbagai acara formal maupun santai.
3. **Booking Fleksibel** (Respon Cepat) — Atur jadwal pertemuan dengan mudah melalui sistem reservasi privat yang responsif.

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
