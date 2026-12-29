# PRD.md — Spesifikasi Hasil Akhir Produk (RestoPOS & KDS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | RestoPOS & KDS |
| **Kategori Industri** | Sistem POS Kasir & Dapur Restoran |
| **Tagline** | Sinkronisasi Pesanan Kasir ke Dapur dan Rekap Keuangan Real-Time |
| **Slug URL** | `restopos-kds` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 7 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 00.54.18 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web Single Page **RestoPOS & KDS** (POS Kasir Restoran, Dapur KDS, dan Rekap Finansial) dalam 1 file HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS yang **ringkas, bersih, dan bebas komentar panjang** agar kode selesai penuh sampai `</script></body></html>`.

### Desain & Navigasi:
- Gaya modern clean SaaS, font `Plus Jakarta Sans`, warna utama emerald (`#059669`) + slate bersih (`#F8FAFC`).
- Header sticky: logo **RestoPOS & KDS**, 3 tab (**Kasir POS**, **Dapur KDS** dengan badge jumlah invoice aktif, **Rekap Finansial**), dan jam digital real-time.
- Responsif penuh untuk desktop kasir maupun smartphone.

### 1. Kasir POS (FOH):
- Layout 2 kolom: katalog menu di kiri, keranjang sticky di kanan.
- Tampilkan 10 menu (`Makanan`, `Minuman`, `Paket`): Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral, Paket Lele + Es Teh, Paket Ayam + Es Jeruk.
- Pencarian real-time & filter kategori (**Semua, Makanan, Minuman, Paket**).
- Keranjang dinamis: multi-menu, tombol qty `-`/`+`, hapus item, catatan singkat per item, tombol **Reset**, serta kalkulasi otomatis Subtotal, Pajak Resto 10%, dan Total Bayar.
- Pilihan **Nomor Meja** (Meja 01–12 / Takeaway) & metode bayar (**Tunai, Transfer, QRIS**).
- Khusus **Tunai**: tombol nominal cepat (**Uang Pas, 10rb, 20rb, 50rb, 100rb**), input nominal manual, dan hitung **kembalian otomatis**.
- Tombol **Selesai & Cetak Struk**: buat invoice unik (`INV-XXXX`), tampilkan modal **preview struk thermal 58mm/80mm** dengan tombol `window.print()`, lalu otomatis kirim ke **Dapur KDS** dan **Rekap Finansial**.

### 2. Dapur KDS (Batch Cooking):
- **Rekap Produksi Massal Otomatis:** jumlahkan otomatis seluruh item dari semua invoice berstatus `Antre` & `Dimasak` (misal: *"Lele Goreng Kriuk: 17 porsi perlu digoreng"*).
- **Antrean Per Invoice/Meja:** kartu tiap invoice menampilkan nomor meja, waktu, daftar menu + catatan, dan tombol ubah status (**Antre → Dimasak → Siap Antar → Selesai**). Saat status menjadi `Siap Antar`/`Selesai`, angka Batch Summary otomatis berkurang.
- Sertakan 3 invoice contoh awal berstatus `Antre`/`Dimasak` agar agregasi langsung terlihat saat halaman dibuka.

### 3. Rekap Finansial:
- KPI ringkasan otomatis: **Total Omzet**, **Total Transaksi**, **Menu Terlaris**.
- Rincian pemasukan per metode bayar (**Tunai, Transfer, QRIS**).
- Tabel riwayat invoice lengkap (`overflow-x-auto`).

### Aturan Teknis Wajib:
- Tulis HTML, CSS, dan JS secara ringkas dan efisien (tanpa komentar panjang atau spasi berlebih) agar tidak terpotong batas token.
- Deklarasikan semua fungsi (`switchTab`, `renderMenu`, `filterCategory`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `calculateChange`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, `renderFinancials`) secara global (`window.*`).
- Panggil fungsi inisialisasi (`renderMenu`, `renderKDS`, `renderFinancials`, `updateClock`, `lucide.createIcons()`) langsung di akhir `<script>` dengan penutup lengkap `</script></body></html>`.
- **Masalah / Tantangan yang Diselesaikan:** Restoran sering mengalami kesulitan dalam sinkronisasi pesanan kasir ke dapur dan rekapitulasi keuangan harian yang lambat serta rentan salah.
- **Target Pasar Utama:** Pemilik restoran, manajer operasional F&B, kasir, dan chef dapur yang membutuhkan sistem POS serta Kitchen Display System yang cepat dan terintegrasi.
- **Tujuan & Konversi Utama:** Sistem POS Kasir, KDS Dapur real-time, manajemen pesanan meja, cetak struk thermal, rekap omzet, dan laporan metode pembayaran.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, dan Efisien
- **Hero Badge:** Sistem Restoran Terintegrasi
- **Hero Headline:** Kelola Kasir POS dan Dapur KDS dalam Satu Layar
- **Hero Subheadline:** Tingkatkan kecepatan operasional restoran dari pemesanan meja hingga laporan keuangan harian tanpa selisih.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Buka Kasir POS` → `https://wa.me/6281234567890?text=Halo%20RestoPOS%20%26%20KDS%2C%20saya%20tertarik%20dengan%20sistem%20pos%20kasir%2C%20kds%20dapur%20real-time%2C%20manajemen%20pesanan%20meja%2C%20cetak%20struk%20thermal%2C%20rekap%20omzet%2C%20dan%20laporan%20metode%20pembayaran.%20Boleh%20minta%20informasi%20lengkapnya%3F`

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
| 1 | **Nasi Goreng Spesial** | Makanan | Rp 25.000 porsi | Tersedia |
| 2 | **Ayam Bakar Madu** | Makanan | Rp 30.000 porsi | Tersedia |
| 3 | **Es Teh Manis Jumbo** | Minuman | Rp 5.000 gelas | Tersedia |
| 4 | **Paket Lele + Es Teh** | Paket | Rp 22.000 paket | Tersedia |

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
1. **POS Kasir** (Prioritas Utama) — Dirancang khusus di RestoPOS & KDS untuk mendukung pos kasir secara cepat, rapi, dan nyaman bagi pemilik restoran.
2. **KDS Dapur real-time** (Siap Pakai) — Dirancang khusus di RestoPOS & KDS untuk mendukung kds dapur real-time secara cepat, rapi, dan nyaman bagi pemilik restoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[00.54]** "Tambahkan promo diskon 20%, tampilkan section FAQ, tampilkan section Tentang Kami, dan ganti tombol WA jadi Pesan & Konsultasi via WA

