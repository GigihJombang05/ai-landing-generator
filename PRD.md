# PRD.md — Spesifikasi Hasil Akhir Produk (RestoPOS & KDS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | RestoPOS & KDS |
| **Kategori Industri** | Sistem Kasir & Dapur Restoran |
| **Tagline** | Sinkronisasi Sempurna Kasir dan Dapur untuk Restoran Modern |
| **Slug URL** | `restopos-kds` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 21 revisi |
| **Terakhir Disinkronkan** | 30 Desember 2026 pukul 02.13.52 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buatkan aplikasi web Single Page **RestoPOS & KDS** (Kasir Restoran, Dapur KDS, dan Rekap Finansial) dalam 1 file HTML5 menggunakan Tailwind CSS CDN, Lucide Icons CDN, dan Vanilla JavaScript. Tulis kode yang ringkas, rapi, dan tanpa komentar panjang agar tuntas hingga `</script></body></html>`.

### Desain & Navigasi
- Gaya SaaS modern dan bersih dengan font `Plus Jakarta Sans`, warna utama emerald (`#059669`), serta latar slate terang (`#F8FAFC`).
- Header sticky berisi logo **RestoPOS & KDS**, 3 tab navigasi (**Kasir POS**, **Dapur KDS** dengan badge jumlah invoice aktif, dan **Rekap Finansial**), serta jam digital real-time.
- Responsif penuh untuk layar desktop kasir maupun smartphone.

### 1. Modul Kasir POS (FOH)
- Layout 2 kolom: katalog menu di kiri, keranjang sticky di kanan.
- Tampilkan 10 menu dalam kategori `Makanan`, `Minuman`, dan `Paket`: Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral, Paket Lele + Es Teh, dan Paket Ayam + Es Jeruk.
- Sediakan pencarian real-time dan filter kategori (**Semua**, **Makanan**, **Minuman**, **Paket**).
- Keranjang mendukung multi-menu, kontrol qty (`-`/`+`), hapus item, catatan singkat per item, tombol **Reset**, serta perhitungan otomatis **Subtotal**, **Pajak Resto (10%)**, dan **Total Bayar**.
- Sediakan pilihan **Nomor Meja** (Meja 01–12 / Takeaway) dan metode bayar (**Tunai**, **Transfer**, **QRIS**).
- Khusus **Tunai**, tampilkan tombol nominal cepat (**Uang Pas**, **10rb**, **20rb**, **50rb**, **100rb**), input nominal manual, dan perhitungan **kembalian otomatis**.
- Saat **Selesai & Cetak Struk** diklik, buat nomor invoice unik (`INV-XXXX`), tampilkan modal **preview struk thermal 58mm/80mm** dengan tombol `window.print()`, lalu otomatis masukkan transaksi ke **Dapur KDS** dan **Rekap Finansial**.

### 2. Modul Dapur KDS (Batch Cooking)
- **Rekap Produksi Massal Otomatis:** jumlahkan otomatis seluruh item dari semua invoice berstatus `Antre` dan `Dimasak` (contoh: *"Lele Goreng Kriuk: 17 porsi perlu dimasak"*).
- **Antrean Per Invoice/Meja:** tampilkan kartu tiap invoice berisi nomor meja, waktu masuk, daftar menu beserta catatan, dan tombol ubah status (**Antre → Dimasak → Siap Antar → Selesai**). Saat status berubah menjadi `Siap Antar` atau `Selesai`, angka pada Rekap Produksi otomatis berkurang.
- Sertakan 3 invoice contoh awal berstatus `Antre` atau `Dimasak` agar fitur agregasi langsung terlihat saat halaman dibuka.

### 3. Modul Rekap Finansial
- Kartu ringkasan otomatis: **Total Omzet**, **Total Transaksi**, dan **Menu Terlaris**.
- Rincian pemasukan berdasarkan metode pembayaran (**Tunai**, **Transfer**, **QRIS**).
- Tabel riwayat invoice lengkap yang responsif (`overflow-x-auto`).

