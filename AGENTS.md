# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 00.11.29 |
| **Brand / Produk Klien** | RestoPOS & KDS |
| **Slug Proyek** | `restopos-kds` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 10 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web Single Page **RestoPOS & KDS** (Kasir Restoran, Kitchen Display System, dan Rekap Finansial) dalam 1 file HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS yang **ringkas, bersih, dan bebas komentar panjang** agar kode tuntas sampai `</script></body></html>`.
> ### Desain & Navigasi:
> - Gaya modern clean SaaS, font `Plus Jakarta Sans`, warna utama emerald (`#059669`) + slate bersih (`#F8FAFC`).
> - Header sticky: logo **RestoPOS & KDS**, 3 tab (**Kasir POS**, **Dapur KDS** dengan badge jumlah invoice aktif, **Rekap Finansial**), dan jam digital real-time.
> - Responsif penuh (desktop kasir & HP).
> ### 1. Kasir POS (FOH):
> - Split 2 kolom: katalog menu di kiri, keranjang sticky di kanan.
> - Minimal 10 menu (`Makanan`, `Minuman`, `Paket`): Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral, Paket Lele + Es Teh, Paket Ayam + Es Jeruk.
> - Fitur pencarian real-time & filter tab kategori (**Semua, Makanan, Minuman, Paket**).
> - Keranjang dinamis: multi-menu, qty `-`/`+`, hapus item, catatan singkat per item, tombol **Reset**, serta kalkulasi otomatis Subtotal, Pajak Resto 10%, dan Total Bayar.
> - Pilih **Nomor Meja** (Meja 01–12 / Takeaway) & metode bayar (**Tunai, Transfer, QRIS**).
> - Khusus **Tunai**: tombol nominal cepat (**Uang Pas, 10rb, 20rb, 50rb, 100rb**), input manual, dan hitung **kembalian otomatis**.
> - Klik **Selesai & Cetak Struk**: buat invoice unik (`INV-XXXX`), buka modal **preview struk thermal 58mm/80mm** dengan tombol `window.print()`, lalu otomatis masukkan ke **Dapur KDS** dan **Rekap Finansial**.
> ### 2. Dapur KDS (Batch Cooking):
> - **Rekap Produksi Massal Otomatis:** jumlahkan otomatis seluruh item dari semua invoice berstatus `Antre` & `Dimasak` (misal: *"Lele Goreng Kriuk: 17 porsi perlu digoreng"*).
> - **Antrean Per Invoice/Meja:** kartu tiap invoice dengan nomor meja, waktu, daftar menu + catatan, dan tombol status (**Antre → Dimasak → Siap Antar → Selesai**). Saat status jadi `Siap Antar`/`Selesai`, angka Batch Summary otomatis berkurang.
> - Sertakan 3 invoice contoh awal berstatus `Antre`/`Dimasak` agar agregasi langsung terlihat saat halaman dibuka.
> ### 3. Rekap Finansial:
> - KPI ringkasan otomatis: **Total Omzet**, **Total Transaksi**, **Menu Terlaris**.
> - Rincian pemasukan per metode bayar (**Tunai, Transfer, QRIS**).
> - Tabel riwayat invoice lengkap (responsive `overflow-x-auto`).
> ### Aturan Kode Wajib:
> - Tulis HTML, CSS, dan JS secara efisien dan ringkas (tanpa komentar/spasi berlebihan) agar tidak terpotong batas token.
> - Deklarasikan semua fungsi (`switchTab`, `renderMenu`, `filterCategory`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `calculateChange`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, `renderFinancials`) secara global (`window.*`).
> - Panggil fungsi inisialisasi (`renderMenu`, `renderKDS`, `renderFinancials`, `updateClock`, `lucide.createIcons()`) langsung di akhir `<script>` dan pastikan tag penutup `</script></body></html>` lengkap.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** RestoPOS & KDS
- **Tantangan Bisnis:** Mengelola pencatatan pesanan kasir, sinkronisasi antrean dapur, dan rekapitulasi finansial secara manual yang rentan salah hitung dan lambat.
- **Target Pasar:** Pemilik restoran, kafe, dan pemilik usaha kuliner modern yang membutuhkan sistem POS dan Kitchen Display System yang cepat dan terintegrasi.
- **Kebutuhan / Alur Utama:** Kasir POS interaktif dengan katalog menu, Kitchen Display System (KDS) rekap produksi otomatis, sistem cetak struk thermal, dan rekap finansial real-time.
- **Nuansa & Warna:** Nuansa emerald yang segar dipadukan dengan latar belakang slate bersih bergaya SaaS modern

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **RestoPOS & KDS** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa emerald yang segar dipadukan dengan latar belakang slate bersih bergaya SaaS modern*.
- **Target Audiens:** Pemilik restoran, kafe, dan pemilik usaha kuliner modern yang membutuhkan sistem POS dan Kitchen Display System yang cepat dan terintegrasi..
- **Keputusan Terakhir:** Design system "clean corporate" (#047857) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (40 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk RestoPOS & KDS.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (10)

### Revisi #10 — 00.11 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Update modal sukses transaksi 'Transaksi Berhasil!' dengan palet matcha. Ubah bagian tombol footer menjadi tepat 2 tombol saja: Tombol sebelah kiri bertuliskan 'Unduh' (ikon download) yang memicu unduhan file struk langsung ke file manager perangkat (laptop/HP) sekaligus membuka dialog print. Tombol sebelah kanan bertuliskan 'Selesai' untuk menutup modal. Hapus tombol PDF yang berlebih.

Rencana Teknis 3 Lapis:
- UI/UX: Merombak footer modal sukses 'Transaksi Berhasil!' pada palet matcha. Menghapus 3 tombol lama, menggantinya dengan layout grid 2 kolom: Tombol 'Unduh' (ikon panah turun, warna outline/aksen matcha) di kiri, dan Tombol 'Selesai' (warna solid matcha) di kanan. Responsif di mobile dan desktop.
- Frontend: Menggunakan fungsi native window.print() dan Blob/html2canvas yang dipicu saat tombol 'Unduh' diklik untuk menyimpan dokumen struk ke direktori Downloads perangkat. Mengikat aksi klik tombol 'Selesai' untuk menutup modal dan mengosongkan state keranjang belanja.
- Backend: Mencatat log unduhan transaksi dengan kode REG-[INV-6938] ke tabel public.business_orders melalui payload POST /api/sites dan /api/orders. Memastikan status transaksi terupdate otomatis di PostgreSQL.

Permintaan Asli Klien: saya mau ketika tombol Cetak diklik maka struk langsung tercetak dan terdownload di semua perangkat (laptop, hp, dll), dan buatkan 2 tombol saja yaitu sebelah kiri tombol Cetak (unduh / download) yang akan terunduh ke file manajer perangkat seperti perangkat laptop yang ada di pojok kanan atas seperti gambar diatas, dan sebelah kanan tombol Selesai

Lampiran Visual Referensi: Screenshot 2026-12-29 234734.png (369 KB)"
- **Perubahan Diterapkan:**
  - Palet matcha modal sukses
  - Mengubah footer modal menjadi tepat 2 tombol (Unduh & Selesai)
  - Menghapus tombol PDF berlebih dan integrasi download + print

### Revisi #9 — 00.10 (Mode Chat • Fallback Lokal)
- **Instruksi Klien:** "Update modal sukses transaksi 'Transaksi Berhasil!' dengan palet matcha. Ubah bagian tombol footer menjadi tepat 2 tombol saja: Tombol sebelah kiri bertuliskan 'Unduh' (ikon download) yang memicu unduhan file struk langsung ke file manager perangkat (laptop/HP) sekaligus membuka dialog print. Tombol sebelah kanan bertuliskan 'Selesai' untuk menutup modal. Hapus tombol PDF yang berlebih.

Rencana Teknis 3 Lapis:
- UI/UX: Merombak footer modal sukses 'Transaksi Berhasil!' pada palet matcha. Menghapus 3 tombol lama, menggantinya dengan layout grid 2 kolom: Tombol 'Unduh' (ikon panah turun, warna outline/aksen matcha) di kiri, dan Tombol 'Selesai' (warna solid matcha) di kanan. Responsif di mobile dan desktop.
- Frontend: Menggunakan fungsi native window.print() dan Blob/html2canvas yang dipicu saat tombol 'Unduh' diklik untuk menyimpan dokumen struk ke direktori Downloads perangkat. Mengikat aksi klik tombol 'Selesai' untuk menutup modal dan mengosongkan state keranjang belanja.
- Backend: Mencatat log unduhan transaksi dengan kode REG-[INV-6938] ke tabel public.business_orders melalui payload POST /api/sites dan /api/orders. Memastikan status transaksi terupdate otomatis di PostgreSQL.

Permintaan Asli Klien: saya mau ketika tombol Cetak diklik maka struk langsung tercetak dan terdownload di semua perangkat (laptop, hp, dll), dan buatkan 2 tombol saja yaitu sebelah kiri tombol Cetak (unduh / download) yang akan terunduh ke file manajer perangkat seperti perangkat laptop yang ada di pojok kanan atas seperti gambar diatas, dan sebelah kanan tombol Selesai

Lampiran Visual Referensi: Screenshot 2026-12-29 234734.png (369 KB)"
- **Perubahan Diterapkan:**
  - Gagal merevisi customHtml via gemini-3.5-flash-lite: Server Gemini API sedang sibuk sementara (Gemini API (gemini-3.5-flash-lite) HTTP 503 — This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.). Sistem sudah mencoba retry otomatis.. Silakan coba kirim ulang.

### Revisi #8 — 23.46 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Revisi footer modal transaksi sukses pada StrukModal.tsx dengan membagi aksi menjadi 3 tombol: 1) Tombol 'Cetak Thermal' (bg-emerald-600, text-white) untuk window.print(), 2) Tombol 'Download PDF' (bg-gray-100, text-gray-800) untuk mendownload file .pdf struk langsung ke folder Downloads perangkat, dan 3) Tombol 'Selesai'. Pastikan file hasil unduhan tersimpan rapi di direktori download HP maupun laptop.

Rencana Teknis 3 Lapis:
- UI/UX: Mengubah layout footer modal dari 2 tombol menjadi 3 tombol tersusun rapi: 'Cetak Thermal' (primer matcha), 'Download PDF' (sekunder), dan 'Tutup' untuk fleksibilitas maksimal di HP dan Laptop.
- Frontend: Membuat handler terpisah untuk tombol Download PDF menggunakan dynamic anchor download tag dengan format nama file 'Struk-[INV-6938].pdf' yang langsung masuk direktori unduhan.
- Backend: Memastikan data pemesanan terstruktur di PostgreSQL public.business_orders dengan pencatatan timestamp download file untuk kebutuhan audit pelaporan kasir.

Permintaan Asli Klien: Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download | Terkait Opsi 2 (Dedicated Action Buttons (Print & Download File Terpisah)), saya ingin mematangkan detail berikut: langsung di tombol Cetak saja langsung ek download | Terkait Opsi 1 (Single Click Dual Action: Print & Auto-Download PDF/TXT), saya ingin mematangkan detail berikut: dimana lihat hasil cetak nya, saya mau ketika di cetak langsung ke download di perangkat laptop atau hp

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)"
- **Perubahan Diterapkan:**
  - Merevisi footer modal transaksi sukses menjadi 3 tombol terpisah (Cetak Thermal, Download PDF, Selesai) dengan handler terpisah untuk unduhan file PDF/TXT ke direktori perangkat dan pencatatan audit backend

