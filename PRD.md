# PRD.md — Spesifikasi Hasil Akhir Produk (PrintCepat)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | PrintCepat |
| **Kategori Industri** | Percetakan & Kemasan Custom |
| **Tagline** | Cetak Kemasan Custom Berkualitas, Transparan, dan Tanpa Tunggu Lama |
| **Slug URL** | `printcepat` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 3 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 03.56.08 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website percetakan dan desain kemasan custom bernama PrintCepat dengan form spesifikasi ukuran, bahan, jumlah, dan estimasi harga otomatis
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan pelanggan dalam mendapatkan estimasi harga cetak kemasan custom secara transparan dan cepat tanpa harus menunggu balasan admin manual.
- **Target Pasar Utama:** Pelaku UMKM kuliner, brand owner produk fashion/skincare, dan pemilik bisnis ritel yang membutuhkan kemasan custom berkualitas.
- **Tujuan & Konversi Utama:** Form kalkulator spesifikasi ukuran, pemilihan bahan, input jumlah pesanan, estimasi harga otomatis, dan tombol direct order WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, modern, dan solutif
- **Hero Badge:** Buka Setiap Hari • Kalkulator Harga Instan
- **Hero Headline:** Cetak Kemasan Custom Berkualitas, Transparan, dan Tanpa Tunggu Lama
- **Hero Subheadline:** Solusi percetakan kemasan custom andalan pelaku UMKM kuliner, fashion, dan skincare dengan estimasi harga real-time.
- **Metrik Social Proof:** **10.000+** (UMKM Dilayani) • **24 Jam** (Proses Cepat & Tepat) • **100%** (Garansi Kualitas Cetak)
- **CTA WhatsApp Aktif:** `Konsultasi & Order via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20Admin%20PrintCepat%2C%20saya%20ingin%20memesan%20kemasan%20custom%20dengan%20spesifikasi%20dari%20kalkulator%20website.%20Mohon%20info%20lanjutannya.`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Kalkulator Estimasi Harga Kemasan Custom
- **Deskripsi Modul:** Pilih jenis kemasan, tentukan spesifikasi dan jumlah pesanan, lalu dapatkan estimasi harga secara instan.
- **Slot Jam Operasional:** `Senin - Jumat: 08:00 - 17:00`, `Sabtu: 08:00 - 15:00`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis kemasan custom yang Anda butuhkan
2. Tentukan ukuran, jenis bahan, dan jumlah pesanan
3. Lihat estimasi harga otomatis secara transparan
4. Klik tombol order untuk langsung terhubung ke WhatsApp admin

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Box Makanan / Food Pail** | Kemasan Kuliner | Rp 1.250 / pcs | Min. Order 500 pcs |
| 2 | **Dus Skincare / Kosmetik Box** | Kemasan Kecantikan | Rp 2.100 / pcs | Min. Order 1.000 pcs |
| 3 | **Paper Bag / Tas Kertas Produk** | Kemasan Retail | Rp 3.500 / pcs | Min. Order 300 pcs |
| 4 | **Box Kue / Cake Box Custom** | Kemasan Bakery | Rp 4.200 / pcs | Min. Order 250 pcs |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang PrintCepat)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kalkulator Harga Instan** (Real-time Update) — Hitung biaya cetak kemasan custom berdasarkan ukuran, jenis bahan, dan jumlah pesanan detik ini juga.
2. **Bahan Berkualitas Tinggi** (Food-Grade & Premium) — Tersedia pilihan bahan Kraft, Ivory, Duplek, hingga laminasi doff/glossy yang aman dan mewah.
3. **Pengerjaan Tepat Waktu** (Tepat Deadline) — Didukung mesin cetak modern berkecepatan tinggi untuk menjamin deadline pesanan Anda terpenuhi.
4. **Minimum Order Fleksibel** (Ramah UMKM) — Mulai cetak kemasan custom dalam jumlah kecil untuk uji pasar hingga skala produksi massal.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[03.56]** "tambahkan tombol Tentang Kami di navbar atas" → Menambahkan navigasi tombol Tentang Kami di navbar atas agar pengunjung dapat langsung mengakses informasi profil perusahaan.
2. **[03.55]** "tambahkan juga tombol di navbar nya" → Menambahkan aksi tombol navigasi cepat (Navbar CTA) untuk memudahkan pengunjung mengakses WhatsApp secara instan dari header.
3. **[03.54]** "Tambahkan halaman Tentang Kami (About)" → Mengaktifkan dan menampilkan section Tentang Kami (About) pada halaman utama.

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
