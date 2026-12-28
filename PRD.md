# PRD.md — Spesifikasi Hasil Akhir Produk (Kopi Senja)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Kopi Senja |
| **Kategori Industri** | Kafe & Kopi Artisanal |
| **Tagline** | Seduhan Kopi & Matcha Terbaik Tanpa Perlu Antre |
| **Slug URL** | `kopi-senja` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 3 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 14.49.48 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp
- **Masalah / Tantangan yang Diselesaikan:** Menjangkau pelanggan lokal lebih luas secara online serta memudahkan pemesanan menu minuman dan makanan tanpa harus mengantre panjang di kasir kafe.
- **Target Pasar Utama:** Anak muda, pekerja kantoran, dan mahasiswa pencinta kopi serta matcha yang menyukai tempat nongkrong estetik dan praktis memesan via digital.
- **Tujuan & Konversi Utama:** Katalog menu interaktif (kopi dan matcha), fitur keranjang belanja, dan tombol checkout pesanan langsung ke WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Santai, estetik, hangat, dan ramah anak muda
- **Hero Badge:** Seduhan Terbaik • Pesan Tanpa Antre
- **Hero Headline:** Nikmati Kopi dan Matcha Favoritmu Tanpa Ribet Mengantre di Kasir
- **Hero Subheadline:** Pesan menu Kopi Senja secara online langsung lewat WhatsApp dengan modal pop-up keranjang di tengah, siap ambil atau nikmati di tempat.
- **Metrik Social Proof:** **15+** (Varian Menu Kopi & Matcha) • **100%** (Biji Kopi Pilihan Lokal) • **10 mnt** (Estimasi Siap Saji)
- **CTA WhatsApp Aktif:** `Hubungi via WhatsApp` → `https://wa.me/6282179783208?text=Halo%20Kak%2C%20saya%20mau%20pesan%20menu%20Kopi%20Senja%20berikut%3A%0A%0A%5BSebutkan%20Nama%20Menu%20%26%20Jumlah%5D%0A%0AMetode%3A%20%5BAmbil%20di%20Tempat%20%2F%20Dine-in%5D%0ACatatan%3A%20...`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Katalog Menu & Keranjang Pop-Up
- **Deskripsi Modul:** Pilih menu favoritmu, masukkan ke keranjang modal pop-up di tengah layar, dan kirim pesanan langsung ke WhatsApp barista kami di 082179783208.
- **Slot Jam Operasional:** `08:00 - 22:00 WIB (Setiap Hari)`

### Langkah Alur Transaksi End-to-End
1. Jelajahi kategori Kopi, Matcha, atau Makanan Pendamping
2. Klik tombol 'Tambah ke Keranjang' untuk membuka modal pop-up di tengah layar
3. Periksa daftar pesanan di keranjang pop-up tengah
4. Klik 'Checkout WhatsApp' untuk mengirim pesanan secara instan ke nomor 082179783208

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Es Kopi Susu Senja** | Kopi Susu | Rp 22.000 / cup | Ready Stock |
| 2 | **Uji Matcha Latte** | Matcha Series | Rp 28.000 / cup | Ready Stock |
| 3 | **Americano Senja** | Coffee Black | Rp 18.000 / cup | Ready Stock |
| 4 | **Croissant Butter Classic** | Pastry & Bakery | Rp 20.000 / pcs | Freshly Baked |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang Kopi Senja)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Matcha Premium Authentic** (Rasa Khas) — Diracik dari bubuk matcha Jepang pilihan yang pekat, harum, dan berpadu sempurna dengan susu segar.
2. **Checkout Cepat ke WhatsApp** (Tanpa Antre) — Pilih menu, masukkan ke keranjang modal pop-up di tengah, dan langsung kirim pesanan ke barista kami.
3. **Suasana Hangat & Estetik** (Cozy Spot) — Interior bernuansa earth tone yang nyaman untuk nugas, meeting santai, atau sekadar me-time.
4. **Ready on Arrival** (Hemat Waktu) — Pesan dalam perjalanan, sesampainya di kafe minuman segar siap disajikan untukmu.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[14.49]** "buatkan untuk halaman keranjang berbentuk modal pop up yang muncul di tengah bukan di samping sebelah kanan, dan ubah nomor whatsaap jadi 082179783208, rubah semuanya yanga bersangkutan dengan whatsapp" → Subheadline Hero diperbarui; Daftar Keunggulan / Fitur diperbarui (4 item); Testimoni pelanggan diperbarui (2 ulasan)
2. **[14.49]** "buatkan untuk halaman keranjang berbentuk modal pop up yang muncul di tengah, dan ubah nomor whatsaap jadi 082179783208, rubah semuanya yanga bersangkutan dengan whatsapp" → Daftar pertanyaan FAQ diperbarui; Daftar Keunggulan / Fitur diperbarui (4 item); Testimoni pelanggan diperbarui (2 ulasan)
3. **[14.48]** "buatkan untuk halaman keranjang berbentuk modal pop up yang muncul di tengah, dan ubah nomor whatsaap jadi 082179783208, rubah semuanya yanga bersangkutan dengan whatsapp" → Tombol CTA: "Pesan Menu via WhatsApp" → "Hubungi via WhatsApp"; Nomor WhatsApp: 6281234567890 → 6282179783208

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
