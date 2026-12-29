# PRD.md — Spesifikasi Hasil Akhir Produk (RestoPOS KDS Pro)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | RestoPOS KDS Pro |
| **Kategori Industri** | Sistem POS & Manajemen Dapur |
| **Tagline** | Revolusi Operasional Restoran: Kasir Cepat, Dapur Terkoordinasi, Keuangan Presisi. |
| **Slug URL** | `restopos-kds-pro` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 3 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 22.50.35 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds-pro |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds-pro&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi **POS (Point of Sale) / Kasir Restoran** yang terintegrasi dengan **Manajemen Dapur (Kitchen Display System / KDS)** dan **Rekap Finansial**.

### 1. Alur Pemesanan & Kasir (Front of House):
- Customer datang dan memesan banyak menu sekaligus (keranjang pesanan dinamis dengan jumlah/qty dan catatan per item).
- Setelah memilih menu, kasir memilih **nomor meja** tujuan.
- Pilih **metode pembayaran**:
  - **Tunai (Cash)**: sediakan tombol nominal cepat (**Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000**) plus input nominal manual dan perhitungan **kembalian otomatis**.
  - **Transfer Bank**.
  - **QRIS**.
- Saat tombol **Selesai / Checkout** ditekan:
  - Otomatis memicu tampilan **struk siap cetak untuk printer thermal** (58mm/80mm).
  - Pesanan langsung tersimpan sebagai **invoice unik** dan otomatis terkirim ke **Dashboard Dapur**.

### 2. Dashboard Dapur & Rekap Produksi Massal (KDS):
- Dapur menerima daftar seluruh invoice aktif (misalnya 10 invoice berbeda dengan jumlah pesanan lele masing-masing: 3, 7, 6, 1, dst.).
- Sediakan fitur **Rekap Produksi Otomatis (Batch Summary)**: sistem menjumlahkan otomatis total bahan/menu yang harus dimasak sekaligus dari seluruh invoice yang sedang antre (contoh: total berapa ekor lele yang harus digoreng, total berapa gelas es teh yang harus dibuat, dll.).
- Tujuannya agar proses produksi dapur jauh lebih cepat dan efisien (masak sekali untuk banyak pesanan), lalu setelah matang kasir/waiter tinggal **memisahkan kembali sesuai masing-masing invoice** untuk diantar ke **nomor meja** yang tepat.
- Sertakan tombol status per invoice (Antre → Dimasak → Siap Antar → Selesai).

### 3. Rekap Finansial:
- Ringkasan omzet harian/bulanan otomatis.
- Pemisahan total pemasukan berdasarkan metode pembayaran (**Tunai, Transfer, QRIS**).
- Riwayat invoice lengkap beserta jumlah menu terjual dan menu paling laris.
- **Masalah / Tantangan yang Diselesaikan:** Restoran sering mengalami antrean panjang, kesalahan pencatatan menu, dan ketidakefisienan di dapur akibat resep massal yang tidak terkoordinasi dengan baik.
- **Target Pasar Utama:** Pemilik restoran, kafe, rumah makan, dan bisnis F&B yang membutuhkan sistem kasir modern terintegrasi dapur.
- **Tujuan & Konversi Utama:** Kasir POS dengan keranjang dinamis, manajemen meja, kalkulasi kembalian otomatis, Kitchen Display System (KDS) dengan rekap produksi massal, dan rekap finansial harian/bulanan.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, efisien, modern, dan terstruktur
- **Hero Badge:** Solusi Restoran All-in-One
- **Hero Headline:** Sistem Kasir Modern dan Kitchen Display Terintegrasi Sempurna
- **Hero Subheadline:** Atasi antrean panjang dan kesalahan dapur dengan POS dinamis, KDS rekap massal otomatis, serta laporan finansial real-time.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Coba Sistem POS Sekarang` → `https://wa.me/6281234567890?text=Halo%20RestoPOS%20KDS%20Pro%2C%20saya%20tertarik%20dengan%20kasir%20pos%20dengan%20keranjang%20dinamis%2C%20manajemen%20meja%2C%20kalkulasi%20kembalian%20otomatis%2C%20kitchen%20display%20system%20(kds)%20dengan%20rekap%20produksi%20massal%2C%20dan%20rekap%20finansial%20harian%2Fbulanan.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Jadwalkan Survei Lokasi & Cek Tipe Unit
- **Deskripsi Modul:** Pilih tipe unit di RestoPOS KDS Pro dan atur jadwal kunjungan langsung bersama konsultan resmi kami.
- **Slot Jam Operasional:** `09:00`, `11:00`, `13:30`, `15:00`, `16:30`

