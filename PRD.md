# PRD.md — Spesifikasi Hasil Akhir Produk (Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang |
| **Kategori Industri** | Pendidikan Pesantren & Administrasi Santri |
| **Tagline** | Membangun Generasi Salaf yang Berilmu, Berakhlak, dan Mandiri |
| **Slug URL** | `pondok-pesantren-as-salafiyyah-asy-syafiiyyah-ta` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 10 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 02.52.36 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah-ta |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah-ta&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website resmi Single Page **Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Barat, Jombang** dalam 1 file HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS yang **ringkas, bersih, dan bebas komentar panjang** agar kode selesai penuh sampai `</script></body></html>`.

### Desain & Navigasi:
- Gaya modern Islami yang elegan, sejuk, dan terpercaya. Font `Plus Jakarta Sans`, warna utama hijau zamrud/emerald gelap (`#065F46`) dipadu aksen emas lembut (`#D97706`) dan latar krem/putih bersih (`#F8FAFC`).
- Header sticky: logo/ikon pesantren + nama **PP. As-Salafiyyah Asy-Syafi'iyyah**, navigasi tab (**Beranda**, **Pendaftaran Online**, **Pembayaran Syahriyah**, **Perpustakaan & Kitab Santri**), responsif untuk desktop & HP.

### 1. Tab Beranda (Profil Resmi):
- Hero section berwibawa dengan nama lengkap **Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Barat, Jombang**, tagline singkat, dan tombol cepat menuju **Daftar Santri Baru** & **Bayar Syahriyah**.
- Ringkasan program unggulan (Pendidikan Salafiyah, Tahfidz/Al-Qur'an, Pengajian Kitab Kuning, Pembinaan Akhlak), jadwal kegiatan harian santri, dan informasi kontak/alamat lengkap di Tambakberas Barat, Jombang.

### 2. Tab Pendaftaran Santri Baru Online (PSB):
- Menggantikan proses manual (tidak perlu datang bertemu pengurus dulu untuk mendaftar).
- Formulir pendaftaran lengkap: Nama Lengkap, NIK/NISN, Tempat/Tanggal Lahir, Jenis Kelamin, Nama Orang Tua/Wali, No. WhatsApp Wali, Alamat Asal, Pilihan Program/Jenjang (Takhosus Kitab, Tahfidz, Santri Mukim/Kalong).
- Saat disubmit: otomatis menghasilkan **Nomor Pendaftaran / Registrasi unik (`PSB-XXXX`)**, menampilkan **kartu bukti pendaftaran siap cetak/unduh gambar** (via HTML5 `<canvas>` ke `.png`), dan langsung memasukkan data pendaftar ke tabel **Daftar Calon Santri** di bawahnya (status: *Menunggu Verifikasi*).

### 3. Tab Pembayaran Online (Syahriyah & Administrasi):
- Memudahkan wali santri membayar tanpa harus bertemu langsung dengan pengurus/pemilik pondok.
- Pilih/cari nama santri atau masukkan **No. Induk / PSB**, pilih jenis pembayaran (**Syahriyah Bulanan, Uang Pangkal/Daftar Ulang, Seragam & Kitab, Infaq Pembangunan**), nominal otomatis terisi.
- Pilih metode pembayaran: **Transfer Bank (BRI/BSI/Mandiri dengan tombol Salin No. Rekening)** atau **QRIS (tampilkan preview QR code rapi)**.
- Upload/centang konfirmasi pembayaran → otomatis menghasilkan **Kwitansi / Struk Digital** yang bisa diunduh sebagai gambar `.png` (`canvas`) dan langsung masuk ke tabel **Riwayat Pembayaran** (status: *Lunas / Terverifikasi*).

### 4. Tab Perpustakaan & Pembukuan Santri (Kitab & Amalan):
- Katalog digital buku panduan dan amalan santri yang bisa dicari & difilter (**Semua, Panduan Pondok, Dzikir & Doa, Kitab Amalan**):
  1. **Buku Panduan Santri Baru & Tata Tertib**
  2. **Surat Yasin & Tahlil Lengkap**
  3. **Maulid Ad-Diba'i (Diba')**
  4. **Manaqib Syekh Abdul Qadir Al-Jailani**
  5. **Ratibul Haddad & Wirid Harian**
  6. **Doa-doa Harian & Sholawat Pilihan**
