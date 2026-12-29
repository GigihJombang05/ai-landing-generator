# PRD.md — Spesifikasi Hasil Akhir Produk (KasirPro Resto & Kitchen)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | KasirPro Resto & Kitchen |
| **Kategori Industri** | Sistem POS Restoran & Manajemen Dapur F&B |
| **Tagline** | Sistem POS Kasir & Manajemen Dapur Terintegrasi untuk Restoran Modern |
| **Slug URL** | `kasirpro-resto-kitchen` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 14.21.12 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirpro-resto-kitchen |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirpro-resto-kitchen&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website studio kemasan custom dan percetakan kreatif bernama BentukStudio Packaging dengan tema minimalis monokrom bersih, form custom order (ukuran, material finishing, jumlah batch), estimasi biaya otomatis, FAQ, dan konfirmasi WhatsApp.

Rencana Teknis 3 Lapis:
- UI/UX: Palet minimalis monokrom bersih (mode terang), tipografi geometris tajam, layout split hero + showcase hasil cetak responsif.
- Frontend: Stepper spesifikasi kemasan (material, laminasi, jumlah batch), estimasi biaya real-time, FAQ produksi, dan form kirim brief WA.
- Backend: Persist data website ke public.sites, transaksi custom order berkode ORD- ke public.business_orders (POST /api/orders), dan sinkronisasi PRD.md.

Permintaan Asli Klien: saya ingin membuat aplikasi vos atau kasir yang metodenya adalah Customer datang kemudian dia memesan banyak menu kemudian diselamatkan banyak menu akan memilih meja Kemudian kami memilih meja dia akan memilih pembayarannya menggunakan tunai kemudian transfer atau juris yang tunai nanti membutuhkan juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10.000 Rp20.000 Rp20.000 Rp100.000 dengan adik model pembelajaran Kemudian pada saat saya pencet ee selesai atau check out maka akan masuk ke proses cetak printer thermal atau dan sekaligus masuk ke dashboard-nya saya untuk bisa itu akan mulai mengolah misalnya 10 invoice eee masing-masing voice lelenya itu ada tiga tujuh enam satu per info lebih beda-beda dan di dashboard-nya di-shot itu tidak langsung muncul otomatis untuk memisah dan mereka eee 10 itu sebenarnya butuh menggoreng lele berapa membuat SK berapa dan sebelumnya proses produksi menjadi lebih kecil karena tidak perlu memproduksi atau memproduksi Nah karena sudah per info seperti tadi eee Sehingga nantinya Setelah semua selesai maka dan saya akan memisah sesuai dengan invoice untuk diberikan ke media masing-masing seperti itu poes plus manajemen ee dapur dan juga layanan finansial rekab
- **Masalah / Tantangan yang Diselesaikan:** Restoran sering kewalahan mengelola pesanan dine-in manual yang kompleks, perhitungan kembalian kasir yang lambat, serta rekapitulasi resep dapur terpusat yang sering salah hitung bahan baku per invoice.
- **Target Pasar Utama:** Pemilik restoran, kafe, dan pemilik usaha kuliner yang membutuhkan sistem POS terintegrasi manajemen meja, cetak struk thermal otomatis, dan rekap produksi dapur berbasis invoice.
- **Tujuan & Konversi Utama:** Sistem POS kasir, pemilihan meja, kalkulator uang tunai & QRIS, cetak struk printer thermal, manajemen dapur multi-invoice, dan rekapitulasi finansial otomatis.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Minimalis Monokrom (`monochrome`) — Bersih, Editorial & Modern
  - Primary: `#111827` | Secondary: `#374151` | Accent: `#6B7280`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, efisien, cepat, dan fungsional untuk operasional kasir
- **Hero Badge:** Sistem POS Restoran & Dapur #1 di Indonesia
- **Hero Headline:** Revolusi Operasional Restoran dengan POS Kasir & Dapur Terintegrasi
- **Hero Subheadline:** Kelola meja dine-in, kalkulator pembayaran kilat, cetak struk thermal otomatis, hingga rekapitulasi rekap bahan baku dapur tanpa selisih.
- **Metrik Social Proof:** **0.2 detik** (Kecepatan Transaksi Kasir) • **100%** (Akurasi Rekap Bahan Dapur) • **500+** (Restoran & Kafe Aktif)
- **CTA WhatsApp Aktif:** `Uji Coba Sistem POS` → `https://wa.me/6281234567890?text=Halo%20KasirPro%20Resto%20%26%20Kitchen%2C%20saya%20tertarik%20untuk%20mengimplementasikan%20sistem%20POS%20dan%20Manajemen%20Dapur%20di%20restoran%20saya.%20Mohon%20info%20lebih%20lanjut.`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pilih Menu & Meja Restoran
- **Deskripsi Modul:** Simulasikan pesanan dine-in pelanggan dengan mudah dan cepat.
- **Slot Jam Operasional:** `Meja 01 (VIP)`, `Meja 02 (Indoor)`, `Meja 03 (Outdoor)`, `Meja 04 (Family)`

### Langkah Alur Transaksi End-to-End
1. Pelanggan datang dan memilih menu favorit.
2. Kasir menentukan nomor meja dine-in.
3. Pilih metode pembayaran (Tunai / QRIS) dan hitung kembalian.
4. Checkout pesanan untuk cetak struk thermal dan kirim resep ke dapur.

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Paket Special Ayam & Lele Goreng** | Makanan Utama | Rp 35.000 / porsi | Ready Stock |
| 2 | **Es Kopi Susu Gula Aren** | Minuman | Rp 18.000 / cup | Ready Stock |
| 3 | **Nasi Goreng Spesial Resto** | Makanan Utama | Rp 28.000 / porsi | Ready Stock |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang KasirPro Resto & Kitchen)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kalkulator Pembayaran Kilat** (100% Bebas Selisih Kas) — Pilih nominal uang tunai secara instan atau bayar via QRIS otomatis tanpa salah hitung kembalian.
2. **Manajemen Meja Dine-In** (Manajemen Meja Real-time) — Denah meja visual interaktif untuk memantau status meja kosong, terisi, atau menunggu pembayaran.
3. **Kitchen Display Multi-Invoice** (Efisiensi Dapur 3x Lipat) — Dapur langsung menerima rincian menu per invoice (misal: 10 pesanan sekaligus) teragregasi otomatis.
4. **Cetak Struk Thermal Otomatis** (Auto Print Langsung) — Integrasi langsung dengan printer kasir thermal untuk struk pelanggan dan tiket dapur terpisah.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.8-flash`) • Visual Tone: **clean corporate**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor Meja Dine-In (`nomor_meja`, `select`, wajib), Metode Pembayaran (`metode_pembayaran`, `select`, wajib), Catatan Tambahan untuk Dapur (`catatan_pesanan`, `textarea`)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
