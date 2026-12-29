# PRD.md — Spesifikasi Hasil Akhir Produk (CetakKilat Studio)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | CetakKilat Studio |
| **Kategori Industri** | Percetakan & Kemasan Digital |
| **Tagline** | Cetak Kilat, Kualitas Hebat, Harga Tanpa Tebak-tebakan |
| **Slug URL** | `cetakkilat-studio` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 10.34.24 |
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
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan pelanggan dalam mendapatkan estimasi harga cetak digital dan kemasan secara instan dan transparan tanpa harus menunggu admin membalas chat satu per satu.
- **Target Pasar Utama:** Pelaku UMKM, pemilik brand lokal, event organizer, dan pebisnis kuliner yang membutuhkan jasa cetak kemasan dan promosi kilat berkualitas.
- **Tujuan & Konversi Utama:** Kalkulator estimasi harga interaktif real-time, form upload link file desain, tabel perbandingan bahan, dan integrasi tombol checkout langsung ke WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Transparan, Solutif
- **Hero Badge:** Klinik Kecantikan & Kesehatan Terpercaya • Buka Setiap Hari
- **Hero Headline:** Wujudkan Kulit Sehat dan Glowing Impian Anda Bersama Ahlinya
- **Hero Subheadline:** Dapatkan perawatan estetika dan medis terbaik dengan teknologi modern langsung dari dokter spesialis berpengalaman.
- **Metrik Social Proof:** **15+** (Dokter & Tenaga Medis) • **10rb+** (Pasien Puas & Setia) • **100%** (Aman & Tersertifikasi BPOM)
- **CTA WhatsApp Aktif:** `Konsultasi & Booking Dokter` → `https://wa.me/6281234567890?text=Halo%20Admin%2C%20saya%20ingin%20melakukan%20konsultasi%20dan%20booking%20jadwal%20treatment%20di%20klinik.`

---

## 4. Alur Bisnis Fungsional Produksi (`appointment`)

- **Judul Modul:** Pilih Layanan & Jadwal Kunjungan
- **Deskripsi Modul:** Tentukan treatment pilihan Anda dan amankan jadwal konsultasi tanpa antre.
- **Slot Jam Operasional:** `09:00 - 10:30 WIB`, `11:00 - 12:30 WIB`, `13:30 - 15:00 WIB`, `15:30 - 17:00 WIB`, `18:30 - 20:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis treatment atau konsultasi dokter yang diinginkan
2. Tentukan jam operasional atau slot waktu kunjungan
3. Isi data diri singkat untuk konfirmasi reservasi
4. Kirim detail booking via WhatsApp dan dapatkan nomor antrean prioritas

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Konsultasi Dokter Estetika + Analisis Kulit** | Konsultasi | Rp 100.000 / sesi | Durasi 30 Menit |
| 2 | **Signature Facial & Deep Cleansing** | Perawatan Wajah | Rp 250.000 / sesi | Durasi 60 Menit |
| 3 | **Acne Care Laser Treatment** | Perawatan Khusus | Rp 450.000 / sesi | Durasi 75 Menit |
| 4 | **Whitening Infusion / Suntik Glow** | Body Care | Rp 350.000 / sesi | Durasi 45 Menit |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — appointment)
4. Tentang Kami / About (#about — Tentang Klinik Kesehatan & Kecantikan)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Dokter Spesialis Tersertifikasi** (Aman & Profesional) — Ditangani langsung oleh dokter estetika dan tenaga medis berpengalaman di bidangnya.
2. **Teknologi Modern Terkini** (Hasil Cepat) — Menggunakan mesin dan peralatan medis canggih untuk hasil treatment yang maksimal.
3. **Produk Klinis Berkualitas** (Tanpa Efek Samping) — Seluruh produk perawatan teruji klinis, BPOM, dan disesuaikan dengan kebutuhan kulit.
4. **Booking Tanpa Antre** (Praktis & Efisien) — Pesan jadwal kedatangan Anda secara online dengan mudah dan nikmati prioritas layanan.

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
