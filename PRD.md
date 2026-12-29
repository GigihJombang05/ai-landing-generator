# PRD.md — Spesifikasi Hasil Akhir Produk (CetakKilat Studio)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | CetakKilat Studio |
| **Kategori Industri** | Percetakan & Manufaktur Kemasan |
| **Tagline** | Cetak Kebutuhan Bisnis Tanpa Ribet, Hitung & Pesan Detik Ini Juga |
| **Slug URL** | `cetakkilat-studio` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 10.37.08 |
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
- **Target Pasar Utama:** Pelaku UMKM pemilik produk, pengusaha kuliner yang butuh kemasan, panitia event, serta korporat yang membutuhkan materi promosi dan cetak custom secara cepat.
- **Tujuan & Konversi Utama:** Kalkulator estimasi harga cetak real-time interaktif berdasarkan produk/bahan/finishing, form upload file desain, dan tombol checkout langsung terintegrasi ke WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Efisien, dan Transparan
- **Hero Badge:** Buka Setiap Hari • Konsultasi Kulit Gratis
- **Hero Headline:** Wujudkan Kulit Sehat, Glowing, dan Awet Muda Bersama AuraMedika
- **Hero Subheadline:** Klinik estetika dan kesehatan terpercaya dengan perawatan medis modern langsung ditangani oleh dokter spesialis berpengalaman.
- **Metrik Social Proof:** **15+** (Dokter & Tenaga Medis) • **10rb+** (Pasien Puas & Setia) • **99%** (Tingkat Kepuasan Pasien)
- **CTA WhatsApp Aktif:** `Booking Jadwal Dokter` → `https://wa.me/6281234567890?text=Halo%20Admin%20AuraMedika%2C%20saya%20ingin%20melakukan%20reservasi%20jadwal%20konsultasi%20dan%20perawatan%20klinik.`

---

## 4. Alur Bisnis Fungsional Produksi (`appointment`)

- **Judul Modul:** Pilih Layanan & Jadwal Konsultasi Klinik
- **Deskripsi Modul:** Pilih jenis perawatan kesehatan & kecantikan terbaik Anda, tentukan jam kedatangan, dan konfirmasi via WhatsApp.
- **Slot Jam Operasional:** `09:00 - 10:30 WIB`, `11:00 - 12:30 WIB`, `13:30 - 15:00 WIB`, `15:30 - 17:00 WIB`, `18:30 - 20:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis treatment atau paket perawatan sesuai kebutuhan
2. Pilih tanggal dan slot jam kedatangan yang tersedia
3. Isi data diri singkat untuk konfirmasi reservasi
4. Kirim pesanan via WhatsApp dan dapatkan nomor antrean prioritas

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Signature Glow Facial Treatment** | Perawatan Wajah | Rp 250.000 / sesi | Durasi 60 Menit |
| 2 | **Acne Removal Laser Therapy** | Perawatan Medis | Rp 650.000 / sesi | Durasi 75 Menit |
| 3 | **Anti-Aging & Rejuvenation Botox** | Perawatan Khusus | Rp 1.500.000 / area | Durasi 45 Menit |
| 4 | **Konsultasi Dokter Spesialis Estetika** | Konsultasi Medis | Gratis / sesi | Durasi 30 Menit |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — appointment)
4. Tentang Kami / About (#about — Tentang AuraMedika Clinic)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Steril & Higienis** (Standar Medis) — Peralatan medis steril sekali pakai dan ruangan steril berstandar rumah sakit modern.
2. **Teknologi Terkini** (Teknologi 2024) — Menggunakan mesin laser dan perawatan wajah teknologi terkini dari Korea dan Eropa.
3. **Dokter Spesialis** (Dokter Ahli) — Konsultasi mendalam dan personal langsung dengan dokter estetika berpengalaman.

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