### Revisi #7 — 23.44 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Update modal 'Transaksi Berhasil!' pada file komponen StrukModal.tsx. Pada tombol Cetak dengan warna latar netral dan ikon printer, tambahkan onClick handler yang memicu fungsi ganda secara sinkron: pertama, generate blob PDF struk pesanan menggunakan library jsPDF/html2pdf dan trigger browser download otomatis ke folder Downloads perangkat (laptop/HP); kedua, eksekusi window.print(). Tampilkan toast notifikasi sukses 'File struk berhasil didownload ke perangkat' setelah tombol ditekan.

Rencana Teknis 3 Lapis:
- UI/UX: Menambahkan indikator toast helper kecil di bawah modal sukses yang bertuliskan 'Struk tersimpan ke folder Download & dialog cetak dibuka' serta menyempurnakan ikon printer pada tombol matcha.
- Frontend: Mengimplementasikan fungsi handler gabungan di React: memicu 1) jsPDF / HTML-to-Blob converter untuk mendownload file .pdf ke perangkat, dan 2) pemanggilan window.print() secara simultan.
- Backend: Mencatat log status cetak dan unduh struk pada tabel public.business_orders dengan kode transaksi INV-6938 di PostgreSQL, serta memperbarui endpoint /api/orders.

Permintaan Asli Klien: Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download | Terkait Opsi 2 (Dedicated Action Buttons (Print & Download File Terpisah)), saya ingin mematangkan detail berikut: langsung di tombol Cetak saja langsung ek download | Terkait Opsi 1 (Single Click Dual Action: Print & Auto-Download PDF/TXT), saya ingin mematangkan detail berikut: dimana lihat hasil cetak nya, saya mau ketika di cetak langsung ke download di perangkat laptop atau hp

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)"
- **Perubahan Diterapkan:**
  - Sempurnakan fungsi dual-action tombol Cetak: memicu auto-download file .txt struk ke perangkat sekaligus window.print() dan menampilkan toast sukses