- Setiap item memiliki tombol **Baca / Preview** yang membuka modal bacaan/ringkasan doa & tata tertib dengan nyaman (ukuran teks bisa diperbesar/diperkecil).

### Aturan Teknis Wajib:
- Tulis HTML, CSS, dan JS secara ringkas dan efisien tanpa komentar panjang atau spasi berlebih agar tidak terpotong batas token.
- Gunakan data contoh awal (3 santri terdaftar, 3 riwayat pembayaran, dan 6 buku/kitab panduan) agar seluruh fitur langsung hidup saat dibuka.
- Deklarasikan semua fungsi (`switchTab`, `submitRegistration`, `downloadCardPng`, `selectPaymentType`, `copyAccount`, `submitPayment`, `filterBooks`, `openBookModal`, `closeBookModal`, `changeFontSize`) secara global (`window.*`).
- Panggil fungsi inisialisasi (`renderRegistrations()`, `renderPayments()`, `renderBooks()`, `lucide.createIcons()`) langsung di akhir `<script>` dengan penutup lengkap `</script></body></html>`.
- **Masalah / Tantangan yang Diselesaikan:** Proses pendaftaran santri baru dan pembayaran syahriyah bulanan masih dilakukan secara manual, sehingga membutuhkan sistem digital terpadu untuk administrasi wali santri.
- **Target Pasar Utama:** Wali santri, calon santri baru, serta pengurus administrasi Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang
- **Tujuan & Konversi Utama:** Formulir pendaftaran online dengan cetak bukti PSB, sistem pembayaran syahriyah & administrasi digital, serta katalog kitab dan panduan santri

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Berwibawa, Islami, Terpercaya, Ramah Wali Santri
- **Hero Badge:** Penerimaan Santri Baru & Administrasi Digital
- **Hero Headline:** Pusat Layanan Digital Pesantren As-Salafiyyah Tambakberas Jombang
- **Hero Subheadline:** Mudahkan pendaftaran santri baru, pembayaran syahriyah, dan akses perpustakaan kitab dalam satu platform terpadu.
- **Metrik Social Proof:** **1.250+** (Santri Aktif Mukim) • **2026/2027** (Tahun Ajaran PSB) • **24/7** (Layanan Portal Digital)
- **CTA WhatsApp Aktif:** `Daftar Santri Baru` → `https://wa.me/6281234567890?text=Halo%20Pondok%20Pesantren%20As-Salafiyyah%20Asy-Syafi'iyyah%20Tambakberas%20Jombang%2C%20saya%20tertarik%20dengan%20formulir%20pendaftaran%20online%20dengan%20cetak%20bukti%20psb%2C%20sistem%20pembayaran%20syahriyah%20%26%20administrasi%20digital%2C%20serta%20katalog%20kitab%20dan%20panduan%20santri.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`package_registration`)

- **Judul Modul:** Pendaftaran Santri Baru (PSB) & Program Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang
- **Deskripsi Modul:** Pilih program pendidikan pondok, cek kuota kamar & asrama tersisa secara real-time, lalu dapatkan nomor registrasi santri otomatis.

### Langkah Alur Transaksi End-to-End
1. Pilih Program Pendidikan & Gelombang PSB
2. Cek Kuota Seat Asrama Tersisa
3. Isi Data Calon Santri & Wali Santri
4. Terima Kode REG-... & Unggah Bukti Pembayaran

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Buku Panduan Santri Baru & Tata Tertib** | Panduan Pondok | Rp 25.000 / Buku | Tersedia |
| 2 | **Surat Yasin & Tahlil Lengkap** | Dzikir & Doa | Rp 15.000 / Buku | Tersedia |
| 3 | **Maulid Ad-Diba'i (Diba')** | Kitab Amalan | Rp 20.000 / Buku | Tersedia |
| 4 | **Ratibul Haddad & Wirid Harian** | Dzikir & Doa | Rp 18.000 / Buku | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — package_registration)
4. Tentang Kami / About (#about — Tentang Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Formulir pendaftaran online dengan cetak bukti PSB** (Prioritas Utama) — Dirancang khusus di Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang untuk mendukung formulir pendaftaran online dengan cetak bukti psb secara cepat, rapi, dan nyaman bagi wali santri.
2. **Sistem pembayaran syahriyah & administrasi digital** (Siap Pakai) — Dirancang khusus di Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang untuk mendukung sistem pembayaran syahriyah & administrasi digital secara cepat, rapi, dan nyaman bagi wali santri.
3. **Kajian Kitab Kuning & Kurikulum Salafiyah** (Sanad Keilmuan) — Pembelajaran mendalam kitab turats (Fiqh, Nahwu Shorof, Tauhid, dan Akhlak) melalui metode sorogan, bandongan, dan bahtsul masail.
4. **Pembinaan Akhlak & Lingkungan Asrama Aman** (Asrama Terpadu) — Pendampingan 24 jam oleh asatidz dan pengurus asrama dalam lingkungan religius yang disiplin, bersih, dan kondusif.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[02.52]** "Fokus Revisi (Full-Text Database & Tabbed Reader Modal Interaktif):
- Implementasikan full-text content pembukuan santri pada modul reader: 1) Buat tabel PostgreSQL public.santri_books dengan data…
- Buat UI/UX reader modal interaktif dengan sidebar daftar isi, pencarian teks live, switch mode baca gelap, dan font Arab besar…
- Hubungkan frontend React dengan endpoint GET /api/books dan pastikan teks termuat 100% tanpa potongan.
- UI/UX: Layout modal reader lebar (max-w-4xl) dengan sidebar daftar isi dan area baca teks Arab berukuran besar…
- Frontend: Komponen React KitabReaderModal.tsx yang memuat state pagination/infinite scroll teks lengkap (Yasin ayat 1-83,…
- Backend: Tambah tabel public.santri_books di PostgreSQL dengan kolom (id UUID, category VARCHAR, title VARCHAR,…" → Tambah tabel public.santri_books full-text content di backend sync; Sempurnakan UI/UX reader modal interaktif lebar (max-w-4xl) dengan sidebar daftar isi, pencarian teks live, switch mode font Arab besar
2. **[02.50]** "Fokus Revisi (Full-Text Interactive Reader dengan Modal Tabbed Navigation):
- Update website Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang: Tambahkan data isi detail lengkap untuk…
- Buat modal reader interaktif yang memuat teks lengkap Arab dan terjemahan, dilengkapi fitur font-size adjustment, pencarian…
- UI/UX: Layout grid 4 kolom untuk direktori kitab di halaman utama dengan badge kategori. Modal reader menggunakan desain…
- Frontend: Implementasi state untuk activeBookId, currentChapter, searchFilter teks kitab, dan local storage untuk menyimpan…
- Backend: Penyimpanan data teks kitab lengkap di PostgreSQL tabel public.book_chapters (id, book_id,…

buatkan untuk isi detailnya benar benar isi dari kitab atau buku tersebut, misal nya yasin tahlil ya isi nya benar benar yasin dan tahlil bukan hanya بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ. يسٓ. وَالْقُرْآنِ الْحَكِيمِ. إِنَّكَ لَمِنَ الْمُرْسَلِينَ. Terjemah & Penjelasan: Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Yasin. Demi Al-Qur'an yang penuh hikmah. Sungguh, engkau (Muhammad) benar-benar salah seorang dari rasul-rasul." → Optimasi SCRIPT_ONLY untuk pembaharuan isi kitab utuh, modal reader tabbed interaktif lengkap, font-size, pencarian teks, dan PostgreSQL sync book_chapters
3. **[02.49]** "buatkan untuk isi detailnya benar benar isi dari kitab atau buku tersebut, misal nya yasin tahlil ya isi nya benar benar yasin dan tahlil bukan hanya بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ. يسٓ. وَالْقُرْآنِ الْحَكِيمِ. إِنَّكَ لَمِنَ الْمُرْسَلِينَ.
Terjemah & Penjelasan:

Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Yasin. Demi Al-Qur'an yang penuh hikmah. Sungguh, engkau (Muhammad) benar-benar salah seorang dari rasul-rasul." → Memperbarui isi kitab/buku pada digitalLibraryBooks dengan teks lengkap Surat Yasin, Tahlil, dan kitab amalan lainnya beserta terjemahan yang sahih; Menyempurnakan render teks bab dan terjemahan di perpustakaan digital.
4. **[02.47]** "Fokus Revisi (Full-Text Interactive Reader dengan Modal Tabbed Navigation):
- Update website Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang: Tambahkan data isi detail lengkap untuk…
- Buat modal reader interaktif yang memuat teks lengkap Arab dan terjemahan, dilengkapi fitur font-size adjustment, pencarian…
- UI/UX: Layout grid 4 kolom untuk direktori kitab di halaman utama dengan badge kategori. Modal reader menggunakan desain…
- Frontend: Implementasi state untuk activeBookId, currentChapter, searchFilter teks kitab, dan local storage untuk menyimpan…
- Backend: Penyimpanan data teks kitab lengkap di PostgreSQL tabel public.book_chapters (id, book_id,…" → Added Full-Text Interactive Reader with Modal Tabbed Navigation, font-size adjustment, search filter, and localStorage bookmark persistence; Updated PostgreSQL book_chapters table integration and 4-column directory layout
5. **[02.45]** "Fokus Revisi (Document Viewer & E-Reader Flipbook Terintegrasi):
- Ganti tampilan pembukuan santri di website Pesantren Tambakberas menjadi format Digital Bookshelf dengan animasi flipbook…
- Setiap item (Buku Panduan, Yasin Tahlil, Diba', Manaqib) harus memuat file PDF viewer terintegrasi di dalam modal, dilengkapi…
- UI/UX: Desain perpustakaan digital bergaya rak buku (bookshelf UI) dengan palet matcha primer (#2C5E3B), shadow lembut,…
- Frontend: Integrasi library React PDF/Flipbook viewer pada modal interaktif, tombol zoom in/out, dan navigasi halaman…
- Backend: Pembaruan skema PostgreSQL public.digital_library dengan kolom file_url (PDF asset), page_count, dan…" → Integrasi Flipbook E-Reader & PDF Viewer digital bookshelf bergaya matcha primer (#2C5E3B) dengan zoom, page navigation, dan skema backend digital_library.
6. **[02.44]** "Fokus Revisi (Full-Text Interactive Reader dengan Modal Tabbed Navigation):
- Update website Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang: Tambahkan data isi detail lengkap untuk…
- Buat modal reader interaktif yang memuat teks lengkap Arab dan terjemahan, dilengkapi fitur font-size adjustment, pencarian…
- UI/UX: Layout grid 4 kolom untuk direktori kitab di halaman utama dengan badge kategori. Modal reader menggunakan desain…
- Frontend: Implementasi state untuk activeBookId, currentChapter, searchFilter teks kitab, dan local storage untuk menyimpan…
- Backend: Penyimpanan data teks kitab lengkap di PostgreSQL tabel public.book_chapters (id, book_id,…" → Implementasi Dedicated Reader & Tabbed Navigation Kitab Kuning Lengkap dengan PostgreSQL Sync; Penambahan fitur pencarian bab, font-size adjustment, dan local storage bookmark

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `registration`
  - **Prefix Kode Transaksi:** `REG-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nama Lengkap Calon Santri (`nama_lengkap`, `text`, wajib), NISN / NIK (`nisn`, `text`, wajib), Pilihan Jenjang / Program (`jenjang`, `select`, wajib), Nama Orang Tua / Wali (`nama_wali`, `text`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
