# PRD.md — Spesifikasi Hasil Akhir Produk (Pesantren Digital Al-Amin)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Pesantren Digital Al-Amin |
| **Kategori Industri** | Pendidikan Islam & Pesantren Modern |
| **Tagline** | Membentuk Generasi Unggul Berkarakter Qur'ani |
| **Slug URL** | `pesantren-digital-al-amin` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 7 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 03.25.27 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pesantren-digital-al-amin |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pesantren-digital-al-amin&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Create a modern Islamic boarding school portal landing page inspired by the attached image, featuring a deep navy blue and gold color scheme, professional typography, header navigation with Beranda, Tentang, Layanan, Informasi, Kontak, and Login button. Include a hero section with a welcome greeting, high-impact photography of the pesantren building, quick statistic cards (Total Santri, Tahun Ajaran, Pelayanan Digital), and a core services grid section (Data Santri, Pembayaran Santri, Dokumen Santri, Tentang Pesantren) with clear CTA buttons. Ensure fully responsive layout, clean CSS, and modern interactive hover states.
- **Masalah / Tantangan yang Diselesaikan:** Menyajikan portal informasi modern dan transparan bagi wali santri sekaligus mendigitalisasi layanan administrasi serta akademik pesantren.
- **Target Pasar Utama:** Orang tua calon santri, wali santri aktif, serta masyarakat luas yang membutuhkan informasi pendaftaran dan layanan pesantren.
- **Tujuan & Konversi Utama:** Header navigasi lengkap, hero section interaktif dengan statistik santri, grid layanan digital terpadu (data, pembayaran, dokumen), serta tombol login dan kontak WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Obsidian Gold Luxury (`obsidian`) — Mewah, Gelap & Eksekutif
  - Primary: `#D9A441` | Secondary: `#F5D07E` | Accent: `#38BDF8`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Islami, modern, dan tepercaya
- **Hero Badge:** Penerimaan Santri Baru • Tahun Ajaran 2024/2025
- **Hero Headline:** Membentuk Generasi Unggul Berkarakter Qur'ani dan Kompeten Digital
- **Hero Subheadline:** Pesantren Digital Al-Amin memadukan kurikulum salafiyah klasik dengan teknologi modern untuk masa depan buah hati Anda.
- **Metrik Social Proof:** **1.250+** (Santri Aktif) • **98%** (Kelulusan PTN & Al-Azhar) • **24/7** (Akses Pantau Wali Santri)
- **CTA WhatsApp Aktif:** `Daftar & Konsultasi via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20Admin%20Pesantren%20Digital%20Al-Amin%2C%20saya%20ingin%20mendapatkan%20informasi%20lengkap%20mengenai%20pendaftaran%20santri%20baru%20dan%20layanan%20digital%20pesantren.`

---

## 4. Alur Bisnis Fungsional Produksi (`package_registration`)

- **Judul Modul:** Pilih Jenjang Pendidikan & Program Unggulan
- **Deskripsi Modul:** Pilih program pendidikan terbaik untuk buah hati Anda dan daftarkan secara online.
- **Slot Jam Operasional:** `Gelombang 1: 01 Oktober - 31 Desember`, `Gelombang 2: 01 Januari - 31 Maret`, `Gelombang 3: 01 April - 30 Juni`