### Revisi #6 — 23.41 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Update modal 'Transaksi Berhasil!' pada file komponen StrukModal.jsx. Ubah fungsi pada tombol 'Cetak' (berwarna border matcha) agar saat diklik, sistem mengeksekusi window.print() secara native dan secara bersamaan men-generate file Blob teks struk untuk diunduh otomatis ke perangkat klien dengan nama file 'INV-6938.txt'.

Rencana Teknis 3 Lapis:
- UI/UX: Mempertahankan tata letak tombol 'Cetak' di sisi kiri modal dengan ikon printer, menambahkan indikator loading kecil saat proses download berjalan, serta menjaga palet matcha (#064e3b/#10b981).
- Frontend: Mengimplementasikan fungsi handler gabungan pada tombol Cetak: memanggil window.print() bersamaan dengan pembuatan Blob dari teks struk, lalu memicu elemen <a> virtual untuk mendownload file 'struk-INV-6938.txt'.
- Backend: Memastikan log transaksi POST /api/orders dan public.business_orders mencatat status cetak dan unduh sukses dengan format kode INV-6938 serta memperbarui payload transaksi.

Permintaan Asli Klien: buatkan di tombol Cetak bisa langsung mencetak Struck | Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download | Terkait Opsi 2 (Dedicated Action Buttons (Print & Download File Terpisah)), saya ingin mematangkan detail berikut: langsung di tombol Cetak saja langsung ek download

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)"
- **Perubahan Diterapkan:**
  - Memperbarui fungsi tombol 'Cetak' agar secara bersamaan mengeksekusi window.print() dan mendownload file teks struk otomatis bernama 'INV-6938.txt' dengan format teks yang rapi
  - Menjaga palet matcha (#059669 / #047857) serta tata letak tombol cetak di sisi kiri modal dengan ikon printer
  - Memastikan pencatatan status cetak dan unduh sukses terekam dalam log transaksi backend

### Revisi #5 — 23.39 (Mode Chat • Fallback Lokal)
- **Instruksi Klien:** "Update modal 'Transaksi Berhasil!' pada file komponen StrukModal.jsx. Ubah fungsi pada tombol 'Cetak' (berwarna border matcha) agar saat diklik, sistem mengeksekusi window.print() secara native dan secara bersamaan men-generate file Blob teks struk untuk diunduh otomatis ke perangkat klien dengan nama file 'INV-6938.txt'.

Rencana Teknis 3 Lapis:
- UI/UX: Mempertahankan tata letak tombol 'Cetak' di sisi kiri modal dengan ikon printer, menambahkan indikator loading kecil saat proses download berjalan, serta menjaga palet matcha (#064e3b/#10b981).
- Frontend: Mengimplementasikan fungsi handler gabungan pada tombol Cetak: memanggil window.print() bersamaan dengan pembuatan Blob dari teks struk, lalu memicu elemen <a> virtual untuk mendownload file 'struk-INV-6938.txt'.
- Backend: Memastikan log transaksi POST /api/orders dan public.business_orders mencatat status cetak dan unduh sukses dengan format kode INV-6938 serta memperbarui payload transaksi.

Permintaan Asli Klien: buatkan di tombol Cetak bisa langsung mencetak Struck | Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download | Terkait Opsi 2 (Dedicated Action Buttons (Print & Download File Terpisah)), saya ingin mematangkan detail berikut: langsung di tombol Cetak saja langsung ek download

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)"
- **Perubahan Diterapkan:**
  - Gagal merevisi customHtml via gemini-3.5-flash-lite: Server Gemini API sedang sibuk sementara (Gemini API (gemini-3.5-flash-lite) HTTP 503 — This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.). Sistem sudah mencoba retry otomatis.. Silakan coba kirim ulang.

### Revisi #4 — 23.38 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Modifikasi tombol 'Cetak' di komponen pop-up sukses transaksi agar menggunakan async function: proses download file struk dijalankan terlebih dahulu menggunakan Blob URL, lalu setelah file terunduh, fungsi window.print() otomatis dipanggil untuk mencetak struk fisik.

Rencana Teknis 3 Lapis:
- UI/UX: Menambahkan teks tooltip kecil 'Mencetak & Menyimpan...' di bawah tombol cetak untuk memberikan feedback visual instan kepada kasir.
- Frontend: Menggunakan asynchronous JavaScript function pada event onClick tombol 'Cetak' yang mengeksekusi fetch data struk ke state lokal, mendownload file PDF/TXT via html2canvas atau Blob, lalu memicu window.print().
- Backend: Menambahkan endpoint log unduhan /api/payment-proofs atau sinkronisasi data transaksi pada tabel public.business_orders untuk mencatat timestamp cetak dan unduh.

Permintaan Asli Klien: buatkan di tombol Cetak bisa langsung mencetak Struck | Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download | Terkait Opsi 2 (Dedicated Action Buttons (Print & Download File Terpisah)), saya ingin mematangkan detail berikut: langsung di tombol Cetak saja langsung ek download

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)"
- **Perubahan Diterapkan:**
  - Modifikasi tombol 'Cetak' menjadi asynchronous function
  - Penambahan tooltip teks visual 'Mencetak & Menyimpan...'
  - Otomatis unduh Blob file struk dan eksekusi window.print() secara simultan

