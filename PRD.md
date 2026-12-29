# PRD.md — Spesifikasi Hasil Akhir Produk (DapurKilat POS & Kitchen)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | DapurKilat POS & Kitchen |
| **Kategori Industri** | F&B & Kafe Artisanal |
| **Tagline** | F&B & Kafe Artisanal • Hangat, Natural & Artisanal |
| **Slug URL** | `dapurkilat-pos-kitchen` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 1 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 13.50.16 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapurkilat-pos-kitchen |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=dapurkilat-pos-kitchen&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan website percetakan digital dan produksi custom order bernama KaryaKilat Print bertema industrial modern kontras (Sunset), dilengkapi form spesifikasi ukuran, bahan, jumlah dengan diskon grosir otomatis, estimasi harga instan, dan konfirmasi order WhatsApp.

Rencana Teknis 3 Lapis:
- UI/UX: Palet industrial kontras tinggi (Sunset/Crimson), tipografi Space Grotesk + Mono untuk angka spesifikasi, hero full-bleed + galeri hasil produksi.
- Frontend: Form kalkulator custom order interaktif (pilih produk, ukuran, bahan, qty dengan diskon grosir otomatis & validasi deadline).
- Backend: Simpan katalog & spesifikasi ke public.sites (POST /api/sites), simpan order berkode ORD- ke POST /api/orders, dan bukti DP ke POST /api/payment-proofs.

Permintaan Asli Klien: Buatkan saya aplikasi vos atau kasir yang metodenya adalah Customer datang kemudian dia memesan banyak menu kemudian diselamatkan banyak menu akan memilih meja Kemudian kami memilih meja dia akan memilih pembayarannya menggunakan tunai kemudian transfer atau juris yang tunai nanti membutuhkan juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10.000 Rp20.000 Rp20.000 Rp100.000 dengan adik model pembelajaran Kemudian pada saat saya pencet ee selesai atau check out maka akan masuk ke proses cetak printer thermal atau dan sekaligus masuk ke dashboard-nya saya untuk bisa itu akan mulai mengolah misalnya 10 invoice eee masing-masing voice lelenya itu ada tiga tujuh enam satu per info lebih beda-beda dan di dashboard-nya di-shot itu tidak langsung muncul otomatis untuk memisah dan mereka eee 10 itu sebenarnya butuh menggoreng lele berapa membuat SK berapa dan sebelumnya proses produksi menjadi lebih kecil karena tidak perlu memproduksi atau memproduksi Nah karena sudah per info seperti tadi eee Sehingga nantinya Setelah semua selesai maka dan saya akan memisah sesuai dengan invoice untuk diberikan ke media masing-masing seperti itu poes plus manajemen ee dapur dan juga layanan finansial rekab
buatkan websitenya
- **Masalah / Tantangan yang Diselesaikan:** Restoran mengalami kesulitan dalam merekap pesanan manual dari meja pelanggan, membagi jenis menu per invoice secara otomatis ke printer thermal dapur, serta menghitung manajemen produksi bahan baku secara real-time.
- **Target Pasar Utama:** Pemilik restoran, kafe, dan bisnis kuliner yang membutuhkan sistem POS kasir cepat dengan integrasi cetak struk dapur dan manajemen rekap finansial.
- **Tujuan & Konversi Utama:** Sistem POS kasir interaktif, pemilihan meja, kalkulator uang tunai/transfer, integrasi cetak printer thermal otomatis terpisah per jenis menu ke dapur, dan dashboard rekapitulasi finansial.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, Menggugah & Dekat dengan Pelanggan
- **Hero Badge:** Emerald Prestige & Trust
- **Hero Headline:** Nikmati Racikan Terbaik DapurKilat POS & Kitchen Tanpa Antre Panjang
- **Hero Subheadline:** Diracik khusus untuk Pemilik restoran, kafe, dan bisnis kuliner yang membutuhkan sistem POS kasir cepat dengan integrasi cetak struk dapur dan manajemen rekap finansial. — pesan cepat lewat genggaman, ambil hangat atau santai di tempat favoritmu bersama DapurKilat POS & Kitchen.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Coba Demo via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20DapurKilat%20POS%20%26%20Kitchen%2C%20saya%20tertarik%20dengan%20sistem%20pos%20kasir%20interaktif%2C%20pemilihan%20meja%2C%20kalkulator%20uang%20tunai%2Ftransfer%2C%20integrasi%20cetak%20printer%20thermal%20otomatis%20terpisah%20per%20jenis%20menu%20ke%20dapur%2C%20dan%20dashboard%20rekapitulasi%20finansial.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Kalkulator Custom Order & Produksi DapurKilat POS & Kitchen
- **Deskripsi Modul:** Pilih produk cetak/manufaktur, atur spesifikasi ukuran, bahan, dan jumlah untuk melihat estimasi harga instan lalu konfirmasi order.

