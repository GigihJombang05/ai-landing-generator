# PRD.md — Spesifikasi Hasil Akhir Produk (DapurPOS Pro)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | DapurPOS Pro |
| **Kategori Industri** | SaaS & Teknologi POS F&B |
| **Tagline** | Revolusi Operasional F&B: Kasir Cepat, Dapur Sigap, Bisnis Melesat |
| **Slug URL** | `dapurpos-pro` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 13.17.02 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapurpos-pro |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapurpos-pro&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web POS dan Kitchen Display System (KDS) responsif dengan fitur: 1. Halaman Kasir (POS): Pemilihan menu makanan/minuman, pemilihan nomor meja interaktif, metode pembayaran (Tunai, Transfer, QRIS). Untuk metode Tunai, sediakan tombol nominal uang cepat (Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000) dan kalkulator kembalian. 2. Tombol Checkout yang otomatis memicu print struk thermal via browser/printer dan mengirim data ke Dashboard Dapur. 3. Dashboard Dapur/Produksi: Mengagregasi seluruh item dari multiple invoice (contoh: total lele, total es teh) untuk efisiensi produksi masal, lalu memisahkannya kembali per invoice saat pesanan siap disajikan ke meja.
- **Masalah / Tantangan yang Diselesaikan:** Restoran dan kafe sering mengalami lambatnya alur komunikasi antara kasir dan dapur yang menyebabkan kesalahan pesanan dan penumpukan antrean saat jam sibuk.
- **Target Pasar Utama:** Pemilik restoran, kafe, kedai kopi, dan pemilik usaha kuliner F&B yang membutuhkan sistem POS dan KDS yang efisien
- **Tujuan & Konversi Utama:** Halaman POS interaktif, pemilihan nomor meja, metode pembayaran tunai/non-tunai dengan kalkulator kembalian, print struk thermal otomatis, dan Dashboard Dapur (KDS) agregasi item untuk efisiensi produksi masal

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, efisien, modern, dan andal
- **Hero Badge:** SaaS & Teknologi POS F&B • Buka Setiap Hari
- **Hero Headline:** Revolusi Operasional F&B: Kasir Cepat, Dapur Sigap, Bisnis Melesat
- **Hero Subheadline:** Sistem POS interaktif dan KDS modern khusus kafe & restoran untuk menghilangkan antrean dan salah pesanan di jam sibuk.
- **Metrik Social Proof:** **99.9%** (Uptime Sistem) • **3 Detik** (Proses Transaksi) • **500+** (Restoran & Kafe Aktif)
- **CTA WhatsApp Aktif:** `Chat WhatsApp Admin` → `https://wa.me/6281234567890?text=Halo%20DapurPOS%20Pro%2C%20saya%20tertarik%20untuk%20konsultasi%20dan%20demo%20sistem%20POS%20%26%20KDS%20untuk%20usaha%20kafe%2Frestoran%20saya.`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Simulasi Menu & Paket POS DapurPOS Pro
- **Deskripsi Modul:** Pilih paket langganan sistem POS sesuai skala bisnis kafe atau restoran Anda.
- **Slot Jam Operasional:** `08:00 - 10:00 WIB`, `13:00 - 15:00 WIB`, `16:00 - 18:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih paket langganan POS atau modul tambahan
2. Tentukan jumlah perangkat kasir & dapur yang dibutuhkan
3. Lakukan konfirmasi pemesanan via WhatsApp
4. Akun siap aktif dan panduan instalasi langsung diberikan

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Paket Kafe & Kedai Kopi (1 Kasir + 1 KDS Dapur)** | Paket POS F&B | Rp 250.000 / bulan | Cocok untuk kedai kopi & coffee shop |
| 2 | **Paket Restoran Multi-Cabang (Unlimited Kasir & KDS)** | Paket POS F&B | Rp 650.000 / bulan | Solusi lengkap restoran besar |
| 3 | **Add-On Printer Thermal & Barcode Scanner Set** | Hardware Pendukung | Rp 1.250.000 / unit | Perangkat keras kasir andal |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang DapurPOS Pro)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kasir Super Cepat** (3x Lebih Cepat) — Antarmuka POS intuitif untuk input menu Kopi Susu Gula Aren, Rice Bowl, hingga pesanan kustom tanpa jeda.
2. **Dashboard Dapur (KDS)** (Zero Miss Order) — Layar agregasi item pesanan di dapur otomatis menyortir menu berdasarkan meja dan urutan waktu.
3. **Multi Metode Pembayaran** (100% Akurat) — Dukung tunai dengan kalkulator kembalian otomatis, QRIS, kartu debit/kredit, dan e-wallet.
4. **Cetak Struk Thermal** (Instant Print) — Integrasi mulus dengan printer bluetooth dan kabel untuk cetak struk kasir dan kitchen ticket seketika.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
