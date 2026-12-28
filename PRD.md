# PRD.md — Spesifikasi Hasil Akhir Produk (PackCraft Studio)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | PackCraft Studio |
| **Kategori Industri** | Percetakan & Kemasan Custom |
| **Tagline** | Wujudkan Kemasan Impian Produk Anda dengan Mudah dan Transparan |
| **Slug URL** | `packcraft-studio` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 14.52.54 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=packcraft-studio |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=packcraft-studio&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buat website pemesanan kemasan custom dengan tema Vibrant Creative, menggunakan palet warna Coral hangat dan Tosca segar. Fitur utama: Katalog visual berdasarkan industri (Kuliner, Fashion, Skincare), form spesifikasi order visual dengan ikon grafis interaktif untuk pilihan bahan dan ketebalan, simulasi estimasi grosir bertingkat, serta fitur konsultasi via live chat dan sistem tracking status cetak real-time.
- **Masalah / Tantangan yang Diselesaikan:** Banyak UMKM dan brand lokal kesulitan menemukan produsen kemasan custom yang transparan, mudah diatur spesifikasinya secara online, dan memiliki estimasi harga grosir yang jelas.
- **Target Pasar Utama:** Pemilik bisnis kuliner, brand fashion, dan industri skincare/kosmetik yang membutuhkan kemasan produk berkualitas tinggi dengan desain kustom.
- **Tujuan & Konversi Utama:** Katalog visual berdasarkan industri, form spesifikasi order interaktif, simulasi estimasi grosir bertingkat, live chat konsultasi, dan tracking status cetak real-time.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Energik, Profesional, dan Modern
- **Hero Badge:** Solusi Kemasan Custom • Mulai dari 500 Pcs
- **Hero Headline:** Wujudkan Kemasan Impian Produk Anda dengan Mudah dan Transparan
- **Hero Subheadline:** Platform cetak kemasan custom terpercaya untuk brand kuliner, kosmetik, dan fashion dengan kualitas ekspor dan harga grosir kompetitif.
- **Metrik Social Proof:** **1.500+** (Brand UMKM Puas) • **1 Juta+** (Kemasan Diproduksi) • **100%** (Garansi Kualitas Cetak)
- **CTA WhatsApp Aktif:** `Konsultasi Kemasan via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20PackCraft%20Studio%2C%20saya%20ingin%20berkonsultasi%20mengenai%20pembuatan%20kemasan%20custom%20untuk%20produk%20brand%20saya.`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Kalkulator & Form Spesifikasi Kemasan Custom
- **Deskripsi Modul:** Pilih jenis kemasan impian Anda, tentukan spesifikasi, dan dapatkan estimasi harga instan.
- **Slot Jam Operasional:** `Konsultasi Online: 09:00 - 17:00 WIB`, `Proses Cetak: Senin - Sabtu`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis produk kemasan (Box Kuliner, Skincare, Pouch, dll)
2. Tentukan bahan, ukuran, dan jenis finishing yang diinginkan
3. Masukkan jumlah kuantitas untuk melihat estimasi harga grosir
4. Kirim spesifikasi ke WhatsApp untuk konfirmasi order & cetak sampel

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Box Makanan / Food Pail Custom** | Kuliner & F&B | Rp 1.250 / pcs | Min. Order 500 pcs |
| 2 | **Box Skincare / Kosmetik Eksklusif** | Skincare & Kecantikan | Rp 2.800 / pcs | Min. Order 500 pcs |
| 3 | **Rigid Box / Hard Box Produk Fashion** | Fashion & Gift | Rp 8.500 / pcs | Min. Order 300 pcs |
| 4 | **Standing Pouch Kopi / Snack Foil** | F&B & Retail | Rp 1.750 / pcs | Min. Order 1000 pcs |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang PackCraft Studio)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Finishing Premium** (Banyak Pilihan) — Pilihan laminasi DOFF, GLOSSY, Hot Print Gold/Silver, hingga Spot UV untuk mendongkrak nilai jual produk.
2. **Bahan Food Grade & Kuat** (100% Aman) — Menggunakan kertas Kraft, Duplex, Ivory, dan Corrugated bersertifikat aman untuk makanan dan kosmetik.
3. **Ketepatan Waktu Produksi** (Tepat Waktu) — Komitmen timeline pengerjaan yang jelas dengan update status produksi secara real-time.
4. **Simulasi Harga Cepat** (Hitung Instan) — Hitung estimasi biaya cetak kemasan sesuai ukuran dan jumlah secara instan tanpa menunggu lama.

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
