# PRD.md — Spesifikasi Hasil Akhir Produk (CetakKilat Studio)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | CetakKilat Studio |
| **Kategori Industri** | Percetakan & Manufaktur Digital |
| **Tagline** | Cetak Kebutuhan Bisnis Tanpa Ribet, Hitung & Pesan Detik Ini |
| **Slug URL** | `cetakkilat-studio` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 10.43.52 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=cetakkilat-studio |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=cetakkilat-studio&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website untuk usaha percetakan digital dan cetak kemasan bernama "CetakKilat Studio".

Nuansa visual: tajam, modern, industrial bersih dengan warna putih, biru tua, dan aksen oranye hangat.

Fitur dan alur bisnis utama:
1. Hero yang langsung menonjolkan keunggulan "Cetak Cepat, Warna Tajam, Harga Transparan" beserta panel Kalkulator Estimasi Harga interaktif.
2. Kalkulator harga real-time untuk produk custom: pilih jenis produk (Spanduk/Banner, Stiker Vinyl/Chromo, Brosur A5, Box Kemasan/Packaging, Kartu Nama), pilih ukuran/bahan, masukkan jumlah cetak (qty), pilih finishing (Laminasi Doff/Glossy/Potong Die-Cut), lalu tampilkan estimasi total harga otomatis.
3. Form kirim order dengan kolom link file desain (Google Drive/Canva) dan tombol lanjut konfirmasi ke WhatsApp.
4. Galeri hasil produksi/portofolio, tabel perbandingan bahan cetak, dan alur pemesanan 4 langkah (Hitung Harga → Kirim File → Proses Cetak → Ambil/Kirim).
- **Masalah / Tantangan yang Diselesaikan:** Banyak pelanggan UMKM dan korporat kesulitan mendapatkan estimasi harga cetak secara transparan dan cepat tanpa harus menunggu admin membalas chat secara manual.
- **Target Pasar Utama:** Pelaku UMKM, pemilik brand kuliner/retail yang membutuhkan packaging, event organizer, dan masyarakat umum yang memerlukan layanan cetak digital kilat.
- **Tujuan & Konversi Utama:** Kalkulator estimasi harga real-time berbasis produk, ukuran, bahan & finishing, integrasi upload link file desain (Google Drive/Canva), serta tombol pemesanan instan via WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Transparan, & Solutif
- **Hero Badge:** Klinik Kecantikan & Kesehatan Terpercaya • Buka Setiap Hari
- **Hero Headline:** Wujudkan Kulit Sehat & Glowing Impian Anda Bersama Ahli Estetika Medis
- **Hero Subheadline:** Nikmati perawatan wajah dan tubuh modern dengan teknologi mutakhir dan ditangani langsung oleh dokter estetik berpengalaman.
- **Metrik Social Proof:** **15.000+** (Pasien Puas) • **100%** (Ditangani Dokter) • **4.9/5** (Rating Kepuasan)
- **CTA WhatsApp Aktif:** `Konsultasi & Reservasi WhatsApp` → `https://wa.me/6281234567890?text=Halo%20GlowAura%20Skin%20Clinic%2C%20saya%20ingin%20konsultasi%20dan%20membuat%20jadwal%20appointment%20perawatan.`

---

## 4. Alur Bisnis Fungsional Produksi (`appointment`)

- **Judul Modul:** Pilih Layanan & Jadwal Konsultasi Anda
- **Deskripsi Modul:** Pilih treatment kecantikan yang Anda inginkan, tentukan jadwal kedatangan, dan amankan slot Anda sekarang.
- **Slot Jam Operasional:** `09:00 - 10:00 WIB`, `10:30 - 11:30 WIB`, `13:00 - 14:00 WIB`, `14:30 - 15:30 WIB`, `16:00 - 17:00 WIB`, `18:30 - 19:30 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis treatment atau paket konsultasi yang diinginkan
2. Tentukan jam kedatangan yang tersedia pada hari ini atau esok
3. Klik tombol booking dan isi data diri singkat
4. Konfirmasi otomatis via WhatsApp bersama admin klinik

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Konsultasi Dokter + Skin Analysis** | Konsultasi | Rp 100.000 / sesi | 30 Menit |
| 2 | **Medical Facial Deep Cleansing** | Facial & Perawatan | Rp 250.000 / sesi | 60 Menit |
| 3 | **Acne Laser Removal Treatment** | Laser & Acne | Rp 650.000 / sesi | 45 Menit |
| 4 | **Glow Rejuvenation Infusion (Whitening)** | Infus & Anti-Aging | Rp 500.000 / sesi | 45 Menit |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — appointment)
4. Tentang Kami / About (#about — Tentang GlowAura Skin Clinic)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Dokter Bersertifikasi Resmi** (100% Medis) — Seluruh tindakan medis dan estetika dilakukan langsung oleh dokter ahli yang berpengalaman di bidangnya.
2. **Teknologi Laser Terkini** (Advanced Tech) — Menggunakan alat medis berteknologi modern untuk hasil maksimal minim downtime dan bebas nyeri.
3. **Produk Skincare Aman BPOM** (Aman & Halal) — Formula skincare klinik teruji klinis, aman untuk ibu hamil, menyusui, dan berbagai jenis kulit sensitif.
4. **Booking Jadwal Fleksibel** (Tanpa Antre) — Atur jadwal kedatangan Anda dengan mudah melalui sistem reservasi online kami yang cepat.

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
