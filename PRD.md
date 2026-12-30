# PRD.md — Spesifikasi Hasil Akhir Produk (PestaKita EO)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | PestaKita EO |
| **Kategori Industri** | Event Organizer & Manajemen Peralatan |
| **Tagline** | Orkestrasi Event Sempurna dalam Satu Genggaman Terpusat |
| **Slug URL** | `pestakita-eo` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 5 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 13.13.55 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pestakita-eo |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pestakita-eo&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buat website PestaKita EO dengan gaya Dark Executive (#0b0f19 background, #6366f1 primary, #38bdf8 secondary, #f43f5e accent) dan tipografi Outfit + Plus Jakarta Sans. Sediakan fitur Role Switcher untuk 3 role: 1) Klien/Penyewa (katalog paket/satuan, cek ketersediaan tanggal real-time, simulasi DP otomatis, unduh surat booking, edit mandiri H-7), 2) Tim Kru Lapangan (jadwal pasang/bongkar, checklist muat barang, update status real-time, inspeksi kondisi baik/rusak/hilang), 3) Pemilik/Admin (kontrol stok terpusat, block otomatis tanggal bentrok, monitoring DP & pelunasan, rekap omzet & denda). Terapkan alur: Penyewa simulasi & booking -> Admin verifikasi & block tanggal -> Kru eksekusi & inspeksi lapangan.
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan dalam mengkoordinasikan jadwal vendor, manajemen stok peralatan event secara real-time, serta transparansi operasional antara klien, kru lapangan, dan admin.
- **Target Pasar Utama:** Calon pengantin, penyelenggara acara perusahaan, vendor event organizer, dan tim operasional lapangan.
- **Tujuan & Konversi Utama:** Role Switcher (Klien/Penyewa, Tim Kru Lapangan, Pemilik/Admin), katalog paket & satuan, cek ketersediaan tanggal real-time, simulasi DP & pelunasan otomatis, unduh surat booking, checklist muat/bongkar barang, serta kontrol stok terpusat.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Obsidian Gold Luxury (`obsidian`) — Mewah, Gelap & Eksekutif
  - Primary: `#D9A441` | Secondary: `#F5D07E` | Accent: `#38BDF8`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Presisi, Eksklusif
- **Hero Badge:** Enterprise Event Management & Operations
- **Hero Headline:** Sistem Terintegrasi untuk Klien, Kru, dan Admin
- **Hero Subheadline:** Koordinasi jadwal vendor, manajemen stok real-time, dan transparansi operasional event dalam platform Dark Executive kelas atas.
- **Metrik Social Proof:** **99.8%** (Akurasi Pencatatan Stok) • **3 Detik** (Proses Cetak Struk) • **Otomatis** (Rekap Laporan Harian)
- **CTA WhatsApp Aktif:** `Akses Simulasi & Booking` → `https://wa.me/6281234567890?text=Halo%20PestaKita%20EO%2C%20saya%20tertarik%20dengan%20role%20switcher%20(klien%2Fpenyewa%2C%20tim%20kru%20lapangan%2C%20pemilik%2Fadmin)%2C%20katalog%20paket%20%26%20satuan%2C%20cek%20ketersediaan%20tanggal%20real-time%2C%20simulasi%20dp%20%26%20pelunasan%20otomatis%2C%20unduh%20surat%20booking%2C%20checklist%20muat%2Fbongkar%20barang%2C%20serta%20kontrol%20stok%20terpusat.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Pilihan Layanan & Pemesanan PestaKita EO
- **Deskripsi Modul:** Pilih layanan yang sesuai kebutuhan Anda di PestaKita EO lalu kirim permintaan langsung secara online.

### Langkah Alur Transaksi End-to-End
1. Pilih Layanan atau Paket Kebutuhan
2. Lengkapi Detail Permintaan Anda
3. Kirim Formulir Online
4. Konfirmasi Cepat via WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Paket Grand Ballroom Wedding** | Paket Event | Rp 25.000.000 / acara | Tersedia |
| 2 | **Corporate Gala Dinner Package** | Corporate | Rp 18.500.000 / acara | Tersedia |
| 3 | **Sound System Line Array 10.000W** | Sewa Satuan | Rp 3.500.000 / hari | Tersedia |
| 4 | **Tenda Sarnafil VIP 5x5 Meter** | Sewa Satuan | Rp 750.000 / unit | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang PestaKita EO)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Role Switcher (Klien/Penyewa** (Prioritas Utama) — Dirancang khusus di PestaKita EO untuk mendukung role switcher (klien/penyewa secara cepat, rapi, dan nyaman bagi calon pengantin.
2. **Tim Kru Lapangan** (Siap Pakai) — Dirancang khusus di PestaKita EO untuk mendukung tim kru lapangan secara cepat, rapi, dan nyaman bagi calon pengantin.
3. **Kasir Cepat & Cetak Struk Instan** (3 Detik/Transaksi) — Antarmuka kasir ringan untuk melayani banyak transaksi harian tanpa antrean panjang.
4. **Kontrol Stok Real-Time Anti Selisih** (Zero Selisih) — Peringatan stok menipis otomatis dan riwayat keluar-masuk barang yang transparan.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[13.13]** "di Booking Berhasil Disimpan
Kode Transaksi: CQT-9648
ubah tombol Unduh Surat Booking PDF jadi Unduh Surat Booking" → Ubah label tombol unduh surat booking di modal sukses & helper update; Pastikan konsistensi fungsi unduh surat booking
2. **[13.11]** "hasil nya png, tapi gak papa cukup ubah nama tombol menjadi Unduh Surat Booking, PDF nya hilangkan" → Mengubah teks tombol Unduh Draft PDF menjadi Unduh Surat Booking dan menyesuaikan fungsi unduh untuk menghasilkan format PNG tanpa opsi PDF
3. **[13.09]** "buatkan ketika mengklik tombol Unduh Surat Booking PDF maka PDF langsung terunduh otomatis di file manajer perangkat" → Otomatisasi unduh Surat Booking PDF menggunakan Canvas HTML5 dan unduhan file otomatis ke file manajer perangkat.
4. **[13.07]** "ketika saya memilih sewa
Sound System Line Array 10.000W
Perangkat audio profesional lengkap dengan sound engineer berpengalaman.

Harga
Rp 3.500.000 / hari
kemudian lanjut ke Formulir DP, maka pilihan Pilih Paket / Layanan Utama  sudah ada isinya yang saya sewa tadi" → SINKRONISASI SEWA KE FORMULIR DP; AUTO FILL PAKET UTAMA SAAT KLIK SEWA
5. **[13.05]** "tombol Proses ke Formulir DP tidak berfungsi" → Tambahkan fungsi proceedToBookingForm dan perbaiki logika navigasi/scroll ke formulir DP; Lengkapi fungsi helper interaktif dan render data awal secara aman

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **dark bold**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `custom_quote`
  - **Prefix Kode Transaksi:** `CQT-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Tanggal Acara (`event_date`, `date`, wajib), Pilih Paket / Layanan (`package_type`, `select`, wajib), Catatan Khusus / Lokasi Event (`notes`, `textarea`)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
