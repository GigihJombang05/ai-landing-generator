# PRD.md — Spesifikasi Hasil Akhir Produk (RestoPOS & KDS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | RestoPOS & KDS |
| **Kategori Industri** | SaaS F&B Kasir & Dapur |
| **Tagline** | Sistem Kasir POS & Kitchen Display Terintegrasi untuk Kuliner Modern |
| **Slug URL** | `restopos-kds` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 10 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 00.11.34 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web Single Page **RestoPOS & KDS** (Kasir Restoran, Kitchen Display System, dan Rekap Finansial) dalam 1 file HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS yang **ringkas, bersih, dan bebas komentar panjang** agar kode tuntas sampai `</script></body></html>`.

### Desain & Navigasi:
- Gaya modern clean SaaS, font `Plus Jakarta Sans`, warna utama emerald (`#059669`) + slate bersih (`#F8FAFC`).
- Header sticky: logo **RestoPOS & KDS**, 3 tab (**Kasir POS**, **Dapur KDS** dengan badge jumlah invoice aktif, **Rekap Finansial**), dan jam digital real-time.
- Responsif penuh (desktop kasir & HP).

### 1. Kasir POS (FOH):
- Split 2 kolom: katalog menu di kiri, keranjang sticky di kanan.
- Minimal 10 menu (`Makanan`, `Minuman`, `Paket`): Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral, Paket Lele + Es Teh, Paket Ayam + Es Jeruk.
- Fitur pencarian real-time & filter tab kategori (**Semua, Makanan, Minuman, Paket**).
- Keranjang dinamis: multi-menu, qty `-`/`+`, hapus item, catatan singkat per item, tombol **Reset**, serta kalkulasi otomatis Subtotal, Pajak Resto 10%, dan Total Bayar.
- Pilih **Nomor Meja** (Meja 01–12 / Takeaway) & metode bayar (**Tunai, Transfer, QRIS**).
- Khusus **Tunai**: tombol nominal cepat (**Uang Pas, 10rb, 20rb, 50rb, 100rb**), input manual, dan hitung **kembalian otomatis**.
- Klik **Selesai & Cetak Struk**: buat invoice unik (`INV-XXXX`), buka modal **preview struk thermal 58mm/80mm** dengan tombol `window.print()`, lalu otomatis masukkan ke **Dapur KDS** dan **Rekap Finansial**.

### 2. Dapur KDS (Batch Cooking):
- **Rekap Produksi Massal Otomatis:** jumlahkan otomatis seluruh item dari semua invoice berstatus `Antre` & `Dimasak` (misal: *"Lele Goreng Kriuk: 17 porsi perlu digoreng"*).
- **Antrean Per Invoice/Meja:** kartu tiap invoice dengan nomor meja, waktu, daftar menu + catatan, dan tombol status (**Antre → Dimasak → Siap Antar → Selesai**). Saat status jadi `Siap Antar`/`Selesai`, angka Batch Summary otomatis berkurang.
- Sertakan 3 invoice contoh awal berstatus `Antre`/`Dimasak` agar agregasi langsung terlihat saat halaman dibuka.

### 3. Rekap Finansial:
- KPI ringkasan otomatis: **Total Omzet**, **Total Transaksi**, **Menu Terlaris**.
- Rincian pemasukan per metode bayar (**Tunai, Transfer, QRIS**).
- Tabel riwayat invoice lengkap (responsive `overflow-x-auto`).

### Aturan Kode Wajib:
- Tulis HTML, CSS, dan JS secara efisien dan ringkas (tanpa komentar/spasi berlebihan) agar tidak terpotong batas token.
- Deklarasikan semua fungsi (`switchTab`, `renderMenu`, `filterCategory`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `calculateChange`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, `renderFinancials`) secara global (`window.*`).
- Panggil fungsi inisialisasi (`renderMenu`, `renderKDS`, `renderFinancials`, `updateClock`, `lucide.createIcons()`) langsung di akhir `<script>` dan pastikan tag penutup `</script></body></html>` lengkap.
- **Masalah / Tantangan yang Diselesaikan:** Mengelola pencatatan pesanan kasir, sinkronisasi antrean dapur, dan rekapitulasi finansial secara manual yang rentan salah hitung dan lambat.
- **Target Pasar Utama:** Pemilik restoran, kafe, dan pemilik usaha kuliner modern yang membutuhkan sistem POS dan Kitchen Display System yang cepat dan terintegrasi.
- **Tujuan & Konversi Utama:** Kasir POS interaktif dengan katalog menu, Kitchen Display System (KDS) rekap produksi otomatis, sistem cetak struk thermal, dan rekap finansial real-time.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Efisien
- **Hero Badge:** SaaS Restoran All-in-One
- **Hero Headline:** Kelola Kasir, Dapur, dan Finansial dalam Satu Layar
- **Hero Subheadline:** Sinkronisasi antrean dapur otomatis dan rekap finansial real-time bebas salah hitung.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Buka Kasir POS` → `https://wa.me/6281234567890?text=Halo%20RestoPOS%20%26%20KDS%2C%20saya%20tertarik%20dengan%20kasir%20pos%20interaktif%20dengan%20katalog%20menu%2C%20kitchen%20display%20system%20(kds)%20rekap%20produksi%20otomatis%2C%20sistem%20cetak%20struk%20thermal%2C%20dan%20rekap%20finansial%20real-time.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Kalkulator Custom Order & Produksi RestoPOS & KDS
- **Deskripsi Modul:** Pilih produk cetak/manufaktur, atur spesifikasi ukuran, bahan, dan jumlah untuk melihat estimasi harga instan lalu konfirmasi order.

