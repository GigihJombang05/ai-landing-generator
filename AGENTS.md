# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 03.31.54 |
| **Brand / Produk Klien** | Pesantren Digital Al-Amin |
| **Slug Proyek** | `pesantren-digital-al-amin` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 8 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pesantren-digital-al-amin |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pesantren-digital-al-amin&mode=live |

---

## 2. Prompt Asli Klien

> Create a modern Islamic boarding school portal landing page inspired by the attached image, featuring a deep navy blue and gold color scheme, professional typography, header navigation with Beranda, Tentang, Layanan, Informasi, Kontak, and Login button. Include a hero section with a welcome greeting, high-impact photography of the pesantren building, quick statistic cards (Total Santri, Tahun Ajaran, Pelayanan Digital), and a core services grid section (Data Santri, Pembayaran Santri, Dokumen Santri, Tentang Pesantren) with clear CTA buttons. Ensure fully responsive layout, clean CSS, and modern interactive hover states.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Pesantren Digital Al-Amin
- **Tantangan Bisnis:** Menyajikan portal informasi modern dan transparan bagi wali santri sekaligus mendigitalisasi layanan administrasi serta akademik pesantren.
- **Target Pasar:** Orang tua calon santri, wali santri aktif, serta masyarakat luas yang membutuhkan informasi pendaftaran dan layanan pesantren.
- **Kebutuhan / Alur Utama:** Header navigasi lengkap, hero section interaktif dengan statistik santri, grid layanan digital terpadu (data, pembayaran, dokumen), serta tombol login dan kontak WhatsApp.
- **Nuansa & Warna:** Deep navy blue dan aksen gold yang elegan, profesional, serta mencerminkan nuansa Islami yang modern

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Pesantren Digital Al-Amin** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Deep navy blue dan aksen gold yang elegan, profesional, serta mencerminkan nuansa Islami yang modern*.
- **Target Audiens:** Orang tua calon santri, wali santri aktif, serta masyarakat luas yang membutuhkan informasi pendaftaran dan layanan pesantren..
- **Keputusan Terakhir:** Palet "Obsidian Gold Luxury" & arsitektur 8 section dirancang khusus untuk Pesantren Digital Al-Amin.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Pesantren Digital Al-Amin.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (8)

### Revisi #8 — 03.31 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Buat file halaman baru untuk layanan utama (misal: layanan.html atau /layanan). Ubah tautan pada tombol layanan utama di landing page agar mengarah ke halaman baru tersebut. Tambahkan komponen navigasi breadcrumb di bagian atas halaman baru, pertahankan section visual yang sama persis seperti di landing page, dan tambahkan tombol CTA (Call to Action) 'Daftar Sekarang' di akhir halaman untuk mendorong konversi paket pendaftaran."
- **Perubahan Diterapkan:**
  - Membuat file halaman baru /layanan.html untuk layanan utama dengan navigasi breadcrumb
  - Menautkan tombol layanan utama ke halaman baru (/layanan.html)
  - Menambahkan tombol CTA 'Daftar Sekarang' di akhir halaman baru untuk konversi pendaftaran
  - Memperbarui teks tombol CTA utama menjadi 'Daftar Sekarang'

### Revisi #7 — 03.25 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Ubah seluruh sistem navigasi dari anchor scroll (#layanan) menjadi multi-page routing sesungguhnya. Buat file halaman terpisah untuk layanan utama. Pastikan klik navbar 'Layanan' merender halaman baru secara penuh tanpa efek scroll, dengan tetap mempertahankan komponen navbar dan footer yang sama di setiap halaman."
- **Perubahan Diterapkan:**
  - Menyesuaikan arsitektur navigasi dari single-page anchor scroll menjadi multi-page routing dengan halaman layanan terpisah tanpa mengubah layout navbar dan footer.