### Langkah Alur Transaksi End-to-End
1. Pilih Produk Custom
2. Atur Ukuran, Bahan & Jumlah
3. Cek Estimasi Harga Otomatis
4. Konfirmasi Order & Kirim WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Cetak Stiker Kemasan Vinyl (per 100 pcs)** | Label & Kemasan | Rp 85.000 / paket | Estimasi 1 Hari • Cutting Presisi |
| 2 | **Spanduk / Roll Banner HD** | Display Promosi | Rp 145.000 / set | Estimasi 24 Jam • Warna Tajam |
| 3 | **Standing Pouch / Box Custom (per 250 pcs)** | Kemasan Produksi | Rp 390.000 / batch | 3–5 Hari Kerja • Food Grade |
| 4 | **Seragam / Kaos Sablon Custom (per 12 pcs)** | Konveksi & Merchandise | Rp 660.000 / lusin | 4–6 Hari Kerja • Jahitan Rapi |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang DapurKilat POS & Kitchen)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **POS kasir interaktif** (Prioritas Utama) — Dirancang khusus di DapurKilat POS & Kitchen untuk mendukung pos kasir interaktif secara cepat, rapi, dan nyaman bagi pemilik restoran.
2. **Pemilihan meja** (Siap Pakai) — Dirancang khusus di DapurKilat POS & Kitchen untuk mendukung pemilihan meja secara cepat, rapi, dan nyaman bagi pemilik restoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[13.50]** "Terapkan gaya referensi Emerald Prestige & Trust untuk DapurKilat POS & Kitchen: ubah tema warna ke hijau matcha/zamrud dengan aksen emas lembut (mode heritage terang), gunakan hero full-bleed berwibawa dengan tipografi Playfair Serif & Sans yang elegan serta section statistik kepercayaan yang rapi.

Rencana Teknis 3 Lapis:
- UI/UX: Gaya Emerald Prestige & Trust: Emerald Heritage, komposisi Full-Bleed + Stats, tipografi Playfair Serif + Sans.
- Frontend: Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya Emerald Prestige & Trust secara responsif.
- Backend: Simpan pembaruan paletteId (matcha), colorMode (heritage), dan fontPair ke PostgreSQL (POST /api/sites) & sinkronkan AGENTS.md/PRD.md." → Primary Color: #991B1B → #2F6B4F; Accent Color: → #EAB308; Subheadline Hero diperbarui; Badge Hero: "Freshly Crafted Every Day" → "Emerald Prestige & Trust"; Kuota "Cetak Stiker Kemasan Vinyl (per 100 pcs)": - → 12 seat; Kuota "Spanduk / Roll Banner HD": - → 10 seat; Kuota "Standing Pouch / Box Custom (per 250 pcs)": - → 8 seat; Kuota "Seragam / Kaos Sablon Custom (per 12 pcs)": - → 5 seat; Section ditambahkan: Statistik Mengambang; Konten Tentang Kami (About) diperbarui; Daftar pertanyaan FAQ diperbarui; Daftar Keunggulan / Fitur diperbarui (4 item)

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