### Langkah Alur Transaksi End-to-End
1. Pilih Produk Custom
2. Atur Ukuran, Bahan & Jumlah
3. Cek Estimasi Harga Otomatis
4. Konfirmasi Order & Kirim WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Ayam Bakar Madu** | Makanan | Rp 35.000 / porsi | Tersedia |
| 2 | **Nasi Goreng Spesial** | Makanan | Rp 28.000 / porsi | Tersedia |
| 3 | **Es Kopi Susu Gula Aren** | Minuman | Rp 18.000 / cup | Tersedia |
| 4 | **Paket Ayam + Es Jeruk** | Paket | Rp 45.000 / paket | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang RestoPOS & KDS)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kasir POS interaktif dengan katalog menu** (Prioritas Utama) — Dirancang khusus di RestoPOS & KDS untuk mendukung kasir pos interaktif dengan katalog menu secara cepat, rapi, dan nyaman bagi pemilik restoran.
2. **Kitchen Display System (KDS) rekap produksi otomatis** (Siap Pakai) — Dirancang khusus di RestoPOS & KDS untuk mendukung kitchen display system (kds) rekap produksi otomatis secara cepat, rapi, dan nyaman bagi pemilik restoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[00.11]** "Update modal sukses transaksi 'Transaksi Berhasil!' dengan palet matcha. Ubah bagian tombol footer menjadi tepat 2 tombol saja: Tombol sebelah kiri bertuliskan 'Unduh' (ikon download) yang memicu unduhan file struk langsung ke file manager perangkat (laptop/HP) sekaligus membuka dialog print. Tombol sebelah kanan bertuliskan 'Selesai' untuk menutup modal. Hapus tombol PDF yang berlebih.

Rencana Teknis 3 Lapis:
- UI/UX: Merombak footer modal sukses 'Transaksi Berhasil!' pada palet matcha. Menghapus 3 tombol lama, menggantinya dengan layout grid 2 kolom: Tombol 'Unduh' (ikon panah turun, warna outline/aksen matcha) di kiri, dan Tombol 'Selesai' (warna solid matcha) di kanan. Responsif di mobile dan desktop.
- Frontend: Menggunakan fungsi native window.print() dan Blob/html2canvas yang dipicu saat tombol 'Unduh' diklik untuk menyimpan dokumen struk ke direktori Downloads perangkat. Mengikat aksi klik tombol 'Selesai' untuk menutup modal dan mengosongkan state keranjang belanja.
- Backend: Mencatat log unduhan transaksi dengan kode REG-[INV-6938] ke tabel public.business_orders melalui payload POST /api/sites dan /api/orders. Memastikan status transaksi terupdate otomatis di PostgreSQL.

Permintaan Asli Klien: saya mau ketika tombol Cetak diklik maka struk langsung tercetak dan terdownload di semua perangkat (laptop, hp, dll), dan buatkan 2 tombol saja yaitu sebelah kiri tombol Cetak (unduh / download) yang akan terunduh ke file manajer perangkat seperti perangkat laptop yang ada di pojok kanan atas seperti gambar diatas, dan sebelah kanan tombol Selesai

Lampiran Visual Referensi: Screenshot 2026-12-29 234734.png (369 KB)" → Palet matcha modal sukses; Mengubah footer modal menjadi tepat 2 tombol (Unduh & Selesai); Menghapus tombol PDF berlebih dan integrasi download + print
2. **[00.10]** "Update modal sukses transaksi 'Transaksi Berhasil!' dengan palet matcha. Ubah bagian tombol footer menjadi tepat 2 tombol saja: Tombol sebelah kiri bertuliskan 'Unduh' (ikon download) yang memicu unduhan file struk langsung ke file manager perangkat (laptop/HP) sekaligus membuka dialog print. Tombol sebelah kanan bertuliskan 'Selesai' untuk menutup modal. Hapus tombol PDF yang berlebih.

