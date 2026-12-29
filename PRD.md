# PRD.md — Spesifikasi Hasil Akhir Produk (Ruang Seduh Kopi)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Ruang Seduh Kopi |
| **Kategori Industri** | F&B / Kafe / Kopi Artisanal |
| **Tagline** | Temukan Kenyamanan dan Cita Rasa Kopi Terbaik di Setiap Seduhan |
| **Slug URL** | `ruang-seduh-kopi` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 10.18.50 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=ruang-seduh-kopi |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=ruang-seduh-kopi&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website toko online dan profil untuk kafe lokal modern bernama "Ruang Seduh Kopi".

Nuansa visual: hangat, editorial, estetik dengan palet krem hangat, cokelat kopi tua, dan aksen hijau matcha.

Fitur dan alur bisnis utama:
1. Navbar minimalis dilengkapi kolom pencarian menu dan ikon keranjang belanja dengan badge jumlah item.
2. Hero split layout: teks promosi hangat di kiri dan visual kopi susu signature di kanan.
3. Katalog menu dengan filter kategori (Semua, Kopi, Non-Kopi, Pastry & Makanan) berisi minimal 8 item seperti Kopi Susu Gula Aren, Americano Dingin, Matcha Latte, Cokelat Klasik, Butter Croissant, dan Rice Bowl Ayam Sambal Matah.
4. Setiap kartu menu punya foto relevan, deskripsi singkat, harga, dan tombol "+ Keranjang" yang langsung membuka slide-over Cart Drawer dengan pilihan Ambil di Tempat atau Delivery, catatan gula/es, dan checkout Invoice + WhatsApp.
5. Informasi jam operasional, fasilitas workspace (WiFi kencang, colokan tiap meja, ruang diskusi), dan alamat lokasi.
- **Masalah / Tantangan yang Diselesaikan:** Menjangkau pelanggan lokal lebih luas secara digital dan memfasilitasi pemesanan menu serta reservasi meja secara online dengan praktis.
- **Target Pasar Utama:** Anak muda, pekerja kreatif, dan mahasiswa urban yang mencari kafe estetik untuk bekerja atau bersantai.
- **Tujuan & Konversi Utama:** Navbar minimalis, hero split layout, katalog menu interaktif dengan filter, keranjang belanja (cart drawer), opsi Ambil di Tempat/Delivery, kalkulasi harga, dan integrasi WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, santai, estetik, dan ramah anak muda
- **Hero Badge:** Buka Hari Ini • Pesan Menu & Reservasi Meja
- **Hero Headline:** Temukan Kenyamanan dan Cita Rasa Kopi Terbaik di Setiap Seduhan
- **Hero Subheadline:** Ruang Seduh Kopi menghadirkan biji kopi pilihan nusantara dan suasana estetik untuk menemani waktu kerja maupun santai Anda.
- **Metrik Social Proof:** **15+** (Varian Kopi Signature) • **4.9** (Rating Kepuasan Pelanggan) • **100%** (Biji Kopi Lokal Pilihan)
- **CTA WhatsApp Aktif:** `Pesan Menu Sekarang` → `https://wa.me/6281234567890?text=Halo%20Ruang%20Seduh%20Kopi%2C%20saya%20ingin%20memesan%20menu%20%2F%20reservasi%20meja%20untuk%20kunjungan%20hari%20ini.%20Mohon%20info%20ketersediaannya%20ya!`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Katalog Menu & Reservasi Meja
- **Deskripsi Modul:** Pilih menu favorit atau meja kesayangan Anda, masukkan ke keranjang, dan kirim pesanan secara instan.
- **Slot Jam Operasional:** `08:00 - 10:00 (Pagi Produktif)`, `13:00 - 15:00 (Siang Santai)`, `16:00 - 18:00 (Sore Senja)`, `19:00 - 21:00 (Malam Kreatif)`

### Langkah Alur Transaksi End-to-End
1. Jelajahi menu kopi, non-kopi, pastry, atau pilih reservasi meja.
2. Masukkan menu pilihan ke dalam keranjang belanja digital.
3. Tentukan metode (Ambil di Tempat / Delivery / Dine-in).
4. Kirim pesanan via WhatsApp untuk konfirmasi instan dari barista.

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kopi Susu Gula Aren Signature** | Kopi Susu | Rp 28.000 / cup | Ready Stock |
| 2 | **Matcha Latte Premium** | Non-Kopi | Rp 32.000 / cup | Ready Stock |
| 3 | **Manual Brew V60** | Black Coffee | Rp 30.000 / cup | Custom Bean |
| 4 | **Butter Croissant** | Pastry | Rp 25.000 / pcs | Fresh Baked |
| 5 | **Reservasi Meja Indoor (2 Orang)** | Reservasi Meja | Gratis / sesi 2 jam | Sisa 4 Meja |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang Ruang Seduh Kopi)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Suasana Estetik & Nyaman** (Instagrammable Spot) — Interior hangat bergaya editorial dengan pencahayaan natural yang sempurna untuk bersantai atau bekerja.
2. **Wi-Fi Cepat & Stabil** (Free High-Speed Wi-Fi) — Koneksi internet berkecepatan tinggi untuk mendukung remote working, kuliah online, atau meeting.
3. **Biji Kopi Artisanal** (Specialty Coffee) — Diseduh langsung oleh barista profesional menggunakan biji kopi lokal pilihan berkualitas tinggi.
4. **Pesan & Ambil Praktis** (Zero Waiting Time) — Pesan lewat website, pilih waktu pengambilan, dan menu Anda siap tanpa harus mengantre lama.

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