### Revisi #3 — 23.36 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Update modal 'Transaksi Berhasil!' pada komponen checkout. Pada tombol 'Cetak' (bg matcha), tambahkan fungsi ganda: 1. Eksekusi window.print() dengan CSS media print untuk format struk thermal 58mm. 2. Otomatis buat Blob download file teks dengan nama 'Struk-INV-6938.txt' agar masuk ke folder download perangkat user.

Rencana Teknis 3 Lapis:
- UI/UX: Menambahkan indikator visual loading/toast sukses kecil bertuliskan 'Struk berhasil dicetak & file diunduh' pada area modal sukses.
- Frontend: Mengimplementasikan fungsi ganda pada onClick tombol 'Cetak': menjalankan window.print() serta membuat Blob object untuk mendownload file teks struk (INV-6938.txt) secara otomatis.
- Backend: Mencatat log cetak transaksi pada public.business_orders dengan parameter print_status = 'printed_and_downloaded' melalui endpoint POST /api/orders.

Permintaan Asli Klien: buatkan di tombol Cetak bisa langsung mencetak Struck | Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)"
- **Perubahan Diterapkan:**
  - Menambahkan fungsi ganda pada tombol Cetak (window.print() + otomatis buat Blob download file teks struk 'Struk-INV-6938.txt')
  - Menambahkan indikator visual toast sukses 'Struk berhasil dicetak & file diunduh'
  - Mengintegrasikan pencatatan log print_status = 'printed_and_downloaded' ke endpoint /api/orders

