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
| **Total Revisi Final** | 7 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 11.18.31 |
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

1. **[11.18]** "Fokus Revisi (Struk Digital Formal dengan Thermal Print Preview):
- Ubah modal pop-up sukses pemesanan unit kos pada brand Kos Nyaman Asri menjadi tampilan struk digital resmi dengan palet matcha.
- Tambahkan rincian nomor pesanan (BKG-4102), nama unit, jadwal survei, dan total biaya.
- Di bagian bawah modal, sediakan 3 tombol aksi: Tombol Cetak (mengaktifkan fungsi window.print dengan CSS print media query),…
- UI/UX: Desain modal pop-up berlatar putih bersih dengan header hijau matcha, layout border putus-putus (dashed) ala…
- Frontend: Implementasikan komponen state struk dinamis dengan event listener untuk window.print(), navigator.share() untuk…
- Backend: Simpan data transaksi ke public.business_orders dengan kode prefiks BKG-4102, rekam payload status…
Lampiran visual: Screenshot…" → Ubah pop-up sukses menjadi Struk Digital Formal Matcha Thermal Print; Tambahkan rincian pesanan BKG-4102, nama unit, jadwal survei, total biaya; Tambah 3 tombol aksi (Cetak via window.print, Share via navigator.share, Selesai/Tutup) dengan CSS print media query & border putus-putus
2. **[11.15]** "hilangkan Transfer BCA dan Transfer Mandiri" → Menghapus Transfer BCA dan Transfer Mandiri dari opsi metode pembayaran; Memperbarui fungsi updatePaymentInfo dan openBookingModal agar opsi transfer yang tersedia hanya BRI dan BSI
3. **[11.13]** "buatkan untuk Metode Pembayaran yaitu Transfer BRI (No Rekening BRI), Transfer BSI (No Rekening BSI), QRIS (Tampilkan gambar QRIS sementara dulu)" → Menambahkan metode pembayaran Transfer BRI, Transfer BSI, dan QRIS dengan tampilan gambar QRIS sementara pada form booking
4. **[11.11]** "Fokus Revisi (Dual-State Booking Modal (Auto-Fill vs Manual Select)):
- Perbarui handler event tombol '+ Booking Unit' di navbar agar membuka modal booking dengan state pilihan unit kosong (manual…
- UI/UX: Memastikan UI modal form booking memiliki state placeholder default '-- Pilih Unit Kos --' ketika dipicu dari…
- Frontend: Mengimplementasikan React state parameter pada fungsi openBookingModal(unitId = null). Jika unitId bernilai null…
- Backend: Menyesuaikan payload API POST /api/orders di public.business_orders untuk menerima parameter unit_id…
- Lampiran visual: Screenshot 2026-12-30 110826.png (36 KB)" → Implementasi Dual-State Booking Modal (Auto-Fill vs Manual Select dengan default '-- Pilih Unit Kos --'); Penyesuaian handler openBookingModal(unitId = null); Sinkronisasi payload backend public.business_orders dengan parameter unit_id
5. **[11.07]** "Fokus Revisi (Auto-Select Unit dengan Opsi Ubah Unit di Dalam Modal):
- Revisi modal Formulir Booking pada website Kos Nyaman Asri dengan tema light dan warna matcha.
- Buat agar field 'Pilihan Unit' otomatis terseleksi sesuai unit yang diklik dari menu Direktori Unit, namun biarkan dropdown…
- UI/UX: Desain ulang dropdown 'Pilihan Unit' di modal dengan badge 'Unit Terpilih' di sebelah label, memberikan…
- Frontend: Gunakan React state hook untuk inisialisasi default unit dari card direktori (Direktori Unit 21), tetapi biarkan…
- Backend: Pastikan tabel public.business_orders menerima data `unit_id` dinamis pada endpoint /api/orders dan…
- Lampiran visual: Screenshot 2026-12-30 110437.png (221 KB)" → Desain ulang modal booking dengan tema light & warna matcha; Implementasi auto-select unit dari direktori dengan badge 'Unit Terpilih' & dropdown opsi ubah unit; Penyesuaian backend payload dengan unit_id dinamis dan integrasi order
6. **[11.03]** "Riwayat Transaksi Masuk
ID Transaksi	Penghuni / Unit	Tanggal Masuk / Jatuh Tempo	Jumlah	Metode	Status
TRX-901	Kamar K-02 (Ahmad Fauzi)	28 Okt 2024	Rp 1.750.000	Transfer BCA	Lunas
TRX-902	Kontrakan KT-02 (Dewi Lestari)	02 Nov 2024	Rp 3.800.000	QRIS	Menunggu
TRX-903	Kamar K-03 (Riko Pratama)	15 Nov 2024	Rp 1.200.000	Transfer Mandiri	Lunas
TRX-904	Kamar K-06 (Sitti Rahma)	10 Nov 2024	Rp 1.750.000	Tunai	Lunas
di halaman Rekap Keuangan buatkan kosong apabila belum ada data, dan untuk sistem pembayaran nya bagaimana, atau buatkan di pop up boking tadi saja" → Mengosongkan data transaksi keuangan awal, menambahkan pilihan metode pembayaran di popup booking, dan memastikan integrasi submit backend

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
