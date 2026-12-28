# PRD.md — Spesifikasi Hasil Akhir Produk (Aksara Digital Corpora)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Aksara Digital Corpora |
| **Kategori Industri** | B2B SaaS & Enterprise Software Agency |
| **Tagline** | Transformasi Digital Kelas Enterprise untuk Korporasi Masa Depan |
| **Slug URL** | `aksara-digital-corpora` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 1 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 14.04.28 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=aksara-digital-corpora |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=aksara-digital-corpora&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buat website profesional agensi web dengan tema Royal Blue (#1E40AF) dipadu background putih bersih (#F8FAFC) dan abu-abu terang. Gunakan tipografi sans-serif profesional, section social proof berupa logo klien besar yang bergeser otomatis, tabel paket layanan transparan, dan form booking jadwal meeting online yang terintegrasi langsung dengan kalender.
- **Masalah / Tantangan yang Diselesaikan:** Banyak perusahaan besar kesulitan menemukan partner pengembang web yang mampu menghadirkan standar keamanan enterprise, performa tinggi, dan estetika profesional yang selaras dengan citra brand mereka.
- **Target Pasar Utama:** Direktur IT, VP Marketing, dan pemilik perusahaan menengah hingga korporasi besar yang membutuhkan transformasi digital dan pembuatan website profesional.
- **Tujuan & Konversi Utama:** Section social proof logo klien bergeser otomatis, tabel paket layanan transparan, dan form booking jadwal meeting online terintegrasi kalender.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Rose Pearl Aesthetic (`rose`) — Elegan, Lembut & Premium Beauty
  - Primary: `#BE3E6A` | Secondary: `#E07A9A` | Accent: `#D4A373`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, otoritatif, inovatif, dan tepercaya
- **Hero Badge:** Buka Konsultasi • Solusi Software Enterprise
- **Hero Headline:** Transformasi Digital Kelas Enterprise untuk Korporasi Masa Depan
- **Hero Subheadline:** Kami membangun arsitektur web berperforma tinggi, aman, dan berstandar korporasi untuk mendongkrak kredibilitas bisnis Anda.
- **Metrik Social Proof:** **100+** (Proyek Korporasi Selesai) • **99.9%** (Uptime Sistem Enterprise) • **10+ Tahun** (Pengalaman Industri)
- **CTA WhatsApp Aktif:** `Jadwalkan Konsultasi Eksklusif` → `https://wa.me/6281234567890?text=Halo%20Tim%20Aksara%20Digital%20Corpora%2C%20saya%20ingin%20menjadwalkan%20konsultasi%20proyek%20transformasi%20digital%20untuk%20perusahaan%20saya.`

---

## 4. Alur Bisnis Fungsional Produksi (`lead_consultation`)

- **Judul Modul:** Jadwalkan Konsultasi Proyek Anda
- **Deskripsi Modul:** Pilih layanan konsultasi atau paket enterprise yang sesuai dengan kebutuhan korporasi Anda
- **Slot Jam Operasional:** `09:00 - 10:00 WIB`, `11:00 - 12:00 WIB`, `13:30 - 14:30 WIB`, `16:00 - 17:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis layanan atau paket yang diinginkan
2. Pilih waktu meeting online yang tersedia
3. Isi detail perusahaan dan kebutuhan proyek
4. Konfirmasi jadwal meeting via WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Enterprise Web Development** | Custom Software | Rp 75.000.000 / proyek | Estimasi 3 Bulan |
| 2 | **Digital Transformation Audit** | Consulting | Rp 15.000.000 / sesi | Durasi 2 Minggu |
| 3 | **SLA Enterprise Maintenance** | Support 24/7 | Rp 10.000.000 / bulan | Kontrak Tahunan |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — lead_consultation)
4. Tentang Kami / About (#about — Tentang Aksara Digital Corpora)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Keamanan Enterprise** (ISO Compliant) — Perlindungan data end-to-end dengan enkripsi ketat dan standar ISO compliance.
2. **High Performance** (< 1s Load Time) — Optimalisasi kecepatan load halaman di bawah 1 detik untuk pengalaman maksimal.
3. **Scalable Architecture** (Multi-Server Ready) — Sistem yang dirancang siap menampung jutaan pengguna tanpa hambatan.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[14.04]** "ubah tampilan menjadi warna pink" → Primary Color: #6D28D9 → #E11D48; Accent Color: → #FB7185; Daftar pertanyaan FAQ diperbarui; Daftar Keunggulan / Fitur diperbarui (3 item)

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
