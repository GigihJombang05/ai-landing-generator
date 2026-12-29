# PRD.md — Spesifikasi Hasil Akhir Produk (KasirPro Resto & KDS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | KasirPro Resto & KDS |
| **Kategori Industri** | Sistem POS Restoran & KDS |
| **Tagline** | Sinkronisasi Kasir dan Dapur Restoran Tanpa Hambatan |
| **Slug URL** | `kasirpro-resto-kds` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 2 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 23.09.09 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirpro-resto-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirpro-resto-kds&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi **POS (Point of Sale) / Kasir Restoran** yang terintegrasi dengan **Manajemen Dapur (Kitchen Display System / KDS)** dan **Rekap Finansial** dalam satu tampilan aplikasi web modern yang responsif dan siap pakai.

### 1. Modul Kasir / Front of House (FOH):
- **Daftar Menu Interaktif:** Tampilkan minimal 10 menu restoran (contoh: Lele Goreng Kriuk, Ayam Bakar, Nasi Goreng Spesial, Tahu/Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk, Kopi Susu, Paket Lele + Es Teh, dll.) lengkap dengan harga Rupiah, kategori (**Semua, Makanan, Minuman, Paket**), kotak pencarian real-time, filter kategori, dan tombol **+ Tambah**.
- **Keranjang Pesanan Dinamis:** Mendukung multi-menu sekaligus, tombol tambah/kurang jumlah (`+` / `-`), hapus item, catatan per item, tombol **Reset**, serta perhitungan subtotal, pajak resto (10%), dan total pembayaran otomatis.
- **Nomor Meja & Metode Pembayaran:**
  - Input atau pilihan **Nomor Meja** (contoh: Meja 01 s/d Meja 12).
  - Pilihan metode pembayaran: **Tunai (Cash)**, **Transfer Bank**, dan **QRIS**.
  - Khusus **Tunai (Cash)**: sediakan tombol nominal cepat (**Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000**), input nominal manual, dan perhitungan **kembalian otomatis**.
- **Checkout & Cetak Struk Thermal:** Saat tombol **Selesai / Checkout** ditekan, sistem otomatis:
  - Membuat **nomor invoice unik** (`INV-...`).
  - Menampilkan modal **preview struk printer thermal (58mm/80mm)** lengkap dengan tombol cetak (`window.print()`).
  - Memasukkan pesanan langsung ke **Dashboard Dapur (KDS)** dan **Rekap Finansial**.

### 2. Modul Dashboard Dapur & Rekap Produksi Massal (KDS):
- **Rekap Produksi Otomatis (Batch Summary):** Agregasi otomatis seluruh menu dari semua invoice yang sedang aktif/antre (misalnya dari beberapa invoice berbeda yang masing-masing memesan 3, 7, 6, dan 1 porsi Lele, sistem langsung menampilkan total: **"Lele Goreng Kriuk: 17 porsi perlu digoreng"** dan **"Es Teh Manis Jumbo: 10 gelas perlu dibuat"**).
- **Daftar Antrean Per Invoice / Meja:** Menampilkan kartu setiap invoice lengkap dengan nomor meja, rincian menu, catatan, dan tombol ubah status (**Antre → Dimasak → Siap Antar → Selesai**) agar setelah dimasak massal, pesanan mudah dipisahkan kembali sesuai meja masing-masing.
- Sediakan 2-3 data contoh invoice awal di KDS agar fitur agregasi produksi langsung terlihat bekerja saat halaman pertama kali dibuka.

### 3. Modul Rekap Finansial:
- Ringkasan **Total Omzet**, **Total Transaksi**, dan **Menu Paling Laris** yang otomatis diperbarui setiap ada transaksi checkout baru.
- Pemisahan pemasukan berdasarkan metode pembayaran (**Tunai, Transfer Bank, QRIS**).
- Tabel riwayat invoice lengkap dengan status, meja, metode bayar, dan total tagihan.

