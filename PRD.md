# PRD.md — Spesifikasi Hasil Akhir Produk (Ruang Seduh Kopi)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Ruang Seduh Kopi |
| **Kategori Industri** | Coffee Shop & Artisanal Workspace |
| **Tagline** | Tempat Kopi Nyaman & Ruang Kreatif untuk Ide-Ide Brilianmu |
| **Slug URL** | `ruang-seduh-kopi` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 10.16.56 |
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
- **Masalah / Tantangan yang Diselesaikan:** Menjangkau pelanggan lokal lebih luas secara digital, mempermudah pemesanan menu kopi dan makanan secara online, serta memperkenalkan suasana workspace yang nyaman kepada pengunjung.
- **Target Pasar Utama:** Anak muda, pekerja kreatif, mahasiswa, dan penikmat kopi yang mencari tempat nongkrong estetik atau workspace nyaman dengan layanan pesan-antar praktis.
- **Tujuan & Konversi Utama:** Katalog menu interaktif dengan filter kategori, keranjang belanja (cart drawer) dengan opsi Ambil di Tempat atau Delivery serta catatan gula/es, integrasi checkout WhatsApp, serta informasi fasilitas workspace dan jam operasional.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, santai, ramah, dan estetik ala kafe modern
- **Hero Badge:** Buka Setiap Hari • Spesialis Kopi & Perawatan Estetika
- **Hero Headline:** Klinik Kesehatan & Kecantikan Kulit Terbaik untuk Wajah Glowing Alami
- **Hero Subheadline:** Dapatkan perawatan kulit menyeluruh dan konsultasi dokter estetika profesional di klinik kesehatan kulit terpercaya dengan teknologi modern.
- **Metrik Social Proof:** **10.000+** (Pasien Puas) • **15+** (Dokter Spesialis) • **99%** (Ulasan Positif)
- **CTA WhatsApp Aktif:** `Reservasi Jadwal Konsultasi` → `https://wa.me/6281234567890?text=Halo%20Ruang%20Seduh%20Kopi%20(Klinik%20Kesehatan%20%26%20Kecantikan)%2C%20saya%20ingin%20melakukan%20reservasi%20jadwal%20konsultasi%20dan%20perawatan%20kulit.`

---

## 4. Alur Bisnis Fungsional Produksi (`appointment`)

- **Judul Modul:** Pilih Layanan & Jadwal Kunjungan Klinik
- **Deskripsi Modul:** Pilih treatment kecantikan atau kesehatan kulit Anda, lalu tentukan jam kedatangan untuk konsultasi.
- **Slot Jam Operasional:** `09:00 - 10:00 WIB`, `10:30 - 11:30 WIB`, `13:00 - 14:00 WIB`, `15:00 - 16:00 WIB`, `17:00 - 18:00 WIB`, `19:00 - 20:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis treatment atau paket konsultasi yang diinginkan.
2. Tentukan tanggal dan slot jam kedatangan yang tersedia.
3. Isi data diri singkat untuk konfirmasi reservasi.
4. Kirim konfirmasi via WhatsApp dan dapatkan nomor antrean prioritas.

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Konsultasi Dokter & Facial Acne Care** | Perawatan Jerawat | Rp 150.000 / sesi | 60 Menit |
| 2 | **Glass Skin Glowing Treatment** | Kecantikan Wajah | Rp 350.000 / sesi | 75 Menit |
| 3 | **Anti-Aging Rejuvenation Laser** | Perawatan Usia Lanjut | Rp 600.000 / sesi | 90 Menit |
| 4 | **Medical Grade Whitening Infusion** | Kesehatan & Imun | Rp 450.000 / sesi | 45 Menit |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — appointment)
4. Tentang Kami / About (#about — Tentang Ruang Seduh Kopi)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Dokter Bersertifikasi** (100% Tersertifikasi) — Ditangani langsung oleh dokter estetika dan tenaga medis tersertifikasi resmi.
2. **Teknologi Modern** (High Tech) — Peralatan medis dan perawatan kulit mutakhir untuk hasil yang optimal dan minim downtime.
3. **Produk Aman BPOM** (Aman & Halal) — Seluruh produk perawatan teruji klinis, aman, halal, dan terdaftar BPOM.
4. **Booking Tanpa Antre** (Praktis & Cepat) — Atur jadwal kedatangan Anda dengan mudah secara online melalui sistem appointment kami.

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
