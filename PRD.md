# PRD.md — Spesifikasi Hasil Akhir Produk (CetakKilat Studio)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | CetakKilat Studio |
| **Kategori Industri** | Percetakan & Manufaktur Kemasan |
| **Tagline** | Cetak Kebutuhan Bisnis Tanpa Ribet, Hitung & Pesan Detik Ini |
| **Slug URL** | `cetakkilat-studio` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 10.44.43 |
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
- **Masalah / Tantangan yang Diselesaikan:** Banyak pelanggan UMKM dan korporat kesulitan mendapatkan estimasi harga percetakan secara transparan tanpa harus menunggu admin membalas chat secara manual.
- **Target Pasar Utama:** Pelaku UMKM, pemilik brand kuliner, panitia event, dan korporat yang membutuhkan layanan cetak kemasan dan atribut promosi cepat.
- **Tujuan & Konversi Utama:** Kalkulator estimasi harga real-time berbasis produk dan spesifikasi, form upload link file desain, serta tombol pemesanan langsung terintegrasi WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, efisien, transparan, dan sigap
- **Hero Badge:** Buka Hari Ini • Konsultasi Dokter Estetika Instan
- **Hero Headline:** Klinik Kecantikan & Kesehatan Kulit Terpercaya untuk Anda
- **Hero Subheadline:** Dapatkan kulit sehat, cerah, dan awet muda dengan perawatan medis profesional langsung dari dokter spesialis berpengalaman.
- **Metrik Social Proof:** **15+ Tahun** (Pengalaman Estetika) • **10.000+** (Pasien Puas) • **100%** (Ditangani Dokter Ahli)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Konsultasi` → `https://wa.me/6281234567890?text=Halo%20GlowAesthetic%20Clinic%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20perawatan%20kulit%20dan%20membuat%20janji%20temu%20(appointment).%20Mohon%20informasinya.`

---

## 4. Alur Bisnis Fungsional Produksi (`appointment`)

- **Judul Modul:** Pilih Layanan & Jadwal Konsultasi Dokter
- **Deskripsi Modul:** Tentukan perawatan kecantikan yang Anda inginkan dan jadwalkan kedatangan Anda dengan mudah.
- **Slot Jam Operasional:** `09:00 - 10:30 WIB`, `10:30 - 12:00 WIB`, `13:00 - 14:30 WIB`, `14:30 - 16:00 WIB`, `16:30 - 18:00 WIB`, `18:30 - 20:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis treatment atau konsultasi dokter yang diinginkan
2. Tentukan tanggal dan jam kedatangan yang tersedia
3. Isi data diri singkat untuk konfirmasi reservasi
4. Kirim konfirmasi otomatis via WhatsApp dan dapatkan nomor antrean prioritas

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Konsultasi Dokter & Skin Analysis** | Konsultasi Medis | Rp 150.000 / sesi | Durasi 45 Menit |
| 2 | **Medical Facial Deep Cleansing** | Perawatan Wajah | Rp 350.000 / sesi | Durasi 60 Menit |
| 3 | **Acne Care Laser Treatment** | Perawatan Khusus Jerawat | Rp 750.000 / sesi | Durasi 75 Menit |
| 4 | **Anti-Aging Glow Rejuvenation** | Perawatan Peremajaan | Rp 1.200.000 / sesi | Durasi 90 Menit |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — appointment)
4. Tentang Kami / About (#about — Tentang GlowAesthetic Clinic)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Dokter Spesialis Tersertifikasi** (100% Dokter Ahli) — Ditangani langsung oleh dokter estetika dan dermatologis profesional yang berpengalaman di bidangnya.
2. **Alat Medis Higienis & Steril** (Teknologi Modern) — Menggunakan teknologi laser dan perawatan kulit terkini yang terjamin kebersihan dan sterilisasinya.
3. **Formula Khusus & Personal** (Hasil Maksimal) — Setiap pasien mendapatkan resep dan formula perawatan yang disesuaikan secara personal (personalized care).
4. **Booking Appointment Mudah** (Tanpa Antre) — Atur jadwal kedatangan Anda secara online kapan saja tanpa perlu khawatir antrean menumpuk.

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
