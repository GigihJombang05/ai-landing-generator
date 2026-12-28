# PRD.md — Spesifikasi Hasil Akhir Produk (PrintLab Modern)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | PrintLab Modern |
| **Kategori Industri** | Percetakan & Custom Manufaktur Digital |
| **Tagline** | Wujudkan Kebutuhan Cetak Custom Anda Tanpa Ribet |
| **Slug URL** | `printlab-modern` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 6 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 10.07.44 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printlab-modern |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printlab-modern&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan landing page e-commerce percetakan modern dengan warna dasar dark gray dan aksen neon cyan. Fitur utama: katalog produk cetak (banner, stiker, kartu nama), kalkulator harga otomatis berdasarkan ukuran dan kuantitas, tombol upload file desain pelanggan (.pdf/.cdr/.ai), serta integrasi keranjang belanja dan checkout pembayaran otomatis via Midtrans.
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan mengelola pesanan cetak custom dengan spesifikasi ukuran dan file desain yang bervariasi tanpa proses konfirmasi manual yang memakan waktu.
- **Target Pasar Utama:** Pelaku UMKM, desainer grafis, corporate procurement, dan penyelenggara event yang membutuhkan layanan cetak cepat secara online.
- **Tujuan & Konversi Utama:** Katalog produk cetak interaktif, kalkulator harga otomatis berdasarkan ukuran dan kuantitas, fitur upload file desain (.pdf/.cdr/.ai), serta integrasi keranjang belanja dan checkout otomatis via Midtrans.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Sunset Energetic (`sunset`) — Berani, Kreatif & Dinamis
  - Primary: `#EA580C` | Secondary: `#F59E0B` | Accent: `#0F172A`
- **Gaya Tata Letak & Tone:** `standard` — Modern Industrial, Efisien, Profesional, & Cepat
- **Hero Badge:** Cetak Custom Online • Upload File Langsung
- **Hero Headline:** Wujudkan Kebutuhan Cetak Custom Anda Tanpa Ribet
- **Hero Subheadline:** Solusi percetakan digital modern untuk UMKM dan korporat dengan kalkulator harga otomatis dan upload file instan.
- **Metrik Social Proof:** **100%** (Kualitas Cetak Presisi) • **24 Jam** (Pemesanan Online Fleksibel) • **5.000+** (Proyek UMKM & Korporat)
- **CTA WhatsApp Aktif:** `Bayar Sekarang` → `https://wa.me/6282179783208?text=Halo%20PrintLab%20Modern%2C%20saya%20ingin%20melakukan%20konfirmasi%20pembayaran%20pesanan%20cetak%20custom%20dan%20melampirkan%20bukti%20transfer%20%2F%20QRIS.`

---

## 4. Alur Bisnis Fungsional Produksi (`custom_order`)

- **Judul Modul:** Katalog Produk & Pembayaran QRIS / Transfer Bank
- **Deskripsi Modul:** Pilih produk, masukkan spesifikasi, upload file, dan selesaikan pembayaran via QRIS atau transfer bank dengan sistem modal pembayaran interaktif.
- **Slot Jam Operasional:** `Jam Operasional: Senin - Sabtu (08:00 - 20:00 WIB)`, `Layanan Upload File & Kalkulator: 24/7 Online`