### Persyaratan Teknis Wajib:
- Buat seluruh navigasi tab (**Kasir POS**, **Dapur KDS**, **Rekap Finansial**) berfungsi penuh dalam satu halaman tanpa reload.
- Pastikan seluruh fungsi JavaScript (`renderMenu`, `addToCart`, `updateQty`, `clearCart`, `setQuickCash`, `checkoutOrder`, `updateOrderStatus`, `renderKDS`, `renderFinancials`, dll.) dideklarasikan lengkap di dalam `<script>` tanpa ada error `ReferenceError`.
- Pastikan kode HTML, CSS (Tailwind), dan JavaScript ditulis tuntas sampai `</script></body></html>` dan daftar menu langsung ter-render saat halaman dibuka.
- **Masalah / Tantangan yang Diselesaikan:** Restoran sering mengalami kesulitan sinkronisasi antara pesanan kasir dan dapur yang menyebabkan antrean lambat, salah hidangan, serta rekap keuangan harian yang berantakan.
- **Target Pasar Utama:** Pemilik restoran, kafe, rumah makan, dan kasir F&B yang membutuhkan sistem POS modern dan manajemen dapur terpadu.
- **Tujuan & Konversi Utama:** Modul kasir POS interaktif, keranjang dinamis, kalkulator kembalian otomatis, preview struk thermal, KDS agregasi produksi dapur, dan rekap finansial real-time.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Efisien
- **Hero Badge:** Solusi Restoran All-in-One
- **Hero Headline:** Optimalkan Operasional Restoran Dari Kasir Hingga Dapur
- **Hero Subheadline:** Sistem POS interaktif, KDS agregasi dapur otomatis, dan rekap finansial real-time dalam satu platform cepat.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Buka Kasir POS` → `https://wa.me/6281234567890?text=Halo%20KasirPro%20Resto%20%26%20KDS%2C%20saya%20tertarik%20dengan%20modul%20kasir%20pos%20interaktif%2C%20keranjang%20dinamis%2C%20kalkulator%20kembalian%20otomatis%2C%20preview%20struk%20thermal%2C%20kds%20agregasi%20produksi%20dapur%2C%20dan%20rekap%20finansial%20real-time.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Jadwalkan Survei Lokasi & Cek Tipe Unit
- **Deskripsi Modul:** Pilih tipe unit di KasirPro Resto & KDS dan atur jadwal kunjungan langsung bersama konsultan resmi kami.
- **Slot Jam Operasional:** `09:00`, `11:00`, `13:30`, `15:00`, `16:30`

### Langkah Alur Transaksi End-to-End
1. Pilih Tipe Unit / Cluster
2. Pilih Tanggal & Jam Survei
3. Isi Nama & Nomor WhatsApp
4. Terima Konfirmasi Jadwal Survei

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Lele Goreng Kriuk** | Makanan | Rp 18.000 / porsi | Tersedia |
| 2 | **Ayam Bakar Madu** | Makanan | Rp 25.000 / porsi | Tersedia |
| 3 | **Es Teh Manis Jumbo** | Minuman | Rp 5.000 / gelas | Tersedia |
| 4 | **Paket Lele + Es Teh** | Paket | Rp 22.000 / paket | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang KasirPro Resto & KDS)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Modul kasir POS interaktif** (Prioritas Utama) — Dirancang khusus di KasirPro Resto & KDS untuk mendukung modul kasir pos interaktif secara cepat, rapi, dan nyaman bagi pemilik restoran.
2. **Keranjang dinamis** (Siap Pakai) — Dirancang khusus di KasirPro Resto & KDS untuk mendukung keranjang dinamis secara cepat, rapi, dan nyaman bagi pemilik restoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[23.09]** "kembalikan" → Mengembalikan kode HTML penuh dengan integritas tag penutup script dan html yang utuh; Menyempurnakan sinkronisasi global function dan event handler POS & KDS
2. **[23.07]** "perbagus tampilan halaman Kasir POS, Dapur KDS, dan Rekap Finansial" → Redesain halaman Kasir POS dengan layout grid kategori modern & keranjang sticky interaktif; Peningkatan Dapur KDS dengan sistem kanban status order & kartu batch produksi warna-warni; Perapian Rekap Finansial dengan metrik card modern dan tabel riwayat transaksi responsif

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