### Langkah Alur Transaksi End-to-End
1. Pilih jenjang pendidikan dan program santri
2. Isi formulir data diri calon santri secara lengkap
3. Lakukan pembayaran biaya pendaftaran via transfer/VA
4. Konfirmasi pendaftaran dan jadwal seleksi via WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **SMP Pesantren Unggulan (Boarding School)** | Tingkat Menengah Pertama | Rp 750.000 / pendaftaran | Sisa Kuota: 25 Kursi |
| 2 | **SMA Pesantren Teknologi & Sains** | Tingkat Menengah Atas | Rp 850.000 / pendaftaran | Sisa Kuota: 18 Kursi |
| 3 | **Madrasah Diniyah Takmiliyah (Program Khusus Kitab)** | Kajian Kitab Salaf | Rp 500.000 / pendaftaran | Sisa Kuota: 30 Kursi |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — package_registration)
4. Tentang Kami / About (#about — Tentang Pesantren Digital Al-Amin)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Portal Akademik & Tahfidz** (Real-time Update) — Pantau grafik kenaikan nilai rapor dan target hafalan Juz Al-Qur'an anak setiap pekan.
2. **E-Payment Pesantren** (100% Transparan) — Bayar SPP, laundry, dan uang saku santri dengan aman tanpa perlu kirim uang tunai.
3. **Perizinan & Absensi Online** (Proses Cepat) — Ajukan izin pulang atau kunjungan wali santri secara digital dengan verifikasi cepat.
4. **Asrama Modern & Nyaman** (Kenyamanan Tinggi) — Kamar santri ber-AC dengan pengawasan keamanan CCTV 24 jam dan pembina asrama dedikatif.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[03.25]** "Ubah seluruh sistem navigasi dari anchor scroll (#layanan) menjadi multi-page routing sesungguhnya. Buat file halaman terpisah untuk layanan utama. Pastikan klik navbar 'Layanan' merender halaman baru secara penuh tanpa efek scroll, dengan tetap mempertahankan komponen navbar dan footer yang sama di setiap halaman." → Menyesuaikan arsitektur navigasi dari single-page anchor scroll menjadi multi-page routing dengan halaman layanan terpisah tanpa mengubah layout navbar dan footer.
2. **[03.24]** "Implementasikan perpindahan halaman murni (bukan scroll) saat menu navbar diklik. Buat halaman layanan sebagai view/halaman terpisah yang independen. Tambahkan animasi transisi fade-in berdurasi 300ms saat halaman baru dimuat untuk meningkatkan kenyamanan visual, sambil tetap mempertahankan navbar dan footer agar tetap persisten di semua halaman." → Menambahkan konfigurasi navigasi berbasis perpindahan halaman independen (view switching) untuk menu navbar; Menerapkan animasi transisi fade-in 300ms saat perpindahan halaman dengan mempertahankan persistensi navbar dan footer
3. **[03.23]** "Implementasikan state-based view switcher pada aplikasi. Ketika tombol 'Layanan Utama' di navbar diklik, ubah state aplikasi untuk menyembunyikan beranda dan menampilkan komponen halaman layanan secara instan dengan transisi fade-in. Tetap pertahankan Navbar dan Footer agar tidak ikut ter-reload." → Menambahkan implementasi state-based view switcher untuk transisi halaman layanan utama secara instan dengan efek fade-in tanpa reload navbar dan footer.
4. **[03.23]** "Ubah struktur navigasi navbar pada tombol 'Layanan Utama' agar melakukan routing halaman penuh ke '/layanan' daripada menggunakan anchor scroll (#layanan). Pastikan komponen Navbar dan Footer tetap konsisten di layout utama, dan buat halaman baru khusus konten layanan dengan transisi halaman yang mulus." → Memperbarui navigasi navbar tombol 'Layanan Utama' menjadi routing halaman penuh ke `/layanan`; Menambahkan konfigurasi halaman khusus layanan dengan transisi mulus dan struktur layout utama yang konsisten
5. **[03.20]** "Pecah struktur file saat ini menjadi arsitektur multi-file HTML (index.html, layanan.html, tentang.html, faq.html). Perbarui semua tag anchor <a> pada navbar agar mengarah langsung ke file HTML yang bersangkutan, serta pastikan footer di setiap halaman diset sticky bottom agar selalu rapi." → Menyiapkan struktur arsitektur multi-file HTML (index.html, layanan.html, tentang.html, faq.html).; Memperbarui tautan navigasi navbar ke file HTML masing-masing.; Menerapkan layout sticky bottom footer di setiap halaman agar selalu rapi.
6. **[03.18]** "Ubah struktur website menjadi multi-page navigation di mana setiap klik menu navbar (seperti Layanan Utama, Tentang Kami, FAQ, Pendaftaran) memuat halaman terpisah yang relevan. Pastikan juga struktur container menggunakan CSS Flexbox (min-height: 100vh dengan flex-direction: column) agar elemen footer selalu berada di bagian paling bawah layar secara rapi." → Menyesuaikan struktur tata letak dengan navigasi multi-halaman pada menu navbar.; Mengatur struktur kontainer menggunakan CSS Flexbox (min-height: 100vh dan flex-direction: column) agar posisi footer selalu rapi di bagian bawah layar.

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
