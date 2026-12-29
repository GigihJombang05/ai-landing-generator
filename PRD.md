# PRD.md — Spesifikasi Hasil Akhir Produk (KasirKu POS & Kitchen)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | KasirKu POS & Kitchen |
| **Kategori Industri** | Kafe & Kedai Kopi |
| **Tagline** | Sistem POS Cerdas untuk Sinkronisasi Kasir, Meja, dan Dapur Otomatis |
| **Slug URL** | `kasirku-pos-kitchen` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 14.25.39 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirku-pos-kitchen |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirku-pos-kitchen&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan saya aplikasi vos atau kasir yang metodenya adalah Customer datang kemudian dia memesan banyak menu kemudian diselamatkan banyak menu akan memilih meja Kemudian kami memilih meja dia akan memilih pembayarannya menggunakan tunai kemudian transfer atau juris yang tunai nanti membutuhkan juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10.000 Rp20.000 Rp20.000 Rp100.000 dengan adik model pembelajaran Kemudian pada saat saya pencet ee selesai atau check out maka akan masuk ke proses cetak printer thermal atau dan sekaligus masuk ke dashboard-nya saya untuk bisa itu akan mulai mengolah misalnya 10 invoice eee masing-masing voice lelenya itu ada tiga tujuh enam satu per info lebih beda-beda dan di dashboard-nya di-shot itu tidak langsung muncul otomatis untuk memisah dan mereka eee 10 itu sebenarnya butuh menggoreng lele berapa membuat SK berapa dan sebelumnya proses produksi menjadi lebih kecil karena tidak perlu memproduksi atau memproduksi Nah karena sudah per info seperti tadi eee Sehingga nantinya Setelah semua selesai maka dan saya akan memisah sesuai dengan invoice untuk diberikan ke media masing-masing seperti itu poes plus manajemen ee dapur dan juga layanan finansial rekap
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola pesanan dine-in berskala banyak dengan rincian menu spesifik, pengelolaan kasir multi-pembayaran, serta sinkronisasi otomatis ke dapur untuk optimasi produksi.
- **Target Pasar Utama:** Pemilik restoran, kafe, dan rumah makan yang membutuhkan sistem Point of Sales (POS) terintegrasi manajemen dapur dan rekap keuangan.
- **Tujuan & Konversi Utama:** Sistem POS kasir, pemilihan meja, kalkulator nominal uang tunai & QRIS/transfer, integrasi cetak printer thermal, dan dashboard manajemen produksi dapur otomatis.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, cepat, dan modern
- **Hero Badge:** Solusi POS & Manajemen Dapur #1 Kafe Modern
- **Hero Headline:** Sistem POS Cerdas untuk Sinkronisasi Kasir, Meja, dan Dapur Otomatis
- **Hero Subheadline:** Optimalkan operasional kafe Anda dari pencatatan meja, pembayaran fleksibel tunai/QRIS, hingga cetak struk thermal otomatis.
- **Metrik Social Proof:** **3 Detik** (Sinkronisasi ke Dapur) • **100%** (Akurasi Rekap Keuangan) • **500+** (Kafe & Resto Aktif)
- **CTA WhatsApp Aktif:** `Pesan Perangkat POS` → `https://wa.me/6281234567890?text=Halo%20KasirKu%20POS%20%26%20Kitchen%2C%20saya%20tertarik%20untuk%20memesan%20sistem%20POS%20dan%20konsultasi%20lebih%20lanjut.`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Pilih Menu & Meja Favorit Anda
- **Deskripsi Modul:** Nikmati kemudahan pemesanan dine-in dengan pilihan menu kopi dan makanan terbaik kami.
- **Slot Jam Operasional:** `Meja 01 - Indoor AC`, `Meja 02 - Indoor AC`, `Meja 03 - Outdoor Smoking`, `Meja 04 - VIP Room`

### Langkah Alur Transaksi End-to-End
1. Pilih menu makanan dan minuman sesuai selera
2. Tentukan nomor meja dine-in yang diinginkan
3. Pilih metode pembayaran (Tunai / QRIS / Transfer)
4. Selesaikan pesanan dan cetak struk otomatis

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kopi Susu Gula Aren Signature** | Minuman Kopi | Rp 28.000 / cup | Ready Stock |
| 2 | **Croissant Butter Klasik** | Pastry & Bakery | Rp 25.000 / pcs | Fresh Baked |
| 3 | **Nasi Goreng Spesial KasirKu** | Makanan Berat | Rp 38.000 / porsi | Fresh Cook |
| 4 | **Matcha Green Tea Latte** | Minuman Non-Kopi | Rp 32.000 / cup | Ready Stock |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang KasirKu POS & Kitchen)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 3 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Sinkronisasi Dapur Otomatis** (0 Detik Delay) — Invoice pesanan langsung terbagi per item dan meja untuk koki tanpa jeda kertas manual.
2. **Pembayaran Multi-Metode** (100% Akurat) — Mendukung tunai dengan kalkulator kembalian instan, QRIS, dan transfer bank.
3. **Manajemen Meja Dine-In** (Efisiensi 3x Lipat) — Pilih dan pantau status meja kosong atau terisi dengan visual interaktif yang intuitif.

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
  - **Field Form Dinamis:** Nomor Meja Dine-In (`nomor_meja`, `select`, wajib), Metode Pembayaran (`metode_pembayaran`, `select`, wajib), Catatan Tambahan (Opsional) (`catatan_pesanan`, `textarea`)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