Rencana Teknis 3 Lapis:
- UI/UX: Merombak footer modal sukses 'Transaksi Berhasil!' pada palet matcha. Menghapus 3 tombol lama, menggantinya dengan layout grid 2 kolom: Tombol 'Unduh' (ikon panah turun, warna outline/aksen matcha) di kiri, dan Tombol 'Selesai' (warna solid matcha) di kanan. Responsif di mobile dan desktop.
- Frontend: Menggunakan fungsi native window.print() dan Blob/html2canvas yang dipicu saat tombol 'Unduh' diklik untuk menyimpan dokumen struk ke direktori Downloads perangkat. Mengikat aksi klik tombol 'Selesai' untuk menutup modal dan mengosongkan state keranjang belanja.
- Backend: Mencatat log unduhan transaksi dengan kode REG-[INV-6938] ke tabel public.business_orders melalui payload POST /api/sites dan /api/orders. Memastikan status transaksi terupdate otomatis di PostgreSQL.

Permintaan Asli Klien: saya mau ketika tombol Cetak diklik maka struk langsung tercetak dan terdownload di semua perangkat (laptop, hp, dll), dan buatkan 2 tombol saja yaitu sebelah kiri tombol Cetak (unduh / download) yang akan terunduh ke file manajer perangkat seperti perangkat laptop yang ada di pojok kanan atas seperti gambar diatas, dan sebelah kanan tombol Selesai

Lampiran Visual Referensi: Screenshot 2026-12-29 234734.png (369 KB)" → Gagal merevisi customHtml via gemini-3.5-flash-lite: Server Gemini API sedang sibuk sementara (Gemini API (gemini-3.5-flash-lite) HTTP 503 — This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.). Sistem sudah mencoba retry otomatis.. Silakan coba kirim ulang.
3. **[23.46]** "Revisi footer modal transaksi sukses pada StrukModal.tsx dengan membagi aksi menjadi 3 tombol: 1) Tombol 'Cetak Thermal' (bg-emerald-600, text-white) untuk window.print(), 2) Tombol 'Download PDF' (bg-gray-100, text-gray-800) untuk mendownload file .pdf struk langsung ke folder Downloads perangkat, dan 3) Tombol 'Selesai'. Pastikan file hasil unduhan tersimpan rapi di direktori download HP maupun laptop.

Rencana Teknis 3 Lapis:
- UI/UX: Mengubah layout footer modal dari 2 tombol menjadi 3 tombol tersusun rapi: 'Cetak Thermal' (primer matcha), 'Download PDF' (sekunder), dan 'Tutup' untuk fleksibilitas maksimal di HP dan Laptop.
- Frontend: Membuat handler terpisah untuk tombol Download PDF menggunakan dynamic anchor download tag dengan format nama file 'Struk-[INV-6938].pdf' yang langsung masuk direktori unduhan.
- Backend: Memastikan data pemesanan terstruktur di PostgreSQL public.business_orders dengan pencatatan timestamp download file untuk kebutuhan audit pelaporan kasir.

Permintaan Asli Klien: Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download | Terkait Opsi 2 (Dedicated Action Buttons (Print & Download File Terpisah)), saya ingin mematangkan detail berikut: langsung di tombol Cetak saja langsung ek download | Terkait Opsi 1 (Single Click Dual Action: Print & Auto-Download PDF/TXT), saya ingin mematangkan detail berikut: dimana lihat hasil cetak nya, saya mau ketika di cetak langsung ke download di perangkat laptop atau hp

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)" → Merevisi footer modal transaksi sukses menjadi 3 tombol terpisah (Cetak Thermal, Download PDF, Selesai) dengan handler terpisah untuk unduhan file PDF/TXT ke direktori perangkat dan pencatatan audit backend
4. **[23.44]** "Update modal 'Transaksi Berhasil!' pada file komponen StrukModal.tsx. Pada tombol Cetak dengan warna latar netral dan ikon printer, tambahkan onClick handler yang memicu fungsi ganda secara sinkron: pertama, generate blob PDF struk pesanan menggunakan library jsPDF/html2pdf dan trigger browser download otomatis ke folder Downloads perangkat (laptop/HP); kedua, eksekusi window.print(). Tampilkan toast notifikasi sukses 'File struk berhasil didownload ke perangkat' setelah tombol ditekan.

Rencana Teknis 3 Lapis:
- UI/UX: Menambahkan indikator toast helper kecil di bawah modal sukses yang bertuliskan 'Struk tersimpan ke folder Download & dialog cetak dibuka' serta menyempurnakan ikon printer pada tombol matcha.
- Frontend: Mengimplementasikan fungsi handler gabungan di React: memicu 1) jsPDF / HTML-to-Blob converter untuk mendownload file .pdf ke perangkat, dan 2) pemanggilan window.print() secara simultan.
- Backend: Mencatat log status cetak dan unduh struk pada tabel public.business_orders dengan kode transaksi INV-6938 di PostgreSQL, serta memperbarui endpoint /api/orders.