### Langkah Alur Transaksi End-to-End
1. Pilih jenis produk cetak yang Anda butuhkan
2. Atur ukuran, bahan, dan masukkan jumlah kuantitas
3. Buka modal popup pembayaran instan untuk QRIS & Transfer Bank
4. Konfirmasi pembayaran via WhatsApp untuk mempercepat proses produksi

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Cetak Banner / Spanduk Fleksi** | Outdoor Promotion | Rp 25.000 / meter | Estimasi 1 Hari Jadi |
| 2 | **Box Kemasan Produk / Packaging Custom** | F&B & Retail | Rp 3.500 / pcs | Min. order 100 pcs |
| 3 | **Brosur / Flyer Full Color A4** | Marketing Collateral | Rp 750.000 / rim (500 lbr) | Estimasi 2 Hari Jadi |
| 4 | **Stiker Vinyl Label Produk Die-Cut** | Product Label | Rp 65.000 / lembar A3+ | Potong sesuai pola |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — custom_order)
4. Tentang Kami / About (#about — Tentang PrintLab Modern)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 3 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kalkulator Harga Otomatis** (Real-time Calc) — Hitung estimasi biaya cetak secara instan berdasarkan spesifikasi ukuran dan bahan.
2. **Upload File Desain Aman** (Multi-format) — Mendukung berbagai format profesional seperti .pdf, .cdr, dan .ai dengan sistem preflight.
3. **Proses Cepat & Tepat Waktu** (Express Delivery) — Didukung mesin cetak berkecepatan tinggi untuk mengejar deadline event Anda.
4. **Standar Kualitas Korporat** (Premium Quality) — Hasil warna akurat dan ketajaman detail tinggi untuk berbagai media promosi.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[10.07]** "Tambahkan tombol 'Bayar Sekarang' dengan warna aksen utama berikon kartu/dompet di samping tombol 'Kirim ke WhatsApp' pada setiap kartu pesanan di area daftar pesanan. Ketika diklik, tombol ini harus memicu komponen modal/pop-up pembayaran instan yang menampilkan ringkasan nominal dan opsi metode pembayaran (QRIS & Transfer Bank)." → Menambahkan integrasi tombol 'Bayar Sekarang' berikon dompet/kartu pada setiap kartu produk di section transaksi untuk membuka popup modal pembayaran instan QRIS & Transfer Bank.
2. **[10.06]** "Tambahkan tombol 'Bayar Sekarang' dengan warna aksen utama berikon kartu/dompet di samping tombol 'Kirim ke WhatsApp' pada setiap kartu pesanan di area daftar pesanan. Ketika diklik, tombol ini harus memicu komponen modal/pop-up pembayaran instan yang menampilkan ringkasan nominal dan opsi metode pembayaran (QRIS & Transfer Bank).

tolong revisi dengan baik dan teliti" → Menambahkan integrasi tombol 'Bayar Sekarang' berikon dompet/kartu pada setiap kartu pesanan di area katalog/transaksi.; Mengonfigurasi tombol tersebut untuk memicu modal pop-up pembayaran instan QRIS dan Transfer Bank.
3. **[10.04]** "Pada kartu konfirmasi order di screenshot, ubah tombol oranye 'Kirim Order ke WhatsApp' menjadi 'Bayar Sekarang' dengan warna oranye aksen gradient (sesuai palet sunset). Saat tombol diklik, trigger modal/pop-up interaktif yang menampilkan pilihan metode pembayaran online (QRIS dan Transfer Bank) serta tombol konfirmasi pembayaran." → Mengubah teks tombol konfirmasi order/CTA menjadi 'Bayar Sekarang' dengan gaya gradasi palet sunset.; Mengonfigurasi aksi klik tombol untuk menampilkan modal interaktif pilihan metode pembayaran QRIS dan Transfer Bank.
4. **[10.03]** "Pada kartu konfirmasi order di screenshot, pertahankan tombol 'Kirim Order ke WhatsApp' di sebelah kiri, lalu tambahkan tombol baru berwarna hijau/oranye kontras bertuliskan 'Bayar Sekarang' di sebelahnya. Ketika tombol 'Bayar Sekarang' diklik, tampilkan modal/pop-up pembayaran online yang memuat opsi QRIS dan transfer bank." → Menambahkan tombol 'Bayar Sekarang' di sebelah tombol 'Kirim Order ke WhatsApp' pada kartu konfirmasi pesanan.; Mengonfigurasi modal/pop-up pembayaran online yang memuat opsi QRIS dan transfer bank saat tombol 'Bayar Sekarang' diklik.
5. **[10.00]** "Implementasikan sistem modal popup interaktif untuk halaman pembayaran yang muncul secara mulus ketika tombol 'Pesan Sekarang' atau 'Checkout' diklik pada keranjang/halaman kustomisasi. Integrasikan opsi QRIS dengan kode QR dinamis dan nomor rekening transfer bank langsung di dalam modal tersebut." → Menambahkan konfigurasi sistem modal popup interaktif untuk halaman pembayaran QRIS dan transfer bank pada modul transaksi produk.
6. **[09.57]** "Tambahkan modul pilihan pembayaran QRIS dan transfer bank pada halaman checkout, serta sediakan tombol 'Konfirmasi Pembayaran via WhatsApp' yang terhubung langsung ke nomor 082179783208. Pastikan seluruh elemen footer, halaman contact, dan floating button WhatsApp telah menggunakan nomor 082179783208." → Menambahkan opsi modul pembayaran QRIS dan transfer bank pada halaman checkout.; Mengubah teks tombol CTA utama dan footer menjadi 'Konfirmasi Pembayaran via WhatsApp'.; Memperbarui nomor WhatsApp tujuan dan floating button ke nomor 6282179783208.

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
