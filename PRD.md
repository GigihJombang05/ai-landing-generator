# PRD.md — Spesifikasi Hasil Akhir Produk (SportArena)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | SportArena |
| **Kategori Industri** | Reservasi & Manajemen Venue Olahraga |
| **Tagline** | Sistem Booking Lapangan & Manajemen Venue Olahraga Real-Time |
| **Slug URL** | `sportarena` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 3 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 08.56.08 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sportarena |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sportarena&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web Single Page **SportArena - Aplikasi Reservasi Lapangan Olahraga** (Booking Lapangan, Manajemen Jadwal, & Kasir Sewa) dalam 1 file HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS yang **ringkas, bersih, dan bebas komentar panjang** agar kode selesai penuh sampai `</script></body></html>`.

### Desain & Navigasi:
- Gaya modern sporty & premium SaaS, font `Plus Jakarta Sans`, warna utama electric indigo (`#4F46E5`), emerald (`#10B981`), dan latar slate bersih (`#F8FAFC`).
- Header sticky: logo **SportArena**, 3 tab navigasi (**Pilih Lapangan & Booking**, **Jadwal & Status Lapangan**, **Laporan Sewa & Kasir**), serta jam digital real-time.
- Responsif penuh untuk desktop & smartphone.

### 1. Tab Pilih Lapangan & Booking:
- Filter jenis olahraga: **Semua**, **Futsal**, **Badminton**, **Mini Soccer**, **Tennis**.
- Tampilkan minimal 6 lapangan (contoh: Lapangan Futsal Vinyl, Futsal Interlock, Badminton Court A, Badminton Court B, Mini Soccer Turf, Tennis Hardcourt) lengkap dengan harga per jam, fasilitas, status ketersediaan, dan foto/ikon representatif.
- Form booking interaktif (sticky sidebar di kanan):
  - Nama Pemesan, No. WhatsApp, Pilih Tanggal, Jam Mulai & Selesai (durasi jam), serta Nomor Lapangan.
  - Perhitungan otomatis: Durasi x Harga Lapangan + biaya sewa raket/sepatu opsional = **Total Tagihan**.
  - Pilihan metode bayar: **Transfer Bank**, **QRIS**, dan **Tunai di Kasir**.
  - Tombol **Konfirmasi Booking**: menghasilkan kode booking unik (`RSV-XXXX`), otomatis menampilkan modal **E-Kwitansi / Bukti Booking siap cetak & unduh sebagai gambar (.png via HTML5 canvas)**, serta langsung memperbarui status jadwal lapangan.

### 2. Tab Jadwal & Status Lapangan (Time Grid):
- Tampilan grid waktu per jam (07:00 - 23:00) untuk seluruh lapangan.
- Kartu blok waktu yang menunjukkan lapangan mana saja yang sedang **Booked (Terisi)**, **Pending Konfirmasi**, atau **Available (Kosong)**.
- Tombol aksi cepat di setiap booking: **Batalkan**, **Ubah Jam**, atau **Check-In (Mulai Main)**.
- Sertakan 3 data contoh booking aktif agar grid jadwal langsung terlihat penuh dan fungsional saat dibuka.

### 3. Tab Laporan Sewa & Kasir (Finansial):
- Kartu KPI: **Total Pendapatan Hari Ini**, **Total Jam Terpakai**, **Tingkat Okupansi Lapangan (%)**, dan **Lapangan Paling Favorit**.
- Grafik mini/progress bar distribusi pemesanan per jenis olahraga.
- Tabel riwayat transaksi lengkap dengan filter status pembayaran, detail waktu, dan tombol cetak ulang bukti bayar.

### Aturan Teknis Wajib:
- Tulis HTML, CSS, dan JS secara ringkas dan efisien tanpa komentar panjang atau spasi berlebih agar tidak terpotong batas token.
- Gunakan data contoh awal (3 booking aktif) agar seluruh fitur langsung hidup saat dibuka.
- Deklarasikan seluruh fungsi secara global (`window.*`): `switchTab`, `renderVenues`, `filterCategory`, `selectVenue`, `calculateTotal`, `confirmBooking`, `downloadReceiptPng`, `renderScheduleGrid`, `renderFinancials`, dan `cancelBooking`.
- Jalankan inisialisasi (`renderVenues()`, `renderScheduleGrid()`, `renderFinancials()`, `lucide.createIcons()`) langsung di akhir `<script>` dan tutup dengan `</script></body></html>`.
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola reservasi lapangan olahraga secara real-time, menghindari bentrok jadwal, serta mencatat laporan keuangan sewa secara manual.
- **Target Pasar Utama:** Pengelola dan pemilik venue olahraga (futsal, badminton, mini soccer, tenis) serta komunitas dan pemain yang ingin booking cepat
- **Tujuan & Konversi Utama:** Sistem booking lapangan interaktif, manajemen jadwal time grid, kalkulator harga otomatis, kasir sewa, dan export e-kwitansi PNG

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Ungu Royal Tech (`royal`) — Inovatif, Futuristik & Eksklusif
  - Primary: `#6D28D9` | Secondary: `#8B5CF6` | Accent: `#EC4899`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, modern, energik, dan efisien
