# PRD.md — Spesifikasi Hasil Akhir Produk (RestoPOS & KDS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | RestoPOS & KDS |
| **Kategori Industri** | Sistem Kasir & Dapur Restoran |
| **Tagline** | Sinkronisasi Sempurna Kasir dan Dapur untuk Restoran Modern |
| **Slug URL** | `restopos-kds` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 16 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 01.56.21 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web Single Page **RestoPOS & KDS** (Kasir Restoran, Dapur KDS, dan Rekap Finansial) dalam 1 file HTML5 menggunakan Tailwind CSS CDN, Lucide Icons CDN, dan Vanilla JavaScript. Tulis kode yang ringkas, rapi, dan tanpa komentar panjang agar tuntas hingga `</script></body></html>`.

### Desain & Navigasi
- Gaya SaaS modern dan bersih dengan font `Plus Jakarta Sans`, warna utama emerald (`#059669`), serta latar slate terang (`#F8FAFC`).
- Header sticky berisi logo **RestoPOS & KDS**, 3 tab navigasi (**Kasir POS**, **Dapur KDS** dengan badge jumlah invoice aktif, dan **Rekap Finansial**), serta jam digital real-time.
- Responsif penuh untuk layar desktop kasir maupun smartphone.

### 1. Modul Kasir POS (FOH)
- Layout 2 kolom: katalog menu di kiri, keranjang sticky di kanan.
- Tampilkan 10 menu dalam kategori `Makanan`, `Minuman`, dan `Paket`: Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral, Paket Lele + Es Teh, dan Paket Ayam + Es Jeruk.
- Sediakan pencarian real-time dan filter kategori (**Semua**, **Makanan**, **Minuman**, **Paket**).
- Keranjang mendukung multi-menu, kontrol qty (`-`/`+`), hapus item, catatan singkat per item, tombol **Reset**, serta perhitungan otomatis **Subtotal**, **Pajak Resto (10%)**, dan **Total Bayar**.
- Sediakan pilihan **Nomor Meja** (Meja 01–12 / Takeaway) dan metode bayar (**Tunai**, **Transfer**, **QRIS**).
- Khusus **Tunai**, tampilkan tombol nominal cepat (**Uang Pas**, **10rb**, **20rb**, **50rb**, **100rb**), input nominal manual, dan perhitungan **kembalian otomatis**.
- Saat **Selesai & Cetak Struk** diklik, buat nomor invoice unik (`INV-XXXX`), tampilkan modal **preview struk thermal 58mm/80mm** dengan tombol `window.print()`, lalu otomatis masukkan transaksi ke **Dapur KDS** dan **Rekap Finansial**.

### 2. Modul Dapur KDS (Batch Cooking)
- **Rekap Produksi Massal Otomatis:** jumlahkan otomatis seluruh item dari semua invoice berstatus `Antre` dan `Dimasak` (contoh: *"Lele Goreng Kriuk: 17 porsi perlu dimasak"*).
- **Antrean Per Invoice/Meja:** tampilkan kartu tiap invoice berisi nomor meja, waktu masuk, daftar menu beserta catatan, dan tombol ubah status (**Antre → Dimasak → Siap Antar → Selesai**). Saat status berubah menjadi `Siap Antar` atau `Selesai`, angka pada Rekap Produksi otomatis berkurang.
- Sertakan 3 invoice contoh awal berstatus `Antre` atau `Dimasak` agar fitur agregasi langsung terlihat saat halaman dibuka.

### 3. Modul Rekap Finansial
- Kartu ringkasan otomatis: **Total Omzet**, **Total Transaksi**, dan **Menu Terlaris**.
- Rincian pemasukan berdasarkan metode pembayaran (**Tunai**, **Transfer**, **QRIS**).
- Tabel riwayat invoice lengkap yang responsif (`overflow-x-auto`).