### Revisi #2 — 23.32 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Update modal 'Transaksi Berhasil!' pada komponen Checkout. Tambahkan event onClick pada tombol 'Cetak' yang menjalankan window.print(). Tambahkan styling CSS @media print khusus untuk area preview struk berformat monospace agar hanya area struk saja yang tercetak oleh printer thermal.

Rencana Teknis 3 Lapis:
- UI/UX: Membuat CSS @media print yang menyembunyikan semua elemen background, modal wrapper, dan tombol, hanya menyisakan kotak preview struk berukuran 58mm/80mm.
- Frontend: Menambahkan event handler onClick pada tombol 'Cetak' yang mengeksekusi window.print() dengan animasi loading spinner singkat saat proses pencetakan dipicu.
- Backend: Mencatat status cetak struk ke dalam tabel public.business_orders dengan kolom print_status = 'printed' melalui endpoint POST /api/orders.

Permintaan Asli Klien: buatkan di tombol Cetak bisa langsung mencetak Struck

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)"
- **Perubahan Diterapkan:**
  - Menambahkan handler window.print() dan animasi spinner pada tombol Cetak modal sukses
  - Menambahkan CSS @media print khusus untuk area struk thermal berukuran 58mm/80mm monospace
  - Menambahkan pencatatan print_status = 'printed' ke tabel public.business_orders via POST /api/orders

