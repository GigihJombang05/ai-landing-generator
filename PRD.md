# PRD.md — Spesifikasi Hasil Akhir Produk (PrintCepat)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | PrintCepat |
| **Kategori Industri** | Percetakan & Kemasan Custom |
| **Tagline** | Solusi Cetak Kemasan Custom Cepat, Akurat, dan Langsung Jadi |
| **Slug URL** | `printcepat` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 26 Desember 2026 pukul 18.33.13 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website percetakan dan desain kemasan custom bernama PrintCepat dengan form spesifikasi ukuran, bahan, jumlah, dan estimasi harga otomatis
- **Masalah / Tantangan yang Diselesaikan:** Sering kehabisan waktu dalam melayani konsultasi spesifikasi bahan dan estimasi harga kemasan custom secara manual melalui chat.
- **Target Pasar Utama:** Pelaku UMKM, pemilik brand kuliner, dan online shop yang membutuhkan cetak kemasan custom berkualitas dengan cepat.
- **Tujuan & Konversi Utama:** Form kalkulator spesifikasi ukuran, pilihan bahan, jumlah cetak, dan estimasi harga otomatis serta integrasi pemesanan WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Terpercaya, Solutif
- **Hero Badge:** Solusi Cetak Kemasan UMKM • Hitung & Pesan Instan
- **Hero Headline:** Cetak Kemasan Custom Berkualitas Tinggi Tanpa Ribet dan Cepat
- **Hero Subheadline:** Wujudkan kemasan produk impian Anda sekarang. Hitung spesifikasi dan estimasi harga otomatis, lalu langsung pesan via WhatsApp.
- **Metrik Social Proof:** **100%** (Custom Sesuai Brand) • **24 Jam** (Respon Konsultasi Cepat) • **5.000+** (UMKM Telah Dilayani)
- **CTA WhatsApp Aktif:** `Hitung Harga & Chat WhatsApp` → `https://wa.me/6281234567890?text=Halo%20PrintCepat%2C%20saya%20ingin%20konsultasi%20dan%20memesan%20kemasan%20custom%20dengan%20spesifikasi%20yang%20sudah%20saya%20hitung.%20Mohon%20bantuannya.`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Kalkulator & Pemesanan Kemasan Custom
- **Deskripsi Modul:** Pilih spesifikasi kemasan, hitung estimasi harga otomatis, dan langsung kirim pesanan via WhatsApp
- **Slot Jam Operasional:** `Senin - Jumat: 08.00 - 17.00 WIB`, `Sabtu: 08.00 - 15.00 WIB`, `Minggu / Hari Libur: Tutup (Tetap terima pesan WhatsApp)`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis kemasan dan bahan yang diinginkan
2. Masukkan ukuran panjang, lebar, dan tinggi kemasan
3. Tentukan jumlah kuantitas cetak untuk melihat estimasi harga
4. Klik pesan untuk terhubung langsung dengan admin WhatsApp PrintCepat

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Box Makanan / Food Pail** | Kemasan Kuliner | Rp 1.250 / pcs | Min. Order 500 pcs |
| 2 | **Box Kue / Cake Box** | Kemasan Bakery | Rp 2.800 / pcs | Min. Order 300 pcs |
| 3 | **Standing Pouch Custom Print** | Kemasan Snack & Bubuk | Rp 1.800 / pcs | Min. Order 1000 pcs |
| 4 | **Dus Kemasan Produk / Product Box** | Retail & Skincare | Rp 2.200 / pcs | Min. Order 500 pcs |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang PrintCepat)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kalkulator Estimasi Cepat** (Real-time Kalkulasi) — Hitung biaya cetak kemasan custom secara transparan dan instan tanpa harus menunggu lama.
2. **Bahan Food Grade Berkualitas** (100% Aman & Higienis) — Tersedia pilihan kertas Kraft, Ivory, Duplex, dan Corrugated yang aman untuk produk makanan.
3. **Cetak Full Color Tajam** (High Resolution) — Didukung mesin cetak digital dan offset berteknologi tinggi untuk hasil warna yang hidup dan memukau.
4. **Pengerjaan Tepat Waktu** (On-Time Delivery) — Komitmen ketepatan waktu produksi agar stok kemasan brand Anda selalu aman.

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
