# PRD.md — Spesifikasi Hasil Akhir Produk (Kopi Senja)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Kopi Senja |
| **Kategori Industri** | F&B / Kafe / Kopi Artisanal |
| **Tagline** | Temukan Ketenangan di Setiap Seduput Kopi & Matcha Berkualitas |
| **Slug URL** | `kopi-senja` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 14.17.25 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp
- **Masalah / Tantangan yang Diselesaikan:** Pemilik kafe mengalami kesulitan dalam mengelola pesanan take-away dan reservasi meja secara digital, sehingga sering terjadi kesalahan pencatatan pesanan manual saat jam sibuk.
- **Target Pasar Utama:** Anak muda, pekerja kantoran, mahasiswa, dan komunitas penikmat kopi serta matcha di perkotaan yang menyukai suasana nongkrong cozy.
- **Tujuan & Konversi Utama:** Katalog menu interaktif, keranjang belanja online, integrasi checkout langsung ke WhatsApp, serta informasi lokasi dan jam operasional kafe.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, santai, ramah, dan menggugah selera
- **Hero Badge:** Buka Hari Ini • Pesan Menu Favoritmu
- **Hero Headline:** Nikmati Momen Santai dengan Kopi & Matcha Terbaik di Kopi Senja
- **Hero Subheadline:** Pesan menu favoritmu secara online, amankan meja untuk nongkrong cozy, dan nikmati racikan autentik tanpa antre lama.
- **Metrik Social Proof:** **100%** (Biji Kopi Pilihan) • **15+ Varian** (Matcha & Kopi Signature) • **4.9★** (Rating Pengunjung)
- **CTA WhatsApp Aktif:** `Pesan Menu via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20Kak%2C%20saya%20mau%20pesan%20menu%20dan%20reservasi%20meja%20di%20Kopi%20Senja%20untuk%20hari%20ini.%20Mohon%20bantuannya%20ya!`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Katalog Menu & Keranjang Online Kopi Senja
- **Deskripsi Modul:** Pilih menu favoritmu, masukkan ke keranjang, lalu kirim pesanan secara instan melalui WhatsApp.
- **Slot Jam Operasional:** `08:00 - 12:00 (Morning Shift)`, `12:00 - 17:00 (Afternoon Chill)`, `17:00 - 22:00 (Evening Senja)`

### Langkah Alur Transaksi End-to-End
1. Pilih kategori menu (Kopi, Matcha, Non-Kopi, atau Pastry)
2. Tentukan jumlah pesanan dan catatan khusus (misal: Less sugar / Extra shot)
3. Klik tombol 'Checkout ke WhatsApp' untuk merekap pesanan
4. Kirim pesan ke admin dan pesananmu langsung diproses barista!

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Kopi Senja Signature** | Kopi Susu | Rp 28.000 / cup | Ready Stock |
| 2 | **Uji Matcha Latte** | Matcha Series | Rp 32.000 / cup | Ready Stock |
| 3 | **Manual Brew V60** | Black Coffee | Rp 30.000 / cup | Ready Stock |
| 4 | **Croissant Butter Classic** | Pastry & Snack | Rp 25.000 / pcs | Freshly Baked |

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
1. **Biji Kopi & Matcha Premium** (100% Autentik) — Dipetik dari petani lokal pilihan dengan standar kualitas rasa terbaik untuk setiap cangkir.
2. **Pesan & Ambil Tanpa Antre** (Super Praktis) — Gunakan keranjang online kami, pesan dari meja atau rumah, pesanan langsung disiapkan.
3. **Suasana Cozy & Tenang** (Nyaman & Tenang) — Dilengkapi Wi-Fi cepat, colokan di setiap sudut, dan playlist menenangkan untuk WFH.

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