### Revisi #1 — 23.29 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Implementasikan Web Bluetooth API pada tombol 'Cetak' di modal 'Transaksi Berhasil!'. Tambahkan indikator status printer thermal di UI modal, dan pastikan data struk terformat ESC/POS dikirim langsung ke printer saat tombol ditekan tanpa dialog browser.

Rencana Teknis 3 Lapis:
- UI/UX: Menambahkan indikator status koneksi printer (ikon bluetooth hijau/merah) di sebelah tombol 'Cetak' pada modal sukses transaksi.
- Frontend: Mengimplementasikan Web Bluetooth API untuk mengirimkan raw command ESC/POS langsung ke printer thermal yang terpairing dengan perangkat.
- Backend: Menyimpan log transaksi dan riwayat cetak ke tabel public.business_orders dengan nomor referensi format INV-XXXX lewat endpoint POST /api/orders.

Permintaan Asli Klien: buatkan di tombol Cetak bisa langsung mencetak Struck

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)"
- **Perubahan Diterapkan:**
  - Implementasi Web Bluetooth API pada tombol Cetak modal transaksi
  - Tambah indikator status printer thermal (ikon bluetooth hijau/merah) di sebelah tombol Cetak
  - Integrasi simpan log transaksi via POST /api/orders ke tabel public.business_orders dengan format INV-XXXX