Permintaan Asli Klien: Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download | Terkait Opsi 2 (Dedicated Action Buttons (Print & Download File Terpisah)), saya ingin mematangkan detail berikut: langsung di tombol Cetak saja langsung ek download | Terkait Opsi 1 (Single Click Dual Action: Print & Auto-Download PDF/TXT), saya ingin mematangkan detail berikut: dimana lihat hasil cetak nya, saya mau ketika di cetak langsung ke download di perangkat laptop atau hp

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)" → Sempurnakan fungsi dual-action tombol Cetak: memicu auto-download file .txt struk ke perangkat sekaligus window.print() dan menampilkan toast sukses
5. **[23.41]** "Update modal 'Transaksi Berhasil!' pada file komponen StrukModal.jsx. Ubah fungsi pada tombol 'Cetak' (berwarna border matcha) agar saat diklik, sistem mengeksekusi window.print() secara native dan secara bersamaan men-generate file Blob teks struk untuk diunduh otomatis ke perangkat klien dengan nama file 'INV-6938.txt'.

Rencana Teknis 3 Lapis:
- UI/UX: Mempertahankan tata letak tombol 'Cetak' di sisi kiri modal dengan ikon printer, menambahkan indikator loading kecil saat proses download berjalan, serta menjaga palet matcha (#064e3b/#10b981).
- Frontend: Mengimplementasikan fungsi handler gabungan pada tombol Cetak: memanggil window.print() bersamaan dengan pembuatan Blob dari teks struk, lalu memicu elemen <a> virtual untuk mendownload file 'struk-INV-6938.txt'.
- Backend: Memastikan log transaksi POST /api/orders dan public.business_orders mencatat status cetak dan unduh sukses dengan format kode INV-6938 serta memperbarui payload transaksi.

Permintaan Asli Klien: buatkan di tombol Cetak bisa langsung mencetak Struck | Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download | Terkait Opsi 2 (Dedicated Action Buttons (Print & Download File Terpisah)), saya ingin mematangkan detail berikut: langsung di tombol Cetak saja langsung ek download

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)" → Memperbarui fungsi tombol 'Cetak' agar secara bersamaan mengeksekusi window.print() dan mendownload file teks struk otomatis bernama 'INV-6938.txt' dengan format teks yang rapi; Menjaga palet matcha (#059669 / #047857) serta tata letak tombol cetak di sisi kiri modal dengan ikon printer; Memastikan pencatatan status cetak dan unduh sukses terekam dalam log transaksi backend
6. **[23.39]** "Update modal 'Transaksi Berhasil!' pada file komponen StrukModal.jsx. Ubah fungsi pada tombol 'Cetak' (berwarna border matcha) agar saat diklik, sistem mengeksekusi window.print() secara native dan secara bersamaan men-generate file Blob teks struk untuk diunduh otomatis ke perangkat klien dengan nama file 'INV-6938.txt'.

Rencana Teknis 3 Lapis:
- UI/UX: Mempertahankan tata letak tombol 'Cetak' di sisi kiri modal dengan ikon printer, menambahkan indikator loading kecil saat proses download berjalan, serta menjaga palet matcha (#064e3b/#10b981).
- Frontend: Mengimplementasikan fungsi handler gabungan pada tombol Cetak: memanggil window.print() bersamaan dengan pembuatan Blob dari teks struk, lalu memicu elemen <a> virtual untuk mendownload file 'struk-INV-6938.txt'.
- Backend: Memastikan log transaksi POST /api/orders dan public.business_orders mencatat status cetak dan unduh sukses dengan format kode INV-6938 serta memperbarui payload transaksi.

Permintaan Asli Klien: buatkan di tombol Cetak bisa langsung mencetak Struck | Terkait Opsi 1 (Direct Print via Browser window.print()), saya ingin mematangkan detail berikut: untuk hasil cetak nya buatkan agar benar benar tercetak dan masuk ke file download | Terkait Opsi 2 (Dedicated Action Buttons (Print & Download File Terpisah)), saya ingin mematangkan detail berikut: langsung di tombol Cetak saja langsung ek download

Lampiran Visual Referensi: Screenshot 2026-12-29 232653.png (100 KB)" → Gagal merevisi customHtml via gemini-3.5-flash-lite: Server Gemini API sedang sibuk sementara (Gemini API (gemini-3.5-flash-lite) HTTP 503 — This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.). Sistem sudah mencoba retry otomatis.. Silakan coba kirim ulang.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **clean corporate**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor Meja (`table_number`, `select`, wajib), Metode Pembayaran (`payment_method`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
