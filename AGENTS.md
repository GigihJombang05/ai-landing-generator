# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 03.26.50 |
| **Brand / Produk Klien** | Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang |
| **Slug Proyek** | `pondok-pesantren-as-salafiyyah-asy-syafiiyyah-ta` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 15 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah-ta |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah-ta&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website resmi Single Page **Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Barat, Jombang** dalam 1 file HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS yang **ringkas, bersih, dan bebas komentar panjang** agar kode selesai penuh sampai `</script></body></html>`.
> ### Desain & Navigasi:
> - Gaya modern Islami yang elegan, sejuk, dan terpercaya. Font `Plus Jakarta Sans`, warna utama hijau zamrud/emerald gelap (`#065F46`) dipadu aksen emas lembut (`#D97706`) dan latar krem/putih bersih (`#F8FAFC`).
> - Header sticky: logo/ikon pesantren + nama **PP. As-Salafiyyah Asy-Syafi'iyyah**, navigasi tab (**Beranda**, **Pendaftaran Online**, **Pembayaran Syahriyah**, **Perpustakaan & Kitab Santri**), responsif untuk desktop & HP.
> ### 1. Tab Beranda (Profil Resmi):
> - Hero section berwibawa dengan nama lengkap **Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Barat, Jombang**, tagline singkat, dan tombol cepat menuju **Daftar Santri Baru** & **Bayar Syahriyah**.
> - Ringkasan program unggulan (Pendidikan Salafiyah, Tahfidz/Al-Qur'an, Pengajian Kitab Kuning, Pembinaan Akhlak), jadwal kegiatan harian santri, dan informasi kontak/alamat lengkap di Tambakberas Barat, Jombang.
> ### 2. Tab Pendaftaran Santri Baru Online (PSB):
> - Menggantikan proses manual (tidak perlu datang bertemu pengurus dulu untuk mendaftar).
> - Formulir pendaftaran lengkap: Nama Lengkap, NIK/NISN, Tempat/Tanggal Lahir, Jenis Kelamin, Nama Orang Tua/Wali, No. WhatsApp Wali, Alamat Asal, Pilihan Program/Jenjang (Takhosus Kitab, Tahfidz, Santri Mukim/Kalong).
> - Saat disubmit: otomatis menghasilkan **Nomor Pendaftaran / Registrasi unik (`PSB-XXXX`)**, menampilkan **kartu bukti pendaftaran siap cetak/unduh gambar** (via HTML5 `<canvas>` ke `.png`), dan langsung memasukkan data pendaftar ke tabel **Daftar Calon Santri** di bawahnya (status: *Menunggu Verifikasi*).
> ### 3. Tab Pembayaran Online (Syahriyah & Administrasi):
> - Memudahkan wali santri membayar tanpa harus bertemu langsung dengan pengurus/pemilik pondok.
> - Pilih/cari nama santri atau masukkan **No. Induk / PSB**, pilih jenis pembayaran (**Syahriyah Bulanan, Uang Pangkal/Daftar Ulang, Seragam & Kitab, Infaq Pembangunan**), nominal otomatis terisi.
> - Pilih metode pembayaran: **Transfer Bank (BRI/BSI/Mandiri dengan tombol Salin No. Rekening)** atau **QRIS (tampilkan preview QR code rapi)**.
> - Upload/centang konfirmasi pembayaran → otomatis menghasilkan **Kwitansi / Struk Digital** yang bisa diunduh sebagai gambar `.png` (`canvas`) dan langsung masuk ke tabel **Riwayat Pembayaran** (status: *Lunas / Terverifikasi*).
> ### 4. Tab Perpustakaan & Pembukuan Santri (Kitab & Amalan):
> - Katalog digital buku panduan dan amalan santri yang bisa dicari & difilter (**Semua, Panduan Pondok, Dzikir & Doa, Kitab Amalan**):
>   1. **Buku Panduan Santri Baru & Tata Tertib**
>   2. **Surat Yasin & Tahlil Lengkap**
>   3. **Maulid Ad-Diba'i (Diba')**
>   4. **Manaqib Syekh Abdul Qadir Al-Jailani**
>   5. **Ratibul Haddad & Wirid Harian**
>   6. **Doa-doa Harian & Sholawat Pilihan**
> - Setiap item memiliki tombol **Baca / Preview** yang membuka modal bacaan/ringkasan doa & tata tertib dengan nyaman (ukuran teks bisa diperbesar/diperkecil).
> ### Aturan Teknis Wajib:
> - Tulis HTML, CSS, dan JS secara ringkas dan efisien tanpa komentar panjang atau spasi berlebih agar tidak terpotong batas token.
> - Gunakan data contoh awal (3 santri terdaftar, 3 riwayat pembayaran, dan 6 buku/kitab panduan) agar seluruh fitur langsung hidup saat dibuka.
> - Deklarasikan semua fungsi (`switchTab`, `submitRegistration`, `downloadCardPng`, `selectPaymentType`, `copyAccount`, `submitPayment`, `filterBooks`, `openBookModal`, `closeBookModal`, `changeFontSize`) secara global (`window.*`).
> - Panggil fungsi inisialisasi (`renderRegistrations()`, `renderPayments()`, `renderBooks()`, `lucide.createIcons()`) langsung di akhir `<script>` dengan penutup lengkap `</script></body></html>`.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang
- **Tantangan Bisnis:** Proses pendaftaran santri baru dan pembayaran syahriyah bulanan masih dilakukan secara manual, sehingga membutuhkan sistem digital terpadu untuk administrasi wali santri.
- **Target Pasar:** Wali santri, calon santri baru, serta pengurus administrasi Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang
- **Kebutuhan / Alur Utama:** Formulir pendaftaran online dengan cetak bukti PSB, sistem pembayaran syahriyah & administrasi digital, serta katalog kitab dan panduan santri
- **Nuansa & Warna:** Nuansa hijau zamrud Islami yang elegan dengan aksen emas lembut dan latar belakang bersih

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa hijau zamrud Islami yang elegan dengan aksen emas lembut dan latar belakang bersih*.
- **Target Audiens:** Wali santri, calon santri baru, serta pengurus administrasi Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang.
- **Keputusan Terakhir:** Design system "emerald prestige" (#047857) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (56 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (REG-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (15)

### Revisi #15 — 03.26 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "hilangkan Audio Sync Player
Ready

03:45
dihalaman Perpustakaan & Kitab"
- **Perubahan Diterapkan:**
  - Menghapus elemen Audio Sync Player beserta fungsi terkait agar halaman Perpustakaan & Kitab bersih tanpa audio player

### Revisi #14 — 03.26 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Perbagus tampilan Beranda dan buatkan agar halaman Beranda jadi ramai"
- **Perubahan Diterapkan:**
  - Menambahkan Statistik Counter Interaktif, Section Berita/Pengumuman Pesantren Terbaru, Section Galeri Kegiatan Santri, dan Testimoni Alumni yang membuat Halaman Beranda jauh lebih ramai & hidup.

### Revisi #13 — 03.24 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan Scan QRIS Pembayaran Pesantren:

QRIS CODE
Scan via BCA, Mandiri, BSI, BRI, GoPay, OVO, Dana, atau ShopeePay.

di tulisan QRIS CODE itu buatkan gambar QRIS asli tapi bukan QRIS asli pembayaran, jadi cuma gambar qris saja"
- **Perubahan Diterapkan:**
  - Menambahkan gambar QRIS asli (placeholder QR code generator URL) pada detail metode pembayaran QRIS

### Revisi #12 — 03.22 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan di halaman Pembayaran Syahriyah ketika memilih metode pembayaran dan mengklik pilihan itu maka tombol tersebut jadi aktif atau berubah warna jadi hijau transaparan"
- **Perubahan Diterapkan:**
  - Menambahkan fungsi interaktif pemilihan metode pembayaran Syahriyah dengan mengubah warna tombol/label menjadi hijau transparan (aktif) secara dinamis menggunakan Vanilla JS & Tailwind CSS

### Revisi #11 — 03.16 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "di halaman Perpustakaan & Kitab, buatkan isi nya adalah Buku Panduan Santri, Yasin & Tahlil, Manaqib & Diba', Doa Doa & Wirid Sholat, buatkan isinya yang lengkap"
- **Perubahan Diterapkan:**
  - Menambahkan data lengkap Buku Panduan Santri, Yasin & Tahlil, Manaqib & Diba', dan Doa Doa & Wirid Sholat pada koleksi perpustakaan kitab digital
  - Menyempurnakan inisialisasi aman DOM dan pemanggilan Lucide icons

### Revisi #10 — 03.14 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan untuk Pembayaran Online nya bisa transfer bank BRI/BSI (isi dengan no rekening bank tersebut) dan pembayaran QRIS"
- **Perubahan Diterapkan:**
  - Tambah opsi pilihan Bank BRI dan BSI dengan nomor rekening lengkap
  - Tambah interaksi QRIS pada form pembayaran

### Revisi #9 — 03.10 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "hasil isi detail nya yang lengkap mulai dari awal sampai akhir, bukan hanya awal nya saja dan juga tidak di singkat, dan juga buatkan di halaman Pembayaran Syahriyah bisa berbayar online pakai transfer bank ataupun qris"
- **Perubahan Diterapkan:**
  - Menambahkan fitur pembayaran online Bank Transfer & QRIS pada halaman Syahriyah
  - Menyempurnakan logika render dan interaksi secara lengkap

### Revisi #8 — 03.08 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan agar isi detail dari setiap buku atau kitab benar benar isi detail lengkapnya bukan hanya awal nya saja, masak AI bisa kamu tidak bisa"
- **Perubahan Diterapkan:**
  - Menyediakan isi lengkap teks kitab tanpa potongan
  - Menambahkan data detail ayat & pasal komprehensif pada semua koleksi kitab

### Revisi #7 — 02.57 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Tabbed Chapters Reader dengan Pencarian Teks & Audio Sync):
- Perbarui website Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang pada modul Digital Reader.
- Sediakan isi teks lengkap Yasin dan Tahlil tanpa potongan, lengkapi dengan search bar di sidebar kiri untuk mencari teks/ayat di…
- UI/UX: Mendesain ulang sidebar kiri dengan card bab yang dapat dilipat (accordion) dan search bar real-time di atas…
- Frontend: Menambahkan fitur live-search filtering pada teks kitab yang sedang dibaca dan modal pop-up indeks halaman untuk…
- Backend: Mengoptimalkan query PostgreSQL dengan full-text search indexing pada kolom isi kitab di tabel…
- Lampiran visual: Screenshot 2026-12-30 025440.png (115 KB)"
- **Perubahan Diterapkan:**
  - Integrasi Digital Reader dengan Tabbed Chapters Reader, live-search sidebar real-time, audio sync player, modul Yasin & Tahlil lengkap, serta modal indeks halaman

### Revisi #6 — 02.56 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Full-Text Render dengan Multi-Bab & Bookmark State):
- Update website Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang.
- Pada section Digital Reader, pastikan isi kitab 'Yasin & Tahlil Lengkap' merender seluruh teks Arab dari ayat 1 sampai 83 beserta…
- Tambahkan state penyimpanan teks lengkap di PostgreSQL dan tombol pengatur ukuran teks interaktif (A-, Normal, A+) pada…
- UI/UX: Memperluas area baca teks Arab (font size 24px, line-height 2.5), tombol kontrol font ukuran (A-, Normal, A+),…
- Frontend: Mengimplementasikan komponen scrollable container dengan state localstorage untuk 'Bookmark Bab' dan dynamic text…
- Backend: Menyimpan seluruh teks kitab/buku ke tabel PostgreSQL public.digital_books dengan format JSONB…
Lampiran visual: Screenshot 2026-12…"
- **Perubahan Diterapkan:**
  - Full-text render Yasin ayat 1-83
  - PostgreSQL digital_books JSONB schema & Bookmark localstorage state
  - Font size controls (A-, Normal, A+) dengan area baca optimal

### Revisi #5 — 02.44 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Full-Text Interactive Reader dengan Modal Tabbed Navigation):
- Update website Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang: Tambahkan data isi detail lengkap untuk…
- Buat modal reader interaktif yang memuat teks lengkap Arab dan terjemahan, dilengkapi fitur font-size adjustment, pencarian…
- UI/UX: Layout grid 4 kolom untuk direktori kitab di halaman utama dengan badge kategori. Modal reader menggunakan desain…
- Frontend: Implementasi state untuk activeBookId, currentChapter, searchFilter teks kitab, dan local storage untuk menyimpan…
- Backend: Penyimpanan data teks kitab lengkap di PostgreSQL tabel public.book_chapters (id, book_id,…"
- **Perubahan Diterapkan:**
  - Implementasi Dedicated Reader & Tabbed Navigation Kitab Kuning Lengkap dengan PostgreSQL Sync
  - Penambahan fitur pencarian bab, font-size adjustment, dan local storage bookmark

### Revisi #4 — 02.40 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Halaman Dedicated Reader & Daftar Isi Kitab Interaktif):
- Implementasikan Opsi 2 untuk modul Digital Kitab Tambakberas.
- Buat layout dedicated reader page dengan sidebar daftar isi untuk Buku Panduan, Yasin Tahlil, Diba', dan Manaqib.
- Terapkan palet matcha, font sans, fitur pencarian teks per bab, serta integrasikan API backend PostgreSQL tabel…
- UI/UX: Desain halaman terpisah (dedicated page) dengan sidebar daftar isi di sebelah kiri dan area teks bacaan utama di…
- Frontend: State routing internal untuk perpindahan bab, pencarian teks instan di dalam kitab, serta tombol bookmark halaman…
- Backend: Struktur tabel relasional di PostgreSQL untuk bab/sub-bab kitab (public.kitab_chapters), endpoint GET…"
- **Perubahan Diterapkan:**
  - Implementasi Dedicated Reader Kitab dengan sidebar daftar isi, pencarian teks per bab, bookmark halaman, dan palet matcha font sans
  - Integrasi PostgreSQL backend sync dan state routing internal kitab

### Revisi #3 — 02.39 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Grid Katalog Interaktif & Reader Modal Kitab Pesantren):
- Ganti total modul perpustakaan menjadi Direktori Digital Kitab dan Buku Panduan Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah…
- Gunakan palet matcha (#2D5A27) dengan mode light dan font sans.
- Buat section katalog yang menampilkan kategori: Buku Panduan Santri, Yasin & Tahlil, Diba', dan Manaqib.
- UI/UX: Layout menggunakan warna tema matcha (#2D5A27), font sans modern, dengan section filter kategori kitab di atas…
- Frontend: Komponen React untuk filter kategori dinamis, state modal reader interaktif dengan kontrol zoom font Arab/Latin,…
- Backend: Penyimpanan data katalog kitab di PostgreSQL tabel public.kitab_directory dengan kolom id, title,…"
- **Perubahan Diterapkan:**
  - Modifikasi Direktori Kitab dengan Kategori Buku Panduan Santri, Yasin & Tahlil, Diba', dan Manaqib
  - Palet matcha #2D5A27 dengan Reader Modal Kitab Interaktif

### Revisi #2 — 02.37 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Digital Kitab & Kitab Kuning Reader (Mode Grid & Modal…):
- Ubah total section perpustakaan pada website Pondok Pesantren As-Salafiyyah Asy-Syafi'iyyah Tambakberas Jombang menjadi…
- Terapkan palet matcha (#2D5A27 & #F4F7F2), buat grid card kitab dengan informasi judul, pengarang, kategori, dan tombol 'Lihat…
- UI/UX: Ganti section perpustakaan dengan layout Grid Card Kitab (cover, judul Arab/Latin, penulis, kategori…
- Frontend: Implementasikan state pencarian real-time berdasarkan kategori dan judul kitab. Tambahkan komponen PDF/Text…
- Backend: Perbarui payload PostgreSQL di tabel public.sites dan buat endpoint baru /api/kitab-details untuk…"
- **Perubahan Diterapkan:**
  - Ubah section perpustakaan menjadi Mode Grid Card Kitab dengan palet matcha (#2D5A27 & #F4F7F2) serta integrasi modal pembaca PDF/Text interaktif dan state pencarian real-time
  - Perbarui payload database sites dan endpoint /api/kitab-details

### Revisi #1 — 02.26 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Tabel Interaktif Kitab Amalan dengan Sistem Filter Kategori):
- Ubah tampilan halaman Kitab & Panduan Perpustakaan menjadi tabel interaktif lengkap dengan fitur pencarian dan filter kategori…
- Pastikan tidak ada data 'undefined' pada kolom judul dan penulis, serta aktifkan tombol 'Pinjam Buku' yang terintegrasi dengan…
- UI/UX: Menggunakan layout tabel responsif (Desktop) yang bertransisi menjadi card list (Mobile), dilengkapi bar…
- Frontend: Membangun fungsi search filter interaktif berbasis state lokal untuk menyaring judul kitab dan penulis, serta…
- Backend: Menyesuaikan query data kitab di PostgreSQL dengan parameter pencarian dinamis, serta integrasi…"
- **Perubahan Diterapkan:**
  - Mengubah Kitab & Panduan menjadi tabel interaktif responsif dengan pencarian judul/penulis, filter kategori real-time, dan tombol Pinjam Buku terintegrasi
  - Memastikan inisialisasi DOM aman tanpa undefined data serta pemanggilan global handler lengkap
