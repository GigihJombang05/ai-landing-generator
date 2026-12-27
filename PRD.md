# PRD.md — Spesifikasi Hasil Akhir Produk (Kopi Senja)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Kopi Senja |
| **Kategori Industri** | F&B / Kafe & Coffee Shop |
| **Tagline** | Seduhan Terbaik untuk Hari yang Tenang |
| **Slug URL** | `kopi-senja` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 1 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 03.39.09 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp
- **Masalah / Tantangan yang Diselesaikan:** Menjangkau pelanggan lokal lebih luas secara online, memudahkan pemesanan menu kafe tanpa harus antre, serta meningkatkan penjualan produk kopi dan matcha secara digital.
- **Target Pasar Utama:** Ancaman gen Z, pekerja kantoran, mahasiswa, dan penikmat kafe yang menyukai tempat nongkrong estetik serta memesan makanan dan minuman secara praktis.
- **Tujuan & Konversi Utama:** Katalog menu interaktif, fitur keranjang belanja, integrasi checkout pesanan langsung ke WhatsApp, dan informasi lokasi kafe.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Santai, estetik, ramah Gen Z, dan hangat
- **Hero Badge:** Buka Hari Ini • Pesan Antre Tanpa Ribet
- **Hero Headline:** Seduhan Terbaik untuk Hari yang Tenang di Kopi Senja
- **Hero Subheadline:** Nikmati kopi pilihan dan matcha creamy favoritmu langsung dari genggaman. Pesan online, ambil di kafe atau nikmati di tempat tanpa antre panjang.
- **Metrik Social Proof:** **15+** (Menu Kopi & Matcha) • **100%** (Biji Kopi Lokal Pilihan) • **4.9** (Rating Kepuasan Pelanggan)
- **CTA WhatsApp Aktif:** `Pesan Menu via WhatsApp` → `https://wa.me/6282179783208?text=Halo%20Kak%2C%20saya%20mau%20pesan%20menu%20dari%20Kopi%20Senja%20nih.%20Bisa%20bantu%20proses%20pesanan%20saya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Katalog Menu Kopi Senja
- **Deskripsi Modul:** Pilih menu kesukaanmu, masukkan keranjang, dan kirim pesanan langsung via WhatsApp.
- **Slot Jam Operasional:** `08:00 - 10:00 (Morning Chill)`, `13:00 - 16:00 (Afternoon Break)`, `18:00 - 22:00 (Night Vibe)`

### Langkah Alur Transaksi End-to-End
1. Pilih kategori menu (Kopi, Matcha, Non-Kopi, atau Pastry)
2. Klik tombol tambah ke keranjang pada menu pilihan
3. Periksa daftar pesanan di keranjang belanja
4. Klik checkout untuk mengirim pesanan otomatis ke WhatsApp kafe

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kopi Susu Senja** | Kopi Signature | Rp 25.000 / cup | Ready Stock |
| 2 | **Kyoto Matcha Latte** | Matcha Series | Rp 32.000 / cup | Ready Stock |
| 3 | **Americano Aren** | Kopi Klasik | Rp 22.000 / cup | Ready Stock |
| 4 | **Croissant Butter Classic** | Pastry & Snack | Rp 20.000 / pcs | Freshly Baked |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang Kopi Senja)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 3 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Rasa Konsisten & Berkualitas** (100% Premium) — Menggunakan biji kopi pilihan nusantara dan bubuk matcha premium impor berkualitas tinggi.
2. **Pesan Tanpa Antre** (Super Praktis) — Pilih menu lewat katalog digital kami dan checkout instan langsung terhubung ke WhatsApp barista.
3. **Tempat Kerja & Nongkrong Nyaman** (Cozy & Estetik) — Dilengkapi Wi-Fi super cepat, stopkontak di setiap sudut, dan nuansa earthy yang menenangkan.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[03.39]** "rubah nomor whatsapp nya jadi nomor saya 082179783208, rubah semuanya yang bersangkutan dengan whatsapp" → Mengubah nomor WhatsApp tujuan menjadi 6282179783208 pada seluruh tombol dan integrasi pesan otomatis.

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