### Aturan Teknis Wajib
- Tulis HTML, CSS, dan JS secara efisien tanpa komentar panjang atau baris kosong berlebih.
- Deklarasikan seluruh fungsi secara global (`window.*`): `switchTab`, `renderMenu`, `filterCategory`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `calculateChange`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, dan `renderFinancials`.
- Jalankan inisialisasi (`renderMenu()`, `renderKDS()`, `renderFinancials()`, `updateClock()`, `lucide.createIcons()`) langsung di akhir `<script>` dan tutup dengan `</script></body></html>`.
- **Masalah / Tantangan yang Diselesaikan:** Restoran sering mengalami kesulitan dalam sinkronisasi pesanan antara kasir (FOH) dan dapur (BOH), menyebabkan antrean lama dan kesalahan pencatatan.
- **Target Pasar Utama:** Pemilik restoran, kafe, rumah makan, dan kasir profesional yang membutuhkan sistem POS dan KDS terintegrasi.
- **Tujuan & Konversi Utama:** Kasir POS multi-kategori, Dapur KDS rekap produksi massal, cetak struk thermal, dan rekap finansial otomatis.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Cepat, Efisien
- **Hero Badge:** Solusi Restoran All-in-One
- **Hero Headline:** Sinkronisasi Kasir FOH dan Dapur KDS Tanpa Hambatan
- **Hero Subheadline:** Kelola pesanan dari meja hingga dapur secara real-time dengan rekap finansial otomatis dan cetak struk instan.
- **Metrik Social Proof:** **4.9/5** (Rating Pelanggan Lokal) • **< 5 Mnt** (Siap Ambil Pre-Order) • **100%** (Bahan Premium Pilihan)
- **CTA WhatsApp Aktif:** `Buka Kasir POS` → `https://wa.me/6281234567890?text=Halo%20RestoPOS%20%26%20KDS%2C%20saya%20tertarik%20dengan%20kasir%20pos%20multi-kategori%2C%20dapur%20kds%20rekap%20produksi%20massal%2C%20cetak%20struk%20thermal%2C%20dan%20rekap%20finansial%20otomatis.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Jadwalkan Survei Lokasi & Cek Tipe Unit
- **Deskripsi Modul:** Pilih tipe unit di RestoPOS & KDS dan atur jadwal kunjungan langsung bersama konsultan resmi kami.
- **Slot Jam Operasional:** `09:00`, `11:00`, `13:30`, `15:00`, `16:30`

### Langkah Alur Transaksi End-to-End
1. Pilih Tipe Unit / Cluster
2. Pilih Tanggal & Jam Survei
3. Isi Nama & Nomor WhatsApp
4. Terima Konfirmasi Jadwal Survei

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Lele Goreng Kriuk** | Makanan | Rp 22.000 / porsi | Tersedia |
| 2 | **Ayam Bakar Madu** | Makanan | Rp 30.000 / porsi | Tersedia |
| 3 | **Es Teh Manis Jumbo** | Minuman | Rp 5.000 / gelas | Tersedia |
| 4 | **Paket Lele + Es Teh** | Paket | Rp 25.000 / paket | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang RestoPOS & KDS)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kasir POS multi-kategori** (Prioritas Utama) — Dirancang khusus di RestoPOS & KDS untuk mendukung kasir pos multi-kategori secara cepat, rapi, dan nyaman bagi pemilik restoran.
2. **Dapur KDS rekap produksi massal** (Siap Pakai) — Dirancang khusus di RestoPOS & KDS untuk mendukung dapur kds rekap produksi massal secara cepat, rapi, dan nyaman bagi pemilik restoran.
3. **Signature Artisanal Recipe** (Fresh Brewed) — Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.
4. **Express Pre-Order Tanpa Antre** (Hemat 15 Menit) — Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[02.13]** "Fokus Revisi (Aesthetic Thermal Card & Direct Share):
- Ganti modal struk menjadi pop-up kartu digital bergaya modern dengan efek backdrop blur dan bayangan card yang mendalam.
- Hilangkan label ukuran 80mm.
- Sediakan tombol aksi 'Unduh Gambar' beresolusi tinggi dan tombol 'Bagikan' dengan optimasi fungsi render canvas agar gambar…
- UI/UX: Desain popup menggunakan gaya kartu struk digital (digital receipt card) dengan latar belakang blur transparan…
- Frontend: Menambahkan state toggle untuk format tampilan struk serta integrasi library canvas dengan penanganan error CORS…
- Backend: Menambahkan endpoint log ekspor gambar /api/receipt-logs untuk merekam frekuensi unduh struk oleh kasir…
- Lampiran visual: Screenshot 2026-12-30 021209.png (211 KB)" → Desain ulang modal struk menjadi pop-up kartu digital modern dengan efek backdrop blur dan bayangan card mendalam; Menghilangkan label ukuran 80mm dan mengganti teks tombol menjadi Unduh Gambar & Bagikan; Menambahkan fitur direct share dan backend endpoint /api/receipt-logs untuk pencatatan ekspor
2. **[02.07]** "Fokus Revisi (Perbaikan Native HTML Canvas API):
- Perbaiki modul cetak struk pada RestoPOS & KDS.
- Hapus penggunaan library html2canvas yang error, ganti dengan murni HTML5 Canvas 2D Context rendering berukuran 80mm (lebar…
- Pastikan tombol 'Cetak Struk 80mm' memicu unduhan file gambar struk dengan nama file 'struk-[no_transaksi].png'.
- UI/UX: Mempercantik preview modal struk dengan border radius halus, background putih bersih, dan tombol 'Cetak Struk…
- Frontend: Menulis ulang fungsi render menggunakan tag <canvas> HTML5 murni: menggambar teks, garis putus-putus, dan total…
- Backend: Menyimpan log status cetak struk dengan kode prefix ORD- ke tabel public.business_orders dengan payload…
- Lampiran visual: Screenshot 2026-12-30 020548.png (133 KB)" → Penghapusan html2canvas; Implementasi HTML5 Canvas 2D API 80mm; Penambahan unduhan struk otomatis; Perbaikan UI/UX Modal Struk & Backend Log
3. **[02.03]** "Fokus Revisi (Modul HTML2Canvas Export Struk Tengah):
- Hapus fitur cetak PDF pada modul keranjang RestoPOS, ganti dengan tombol 'Cetak Gambar' menggunakan HTML2Canvas.
- Buat tampilan struk di dalam canvas berukuran tetap 1 halaman dengan perataan teks rata tengah halaman dan justify untuk item…
- UI/UX: Mengganti tombol PDF di area action cart/checkout dengan tombol 'Cetak Gambar' (ikon kamera/gambar). Tampilan…
- Frontend: Integrasi library html2canvas pada komponen struk. Menambahkan state loading saat gambar dirender, tombol…
- Backend: Menyesuaikan payload API public.business_orders dengan kode transaksi ORD- untuk mencatat log cetak…
- Lampiran visual: TerasTech _ AI Landing Page Generator.pdf (44 KB)" → Integrasi html2canvas untuk export struk cetak gambar 80mm; Penyesuaian payload API public.business_orders dengan kode transaksi ORD- dan status log
4. **[02.01]** "Fokus Revisi (A4/Letter Centered Receipt Box with Scale-to-Fit):
- Revisi tampilan cetak PDF menggunakan kontainer terpusat dengan transform translate agar struk tercetak di tengah halaman kertas…
- UI/UX: Membuat preview dokumen A4/Letter di layar dengan kartu struk fisik di tengah layar berlatar belakang kontras,…
- Frontend: Mengimplementasikan script JS window.print() yang memanggil stylesheet khusus `@media print { body * {…
- Backend: Menyesuaikan payload API `/api/payment-proofs` dan `/api/orders` agar merender data order ke dalam…
- Lampiran visual: TerasTech _ AI Landing Page Generator.pdf (44 KB)" → Implementasi cetak struk A4/Letter berpusat dengan transform scale-to-fit & update payload backend /api/payment-proofs dan /api/orders; Perbaikan styling CSS media print dan preview dokumen struk terpusat
5. **[02.00]** "Fokus Revisi (Thermal CSS Centered & Strict Single-Page):
- Revisi layout cetak PDF pada modul RestoPOS agar hasil cetak struk berada tepat di tengah halaman (centered) dengan perataan…
- UI/UX: Menata layout preview cetak di browser agar membungkus struk dengan wrapper flexbox center, menggunakan margin…
- Frontend: Menggunakan `@media print { @page { size: 80mm auto; margin: 0; } body { display: flex; justify-content: center;…
- Backend: Memperbarui endpoint generate PDF di backend untuk mengirim header CSS inline `size: 80mm; margin: 0…
- Lampiran visual: TerasTech _ AI Landing Page Generator.pdf (44 KB)" → Thermal receipt centering & flexbox wrapper fix; Global scope function bindings
6. **[01.56]** "Fokus Revisi (Layout PDF Grid Simetris dengan Header Terpusat):
- Ubah template cetak PDF struk RestoPOS & KDS menjadi layout CSS Grid simetris yang posisinya di tengah (center).
- Pastikan rincian item pesanan menggunakan perataan justify/rata kanan-kiri dengan garis pemisah putus-putus.
- Perbarui integrasi API backend pada /api/orders agar mencetak format PDF grid ini dengan sempurna.
- UI/UX: Menerapkan CSS Grid dengan alignment center untuk header/footer dan space-between untuk baris item harga,…
- Frontend: Mengganti styling render PDF dengan template CSS Grid interaktif dan validasi pratinjau cetak langsung di layar…
- Backend: Sinkronisasi parameter cetak pada /api/payment-proofs dan /api/orders untuk memastikan log transaksi…
Lampiran visual: TerasTech _ AI Landing Page…" → Implementasi layout CSS Grid simetris terpusat pada template cetak PDF struk & KDS; Sinkronisasi parameter cetak pada /api/orders dan pratinjau canvas PDF

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **emerald prestige**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor Meja (`table_number`, `select`, wajib), Metode Pembayaran (`payment_method`, `select`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