### Langkah Alur Transaksi End-to-End
1. Pilih Tipe Unit / Cluster
2. Pilih Tanggal & Jam Survei
3. Isi Nama & Nomor WhatsApp
4. Terima Konfirmasi Jadwal Survei

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Paket POS Kasir Front-End** | Software POS | Rp 250.000 / bulan | Tersedia |
| 2 | **Kitchen Display System (KDS)** | Manajemen Dapur | Rp 200.000 / bulan | Tersedia |
| 3 | **Modul Rekap Finansial** | Keuangan | Rp 150.000 / bulan | Tersedia |
| 4 | **Bundle Enterprise POS + KDS** | Paket Lengkap | Rp 500.000 / bulan | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang RestoPOS KDS Pro)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kasir POS dengan keranjang dinamis** (Prioritas Utama) — Dirancang khusus di RestoPOS KDS Pro untuk mendukung kasir pos dengan keranjang dinamis secara cepat, rapi, dan nyaman bagi pemilik restoran.
2. **Manajemen meja** (Siap Pakai) — Dirancang khusus di RestoPOS KDS Pro untuk mendukung manajemen meja secara cepat, rapi, dan nyaman bagi pemilik restoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[22.50]** "kembalikan semula" → Mengembalikan kode HTML ke versi lengkap sebelumnya yang terpotong; Memperbaiki penutupan tag HTML dan integrasi fungsi backend; Menjaga seluruh fitur POS, KDS, dan Rekap Finansial tetap hidup
2. **[22.49]** "Terjadi error di Console browser:
`Uncaught ReferenceError: clearCart is not defined at HTMLButtonElement.onclick`

Selain itu, area daftar menu layanan di bawah kotak pencarian & filter (Semua, Makanan, Minuman, Paket) juga masih kosong.

Tolong perbaiki `customHtml` ini secara menyeluruh:
1. Pastikan SELURUH script JavaScript lengkap dan tertutup rapat sampai `</script></body></html>` (jangan terpotong).
2. Definisikan seluruh fungsi yang dipanggil oleh atribut `onclick`/`oninput`/`onchange` di scope global (`window`), minimal:
   - `window.clearCart()` (untuk tombol Reset keranjang)
   - `window.renderMenu(filter, keyword)` (langsung dipanggil saat halaman dimuat)
   - `window.addToCart(id)` dan `window.updateQty(id, delta)`
   - `window.setQuickCash(amount)` (Uang Pas, 10rb, 20rb, 50rb, 100rb)
   - `window.checkoutOrder()` (cetak thermal + kirim invoice ke Dashboard Dapur/KDS & Rekap Finansial)
3. Isi array `menuItems` minimal 8-12 menu restoran lengkap (Lele Goreng Kriuk, Ayam Bakar, Nasi Goreng, Tahu/Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk, Kopi Susu, Paket Lele + Es Teh, dll.) lengkap dengan harga dan kategori.
4. Panggil `renderMenu('Semua', '')` di bagian akhir script agar daftar menu langsung muncul saat iframe terbuka." → Memperbaiki fungsi global clearCart, renderMenu, addToCart, updateQty, setQuickCash, dan checkoutOrder; Mengisi 12 menu restoran lengkap dengan kategori; Menjamin script tertutup rapat tanpa error console
3. **[22.47]** "Area daftar menu layanan di bawah kotak pencarian dan filter kategori (Semua, Makanan, Minuman, Paket) saat ini masih kosong/tidak tampil.

Tolong perbaiki dengan langkah berikut:
1. Pastikan terdapat data array menu restoran lengkap (minimal 8-12 item) yang mencakup kategori Makanan (contoh: Lele Goreng Krispi, Ayam Bakar, Nasi Goreng, Tahu/Tempe Goreng), Minuman (contoh: Es Teh Manis, Es Jeruk, Kopi Susu), dan Paket (contoh: Paket Lele + Es Teh).
2. Pastikan fungsi `renderMenu()` langsung dipanggil saat halaman selesai dimuat (gunakan pengecekan `if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();`) agar kartu-kartu menu langsung muncul di dalam iframe.
3. Pastikan setiap kartu menu menampilkan foto/ikon, nama menu, kategori, harga Rupiah, dan tombol **+ Tambah** yang terhubung langsung ke panel **Keranjang Pesanan** di sebelah kanan.
4. Pastikan kotak pencarian dan tombol filter kategori (**Semua, Makanan, Minuman, Paket**) langsung memfilter daftar menu tersebut secara real-time tanpa error JavaScript." → Gagal merevisi customHtml via gemini-3.5-flash-lite: Kuota / rate limit Gemini API terlampaui (Gemini API (gemini-3.8-flash) HTTP 429 — You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. 
* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-3.8-flash, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits.
Please retry in 16h12m13.610055677s.). Tunggu sebentar atau ganti API Key.. Silakan coba kirim ulang.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **clean corporate**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor Meja (`table_number`, `text`, wajib), Metode Pembayaran (`payment_method`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
