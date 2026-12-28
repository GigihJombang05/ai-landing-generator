# PRD.md — Spesifikasi Hasil Akhir Produk (Kopi Senja)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Kopi Senja |
| **Kategori Industri** | F&B & Kopi Artisanal |
| **Tagline** | Seduhan Terbaik untuk Hari yang Lebih Hidup |
| **Slug URL** | `kopi-senja` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 11.37.22 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp
- **Masalah / Tantangan yang Diselesaikan:** Menurunnya efisiensi pencatatan pesanan manual saat jam sibuk dan pelanggan kesulitan melihat menu terbaru beserta ketersediaannya secara real-time.
- **Target Pasar Utama:** Anak muda urban, pekerja kantoran, mahasiswa, dan penikmat kopi yang mencari tempat nongkrong atau memesan minuman praktis secara online.
- **Tujuan & Konversi Utama:** Katalog menu interaktif (kopi dan matcha), sistem keranjang belanja online, dan fitur checkout pesanan langsung ke WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, santai, ramah, dan menggugah selera
- **Hero Badge:** Buka Setiap Hari • Pesan Cepat via WhatsApp
- **Hero Headline:** Nikmati Secangkir Kopi Senja Terbaik Kapan Saja
- **Hero Subheadline:** Pesan menu kopi artisanal, matcha premium, dan hidangan favorit langsung dari genggaman Anda tanpa antre.
- **Metrik Social Proof:** **15+** (Varian Kopi & Matcha) • **100%** (Biji Kopi Pilihan Lokal) • **< 10 Min** (Estimasi Siap Ambil/Kirim)
- **CTA WhatsApp Aktif:** `Pesan Menu Sekarang` → `https://wa.me/6281234567890?text=Halo%20Kak%2C%20saya%20mau%20pesan%20menu%20Kopi%20Senja%20berikut%3A%0A%0A%5BSebutkan%20pesanan%20%2F%20masukkan%20dari%20keranjang%5D%0A%0AMohon%20info%20ketersediaan%20dan%20total%20pembayarannya%20ya.%20Terima%20kasih!`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Katalog Menu & Keranjang Belanja Online
- **Deskripsi Modul:** Pilih menu favoritmu, atur jumlahnya, dan kirim pesanan langsung ke WhatsApp kami.
- **Slot Jam Operasional:** `08:00 - 22:00 WIB`

### Langkah Alur Transaksi End-to-End
1. Pilih kategori menu kopi atau matcha favoritmu
2. Masukkan menu ke keranjang belanja online
3. Periksa kembali pesanan dan tambahkan catatan khusus (misal: less sugar)
4. Klik tombol checkout untuk mengirim pesanan otomatis ke WhatsApp barista

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Es Kopi Senja Signature** | Kopi Susu | Rp 24.000 / cup | Stok Tersedia |
| 2 | **Uji Matcha Latte** | Matcha Series | Rp 28.000 / cup | Stok Tersedia |
| 3 | **Americano Hot/Ice** | Coffee | Rp 20.000 / cup | Stok Tersedia |
| 4 | **Creamy Regal Croissant** | Pastry & Snack | Rp 22.000 / pcs | Fresh From Oven |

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
1. **Matcha & Kopi Premium** (Rasa Otentik) — Menggunakan bubuk matcha asli Jepang dan biji kopi pilihan nusantara berkualitas tinggi.
2. **Pesan Online & Ambil** (Bebas Antre) — Pesan lewat web, tentukan waktu ambil, pesanan langsung siap tanpa perlu menunggu lama.
3. **Suasana Co-Working & Cozy** (Nyaman & Tenang) — Tempat nongkrong yang nyaman dilengkapi Wi-Fi cepat dan colokan di setiap sudut.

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
