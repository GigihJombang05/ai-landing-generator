# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 10.20.51 |
| **Brand / Produk Klien** | Seduh & Peras |
| **Slug Proyek** | `seduh-peras` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 8 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=seduh-peras |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=seduh-peras&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web untuk kedai kopi dan jus segar saya bernama **Seduh & Peras**.
> Fitur yang dibutuhkan:
> 1. Katalog Menu & Filter: kategori Kopi (Kopi Susu Gula Aren, Americano, V60, Matcha Latte), Jus Segar (Jus Alpukat, Mangga, Jambu, Jeruk Peras), dan Snack/Pastry. Ada pencarian menu dan filter kategori.
> 2. Kasir & Custom Minuman: pembeli bisa pilih minuman, tentukan suhu (Panas/Es), ukuran gelas (Reguler/Large), level gula (Normal/Less Sugar/No Sugar), topping, lalu masukkan ke keranjang. Hitung total otomatis, pilih metode bayar (Tunai/QRIS/Transfer), dan cetak/unduh struk pesanan.
> 3. Antrean Barista & Rekap: daftar pesanan yang sedang dibuat dengan status (Antre → Diramu → Siap Ambil → Selesai) beserta ringkasan omzet harian dan menu paling laris.
> Tampilannya segar, modern, perpaduan warna hijau daun, cokelat kopi, dan putih krem.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Seduh & Peras
- **Tantangan Bisnis:** Kedai kopi dan jus segar membutuhkan sistem digital terintegrasi untuk menangani katalog menu beragam, pemesanan kustom minuman, serta manajemen antrean barista dan rekap omzet harian secara efisien.
- **Target Pasar:** Pekerja kantoran, mahasiswa, dan pencinta gaya hidup sehat yang mencari variasi kopi kekinian dan jus buah segar dengan proses pemesanan yang cepat.
- **Kebutuhan / Alur Utama:** Katalog menu dengan filter kategori, sistem kasir dengan kustomisasi minuman (suhu, ukuran, level gula, topping), serta manajemen antrean barista dan rekap omzet harian.
- **Nuansa & Warna:** Segar dan modern dengan perpaduan warna hijau daun, cokelat kopi, dan putih krem.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Seduh & Peras** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Segar dan modern dengan perpaduan warna hijau daun, cokelat kopi, dan putih krem.*.
- **Target Audiens:** Pekerja kantoran, mahasiswa, dan pencinta gaya hidup sehat yang mencari variasi kopi kekinian dan jus buah segar dengan proses pemesanan yang cepat..
- **Keputusan Terakhir:** Design system "emerald prestige" (#0F766E) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (57 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk Seduh & Peras.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (8)

### Revisi #8 — 10.20 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan ketika memasukkan keranjang ada pilihan seperti awal tadi"
- **Perubahan Diterapkan:**
  - Memperbaiki fungsi klik/tambah menu agar kembali menampilkan popup pilihan kustomisasi suhu, ukuran, dan gula seperti semula

### Revisi #7 — 10.18 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Unduh Struk Format PDF Menggunakan Native Print Dialog):
- Tambahkan fungsionalitas cetak dan simpan PDF instan pada modal struk Seduh & Peras.
- Ketika tombol 'Simpan Struk' ditekan, aktifkan window.print() dengan CSS media query print terisolasi khusus untuk elemen struk,…
- UI/UX: Menambahkan tombol sekunder 'Cetak / Simpan PDF' di samping tombol 'Tutup' dengan ikon printer dan styling warna…
- Frontend: Mengimplementasikan script window.print() yang diiringi dengan injeksi tag <style> @media print { body * {…
- Backend: Melakukan pencatatan parameter cetak struk ke dalam tabel audit PostgreSQL public.business_orders via…
- Lampiran visual: Screenshot 2026-12-30 101121.png (120 KB)"
- **Perubahan Diterapkan:**
  - Menambahkan fungsionalitas cetak & simpan PDF instan dengan window.print() dan isolasi CSS @media print pada modal struk Seduh & Peras
  - Menambahkan tombol sekunder 'Cetak / Simpan PDF' berdampingan dengan tombol Tutup dengan ikon printer
  - Memcatat parameter cetak struk ke audit log PostgreSQL public.business_orders

### Revisi #6 — 10.13 (Mode Chat • Fallback Lokal)
- **Instruksi Klien:** "Fokus Revisi (Unduh Struk Format PDF Menggunakan Native Print Dialog):
- Tambahkan fungsionalitas cetak dan simpan PDF instan pada modal struk Seduh & Peras.
- Ketika tombol 'Simpan Struk' ditekan, aktifkan window.print() dengan CSS media query print terisolasi khusus untuk elemen struk,…
- UI/UX: Menambahkan tombol sekunder 'Cetak / Simpan PDF' di samping tombol 'Tutup' dengan ikon printer dan styling warna…
- Frontend: Mengimplementasikan script window.print() yang diiringi dengan injeksi tag <style> @media print { body * {…
- Backend: Melakukan pencatatan parameter cetak struk ke dalam tabel audit PostgreSQL public.business_orders via…
- Lampiran visual: Screenshot 2026-12-30 101121.png (120 KB)"
- **Perubahan Diterapkan:**
  - Gagal merevisi customHtml via gemini-3.5-flash-lite: Validasi sintaks JavaScript hasil revisi belum lolos setelah sambung otomatis (Tag <script> belum tertutup (kode JavaScript terpotong sebelum </script>).). Coba kirim instruksi yang lebih ringkas & spesifik untuk 1 bagian/fitur terlebih dahulu.. Silakan coba kirim ulang.

### Revisi #5 — 10.12 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Unduh Struk Otomatis via HTML2Canvas & PNG Download):
- Update modal struk pesanan pada aplikasi Seduh & Peras dengan palet matcha.
- Ubah tombol 'Simpan Struk' agar mengeksekusi fungsi html2canvas untuk merender elemen struk berlatar putih (#ffffff) menjadi…
- UI/UX: Menambahkan indikator loading spinner pada tombol 'Simpan Struk' saat proses rendering gambar berlangsung, serta…
- Frontend: Memasang script html2canvas pada event handler tombol dengan target div modal struk #receipt-card, menghasilkan…
- Backend: Mencatat log unduhan transaksi pada tabel public.business_orders dengan update status download_count =…
- Lampiran visual: Screenshot 2026-12-30 101121.png (120 KB)"
- **Perubahan Diterapkan:**
  - Integrasi html2canvas CDN
  - Palet Matcha pada Modal Struk Pesanan
  - Tombol Simpan Struk dengan Spinner Loading & Download PNG Berlatar Putih
  - Pencatatan Log Download Count pada Tabel public.business_orders

### Revisi #4 — 10.10 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "ketika di klik Selesaikan Pesanan tidak muncul pop up seperti tadi"
- **Perubahan Diterapkan:**
  - Perbaikan renderSuccessModalComponent agar popup struk berhasil muncul dengan ID dan fungsi event handler yang konsisten
  - Memperbaiki variabel grandTotal dan penutupan modal

### Revisi #3 — 10.08 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Ganti Modal ke Komponen Stateless Terisolasi):
- Ganti implementasi modal sukses pesanan Seduh & Peras menggunakan fungsi komponen terisolasi yang aman dari error string escape.
- Pastikan modal tampil di tengah layar dengan background gelap transparan, menampilkan ringkasan item pesanan secara rapi, serta…
- UI/UX: Desain pop-up minimalis bergaya struk kasir modern dengan aksen warna matcha (#10b981), padding optimal untuk…
- Frontend: Mengganti manipulasi DOM manual dengan modul fungsi render terpisah yang mengembalikan elemen DOM valid untuk…
- Backend: Validasi integritas data transaksi public.business_orders untuk memastikan data item pesanan dan total…
- Lampiran visual: Screenshot 2026-12-30 100740.png (269 KB)"
- **Perubahan Diterapkan:**
  - Isolasi Modal Sukses Pesanan ke Komponen Stateless Terpisah
  - Validasi Backend public.business_orders
  - Desain Struk Kasir Modern Matcha Aksen

### Revisi #2 — 10.07 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Modal Gaya Struk Kasir Minimalis Sentuhan Premium):
- Ganti desain modal sukses pemesanan menjadi gaya struk kertas kasir klasik di tengah layar dengan animasi masuk scale-in.
- Berikan tombol 'Cetak Struk' dan tombol 'Tutup' yang tersusun sejajar di bagian bawah modal, serta pastikan fungsi…
- UI/UX: Gunakan layout flex-center dengan animasi framer-motion scale-in. Desain struk menggunakan background krem muda…
- Frontend: Implementasikan fungsi printArea() untuk mencetak div struk secara spesifik tanpa mencetak elemen background web.…
- Backend: Sinkronisasi status transaksi di public.business_orders dengan penambahan field print_status untuk…
- Lampiran visual: Screenshot 2026-12-30 100545.png (178 KB)"
- **Perubahan Diterapkan:**
  - Desain modal sukses diganti menjadi struk kertas kasir minimalis krem dengan border putus-putus dan tipografi monospaced
  - Ditambahkan tombol aksi sejajar 'Cetak Struk' dan 'Tutup'
  - Implementasi fungsi khusus cetak struk via cetak area dan sinkronisasi print_status pada public.business_orders

### Revisi #1 — 10.04 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Fix API & Database Transaction (Direct Checkout)):
- Perbaiki koneksi backend website Seduh & Peras.
- Implementasikan error handling fetch API saat tombol Selesaikan Pesanan diklik, simpan transaksi ke tabel public.business_orders…
- UI/UX: Menambahkan indikator loading spinner pada tombol Selesaikan Pesanan dan modal sukses transaksi berukuran compact…
- Frontend: Implementasi error handling pada fetch API, state management keranjang yang persisten, dan sanitasi nomor…
- Backend: Membetulkan POST /api/orders untuk menyimpan data ke public.business_orders, menghasilkan kode unik…
- Lampiran visual: Screenshot 2026-12-30 100335.png (322 KB)"
- **Perubahan Diterapkan:**
  - Perbaikan Error Handling POST /api/orders & Simulasi Backend Supabase public.business_orders
  - Loading spinner compact modal sukses transaksi
  - State Management keranjang persisten (localStorage) & Sanitasi nomor WhatsApp