- **Hero Badge:** SportArena SaaS v2.5
- **Hero Headline:** Kelola Reservasi Lapangan dan Jadwal Venue Tanpa Bentrok
- **Hero Subheadline:** Platform terintegrasi untuk booking lapangan, time grid interaktif, kalkulator otomatis, dan laporan kasir sewa secara real-time.
- **Metrik Social Proof:** **99.8%** (Akurasi Pencatatan Stok) • **3 Detik** (Proses Cetak Struk) • **Otomatis** (Rekap Laporan Harian)
- **CTA WhatsApp Aktif:** `Mulai Booking Lapangan` → `https://wa.me/6281234567890?text=Halo%20SportArena%2C%20saya%20tertarik%20dengan%20sistem%20booking%20lapangan%20interaktif%2C%20manajemen%20jadwal%20time%20grid%2C%20kalkulator%20harga%20otomatis%2C%20kasir%20sewa%2C%20dan%20export%20e-kwitansi%20png.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Cek Jadwal & Booking Lapangan Futsal
- **Deskripsi Modul:** Pilih lapangan futsal, tanggal main, dan slot jam kosong secara real-time di SportArena.
- **Slot Jam Operasional:** `08:00 - 09:00`, `09:00 - 10:00`, `10:00 - 11:00`, `13:00 - 14:00`, `15:00 - 16:00`, `16:00 - 17:00`, `18:00 - 19:00`, `19:00 - 20:00`, `20:00 - 21:00`, `21:00 - 22:00`

### Langkah Alur Transaksi End-to-End
1. Pilih Lapangan & Tanggal Main
2. Pilih Slot Jam Tersedia
3. Isi Nama & Nomor WhatsApp
4. Terima Kode Booking Instan

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Lapangan Futsal Vinyl** | Futsal | Rp 150.000 / jam | Tersedia |
| 2 | **Badminton Court A** | Badminton | Rp 60.000 / jam | Tersedia |
| 3 | **Mini Soccer Turf** | Mini Soccer | Rp 350.000 / jam | Tersedia |
| 4 | **Tennis Hardcourt** | Tennis | Rp 120.000 / jam | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang SportArena)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Booking lapangan interaktif** (Prioritas Utama) — Dirancang khusus di SportArena untuk mendukung booking lapangan interaktif secara cepat, rapi, dan nyaman bagi pengelola dan pemilik venue olahraga (futsal.
2. **Manajemen jadwal time grid** (Siap Pakai) — Dirancang khusus di SportArena untuk mendukung manajemen jadwal time grid secara cepat, rapi, dan nyaman bagi pengelola dan pemilik venue olahraga (futsal.
3. **Kasir Cepat & Cetak Struk Instan** (3 Detik/Transaksi) — Antarmuka kasir ringan untuk melayani banyak transaksi harian tanpa antrean panjang.
4. **Kontrol Stok Real-Time Anti Selisih** (Zero Selisih) — Peringatan stok menipis otomatis dan riwayat keluar-masuk barang yang transparan.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[08.56]** "Jadwal & Status Lapangan Real-Time
Pantau ketersediaan slot lapangan harian untuk menghindari bentrok.


30/12/2026
Refresh
Jam / Venue	Lapangan Futsal Obsidian Pro	Badminton VIP Court A	Mini Soccer Arena Luxe	Tennis Court Obsidian
07:00	Available	Available	Available	Available
08:00	Available	Available	Available	Available
09:00	Available	
Alex
Pending
Available	Available
10:00	Available	Available	Available	Available
11:00	Available	Available	Available	Available
13:00	Available	Available	Available	Available
14:00	Available	Available	Available	Available
15:00	Available	Available	Available	Available
16:00	Available	Available	Available	Available
17:00	Available	Available	Available	Available
18:00	Available	Available	Available	Available
19:00	Available	Available	Available	Available
20:00	Available	Available	Available	Available
21:00	Available	Available	Available	Available
kenapa available semua, buatkan semuanya normal" → Hapus data dummy Alex pada jadwal; Perbaiki render slot agar menampilkan status normal secara dinamis
2. **[08.52]** "buatkan kosong atau belum ada data untuk halaman Jadwal Lapangan dan Laporan & Kasir apabila belum ada data jadwal yang di pesan" → Mengosongkan data awal bookingsData menjadi array kosong agar halaman Jadwal Lapangan dan Laporan & Kasir bersih saat belum ada pesanan.
3. **[08.51]** "Fokus Revisi (Dark Bold Agency):
- Terapkan gaya referensi Dark Bold Agency untuk SportArena: ubah tema ke mode gelap obsidian elegan dengan aksen cyan/emas yang…
- UI/UX: Gaya Dark Bold Agency: Dark Executive, komposisi Bento Showcase, tipografi Space Grotesk Bold.
- Frontend: Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya Dark Bold Agency secara responsif.
- Backend: Simpan pembaruan paletteId (obsidian), colorMode (dark), dan fontPair ke PostgreSQL (POST /api/sites) &…" → Ubah tema ke Dark Bold Agency (Obsidian #0B0F19, aksen Cyan & Emas); Gunakan tipografi Space Grotesk & Bento Showcase; Perbarui penyimpanan backend POST /api/sites untuk paletteId obsidian & colorMode dark

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **clean corporate**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `booking`
  - **Prefix Kode Transaksi:** `CQT-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** No. WhatsApp (`customerphone`, `text`, wajib), Tanggal Main (`bookingdate`, `date`, wajib), Jam Mulai (`starttime`, `select`, wajib), Durasi (Jam) (`duration`, `number`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
