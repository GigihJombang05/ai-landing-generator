# PRD.md — Spesifikasi Hasil Akhir Produk (TransitGo Rental)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | TransitGo Rental |
| **Kategori Industri** | Sewa Kendaraan & Transportasi |
| **Tagline** | Sewa Motor & Mobil Cepat, Transparan, Siap Jalan Kapan Saja |
| **Slug URL** | `transitgo-rental` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 09.39.16 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transitgo-rental |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transitgo-rental&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan saya website penyewaan atau rental sepeda motor dan mobil
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan calon pelanggan dalam memesan kendaraan secara cepat, transparan, dan mengecek ketersediaan unit motor serta mobil secara real-time.
- **Target Pasar Utama:** Wisatawan domestik maupun mancanegara, pebisnis yang butuh kendaraan harian, serta mahasiswa di area perkotaan atau destinasi wisata.
- **Tujuan & Konversi Utama:** Katalog unit kendaraan (motor & mobil) lengkap dengan harga per hari, fitur filter jenis kendaraan, kalkulator durasi sewa, serta tombol pemesanan instan via WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, energik, transparan, dan siap jalan
- **Hero Badge:** Buka Setiap Hari • Sewa Instan Tanpa Ribet
- **Hero Headline:** Sewa Motor & Mobil Cepat, Transparan, Siap Jalan Kapan Saja
- **Hero Subheadline:** Nikmati kebebasan mobilitas di kota Anda dengan armada motor dan mobil terawat, harga transparan, serta proses booking kilat via WhatsApp.
- **Metrik Social Proof:** **250+** (Unit Siap Jalan) • **15 Menit** (Proses Verifikasi) • **4.9/5** (Rating Pelanggan)
- **CTA WhatsApp Aktif:** `Booking Kendaraan Sekarang` → `https://wa.me/6281234567890?text=Halo%20TransitGo%20Rental%2C%20saya%20ingin%20memesan%20kendaraan%20untuk%20tanggal%20%5Bmasukkan%20tanggal%5D%20dengan%20durasi%20%5Bmasukkan%20jumlah%20hari%5D.%20Mohon%20info%20ketersediaan%20unitnya.`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Katalog & Pilihan Unit Kendaraan
- **Deskripsi Modul:** Pilih jenis kendaraan impian Anda, tentukan durasi sewa, dan booking instan
- **Slot Jam Operasional:** `08:00 - Pengambilan Pagi`, `12:00 - Pengambilan Siang`, `15:00 - Pengambilan Sore`, `19:00 - Pengambilan Malam`

### Langkah Alur Transaksi End-to-End
1. Pilih kategori motor atau mobil sesuai kebutuhan perjalanan
2. Tentukan tanggal mulai dan durasi sewa harian
3. Klik tombol booking untuk terhubung otomatis ke WhatsApp admin
4. Lakukan verifikasi data singkat dan kendaraan siap diantar

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Honda Beat Street / Scoopy** | Motor Matic | Rp 75.000 / hari | Termasuk 2 Helm SNI & Jas Hujan |
| 2 | **Yamaha NMAX 155cc** | Motor Premium | Rp 125.000 / hari | Bagasi Luas & Nyaman Touring |
| 3 | **Toyota Avanza / Daihatsu Xenia** | Mobil Keluarga | Rp 350.000 / hari | Kapasitas 7 Penumpang AC Dingin |
| 4 | **Honda Brio RS / Jazz** | Mobil City Car | Rp 325.000 / hari | Transmisi Matic / Manual |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang TransitGo Rental)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Booking Super Cepat** (15 Menit Saja) — Pesan kendaraan pilihan Anda dalam hitungan menit langsung dari smartphone Anda.
2. **Unit Terawat & Asuransi** (100% Prima) — Semua motor dan mobil dalam kondisi prima, bebas kendala, dan siap perjalanan jauh.
3. **Antar Jemput 24 Jam** (Layanan 24/7) — Layanan pengantaran kendaraan langsung ke hotel, stasiun, bandara, atau rumah Anda.
4. **Tanpa Biaya Tersembunyi** (Transparan) — Harga sewa yang tertera adalah transparan tanpa ada pungutan biaya misterius di akhir.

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