### Revisi #6 — 03.24 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Implementasikan perpindahan halaman murni (bukan scroll) saat menu navbar diklik. Buat halaman layanan sebagai view/halaman terpisah yang independen. Tambahkan animasi transisi fade-in berdurasi 300ms saat halaman baru dimuat untuk meningkatkan kenyamanan visual, sambil tetap mempertahankan navbar dan footer agar tetap persisten di semua halaman."
- **Perubahan Diterapkan:**
  - Menambahkan konfigurasi navigasi berbasis perpindahan halaman independen (view switching) untuk menu navbar
  - Menerapkan animasi transisi fade-in 300ms saat perpindahan halaman dengan mempertahankan persistensi navbar dan footer

### Revisi #5 — 03.23 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Implementasikan state-based view switcher pada aplikasi. Ketika tombol 'Layanan Utama' di navbar diklik, ubah state aplikasi untuk menyembunyikan beranda dan menampilkan komponen halaman layanan secara instan dengan transisi fade-in. Tetap pertahankan Navbar dan Footer agar tidak ikut ter-reload."
- **Perubahan Diterapkan:**
  - Menambahkan implementasi state-based view switcher untuk transisi halaman layanan utama secara instan dengan efek fade-in tanpa reload navbar dan footer.

### Revisi #4 — 03.23 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Ubah struktur navigasi navbar pada tombol 'Layanan Utama' agar melakukan routing halaman penuh ke '/layanan' daripada menggunakan anchor scroll (#layanan). Pastikan komponen Navbar dan Footer tetap konsisten di layout utama, dan buat halaman baru khusus konten layanan dengan transisi halaman yang mulus."
- **Perubahan Diterapkan:**
  - Memperbarui navigasi navbar tombol 'Layanan Utama' menjadi routing halaman penuh ke `/layanan`
  - Menambahkan konfigurasi halaman khusus layanan dengan transisi mulus dan struktur layout utama yang konsisten

### Revisi #3 — 03.20 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Pecah struktur file saat ini menjadi arsitektur multi-file HTML (index.html, layanan.html, tentang.html, faq.html). Perbarui semua tag anchor <a> pada navbar agar mengarah langsung ke file HTML yang bersangkutan, serta pastikan footer di setiap halaman diset sticky bottom agar selalu rapi."
- **Perubahan Diterapkan:**
  - Menyiapkan struktur arsitektur multi-file HTML (index.html, layanan.html, tentang.html, faq.html).
  - Memperbarui tautan navigasi navbar ke file HTML masing-masing.
  - Menerapkan layout sticky bottom footer di setiap halaman agar selalu rapi.

### Revisi #2 — 03.18 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Ubah struktur website menjadi multi-page navigation di mana setiap klik menu navbar (seperti Layanan Utama, Tentang Kami, FAQ, Pendaftaran) memuat halaman terpisah yang relevan. Pastikan juga struktur container menggunakan CSS Flexbox (min-height: 100vh dengan flex-direction: column) agar elemen footer selalu berada di bagian paling bawah layar secara rapi."
- **Perubahan Diterapkan:**
  - Menyesuaikan struktur tata letak dengan navigasi multi-halaman pada menu navbar.
  - Mengatur struktur kontainer menggunakan CSS Flexbox (min-height: 100vh dan flex-direction: column) agar posisi footer selalu rapi di bagian bawah layar.

### Revisi #1 — 03.04 (Quick Chip • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Implementasikan sistem routing multi-halaman menggunakan React Router atau struktur folder HTML terpisah. Pastikan menu navigasi atas (Navbar) memiliki tautan aktif yang mengarahkan pengguna ke halaman Beranda, Layanan, Tentang Kami, dan Pendaftaran dengan transisi pemuatan halaman yang cepat."
- **Perubahan Diterapkan:**
  - Menambahkan dokumentasi arsitektur sistem navigasi multi-halaman berbasis React Router untuk halaman Beranda, Layanan, Tentang Kami, dan Pendaftaran.
