# PRD.md — Spesifikasi Hasil Akhir Produk (CetakKilat Studio)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | CetakKilat Studio |
| **Kategori Industri** | Percetakan & Manufaktur |
| **Tagline** | Cetak Kilat, Transparan, Tanpa Ribet |
| **Slug URL** | `cetakkilat-studio` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 11.07.26 |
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
- **Masalah / Tantangan yang Diselesaikan:** Banyak pelanggan UMKM dan korporat kesulitan mendapatkan estimasi harga percetakan secara transparan dan cepat tanpa harus bolak-balik chat WhatsApp.
- **Target Pasar Utama:** Pelaku UMKM, pemilik bisnis F&B yang butuh kemasan/packaging, event organizer, serta korporat yang membutuhkan cetak cepat dan berkualitas.
- **Tujuan & Konversi Utama:** Kalkulator estimasi harga real-time berbasis produk, ukuran, dan finishing, integrasi upload link file (Google Drive/Canva), serta tombol checkout langsung ke WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Industrial bersih, tajam, dan profesional dengan panggilan aksi yang kuat
- **Hero Badge:** Buka Hari Ini • Kalkulator Harga Instan
- **Hero Headline:** Solusi Percetakan & Kemasan Custom Cepat, Transparan, dan Tanpa Ribet
- **Hero Subheadline:** Hitung estimasi harga cetak secara real-time, upload file desain Anda, dan pesan langsung ke WhatsApp untuk UMKM serta korporat.
- **Metrik Social Proof:** **100%** (Transparan & Tanpa Biaya Tersembunyi) • **24 Jam** (Respon Cepat & Konsultasi Desain) • **5.000+** (UMKM & Korporat Telah Dilayani)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Admin` → `https://wa.me/6281234567890?text=Halo%20CetakKilat%20Studio%2C%20saya%20ingin%20konsultasi%20dan%20memesan%20produk%20percetakan%2Fkemasan%20custom.%20Mohon%20info%20lebih%20lanjut.`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Kalkulator & Katalog Produk Custom
- **Deskripsi Modul:** Pilih produk percetakan atau kemasan sesuai kebutuhan bisnis Anda dan hitung estimasinya secara instan.
- **Slot Jam Operasional:** `Senin - Jumat: 08:30 - 18:00 WIB`, `Sabtu: 09:00 - 15:00 WIB`, `Minggu / Hari Libur: Tutup (Chat tetap dilayani)`

### Langkah Alur Transaksi End-to-End
1. Pilih produk kemasan atau cetakan yang Anda inginkan
2. Tentukan spesifikasi ukuran, bahan, dan finishing
3. Masukkan link file desain (Google Drive/Canva) & hitung total
4. Klik tombol checkout untuk mengirim pesanan langsung ke WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Box Kemasan Produk / Packaging Custom** | Kemasan UMKM & F&B | Rp 1.500 / pcs | Min. Order 500 pcs |
| 2 | **Cup Sablon Plastik / Paper Cup F&B** | Kemasan Minuman | Rp 650 / pcs | Min. Order 1000 pcs |
| 3 | **Cetak Banner / Spanduk Fleksi Outdoor** | Media Promosi & Event | Rp 25.000 / meter | Pengerjaan 1 Hari |
| 4 | **Brosur / Flyer Full Color A4** | Corporate & Marketing | Rp 500 / lbr | Min. Order 500 lbr |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang CetakKilat Studio)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kalkulator Harga Real-Time** (Hitung Cepat) — Dapatkan estimasi biaya cetak secara instan berdasarkan pilihan bahan, ukuran, dan finishing.
2. **Kualitas Premium & Presisi** (Hasil Sempurna) — Didukung mesin cetak modern dan bahan berkualitas tinggi untuk hasil warna tajam dan tahan lama.
3. **Proses Kilat & Tepat Waktu** (Tepat Waktu) — Pengerjaan efisien untuk mengejar deadline event, launching produk, atau kebutuhan restock harian.
4. **Integrasi File Mudah** (Praktis & Mudah) — Cukup kirimkan link file Google Drive atau Canva Anda langsung melalui sistem pesanan kami.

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
