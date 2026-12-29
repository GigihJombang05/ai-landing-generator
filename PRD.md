# PRD.md — Spesifikasi Hasil Akhir Produk (RestoPOS & KDS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | RestoPOS & KDS |
| **Kategori Industri** | Sistem POS & Dapur Restoran |
| **Tagline** | Sinkronisasi Kasir dan Dapur Restoran Secara Real-Time |
| **Slug URL** | `restopos-kds` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 5 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 00.38.14 |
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
- **Masalah / Tantangan yang Diselesaikan:** Restoran sering mengalami kesulitan dalam sinkronisasi pesanan antara kasir (FOH) dan dapur (KDS) secara real-time, yang berpotensi menyebabkan kesalahan menu dan keterlambatan penyajian.
- **Target Pasar Utama:** Pemilik restoran, kafe, rumah makan, dan kasir yang membutuhkan sistem POS dan KDS yang ringkas, cepat, dan mudah dioperasikan.
- **Tujuan & Konversi Utama:** Kasir POS dengan split katalog & keranjang, KDS dapur dengan rekap produksi massal, kalkulasi pajak & kembalian otomatis, serta rekap finansial real-time.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Efisien
- **Hero Badge:** SaaS Restoran Terpadu
- **Hero Headline:** Operasional Resto Lebih Cepat Tanpa Miskomunikasi Dapur
- **Hero Subheadline:** Solusi POS modern dan Kitchen Display System terintegrasi untuk eliminasi kesalahan pesanan.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Buka Kasir POS` → `https://wa.me/6281234567890?text=Halo%20RestoPOS%20%26%20KDS%2C%20saya%20tertarik%20dengan%20kasir%20pos%20dengan%20split%20katalog%20%26%20keranjang%2C%20kds%20dapur%20dengan%20rekap%20produksi%20massal%2C%20kalkulasi%20pajak%20%26%20kembalian%20otomatis%2C%20serta%20rekap%20finansial%20real-time.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Jadwalkan Survei Lokasi & Cek Tipe Unit
- **Deskripsi Modul:** Pilih tipe unit di RestoPOS & KDS dan atur jadwal kunjungan langsung bersama konsultan resmi kami.
- **Slot Jam Operasional:** `09:00`, `11:00`, `13:30`, `15:00`, `16:30`

### Langkah Alur Transaksi End-to-End
1. Pilih Tipe Unit / Cluster
2. Pilih Tanggal & Jam Survei
3. Isi Nama & Nomor WhatsApp
4. Terima Konfirmasi Jadwal Survei

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Lele Goreng Kriuk** | Makanan | Rp 18.000 porsi | Tersedia |
| 2 | **Ayam Bakar Madu** | Makanan | Rp 25.000 porsi | Tersedia |
| 3 | **Es Teh Manis Jumbo** | Minuman | Rp 5.000 gelas | Tersedia |
| 4 | **Paket Lele + Es Teh** | Paket | Rp 21.000 paket | Tersedia |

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
1. **Kasir POS dengan split katalog & keranjang** (Prioritas Utama) — Dirancang khusus di RestoPOS & KDS untuk mendukung kasir pos dengan split katalog & keranjang secara cepat, rapi, dan nyaman bagi pemilik restoran.
2. **KDS dapur dengan rekap produksi massal** (Siap Pakai) — Dirancang khusus di RestoPOS & KDS untuk mendukung kds dapur dengan rekap produksi massal secara cepat, rapi, dan nyaman bagi pemilik restoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[00.38]** "di bagian Preview Struk Pesanan tombol Cetak tidak berfungsi, buatkan agar tombol tersebut bisa berfungsi dan hasil cetak nya langsung terunduh di semua perangkat (laptop, hp, dll), yang ketika di cetak ada loading langsung terunduh, kalau di laptop terlihat di pojok kanan atas icon unduh" → Memperbaiki fungsi Cetak struk dengan simulasi loading dan auto-download file struk berbasis Blob di semua perangkat; Menjamin fungsi global terdaftar rapi tanpa error
2. **[00.21]** "perkecil tampilan Keranjang Pesanan dan buatkan tombol Tambah di setiap menu jadi bukan mengklik menu nya lalu masuk ke keranjang tapi mengklik tombol tambah" → Perkecil keranjang pesanan dan buat tombol Tambah eksklusif pada setiap menu katalog; Hapus aksi klik kartu menu masuk keranjang langsung agar lebih presisi; Sempurnakan tata letak UI POS dengan grid responsif
3. **[00.19]** "buatkan bagian Keranjang Pesanan berada di bawah daftar menu jadi tampilan nya tidak terpotong" → Ubah struktur layout POS menjadi satu kolom vertikal di mana bagian Keranjang Pesanan berada di bawah daftar menu agar tidak terpotong
4. **[00.17]** "perbagus tampilan di setiap halaman Kasir POS, Dapur KDS, Rekap Finansial" → Redesain Tampilan Kasir POS, Dapur KDS, dan Rekap Finansial dengan estetika modern, kartu interaktif yang diperhalus, badge status dinamis, dan tipografi Plus Jakarta Sans & Inter yang elegan.
5. **[00.15]** "buatkan kosong atau belum ada pesanan atau apalah itu di halaman Dapur KDS dan Rekap Finansial apabila belum ada pesanan dan riwayat pesanan" → Ubah data awal pesanan (orders) menjadi kosong ([]) agar halaman Dapur KDS dan Rekap Finansial menampilkan state kosong (belum ada pesanan / riwayat) saat aplikasi pertama kali dimuat.; Tambahkan tampilan state kosong yang rapi, profesional, dan informatif menggunakan ikon dan teks panduan pada grid KDS, rangkuman batch produksi, tabel riwayat transaksi finansial, serta rekap metode pembayaran.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige**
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