Rencana Teknis 3 Lapis:
- UI/UX: Tambahkan banner promo kontras di atas navbar, aktifkan section Tentang Kami & FAQ accordion, rapikan kontras tombol CTA utama pada layar HP & Desktop.
- Frontend: Tambahkan validasi form real-time pada modul Kalkulator Custom Order & Produksi RestoPOS & KDS, badge promo interaktif, dan sinkronisasi tombol WhatsApp dengan pesan pre-filled.
- Backend: Simpan pembaruan konfigurasi ke POST /api/sites (public.sites), catat transaksi berkode INV- ke POST /api/orders (public.business_orders), dan sinkronkan AGENTS.md/PRD.md.

Permintaan Asli Klien: buatkan di bagian Keranjang Pesanan ini terlihat full dan tidak terpotong untuk hasil menu yang dimasukan ke keranjang | buatkan ketika tombol Cetak Struk diklik maka struk akan langsung terunduh di perangkat yang sedang membuka atau mengakses website nya, misal nya laptop maka langsung ke unduh di file manajer, dan bisa dilihat hasil struk nya tersebut

Lampiran Visual Referensi: Screenshot 2026-12-30 005131.png (500 KB)" → Banner promo diskon 20%; Section Tentang Kami & FAQ accordion; Tombol Pesan & Konsultasi via WA; Perbaikan tampilan keranjang pesanan penuh tanpa terpotong & Unduh Struk file manager
2. **[00.50]** "pisahkan bagian Daftar Menu dan Keranjang Pesanan" → Pisahkan Daftar Menu dan Keranjang Pesanan dengan tab/view terpisah; Perbarui grid POS menjadi full-width dan modal/view keranjang terpisah
3. **[00.48]** "buatkan di bagian Keranjang Pesanan letaknya di bawah Daftar Menu" → Menyesuaikan tata letak POS menjadi 1 kolom vertikal agar Keranjang Pesanan berada di bawah Daftar Menu
4. **[00.47]** "Perbaiki komponen Keranjang Pesanan pada section POS. Ubah container daftar menu menjadi max-height 192px dengan overflow-y-auto agar item tidak terpotong, rapikan padding, dan pastikan tombol Selesai & Cetak Struk tetap melekat di bawah.

Rencana Teknis 3 Lapis:
- UI/UX: Ubah container list item keranjang menjadi flex-1 dengan kelas 'max-h-48 overflow-y-auto pr-1'. Letakkan elemen pembayaran tunai dan tombol 'Selesai & Cetak Struk' di dalam sticky footer agar selalu terlihat di bawah.
- Frontend: Perbarui komponen React CartDrawer/CartSection agar list item menggunakan state array dinamis dengan custom scrollbar halus bernuansa matcha (#2E7D32).
- Backend: Pastikan payload POST /api/orders dan public.business_orders dengan kode ORD- memvalidasi array items tanpa mengubah struktur skema database PostgreSQL.

Permintaan Asli Klien: buatkan di bagian Keranjang Pesanan ini terlihat full dan tidak terpotong untuk hasil menu yang dimasukan ke keranjang

Lampiran Visual Referensi: Screenshot 2026-12-30 004542.png (66 KB)" → Optimasi Container Keranjang POS; Penyesuaian max-h-48 overflow-y-auto; Sticky Footer Tombol Selesai & Cetak Struk
5. **[00.45]** "buatkan di setiap menu ada tombol Tambah yang langsung masuk ke keranjang, bukan cukup di klik menu nya kemudian masuk ke keranjang" → Menambahkan tombol Tambah pada kartu menu agar item langsung masuk ke keranjang saat diklik; Mencegah event bubbling ganda pada kartu menu
6. **[00.44]** "perbagus tampilan di halaman Kasir POS dan di bagian Keranjang Pesanan buatkan full agar tidak terpotong" → Perbaikan layout Kasir POS & perluasan area Keranjang Pesanan full tinggi layar; Optimalisasi tampilan responsif dan pembaruan fungsi render cart

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **clean corporate**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor Meja (`tablenumber`, `select`, wajib), Metode Pembayaran (`paymentmethod`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
