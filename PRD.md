# PRD.md — Spesifikasi Hasil Akhir Produk (Seduh & Peras)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Seduh & Peras |
| **Kategori Industri** | Kedai Kopi & Jus Segar |
| **Tagline** | Kesegaran Alami & Kopi Pilihan dalam Setiap Tegukan |
| **Slug URL** | `seduh-peras` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 7 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 10.18.20 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=seduh-peras |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=seduh-peras&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web untuk kedai kopi dan jus segar saya bernama **Seduh & Peras**.
Fitur yang dibutuhkan:
1. Katalog Menu & Filter: kategori Kopi (Kopi Susu Gula Aren, Americano, V60, Matcha Latte), Jus Segar (Jus Alpukat, Mangga, Jambu, Jeruk Peras), dan Snack/Pastry. Ada pencarian menu dan filter kategori.
2. Kasir & Custom Minuman: pembeli bisa pilih minuman, tentukan suhu (Panas/Es), ukuran gelas (Reguler/Large), level gula (Normal/Less Sugar/No Sugar), topping, lalu masukkan ke keranjang. Hitung total otomatis, pilih metode bayar (Tunai/QRIS/Transfer), dan cetak/unduh struk pesanan.
3. Antrean Barista & Rekap: daftar pesanan yang sedang dibuat dengan status (Antre → Diramu → Siap Ambil → Selesai) beserta ringkasan omzet harian dan menu paling laris.
Tampilannya segar, modern, perpaduan warna hijau daun, cokelat kopi, dan putih krem.
- **Masalah / Tantangan yang Diselesaikan:** Kedai kopi dan jus segar membutuhkan sistem digital terintegrasi untuk menangani katalog menu beragam, pemesanan kustom minuman, serta manajemen antrean barista dan rekap omzet harian secara efisien.
- **Target Pasar Utama:** Pekerja kantoran, mahasiswa, dan pencinta gaya hidup sehat yang mencari variasi kopi kekinian dan jus buah segar dengan proses pemesanan yang cepat.
- **Tujuan & Konversi Utama:** Katalog menu dengan filter kategori, sistem kasir dengan kustomisasi minuman (suhu, ukuran, level gula, topping), serta manajemen antrean barista dan rekap omzet harian.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Segar, energik, dan modern
- **Hero Badge:** 100% Buah Segar & Biji Kopi Lokal Pilihan
- **Hero Headline:** Energikan Harimu dengan Kopi Autentik dan Jus Segar
- **Hero Subheadline:** Pesan minuman favoritmu dengan kustomisasi suhu, gula, dan ukuran sesuai selera, nikmati kesegarannya tanpa antre.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Pesan Menu Sekarang` → `https://wa.me/6281234567890?text=Halo%20Seduh%20%26%20Peras%2C%20saya%20tertarik%20dengan%20katalog%20menu%20dengan%20filter%20kategori%2C%20sistem%20kasir%20dengan%20kustomisasi%20minuman%20(suhu%2C%20ukuran%2C%20level%20gula%2C%20topping)%2C%20serta%20manajemen%20antrean%20barista%20dan%20rekap%20omzet%20harian.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pilih Paket Sistem & Perangkat Seduh & Peras
- **Deskripsi Modul:** Susun paket aplikasi kasir, perangkat printer, dan pelatihan tim sesuai skala usaha Anda.

