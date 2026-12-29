# PRD.md — Spesifikasi Hasil Akhir Produk (Jombang Drive Rental)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Jombang Drive Rental |
| **Kategori Industri** | Rental Kendaraan & Transportasi |
| **Tagline** | Solusi Transportasi Fleksibel dan Terpercaya di Jombang |
| **Slug URL** | `jombang-drive-rental` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 10.14.32 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=jombang-drive-rental |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=jombang-drive-rental&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website untuk usaha penyewaan sepeda motor dan mobil bernama "Jombang Drive Rental" yang berlokasi di Jombang, Jawa Timur.

Tampilan yang diinginkan: bersih, modern, profesional dengan nuansa warna biru navy, putih, dan aksen kuning emas.

Fitur dan alur bisnis utama:
1. Hero dengan headline "Sewa Motor & Mobil Mudah, Bersih, dan Siap Jalan di Jombang" dan tombol aksi cepat ke katalog armada.
2. Pilihan Armada & Tarif Sewa (dipisah antara kategori Motor Matic dan Mobil):
   - Honda Vario 160 (Rp 120.000 / 24 jam, lepas kunci)
   - Yamaha NMAX 155 (Rp 150.000 / 24 jam, lepas kunci)
   - Honda Scoopy Prestige (Rp 100.000 / 24 jam, lepas kunci)
   - Toyota Avanza All New (Rp 350.000 / 24 jam, lepas kunci / + sopir)
   - Toyota Innova Zenix (Rp 650.000 / 24 jam, termasuk sopir)
   - Toyota Hiace Commuter (Rp 1.200.000 / hari, cocok rombongan)
3. Form pemesanan jadwal sewa interaktif: pilih unit, tanggal mulai, durasi sewa (hari), opsi Lepas Kunci atau Dengan Sopir, lalu langsung bisa konfirmasi via WhatsApp.
4. Section Syarat Sewa (KTP, SIM C/A aktif, jaminan ringan), Keunggulan (antar-jemput stasiun/terminal, unit terawat, helm bersih & jas hujan gratis), serta Cek Status Pesanan.
- **Masalah / Tantangan yang Diselesaikan:** Menyediakan layanan sewa motor dan mobil harian yang tepercaya, bersih, dan mudah diakses bagi pendatang maupun warga lokal di Jombang yang membutuhkan kendaraan siap jalan.
- **Target Pasar Utama:** Wisatawan, pebisnis, perantau, dan keluarga di Jombang serta sekitarnya yang membutuhkan transportasi fleksibel untuk mobilitas harian maupun perjalanan ke luar kota.
- **Tujuan & Konversi Utama:** Katalog armada terpisah (motor dan mobil), form pemesanan interaktif dengan durasi dan opsi sopir/lepas kunci, integrasi konfirmasi WhatsApp, serta informasi syarat sewa dan layanan antar-jemput stasiun.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, tepercaya, ramah, dan sigap
- **Hero Badge:** Buka Setiap Hari • Antar Jemput Stasiun
- **Hero Headline:** Sewa Motor & Mobil Harian Tepercaya di Jombang
- **Hero Subheadline:** Armada bersih, terawat, dan siap jalan untuk mobilitas harian, wisata, maupun perjalanan bisnis Anda.
- **Metrik Social Proof:** **100+** (Armada Siap Pakai) • **24/7** (Layanan Pelanggan) • **15 Menit** (Proses Booking Cepat)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Admin` → `https://wa.me/6281234567890?text=Halo%20Jombang%20Drive%20Rental%2C%20saya%20ingin%20memesan%20kendaraan%20untuk%20tanggal%20...%20dengan%20durasi%20...%20hari.%20Mohon%20info%20ketersediaan%20unitnya.`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Katalog Armada & Booking Online
- **Deskripsi Modul:** Pilih unit motor atau mobil favorit Anda, tentukan durasi sewa, dan konfirmasi pemesanan via WhatsApp.
- **Slot Jam Operasional:** `07:00 - 10:00 (Pagi)`, `10:00 - 13:00 (Siang)`, `13:00 - 16:00 (Sore)`, `16:00 - 19:00 (Malam)`

### Langkah Alur Transaksi End-to-End
1. Pilih unit motor atau mobil sesuai kebutuhan
2. Tentukan durasi sewa (harian) dan opsi sopir/lepas kunci
3. Isi data pemesanan dan kirim via WhatsApp
4. Admin mengonfirmasi ketersediaan dan unit siap diantar

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Honda Vario 125/150** | Rental Motor | Rp 75.000 / hari | Termasuk 2 Helm & Jas Hujan |
| 2 | **Yamaha NMAX 155** | Rental Motor | Rp 110.000 / hari | Termasuk 2 Helm Standar SNI |
| 3 | **Toyota Avanza Grand** | Rental Mobil | Rp 350.000 / hari | Lepas Kunci / Dengan Sopir |
| 4 | **Honda Brio Satya** | Rental Mobil | Rp 300.000 / hari | Lepas Kunci / Dengan Sopir |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang Jombang Drive Rental)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Armada Prima & Legal** (100% Terawat) — Kendaraan tahun muda, surat-surat lengkap, dan selalu dalam kondisi prima.
2. **Lepas Kunci / Dengan Sopir** (Fleksibel) — Pilih kebebasan berkendara sendiri atau nikmati perjalanan santai bersama sopir berpengalaman.
3. **Antar Jemput Gratis** (Praktis & Cepat) — Layanan pengantaran dan pengambilan kendaraan langsung ke stasiun, hotel, atau rumah Anda di Jombang.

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
