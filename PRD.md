# PRD.md — Spesifikasi Hasil Akhir Produk (Kopi Nalar)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Kopi Nalar |
| **Kategori Industri** | F&B / Kafe / Co-working Space |
| **Tagline** | Ruang Nyaman untuk Meracik Ide dan Menikmati Kopi Terbaik di Jombang |
| **Slug URL** | `kopi-nalar` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 09.58.29 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-nalar |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-nalar&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** "Saya mau buka kedai kopi bernama Kopi Nalar di kota Jombang. Konsepnya adalah coffee shop sekaligus co-working space kecil yang nyaman buat mahasiswa nugas, freelancer kerja, atau komunitas berdiskusi.

Saya ingin website dengan suasana hangat, minimalis, dan estetik menggunakan palet warna krem, cokelat kopi, dan sentuhan hijau tua.

Bagian yang harus ada:

Hero Section: Foto suasana kedai kopi yang cozy dengan kalimat 'Tempat Terbaik untuk Kopi, Karya, dan Cerita'.

Tentang Kami: Cerita singkat bahwa kami menyajikan biji kopi lokal pilihan dengan fasilitas Wi-Fi kencang dan stopkontak di setiap meja.

Daftar Menu Favorit: Terbagi menjadi kategori Coffee, Non-Coffee, dan Camilan/Makanan Ringan beserta harga.

Fasilitas & Suasana: Informasi jam buka, kapasitas meja untuk rapat kecil, dan ruang outdoor.

Reservasi Meja: Form sederhana untuk memesan tempat (nama, jumlah orang, tanggal, dan jam kedatangan) beserta peta/alamat lokasi kedai."
- **Masalah / Tantangan yang Diselesaikan:** Menarik mahasiswa, freelancer, dan komunitas di Jombang untuk mengetahui fasilitas co-working space dan menu kedai kopi yang nyaman.
- **Target Pasar Utama:** Mahasiswa, freelancer, pekerja remote, dan komunitas lokal di Jombang yang membutuhkan tempat kerja dan diskusi yang nyaman.
- **Tujuan & Konversi Utama:** Hero section estetik, cerita tentang kafe & fasilitas Wi-Fi, katalog menu favorit (coffee, non-coffee, camilan) dengan harga, informasi fasilitas & jam buka, serta form reservasi meja sederhana.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, santai, ramah komunitas, dan produktif
- **Hero Badge:** Buka Hari Ini • Co-working & Kedai Kopi
- **Hero Headline:** Ruang Nyaman untuk Meracik Ide dan Menikmati Kopi Terbaik di Jombang
- **Hero Subheadline:** Destinasi favorit mahasiswa, freelancer, dan komunitas untuk bekerja, berdiskusi, dan menikmati sajian kopi premium dengan suasana hangat.
- **Metrik Social Proof:** **100+** (Kapasitas Tempat Duduk) • **50 Mbps** (Kecepatan Wi-Fi Cepat) • **4.9** (Rating Kepuasan Pengunjung)
- **CTA WhatsApp Aktif:** `Reservasi Meja via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20Kopi%20Nalar%2C%20saya%20ingin%20melakukan%20reservasi%20meja%20untuk%20ngopi%20dan%20bekerja.%20Mohon%20info%20ketersediaannya.`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Menu Favorit & Paket Co-working
- **Deskripsi Modul:** Pilih minuman, camilan, atau paket meja kerja favoritmu untuk menemani aktivitasmu hari ini.
- **Slot Jam Operasional:** `09:00 - 12:00 (Sesi Pagi)`, `13:00 - 16:00 (Sesi Siang)`, `16:00 - 19:00 (Sesi Sore)`, `19:00 - 22:00 (Sesi Malam)`

### Langkah Alur Transaksi End-to-End
1. Pilih menu kopi, non-kopi, camilan, atau paket meja
2. Tentukan jumlah pesanan atau durasi penggunaan
3. Klik tombol pesan untuk konfirmasi otomatis ke WhatsApp
4. Nikmati pesananmu dan suasana nyaman di Kopi Nalar

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kopi Susu Nalar Signature** | Coffee | Rp 22.000 / cup | Ready Stock |
| 2 | **Matcha Latte Creamy** | Non-Coffee | Rp 25.000 / cup | Ready Stock |
| 3 | **Platter Snack Jombang** | Camilan | Rp 30.000 / porsi | Ready Stock |
| 4 | **Paket WFH & Skripsi (Meja + Kopsus)** | Co-working | Rp 45.000 / paket | Sesi 3 Jam |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang Kopi Nalar)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Wi-Fi Super Cepat** (Anti Lemot) — Koneksi internet stabil 50 Mbps yang siap mendukung meeting online dan deadline tugasmu.
2. **Suasana Hangat & Estetik** (Instagramable) — Interior minimalis berpadu warna krem dan hijau tua yang menenangkan pikiran.
3. **Colokan di Setiap Meja** (Aman & Praktis) — Tidak perlu berebut stopkontak, setiap kursi dilengkapi akses daya listrik yang memadai.
4. **Buka Sampai Larut** (Jam Fleksibel) — Tempat ideal bagi mahasiswa dan freelancer yang produktif hingga malam hari.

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