### Langkah Alur Transaksi End-to-End
1. Pilih Paket Aplikasi / Hardware
2. Cek Estimasi Biaya di Keranjang
3. Isi Nama Usaha & Jumlah Cabang
4. Checkout & Jadwalkan Aktivasi via WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kopi Susu Gula Aren Signature** | Kopi | Rp 28.000 / cup | Tersedia |
| 2 | **Jus Alpukat Kerok Madu** | Jus Segar | Rp 32.000 / cup | Tersedia |
| 3 | **Matcha Latte Creamy** | Kopi & Non-Kopi | Rp 30.000 / cup | Tersedia |
| 4 | **Croissant Butter Klasik** | Snack & Pastry | Rp 22.000 / pcs | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang Seduh & Peras)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Katalog menu dengan filter kategori** (Prioritas Utama) — Dirancang khusus di Seduh & Peras untuk mendukung katalog menu dengan filter kategori secara cepat, rapi, dan nyaman bagi pekerja kantoran.
2. **Sistem kasir dengan kustomisasi minuman (suhu** (Siap Pakai) — Dirancang khusus di Seduh & Peras untuk mendukung sistem kasir dengan kustomisasi minuman (suhu secara cepat, rapi, dan nyaman bagi pekerja kantoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[10.18]** "Fokus Revisi (Unduh Struk Format PDF Menggunakan Native Print Dialog):
- Tambahkan fungsionalitas cetak dan simpan PDF instan pada modal struk Seduh & Peras.
- Ketika tombol 'Simpan Struk' ditekan, aktifkan window.print() dengan CSS media query print terisolasi khusus untuk elemen struk,…
- UI/UX: Menambahkan tombol sekunder 'Cetak / Simpan PDF' di samping tombol 'Tutup' dengan ikon printer dan styling warna…
- Frontend: Mengimplementasikan script window.print() yang diiringi dengan injeksi tag <style> @media print { body * {…
- Backend: Melakukan pencatatan parameter cetak struk ke dalam tabel audit PostgreSQL public.business_orders via…
- Lampiran visual: Screenshot 2026-12-30 101121.png (120 KB)" → Menambahkan fungsionalitas cetak & simpan PDF instan dengan window.print() dan isolasi CSS @media print pada modal struk Seduh & Peras; Menambahkan tombol sekunder 'Cetak / Simpan PDF' berdampingan dengan tombol Tutup dengan ikon printer; Memcatat parameter cetak struk ke audit log PostgreSQL public.business_orders
2. **[10.13]** "Fokus Revisi (Unduh Struk Format PDF Menggunakan Native Print Dialog):
- Tambahkan fungsionalitas cetak dan simpan PDF instan pada modal struk Seduh & Peras.
- Ketika tombol 'Simpan Struk' ditekan, aktifkan window.print() dengan CSS media query print terisolasi khusus untuk elemen struk,…
- UI/UX: Menambahkan tombol sekunder 'Cetak / Simpan PDF' di samping tombol 'Tutup' dengan ikon printer dan styling warna…
- Frontend: Mengimplementasikan script window.print() yang diiringi dengan injeksi tag <style> @media print { body * {…
- Backend: Melakukan pencatatan parameter cetak struk ke dalam tabel audit PostgreSQL public.business_orders via…
- Lampiran visual: Screenshot 2026-12-30 101121.png (120 KB)" → Gagal merevisi customHtml via gemini-3.5-flash-lite: Validasi sintaks JavaScript hasil revisi belum lolos setelah sambung otomatis (Tag <script> belum tertutup (kode JavaScript terpotong sebelum </script>).). Coba kirim instruksi yang lebih ringkas & spesifik untuk 1 bagian/fitur terlebih dahulu.. Silakan coba kirim ulang.
3. **[10.12]** "Fokus Revisi (Unduh Struk Otomatis via HTML2Canvas & PNG Download):
- Update modal struk pesanan pada aplikasi Seduh & Peras dengan palet matcha.
- Ubah tombol 'Simpan Struk' agar mengeksekusi fungsi html2canvas untuk merender elemen struk berlatar putih (#ffffff) menjadi…
- UI/UX: Menambahkan indikator loading spinner pada tombol 'Simpan Struk' saat proses rendering gambar berlangsung, serta…
- Frontend: Memasang script html2canvas pada event handler tombol dengan target div modal struk #receipt-card, menghasilkan…
- Backend: Mencatat log unduhan transaksi pada tabel public.business_orders dengan update status download_count =…
- Lampiran visual: Screenshot 2026-12-30 101121.png (120 KB)" → Integrasi html2canvas CDN; Palet Matcha pada Modal Struk Pesanan; Tombol Simpan Struk dengan Spinner Loading & Download PNG Berlatar Putih; Pencatatan Log Download Count pada Tabel public.business_orders
4. **[10.10]** "ketika di klik Selesaikan Pesanan tidak muncul pop up seperti tadi" → Perbaikan renderSuccessModalComponent agar popup struk berhasil muncul dengan ID dan fungsi event handler yang konsisten; Memperbaiki variabel grandTotal dan penutupan modal
5. **[10.08]** "Fokus Revisi (Ganti Modal ke Komponen Stateless Terisolasi):
- Ganti implementasi modal sukses pesanan Seduh & Peras menggunakan fungsi komponen terisolasi yang aman dari error string escape.
- Pastikan modal tampil di tengah layar dengan background gelap transparan, menampilkan ringkasan item pesanan secara rapi, serta…
- UI/UX: Desain pop-up minimalis bergaya struk kasir modern dengan aksen warna matcha (#10b981), padding optimal untuk…
- Frontend: Mengganti manipulasi DOM manual dengan modul fungsi render terpisah yang mengembalikan elemen DOM valid untuk…
- Backend: Validasi integritas data transaksi public.business_orders untuk memastikan data item pesanan dan total…
- Lampiran visual: Screenshot 2026-12-30 100740.png (269 KB)" → Isolasi Modal Sukses Pesanan ke Komponen Stateless Terpisah; Validasi Backend public.business_orders; Desain Struk Kasir Modern Matcha Aksen
6. **[10.07]** "Fokus Revisi (Modal Gaya Struk Kasir Minimalis Sentuhan Premium):
- Ganti desain modal sukses pemesanan menjadi gaya struk kertas kasir klasik di tengah layar dengan animasi masuk scale-in.
- Berikan tombol 'Cetak Struk' dan tombol 'Tutup' yang tersusun sejajar di bagian bawah modal, serta pastikan fungsi…
- UI/UX: Gunakan layout flex-center dengan animasi framer-motion scale-in. Desain struk menggunakan background krem muda…
- Frontend: Implementasikan fungsi printArea() untuk mencetak div struk secara spesifik tanpa mencetak elemen background web.…
- Backend: Sinkronisasi status transaksi di public.business_orders dengan penambahan field print_status untuk…
- Lampiran visual: Screenshot 2026-12-30 100545.png (178 KB)" → Desain modal sukses diganti menjadi struk kertas kasir minimalis krem dengan border putus-putus dan tipografi monospaced; Ditambahkan tombol aksi sejajar 'Cetak Struk' dan 'Tutup'; Implementasi fungsi khusus cetak struk via cetak area dan sinkronisasi print_status pada public.business_orders

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor WhatsApp (`customer_phone`, `number`, wajib), Metode Pembayaran (`payment_method`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
