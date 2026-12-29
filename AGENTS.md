# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 02.23.49 |
| **Brand / Produk Klien** | RestoPOS & KDS |
| **Slug Proyek** | `restopos-kds` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Published (Siap Live) |
| **Total Revisi** | 22 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web Single Page **RestoPOS & KDS** (Kasir Restoran, Dapur KDS, dan Rekap Finansial) dalam 1 file HTML5 menggunakan Tailwind CSS CDN, Lucide Icons CDN, dan Vanilla JavaScript. Tulis kode yang ringkas, rapi, dan tanpa komentar panjang agar tuntas hingga `</script></body></html>`.
> ### Desain & Navigasi
> - Gaya SaaS modern dan bersih dengan font `Plus Jakarta Sans`, warna utama emerald (`#059669`), serta latar slate terang (`#F8FAFC`).
> - Header sticky berisi logo **RestoPOS & KDS**, 3 tab navigasi (**Kasir POS**, **Dapur KDS** dengan badge jumlah invoice aktif, dan **Rekap Finansial**), serta jam digital real-time.
> - Responsif penuh untuk layar desktop kasir maupun smartphone.
> ### 1. Modul Kasir POS (FOH)
> - Layout 2 kolom: katalog menu di kiri, keranjang sticky di kanan.
> - Tampilkan 10 menu dalam kategori `Makanan`, `Minuman`, dan `Paket`: Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral, Paket Lele + Es Teh, dan Paket Ayam + Es Jeruk.
> - Sediakan pencarian real-time dan filter kategori (**Semua**, **Makanan**, **Minuman**, **Paket**).
> - Keranjang mendukung multi-menu, kontrol qty (`-`/`+`), hapus item, catatan singkat per item, tombol **Reset**, serta perhitungan otomatis **Subtotal**, **Pajak Resto (10%)**, dan **Total Bayar**.
> - Sediakan pilihan **Nomor Meja** (Meja 01–12 / Takeaway) dan metode bayar (**Tunai**, **Transfer**, **QRIS**).
> - Khusus **Tunai**, tampilkan tombol nominal cepat (**Uang Pas**, **10rb**, **20rb**, **50rb**, **100rb**), input nominal manual, dan perhitungan **kembalian otomatis**.
> - Saat **Selesai & Cetak Struk** diklik, buat nomor invoice unik (`INV-XXXX`), tampilkan modal **preview struk thermal 58mm/80mm** dengan tombol `window.print()`, lalu otomatis masukkan transaksi ke **Dapur KDS** dan **Rekap Finansial**.
> ### 2. Modul Dapur KDS (Batch Cooking)
> - **Rekap Produksi Massal Otomatis:** jumlahkan otomatis seluruh item dari semua invoice berstatus `Antre` dan `Dimasak` (contoh: *"Lele Goreng Kriuk: 17 porsi perlu dimasak"*).
> - **Antrean Per Invoice/Meja:** tampilkan kartu tiap invoice berisi nomor meja, waktu masuk, daftar menu beserta catatan, dan tombol ubah status (**Antre → Dimasak → Siap Antar → Selesai**). Saat status berubah menjadi `Siap Antar` atau `Selesai`, angka pada Rekap Produksi otomatis berkurang.
> - Sertakan 3 invoice contoh awal berstatus `Antre` atau `Dimasak` agar fitur agregasi langsung terlihat saat halaman dibuka.
> ### 3. Modul Rekap Finansial
> - Kartu ringkasan otomatis: **Total Omzet**, **Total Transaksi**, dan **Menu Terlaris**.
> - Rincian pemasukan berdasarkan metode pembayaran (**Tunai**, **Transfer**, **QRIS**).
> - Tabel riwayat invoice lengkap yang responsif (`overflow-x-auto`).
> ### Aturan Teknis Wajib
> - Tulis HTML, CSS, dan JS secara efisien tanpa komentar panjang atau baris kosong berlebih.
> - Deklarasikan seluruh fungsi secara global (`window.*`): `switchTab`, `renderMenu`, `filterCategory`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `calculateChange`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, dan `renderFinancials`.
> - Jalankan inisialisasi (`renderMenu()`, `renderKDS()`, `renderFinancials()`, `updateClock()`, `lucide.createIcons()`) langsung di akhir `<script>` dan tutup dengan `</script></body></html>`.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** RestoPOS & KDS
- **Tantangan Bisnis:** Restoran sering mengalami kesulitan dalam sinkronisasi pesanan antara kasir (FOH) dan dapur (BOH), menyebabkan antrean lama dan kesalahan pencatatan.
- **Target Pasar:** Pemilik restoran, kafe, rumah makan, dan kasir profesional yang membutuhkan sistem POS dan KDS terintegrasi.
- **Kebutuhan / Alur Utama:** Kasir POS multi-kategori, Dapur KDS rekap produksi massal, cetak struk thermal, dan rekap finansial otomatis.
- **Nuansa & Warna:** Nuansa hijau emerald modern dengan latar belakang slate terang yang bersih dan profesional.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **RestoPOS & KDS** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa hijau emerald modern dengan latar belakang slate terang yang bersih dan profesional.*.
- **Target Audiens:** Pemilik restoran, kafe, rumah makan, dan kasir profesional yang membutuhkan sistem POS dan KDS terintegrasi..
- **Keputusan Terakhir:** Design system "emerald prestige" (#047857) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (41 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk RestoPOS & KDS.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (22)

### Revisi #22 — 02.16 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "sudah bisa semua, sekarang perbagus tampilan perhalaman yaitu Kasir POS, Dapus KDS, dan Rekap Finansial"
- **Perubahan Diterapkan:**
  - Menyempurnakan Tampilan Kasir POS, Dapur KDS, dan Rekap Finansial dengan desain UI modern, kartu interaktif, badge dinamis, dan layout grid yang responsif dan elegan.

### Revisi #21 — 02.13 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Aesthetic Thermal Card & Direct Share):
- Ganti modal struk menjadi pop-up kartu digital bergaya modern dengan efek backdrop blur dan bayangan card yang mendalam.
- Hilangkan label ukuran 80mm.
- Sediakan tombol aksi 'Unduh Gambar' beresolusi tinggi dan tombol 'Bagikan' dengan optimasi fungsi render canvas agar gambar…
- UI/UX: Desain popup menggunakan gaya kartu struk digital (digital receipt card) dengan latar belakang blur transparan…
- Frontend: Menambahkan state toggle untuk format tampilan struk serta integrasi library canvas dengan penanganan error CORS…
- Backend: Menambahkan endpoint log ekspor gambar /api/receipt-logs untuk merekam frekuensi unduh struk oleh kasir…
- Lampiran visual: Screenshot 2026-12-30 021209.png (211 KB)"
- **Perubahan Diterapkan:**
  - Desain ulang modal struk menjadi pop-up kartu digital modern dengan efek backdrop blur dan bayangan card mendalam
  - Menghilangkan label ukuran 80mm dan mengganti teks tombol menjadi Unduh Gambar & Bagikan
  - Menambahkan fitur direct share dan backend endpoint /api/receipt-logs untuk pencatatan ekspor

### Revisi #20 — 02.07 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Perbaikan Native HTML Canvas API):
- Perbaiki modul cetak struk pada RestoPOS & KDS.
- Hapus penggunaan library html2canvas yang error, ganti dengan murni HTML5 Canvas 2D Context rendering berukuran 80mm (lebar…
- Pastikan tombol 'Cetak Struk 80mm' memicu unduhan file gambar struk dengan nama file 'struk-[no_transaksi].png'.
- UI/UX: Mempercantik preview modal struk dengan border radius halus, background putih bersih, dan tombol 'Cetak Struk…
- Frontend: Menulis ulang fungsi render menggunakan tag <canvas> HTML5 murni: menggambar teks, garis putus-putus, dan total…
- Backend: Menyimpan log status cetak struk dengan kode prefix ORD- ke tabel public.business_orders dengan payload…
- Lampiran visual: Screenshot 2026-12-30 020548.png (133 KB)"
- **Perubahan Diterapkan:**
  - Penghapusan html2canvas
  - Implementasi HTML5 Canvas 2D API 80mm
  - Penambahan unduhan struk otomatis
  - Perbaikan UI/UX Modal Struk & Backend Log

### Revisi #19 — 02.03 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Modul HTML2Canvas Export Struk Tengah):
- Hapus fitur cetak PDF pada modul keranjang RestoPOS, ganti dengan tombol 'Cetak Gambar' menggunakan HTML2Canvas.
- Buat tampilan struk di dalam canvas berukuran tetap 1 halaman dengan perataan teks rata tengah halaman dan justify untuk item…
- UI/UX: Mengganti tombol PDF di area action cart/checkout dengan tombol 'Cetak Gambar' (ikon kamera/gambar). Tampilan…
- Frontend: Integrasi library html2canvas pada komponen struk. Menambahkan state loading saat gambar dirender, tombol…
- Backend: Menyesuaikan payload API public.business_orders dengan kode transaksi ORD- untuk mencatat log cetak…
- Lampiran visual: TerasTech _ AI Landing Page Generator.pdf (44 KB)"
- **Perubahan Diterapkan:**
  - Integrasi html2canvas untuk export struk cetak gambar 80mm
  - Penyesuaian payload API public.business_orders dengan kode transaksi ORD- dan status log

### Revisi #18 — 02.01 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (A4/Letter Centered Receipt Box with Scale-to-Fit):
- Revisi tampilan cetak PDF menggunakan kontainer terpusat dengan transform translate agar struk tercetak di tengah halaman kertas…
- UI/UX: Membuat preview dokumen A4/Letter di layar dengan kartu struk fisik di tengah layar berlatar belakang kontras,…
- Frontend: Mengimplementasikan script JS window.print() yang memanggil stylesheet khusus `@media print { body * {…
- Backend: Menyesuaikan payload API `/api/payment-proofs` dan `/api/orders` agar merender data order ke dalam…
- Lampiran visual: TerasTech _ AI Landing Page Generator.pdf (44 KB)"
- **Perubahan Diterapkan:**
  - Implementasi cetak struk A4/Letter berpusat dengan transform scale-to-fit & update payload backend /api/payment-proofs dan /api/orders
  - Perbaikan styling CSS media print dan preview dokumen struk terpusat

### Revisi #17 — 02.00 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Thermal CSS Centered & Strict Single-Page):
- Revisi layout cetak PDF pada modul RestoPOS agar hasil cetak struk berada tepat di tengah halaman (centered) dengan perataan…
- UI/UX: Menata layout preview cetak di browser agar membungkus struk dengan wrapper flexbox center, menggunakan margin…
- Frontend: Menggunakan `@media print { @page { size: 80mm auto; margin: 0; } body { display: flex; justify-content: center;…
- Backend: Memperbarui endpoint generate PDF di backend untuk mengirim header CSS inline `size: 80mm; margin: 0…
- Lampiran visual: TerasTech _ AI Landing Page Generator.pdf (44 KB)"
- **Perubahan Diterapkan:**
  - Thermal receipt centering & flexbox wrapper fix
  - Global scope function bindings

### Revisi #16 — 01.56 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Layout PDF Grid Simetris dengan Header Terpusat):
- Ubah template cetak PDF struk RestoPOS & KDS menjadi layout CSS Grid simetris yang posisinya di tengah (center).
- Pastikan rincian item pesanan menggunakan perataan justify/rata kanan-kiri dengan garis pemisah putus-putus.
- Perbarui integrasi API backend pada /api/orders agar mencetak format PDF grid ini dengan sempurna.
- UI/UX: Menerapkan CSS Grid dengan alignment center untuk header/footer dan space-between untuk baris item harga,…
- Frontend: Mengganti styling render PDF dengan template CSS Grid interaktif dan validasi pratinjau cetak langsung di layar…
- Backend: Sinkronisasi parameter cetak pada /api/payment-proofs dan /api/orders untuk memastikan log transaksi…
Lampiran visual: TerasTech _ AI Landing Page…"
- **Perubahan Diterapkan:**
  - Implementasi layout CSS Grid simetris terpusat pada template cetak PDF struk & KDS
  - Sinkronisasi parameter cetak pada /api/orders dan pratinjau canvas PDF

### Revisi #15 — 01.55 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Layout PDF Centered dengan Flexbox & Margin Otomatis):
- Perbarui generator PDF struk pada sistem RestoPOS & KDS untuk membuat hasil cetak PDF tampil tepat di tengah halaman (centered)…
- Terapkan container flexbox pada struktur HTML cetak, ukuran font item yang proporsional, serta pastikan endpoint POST /api/orders…
- UI/UX: Gunakan layout container terpusat (margin: 0 auto) dengan lebar kanvas PDF disesuaikan ukuran thermal…
- Frontend: Update komponen generate PDF React/Vue untuk menerapkan wrapper cetak CSS @media print dengan properti flexbox…
- Backend: Perbarui payload data cetak pada endpoint /api/orders dan pastikan record public.business_orders dengan…
- Lampiran visual: TerasTech _ AI Landing Page Generator.pdf (44 KB)"
- **Perubahan Diterapkan:**
  - Optimasi layout PDF/cetak thermal berpusat (centered) dengan flexbox wrapper dan margin otomatis
  - Penyempurnaan endpoint POST /api/orders dan payload business_orders

### Revisi #14 — 01.51 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Format Struk Thermal 80mm Lebar & Kolom Grid Rapi):
- Ubah layout cetak struk menjadi format thermal 80mm (kontainer 576px).
- Gunakan CSS Grid dengan struktur kolom kiri untuk nama item (max-width 70%) dan kolom kanan untuk harga (auto), perbesar margin…
- UI/UX: Memperlebar kontainer cetak ke 576px (thermal 80mm), membuat struktur 2 kolom terpisah antara deskripsi item…
- Frontend: Menggunakan CSS Grid dengan template '1fr auto' pada baris item pesanan dan subtotal, serta menyematkan…
- Backend: Menambahkan opsi konfigurasi printer_width ('58mm' | '80mm') di tabel PostgreSQL site settings dan…
- Lampiran visual: struk-ORD-999812.png (42 KB)"
- **Perubahan Diterapkan:**
  - Ubah kontainer struk thermal menjadi 80mm (576px)
  - Tambahkan CSS Grid '1fr auto' untuk tata letak nama item dan harga yang rapi
  - Perbarui modal dan cetak kanvas sesuai spesifikasi thermal 80mm

### Revisi #13 — 01.50 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Perbaikan Layout Thermal 58mm Standard & Auto-Wrap):
- Update template struk cetak POS untuk thermal 58mm.
- Ubah CSS print preview dan @media print agar lebar kontainer tepat 384px, padding kiri-kanan 4mm, aktifkan text-wrap otomatis…
- UI/UX: Menyesuaikan lebar kontainer cetak ke 384px (thermal 58mm), padding 4mm, serta mengubah hierarki font nama menu…
- Frontend: Menambahkan CSS @media print dengan properti @page { size: 58mm auto; margin: 0; } dan flexbox wrapping pada…
- Backend: Memperbarui template payload JSON di public.business_orders dengan menyertakan parameter ukuran kertas…
- Lampiran visual: struk-ORD-999812.png (42 KB)"
- **Perubahan Diterapkan:**
  - Optimasi template thermal 58mm dengan kontainer persis 384px, padding 4mm, auto-wrap nama menu/catatan, serta update payload public.business_orders

### Revisi #12 — 01.46 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Perbaiki hanya modal **Struk Transaksi Sukses** dan fungsi cetak di `<script>` (jangan ubah bagian katalog menu & KDS):
1. Pastikan di bagian bawah modal struk **hanya ada 2 tombol**: **Cetak Struk** dan **Tutup**.
2. Ubah fungsi tombol **Cetak Struk** agar menggunakan **HTML5 `<canvas>`** (tanpa library eksternal) untuk:
   - Menggambar ulang seluruh isi struk saat ini (nama toko, alamat, No. Transaksi, waktu, meja, kasir, daftar item + qty + harga, subtotal, pajak, TOTAL, metode bayar, dan footer) menjadi gambar `.png` yang tajam dan rapi.
   - Otomatis **mengunduh file gambar tersebut** (`struk-${orderId}.png`) ke folder Downloads / File Manager laptop maupun HP.
   - Sekaligus memicu `window.print()` jika browser mengizinkannya."
- **Perubahan Diterapkan:**
  - Menyederhanakan tombol modal struk menjadi 2 (Cetak Struk & Tutup)
  - Menambahkan fungsi Cetak Struk berbasis HTML5 canvas untuk export PNG otomatis dan window.print

### Revisi #11 — 01.30 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Minimalist Receipt Modal (Cetak & Tutup Saja)):
- Revisi komponen modal sukses checkout pada RestoPOS & KDS: hapus seluruh tombol navigasi dan sisakan persis dua tombol aksi di…
- Tombol "Cetak Struk" harus memicu fungsi JavaScript window.print() dengan layout cetak kertas thermal yang bersih seperti…
- UI/UX: Ubah modal sukses transaksi ber-palet matcha (`bg-emerald-50`, border `border-emerald-200`). Hilangkan tombol…
- Frontend: Buat komponen React `ReceiptModal.tsx` yang menerima state pesanan dari keranjang. Tambahkan event handler…
- Backend: Simpan data transaksi ke tabel PostgreSQL `public.business_orders` menggunakan format kode unik…
- Lampiran visual: Screenshot 2026-12-30 012255.png (102 KB)"
- **Perubahan Diterapkan:**
  - Minimalist Receipt Modal matcha styling (bg-emerald-50, border-emerald-200)
  - Removed extra nav buttons from receipt modal leaving exactly two buttons: Cetak Struk and Tutup
  - Clean thermal layout printing & PostgreSQL business_orders persistence hook

### Revisi #10 — 01.20 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan agar Cetak Struk nya benar benar bisa di cetak dan di  unduh di perangkat yang membuka atau mengakses website tersebut, terserah unduh otomatis atau unduh manual yang penting terunduh"
- **Perubahan Diterapkan:**
  - Menambahkan fungsi unduh struk via Blob text/HTML dan meningkatkan fungsi Cetak & Unduh Struk

### Revisi #9 — 01.16 (Mode Chat • Fallback Lokal)
- **Instruksi Klien:** "Ubah fungsionalitas tombol pada modal Preview Struk Thermal agar mengekspor struk menjadi file PDF menggunakan library jsPDF/html2pdf, simpan status order ke public.business_orders melalui POST /api/orders, dan tampilkan notifikasi unduh sukses.

Rencana Teknis 3 Lapis:
- UI/UX: Menambahkan ikon unduh dan teks 'Simpan PDF' berdampingan dengan tombol cetak di modal, memberikan opsi ganda bagi kasir.
- Frontend: Mengintegrasikan library client-side PDF generator untuk mengubah tampilan preview struk menjadi file .pdf dan memicu unduhan otomatis ke perangkat.
- Backend: Menyimpan file log transaksi struk ke server, mencatat status cetak pada tabel `public.business_orders`, dan memperbarui status pembayaran di endpoint `/api/orders`.

Permintaan Asli Klien: saya ingin bagian Keranjang Pesanan letaknya di bawah bagian Daftar Menu | perkecil tampilan Keranjang Pesanan, dan buatkan halaman terpisah antara Daftar Menu dan Keranjang Pesanan, ada tombol Daftar Menu yang menampilkan menu menu nya, dan ada tombol Keranjang yang menampilkan keranjang pesanan | di bagian ini untuk Cetak Struk nya masih belum berfungsi dan belum bisa mencetak struk

Lampiran Visual Referensi: Screenshot 2026-12-30 011509.png (115 KB)"
- **Perubahan Diterapkan:**
  - Gagal merevisi customHtml via gemini-3.5-flash-lite: Server Gemini API sedang sibuk sementara (Gemini API (gemini-3.5-flash-lite) HTTP 503 — This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.). Sistem sudah mencoba retry otomatis.. Silakan coba kirim ulang.

### Revisi #8 — 01.13 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Ubah struktur website RestoPOS & KDS menjadi halaman terpisah antara Katalog Menu dan Keranjang Pesanan. Buat tombol navigasi khusus ('Daftar Menu' dan 'Keranjang' dengan badge counter). Perkecil ukuran tampilan komponen Keranjang Pesanan menjadi ringkas dan letakkan pada view terpisah. Gunakan tema matcha (#2E5A44), font sans, dan pastikan alur checkout 'Jadwalkan Survei Lokasi' terhubung ke public.business_orders dengan kode ORD-.

Rencana Teknis 3 Lapis:
- UI/UX: Membuat 2 view terpisah ('view-menu' dan 'view-cart'). Di view-menu, tampilkan 4 paket RestoPOS & KDS dengan layout grid 2 kolom di HP. Tambahkan bottom navigation bar sticky dengan tombol 'Daftar Menu' dan badge counter 'Keranjang Pesanan' yang diperkecil (compact summary card). Palet warna matcha (#2E5A44).
- Frontend: Implementasi state routing lokal (activeTab: 'menu' | 'cart'). Ketika item dipilih dari katalog, update state array cart di React, tampilkan badge angka pada tombol Keranjang di bottom bar. Halaman keranjang menampilkan ringkasan item dengan tombol quantity (+/-) yang diperkecil dan tombol aksi 'Jadwalkan Survei Lokasi'.
- Backend: Payload POST /api/sites diperbarui dengan struktur navigasi SPA multi-view. Transaksi checkout mengirim data order ke public.business_orders dengan kode prefiks ORD- dan payload JSON item keranjang yang divalidasi sebelum disimpan ke PostgreSQL.

Permintaan Asli Klien: saya ingin bagian Keranjang Pesanan letaknya di bawah bagian Daftar Menu | perkecil tampilan Keranjang Pesanan, dan buatkan halaman terpisah antara Daftar Menu dan Keranjang Pesanan, ada tombol Daftar Menu yang menampilkan menu menu nya, dan ada tombol Keranjang yang menampilkan keranjang pesanan"
- **Perubahan Diterapkan:**
  - Ubah struktur SPA menjadi halaman terpisah antara Katalog Menu dan Keranjang Pesanan
  - Tambah tombol navigasi khusus 'Daftar Menu' dan 'Keranjang' dengan badge counter
  - Terapkan palet warna matcha (#2E5A44) dan perkecil komponen Keranjang Pesanan, serta hubungkan aksi 'Jadwalkan Survei Lokasi' ke public.business_orders dengan prefiks ORD-

### Revisi #7 — 01.12 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "maksudnya di tombol Daftar Menu hanya menampilkan Daftar daftar Menu nya saja, dan untuk bagian Keranjang Pesanan ada di dalaman halaman tombol Keranjang"
- **Perubahan Diterapkan:**
  - Memisahkan Daftar Menu dan Keranjang Pesanan dengan tombol tab navigasi sub-menu POS yang interaktif dan responsif
  - Memperbarui inisialisasi aplikasi agar tab default Daftar Menu tampil dengan benar

### Revisi #6 — 01.10 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "perkecil tampilan Keranjang Pesanan, dan buatkan halaman terpisah antara Daftar Menu dan Keranjang Pesanan, ada tombol Daftar Menu yang menampilkan menu menu nya, dan ada tombol Keranjang yang menampilkan keranjang pesanan"
- **Perubahan Diterapkan:**
  - Pisahkan halaman Daftar Menu dan Keranjang Pesanan di tab POS
  - Perkecil tampilan dan rapikan layout Keranjang Pesanan

### Revisi #5 — 01.08 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Geser komponen Keranjang Pesanan ke bawah section Daftar Menu dengan latar belakang #F1F8F5, tambahkan animasi smooth scroll saat item ditambahkan, dan gunakan kode transaksi BKG-POS pada endpoint /api/orders.

Rencana Teknis 3 Lapis:
- UI/UX: Pindahkan DOM container keranjang (#cart-section) dari sidebar kanan ke bawah grid daftar menu (#menu-grid) dengan padding y-12. Terapkan latar belakang #F1F8F5 (matcha-light) untuk membedakan area checkout.
- Frontend: Update state management React/Alpine.js untuk trigger event 'add-to-cart' agar melakukan smooth scroll otomatis ke section Keranjang di bawah bagi pengguna mobile.
- Backend: Simpan payload order ke tabel public.business_orders dengan format kode transaksi BKG-POS-[timestamp] via POST /api/orders dan pastikan PRD.md diperbarui.

Permintaan Asli Klien: saya ingin bagian Keranjang Pesanan letaknya di bawah bagian Daftar Menu"
- **Perubahan Diterapkan:**
  - Pindahkan DOM keranjang ke bawah menu grid dengan bg #F1F8F5
  - Implementasi smooth scroll & endpoint /api/orders dengan format BKG-POS

### Revisi #4 — 01.07 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan bagian Keranjang Pesanan letaknya di bawah Daftar Menu"
- **Perubahan Diterapkan:**
  - Memindahkan bagian Keranjang Pesanan ke bawah Daftar Menu dengan merestrukturisasi grid POS dan menyesuaikan penempatan komponen JS terkait

### Revisi #3 — 01.06 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan halaman Daftar Menu dan Keranjang Pesanan jadi terpisah"
- **Perubahan Diterapkan:**
  - Pisahkan navigasi Daftar Menu (pos) dan Keranjang Pesanan (cart) menjadi halaman/tab terpisah
  - Perbarui fungsi switchTab dan render UI agar responsif terhadap tab baru

### Revisi #2 — 01.05 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "pisahkan halaman Daftar Menu dan Keranjang Pesanan"
- **Perubahan Diterapkan:**
  - Pisahkan halaman Daftar Menu dan Keranjang Pesanan via switchTab
  - Perbarui handler DOM dan navigasi tab POS

### Revisi #1 — 01.04 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "perbagus tampilan Kasir POS, Dapur KDS, dan Rekap Finansial, kemudian di halaman Dapur KDS dan Rekap Finansial buatkan kosong atau belum ada pesanan dan riwayat, kalau sudah ada pesanan di tombol Dapur KDS buatkan angka agar tau ada berapa pesanan"
- **Perubahan Diterapkan:**
  - Mempercantik UI POS, KDS & Finansial
  - Mengatur state awal KDS dan Riwayat Finansial kosong dengan badge angka dinamis
