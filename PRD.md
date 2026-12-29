# PRD.md — Spesifikasi Hasil Akhir Produk (SmashArena Badminton)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | SmashArena Badminton |
| **Kategori Industri** | Booking Lapangan & Arena Olahraga |
| **Tagline** | Booking Lapangan Bulu Tangkis Real-Time Tanpa Ribet |
| **Slug URL** | `smasharena-badminton` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 1 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 14.30.30 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola jadwal booking secara manual yang sering berbenturan dan minimnya visibilitas slot jam kosong bagi calon penyewa.
- **Target Pasar Utama:** Pecinta olahraga bulu tangkis, komunitas klub badminton, dan panitia turnamen lokal yang membutuhkan kemudahan sewa lapangan secara online.
- **Tujuan & Konversi Utama:** Sistem kalender pemilihan tanggal, pilihan slot jam real-time, kalkulasi harga otomatis, dan generate kode booking via WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Obsidian Gold Luxury (`obsidian`) — Mewah, Gelap & Eksekutif
  - Primary: `#D9A441` | Secondary: `#F5D07E` | Accent: `#38BDF8`
- **Gaya Tata Letak & Tone:** `bold` — Enerjik, Modern, Sporty, dan Cepat
- **Hero Badge:** Arena Bulu Tangkis Premium #1
- **Hero Headline:** Booking Lapangan Bulu Tangkis Real-Time Tanpa Ribet
- **Hero Subheadline:** Nikmati fasilitas lapangan standar internasional dengan lantai matras sintetis terbaik, pencahayaan LED anti-silau, dan sistem booking instan langsung via WhatsApp.
- **Metrik Social Proof:** **4** (Lapangan Standar BWF) • **100%** (Real-Time Schedule) • **4.9/5.0** (Rating Kepuasan Pemain)
- **CTA WhatsApp Aktif:** `Pilih Lapangan Sekarang` → `https://wa.me/6281234567890?text=Halo%20SmashArena%20Badminton%2C%20saya%20ingin%20melakukan%20booking%20lapangan.%20Mohon%20info%20ketersediaan%20slot%20berikutnya.`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Alur Sewa Lapangan Sangat Mudah
- **Deskripsi Modul:** Hanya butuh 4 langkah cepat untuk mengamankan jadwal bermain Anda.
- **Slot Jam Operasional:** `08:00 - 10:00`, `10:00 - 12:00`, `13:00 - 15:00`, `15:00 - 17:00`, `17:00 - 19:00 (Prime)`, `19:00 - 21:00 (Prime)`

### Langkah Alur Transaksi End-to-End
1. Pilih tanggal dan lapangan pilihan
2. Tentukan durasi dan jam bermain
3. Isi data pemesan dan konfirmasi pesanan
4. Dapatkan kode booking & mainkan smash terbaikmu

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Lapangan 1 - Matras Hijau Turnamen** | Reguler / Siang | Rp 80.000 / jam | Min. 1 Jam |
| 2 | **Lapangan 2 - Samping Tribun** | Reguler / Siang | Rp 80.000 / jam | Min. 1 Jam |
| 3 | **Lapangan 3 - VIP Court** | Prime Time / Malam | Rp 120.000 / jam | Min. 1 Jam |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang SmashArena Badminton)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 3 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Matras Standar Turnamen** (Standar BWF) — Menggunakan matras karet sintetis kualitas tinggi yang aman untuk sendi dan tidak licin.
2. **Pencahayaan LED Anti-Silau** (500 Lux) — Sistem pencahayaan profesional dari atas lapangan untuk kenyamanan visual maksimal saat smash.
3. **Fasilitas Pendukung Lengkap** (100% Nyaman) — Area istirahat pemain yang nyaman, toilet bersih, musala, dan kantin sport.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[14.30]** "Ubah tema jadi mode gelap (dark mode), gunakan tipografi bold Space Grotesk, ubah tampilan lebih modern editorial, dan buat CTA lebih menonjol

Rencana Teknis 3 Lapis:
- UI/UX: Ubah tema ke mode gelap obsidian dengan aksen cyan/emas, terapkan tipografi bold Space Grotesk, dan komposisi hero menonjol yang responsif.
- Frontend: Perbarui state tema kartu Alur Sewa Lapangan Sangat Mudah dengan efek hover halus, filter kategori cepat, dan penyesuaian gambar visual relevan.
- Backend: Persist perubahan paletteId, colorMode, dan fontPair ke PostgreSQL (POST /api/sites), simpan log revisi ke POST /api/history, dan pertahankan endpoint /api/orders (BKG-) & /api/payment-proofs.

Permintaan Asli Klien: untuk aplikasi websitenya jangan buatkan tampilan UU x-nya saja tetapi buatkan juga front and back end nya" → Primary Color: #1E3A8A → #06B6D4; Accent Color: → #F59E0B; Mode Tema: Terang → Gelap; Gaya Tata Letak: standard → bold; Tombol Masuk Portal ditambahkan ke Navbar; Daftar pertanyaan FAQ diperbarui; Daftar Keunggulan / Fitur diperbarui (3 item)

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.8-flash`) • Visual Tone: **emerald prestige with sporty blue accent**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `booking`
  - **Prefix Kode Transaksi:** `BKG-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Tanggal Bermain (`tanggal_booking`, `date`, wajib), Pilihan Lapangan (`pilihan_lapangan`, `select`, wajib), Slot Jam Bermain (`slot_jam`, `select`, wajib), Durasi (Jam) (`durasi_jam`, `number`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