### Aturan Teknis Wajib
- Tulis HTML, CSS, dan JS secara efisien tanpa komentar panjang atau baris kosong berlebih.
- Deklarasikan seluruh fungsi secara global (`window.*`): `switchTab`, `renderMenu`, `filterCategory`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `calculateChange`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, dan `renderFinancials`.
- Jalankan inisialisasi (`renderMenu()`, `renderKDS()`, `renderFinancials()`, `updateClock()`, `lucide.createIcons()`) langsung di akhir `<script>` dan tutup dengan `</script></body></html>`.
- **Masalah / Tantangan yang Diselesaikan:** Restoran sering mengalami kesulitan dalam sinkronisasi pesanan antara kasir (FOH) dan dapur (BOH), menyebabkan antrean lama dan kesalahan pencatatan.
- **Target Pasar Utama:** Pemilik restoran, kafe, rumah makan, dan kasir profesional yang membutuhkan sistem POS dan KDS terintegrasi.
- **Tujuan & Konversi Utama:** Kasir POS multi-kategori, Dapur KDS rekap produksi massal, cetak struk thermal, dan rekap finansial otomatis.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Efisien
- **Hero Badge:** Solusi Restoran All-in-One
- **Hero Headline:** Sinkronisasi Kasir FOH dan Dapur KDS Tanpa Hambatan
- **Hero Subheadline:** Kelola pesanan dari meja hingga dapur secara real-time dengan rekap finansial otomatis dan cetak struk instan.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Buka Kasir POS` → `https://wa.me/6281234567890?text=Halo%20RestoPOS%20%26%20KDS%2C%20saya%20tertarik%20dengan%20kasir%20pos%20multi-kategori%2C%20dapur%20kds%20rekap%20produksi%20massal%2C%20cetak%20struk%20thermal%2C%20dan%20rekap%20finansial%20otomatis.%20Boleh%20minta%20informasi%20lengkapnya%3F`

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
| 1 | **Lele Goreng Kriuk** | Makanan | Rp 22.000 / porsi | Tersedia |
| 2 | **Ayam Bakar Madu** | Makanan | Rp 30.000 / porsi | Tersedia |
| 3 | **Es Teh Manis Jumbo** | Minuman | Rp 5.000 / gelas | Tersedia |
| 4 | **Paket Lele + Es Teh** | Paket | Rp 25.000 / paket | Tersedia |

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
1. **Kasir POS multi-kategori** (Prioritas Utama) — Dirancang khusus di RestoPOS & KDS untuk mendukung kasir pos multi-kategori secara cepat, rapi, dan nyaman bagi pemilik restoran.
2. **Dapur KDS rekap produksi massal** (Siap Pakai) — Dirancang khusus di RestoPOS & KDS untuk mendukung dapur kds rekap produksi massal secara cepat, rapi, dan nyaman bagi pemilik restoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[01.56]** "Fokus Revisi (Layout PDF Grid Simetris dengan Header Terpusat):
- Ubah template cetak PDF struk RestoPOS & KDS menjadi layout CSS Grid simetris yang posisinya di tengah (center).
- Pastikan rincian item pesanan menggunakan perataan justify/rata kanan-kiri dengan garis pemisah putus-putus.
- Perbarui integrasi API backend pada /api/orders agar mencetak format PDF grid ini dengan sempurna.
- UI/UX: Menerapkan CSS Grid dengan alignment center untuk header/footer dan space-between untuk baris item harga,…
- Frontend: Mengganti styling render PDF dengan template CSS Grid interaktif dan validasi pratinjau cetak langsung di layar…
- Backend: Sinkronisasi parameter cetak pada /api/payment-proofs dan /api/orders untuk memastikan log transaksi…
Lampiran visual: TerasTech _ AI Landing Page…" → Implementasi layout CSS Grid simetris terpusat pada template cetak PDF struk & KDS; Sinkronisasi parameter cetak pada /api/orders dan pratinjau canvas PDF
2. **[01.55]** "Fokus Revisi (Layout PDF Centered dengan Flexbox & Margin Otomatis):
- Perbarui generator PDF struk pada sistem RestoPOS & KDS untuk membuat hasil cetak PDF tampil tepat di tengah halaman (centered)…
- Terapkan container flexbox pada struktur HTML cetak, ukuran font item yang proporsional, serta pastikan endpoint POST /api/orders…
- UI/UX: Gunakan layout container terpusat (margin: 0 auto) dengan lebar kanvas PDF disesuaikan ukuran thermal…
- Frontend: Update komponen generate PDF React/Vue untuk menerapkan wrapper cetak CSS @media print dengan properti flexbox…
- Backend: Perbarui payload data cetak pada endpoint /api/orders dan pastikan record public.business_orders dengan…
- Lampiran visual: TerasTech _ AI Landing Page Generator.pdf (44 KB)" → Optimasi layout PDF/cetak thermal berpusat (centered) dengan flexbox wrapper dan margin otomatis; Penyempurnaan endpoint POST /api/orders dan payload business_orders
3. **[01.51]** "Fokus Revisi (Format Struk Thermal 80mm Lebar & Kolom Grid Rapi):
- Ubah layout cetak struk menjadi format thermal 80mm (kontainer 576px).
- Gunakan CSS Grid dengan struktur kolom kiri untuk nama item (max-width 70%) dan kolom kanan untuk harga (auto), perbesar margin…
- UI/UX: Memperlebar kontainer cetak ke 576px (thermal 80mm), membuat struktur 2 kolom terpisah antara deskripsi item…
- Frontend: Menggunakan CSS Grid dengan template '1fr auto' pada baris item pesanan dan subtotal, serta menyematkan…
- Backend: Menambahkan opsi konfigurasi printer_width ('58mm' | '80mm') di tabel PostgreSQL site settings dan…
- Lampiran visual: struk-ORD-999812.png (42 KB)" → Ubah kontainer struk thermal menjadi 80mm (576px); Tambahkan CSS Grid '1fr auto' untuk tata letak nama item dan harga yang rapi; Perbarui modal dan cetak kanvas sesuai spesifikasi thermal 80mm
4. **[01.50]** "Fokus Revisi (Perbaikan Layout Thermal 58mm Standard & Auto-Wrap):
- Update template struk cetak POS untuk thermal 58mm.
- Ubah CSS print preview dan @media print agar lebar kontainer tepat 384px, padding kiri-kanan 4mm, aktifkan text-wrap otomatis…
- UI/UX: Menyesuaikan lebar kontainer cetak ke 384px (thermal 58mm), padding 4mm, serta mengubah hierarki font nama menu…
- Frontend: Menambahkan CSS @media print dengan properti @page { size: 58mm auto; margin: 0; } dan flexbox wrapping pada…
- Backend: Memperbarui template payload JSON di public.business_orders dengan menyertakan parameter ukuran kertas…
- Lampiran visual: struk-ORD-999812.png (42 KB)" → Optimasi template thermal 58mm dengan kontainer persis 384px, padding 4mm, auto-wrap nama menu/catatan, serta update payload public.business_orders
5. **[01.46]** "Perbaiki hanya modal **Struk Transaksi Sukses** dan fungsi cetak di `<script>` (jangan ubah bagian katalog menu & KDS):
1. Pastikan di bagian bawah modal struk **hanya ada 2 tombol**: **Cetak Struk** dan **Tutup**.
2. Ubah fungsi tombol **Cetak Struk** agar menggunakan **HTML5 `<canvas>`** (tanpa library eksternal) untuk:
   - Menggambar ulang seluruh isi struk saat ini (nama toko, alamat, No. Transaksi, waktu, meja, kasir, daftar item + qty + harga, subtotal, pajak, TOTAL, metode bayar, dan footer) menjadi gambar `.png` yang tajam dan rapi.
   - Otomatis **mengunduh file gambar tersebut** (`struk-${orderId}.png`) ke folder Downloads / File Manager laptop maupun HP.
   - Sekaligus memicu `window.print()` jika browser mengizinkannya." → Menyederhanakan tombol modal struk menjadi 2 (Cetak Struk & Tutup); Menambahkan fungsi Cetak Struk berbasis HTML5 canvas untuk export PNG otomatis dan window.print
6. **[01.30]** "Fokus Revisi (Minimalist Receipt Modal (Cetak & Tutup Saja)):
- Revisi komponen modal sukses checkout pada RestoPOS & KDS: hapus seluruh tombol navigasi dan sisakan persis dua tombol aksi di…
- Tombol "Cetak Struk" harus memicu fungsi JavaScript window.print() dengan layout cetak kertas thermal yang bersih seperti…
- UI/UX: Ubah modal sukses transaksi ber-palet matcha (`bg-emerald-50`, border `border-emerald-200`). Hilangkan tombol…
- Frontend: Buat komponen React `ReceiptModal.tsx` yang menerima state pesanan dari keranjang. Tambahkan event handler…
- Backend: Simpan data transaksi ke tabel PostgreSQL `public.business_orders` menggunakan format kode unik…
- Lampiran visual: Screenshot 2026-12-30 012255.png (102 KB)" → Minimalist Receipt Modal matcha styling (bg-emerald-50, border-emerald-200); Removed extra nav buttons from receipt modal leaving exactly two buttons: Cetak Struk and Tutup; Clean thermal layout printing & PostgreSQL business_orders persistence hook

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
