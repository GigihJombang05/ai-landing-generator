# PRD.md — Spesifikasi Hasil Akhir Produk (Kos Nyaman Asri)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Kos Nyaman Asri |
| **Kategori Industri** | Manajemen Kos & Kontrakan |
| **Tagline** | Kelola Hunian Lebih Mudah, Transparan, dan Tepat Waktu |
| **Slug URL** | `kos-nyaman-asri` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 18 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 11.53.17 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kos-nyaman-asri |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kos-nyaman-asri&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Bangun aplikasi web Kos Nyaman Asri untuk manajemen 18 kamar kos & 3 kontrakan dengan gaya visual Modern Clean • Emerald Warm (#0D9488, #14B8A6, #F59E0B, font Plus Jakarta Sans/Inter). Fitur wajib: Direktori unit real-time, pencatatan sewa otomatis dengan jatuh tempo sesuai tanggal masuk masing-masing, tiket laporan kerusakan fasilitas, dan rekap keuangan bulanan all-in. Alur: 1. Direktori Kamar -> 2. Pemesanan & Pembayaran -> 3. Tiket Kerusakan -> 4. Rekap Keuangan. Dukung akses Pemilik dan Penghuni secara aman.
- **Masalah / Tantangan yang Diselesaikan:** Mengelola 18 kamar kos dan 3 kontrakan secara manual sering menyebabkan keterlambatan pembayaran sewa sesuai tanggal masuk dan lambatnya penanganan tiket kerusakan fasilitas.
- **Target Pasar Utama:** Pemilik properti kos serta para penghuni kos dan kontrakan yang membutuhkan transparansi tagihan serta kemudahan pelaporan fasilitas.
- **Tujuan & Konversi Utama:** Direktori unit real-time, pencatatan sewa otomatis dengan jatuh tempo sesuai tanggal masuk, tiket laporan kerusakan fasilitas, rekap keuangan bulanan all-in, serta akses multi-peran aman untuk Pemilik dan Penghuni.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Transparan, dan Terorganisir
- **Hero Badge:** Manajemen Properti All-in-One
- **Hero Headline:** Solusi Pintar Kelola Kamar Kos dan Kontrakan Tanpa Repot
- **Hero Subheadline:** Pantau direktori unit real-time, otomatisasi tanggal jatuh tempo sewa, dan selesaikan tiket kerusakan dalam satu platform terintegrasi.
- **Metrik Social Proof:** **100%** (Legalitas SHM Terjamin) • **5 Menit** (Akses Fasilitas Utama) • **500+** (Unit Terhuni & Terjual)
- **CTA WhatsApp Aktif:** `Jelajahi Direktori Unit` → `https://wa.me/6281234567890?text=Halo%20Kos%20Nyaman%20Asri%2C%20saya%20tertarik%20dengan%20direktori%20unit%20real-time%2C%20pencatatan%20sewa%20otomatis%20dengan%20jatuh%20tempo%20sesuai%20tanggal%20masuk%2C%20tiket%20laporan%20kerusakan%20fasilitas%2C%20rekap%20keuangan%20bulanan%20all-in%2C%20serta%20akses%20multi-peran%20aman%20untuk%20pemilik%20dan%20penghuni.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`booking_schedule`)

- **Judul Modul:** Jadwalkan Survei Lokasi & Cek Tipe Unit
- **Deskripsi Modul:** Pilih tipe unit di Kos Nyaman Asri dan atur jadwal kunjungan langsung bersama konsultan resmi kami.
- **Slot Jam Operasional:** `09:00`, `11:00`, `13:30`, `15:00`, `16:30`

### Langkah Alur Transaksi End-to-End
1. Pilih Tipe Unit / Cluster
2. Pilih Tanggal & Jam Survei
3. Isi Nama & Nomor WhatsApp
4. Terima Konfirmasi Jadwal Survei

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kamar Kos Standar** | Kamar Kos | Rp 1.200.000 / bulan | Tersedia |
| 2 | **Kamar Kos AC + Kamar Dalam** | Kamar Kos | Rp 1.750.000 / bulan | Tersedia |
| 3 | **Kontrakan 1 Kamar Tidur** | Kontrakan | Rp 2.500.000 / bulan | Tersedia |
| 4 | **Kontrakan 2 Kamar Tidur** | Kontrakan | Rp 3.800.000 / bulan | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — booking_schedule)
4. Tentang Kami / About (#about — Tentang Kos Nyaman Asri)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Direktori unit real-time** (Prioritas Utama) — Dirancang khusus di Kos Nyaman Asri untuk mendukung direktori unit real-time secara cepat, rapi, dan nyaman bagi pemilik properti kos serta para penghuni kos dan kontrakan yang membutuhkan transparansi tagihan serta kemudahan pelaporan fasilitas..
2. **Pencatatan sewa otomatis dengan jatuh tempo sesuai t** (Siap Pakai) — Dirancang khusus di Kos Nyaman Asri untuk mendukung pencatatan sewa otomatis dengan jatuh tempo sesuai tanggal masuk secara cepat, rapi, dan nyaman bagi pemilik properti kos serta para penghuni kos dan kontrakan yang membutuhkan transparansi tagihan serta kemudahan pelaporan fasilitas..
3. **Legalitas Aman & Transparan** (Verified SHM) — Dokumen kepemilikan lengkap dan jelas sehingga investasi maupun hunian Anda terasa tenang.
4. **Desain Arsitektur Modern** (Modern Living) — Pencahayaan alami optimal, sirkulasi udara lega, dan material bangunan berkualitas tinggi.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[11.53]** "Fokus Revisi (Native Web Share API dengan Canvas Image Export):
- Tambahkan fitur tombol 'Bagikan Struk' pada modal sukses booking unit kos.
- Saat tombol diklik, render elemen struk kode BKG-4102 menjadi file gambar PNG menggunakan html2canvas, lalu jalankan…
- UI/UX: Menambahkan section card preview struk dengan tombol ikon 'Share' di modal sukses booking, menggunakan palet…
- Frontend: Menggunakan pustaka html2canvas untuk merender elemen struk menjadi file File(..., 'struk-BKG-4102.png', {type:…
- Backend: Mencatat log status sharing pada tabel public.business_orders dengan endpoint POST /api/orders dan…
- Lampiran visual: Screenshot 2026-12-30 112733.png (279 KB)" → Tambahkan tombol 'Bagikan Struk' dengan integrasi Native Web Share API & Canvas Image Export; Integrasi html2canvas / canvas generator untuk render struk BKG-4102 menjadi file PNG berkualitas tinggi; Backend logging sharing pada public.business_orders endpoint POST /api/orders
2. **[11.48]** "di bagikan via wa dll tapi berbentuk gambar atau png bukan text bukan juga cetak ulang" → Ubah fungsi cetak dan share struk menjadi generator gambar PNG canvas yang ramah WhatsApp & unduh langsung
3. **[11.47]** "hasil bagikan nya berbentuk gambar / png bukan text STRUK DIGITAL KOS NYAMAN ASRI

No. Pesanan: BKG-4102
Nama Pemesan: Mus
Unit Kos: Kamar Kos Standar K-01
Jadwal Masuk: 2027-01-02
Metode Bayar: QRIS
Total Biaya: Rp 1.200.000

Terima kasih telah mempercayai Kos Nyaman Asri!" → Mengubah fungsi shareReceipt() dan printReceipt() untuk merender dan mengunduh struk digital sebagai file gambar PNG menggunakan HTML5 Canvas.
4. **[11.43]** "bagikan via WA dan lainnya, bukan cetak lagi" → Mengubah fitur cetak/download struk menjadi bagikan via WhatsApp dan platform lain menggunakan Web Share API / WhatsApp Direct Link; Memperbarui fungsi shareReceipt() untuk mengirim detail struk sewa
5. **[11.40]** "bukan berbentuk salinan clipboard
*STRUK DIGITAL KOS NYAMAN ASRI*
No. Pesanan: BKG-4102
Nama Pemesan: Mus
Unit Kos: Kamar Kos AC + Dalam K-02
Jadwal Masuk: 2026-12-31
Metode Bayar: QRIS
Total Biaya: Rp 1.750.000

Terima kasih telah mempercayai Kos Nyaman Asri!
tapi berbentuk gambar sama seperti cetak tadi" → Ubah shareReceipt agar langsung mendownload gambar struk seperti tombol cetak; Sempurnakan render struk visual canvas
6. **[11.37]** "buatkan tombol agar benar benar bisa di bagikan" → Menambahkan implementasi nyata tombol share receipt menggunakan Web Share API & fallback clipboard; Memperbaiki fungsi window.shareReceipt agar benar-benar interaktif dan dapat dibagikan

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `booking`
  - **Prefix Kode Transaksi:** `BKG-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor WhatsApp (`customerphone`, `text`, wajib), Pilihan Unit (`item`, `select`, wajib), Tanggal Masuk / Jatuh Tempo (`date`, `date`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
