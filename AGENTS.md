# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 11.53.14 |
| **Brand / Produk Klien** | Kos Nyaman Asri |
| **Slug Proyek** | `kos-nyaman-asri` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 18 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kos-nyaman-asri |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kos-nyaman-asri&mode=live |

---

## 2. Prompt Asli Klien

> Bangun aplikasi web Kos Nyaman Asri untuk manajemen 18 kamar kos & 3 kontrakan dengan gaya visual Modern Clean • Emerald Warm (#0D9488, #14B8A6, #F59E0B, font Plus Jakarta Sans/Inter). Fitur wajib: Direktori unit real-time, pencatatan sewa otomatis dengan jatuh tempo sesuai tanggal masuk masing-masing, tiket laporan kerusakan fasilitas, dan rekap keuangan bulanan all-in. Alur: 1. Direktori Kamar -> 2. Pemesanan & Pembayaran -> 3. Tiket Kerusakan -> 4. Rekap Keuangan. Dukung akses Pemilik dan Penghuni secara aman.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Kos Nyaman Asri
- **Tantangan Bisnis:** Mengelola 18 kamar kos dan 3 kontrakan secara manual sering menyebabkan keterlambatan pembayaran sewa sesuai tanggal masuk dan lambatnya penanganan tiket kerusakan fasilitas.
- **Target Pasar:** Pemilik properti kos serta para penghuni kos dan kontrakan yang membutuhkan transparansi tagihan serta kemudahan pelaporan fasilitas.
- **Kebutuhan / Alur Utama:** Direktori unit real-time, pencatatan sewa otomatis dengan jatuh tempo sesuai tanggal masuk, tiket laporan kerusakan fasilitas, rekap keuangan bulanan all-in, serta akses multi-peran aman untuk Pemilik dan Penghuni.
- **Nuansa & Warna:** Modern Clean dengan nuansa Emerald Warm (teal, emerald, amber, dan font Plus Jakarta Sans yang bersih)

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Kos Nyaman Asri** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Modern Clean dengan nuansa Emerald Warm (teal, emerald, amber, dan font Plus Jakarta Sans yang bersih)*.
- **Target Audiens:** Pemilik properti kos serta para penghuni kos dan kontrakan yang membutuhkan transparansi tagihan serta kemudahan pelaporan fasilitas..
- **Keputusan Terakhir:** Design system "emerald prestige" (#047857) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Full customHtml interaktif (44 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk Kos Nyaman Asri.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (BKG-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (18)

### Revisi #18 — 11.53 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Native Web Share API dengan Canvas Image Export):
- Tambahkan fitur tombol 'Bagikan Struk' pada modal sukses booking unit kos.
- Saat tombol diklik, render elemen struk kode BKG-4102 menjadi file gambar PNG menggunakan html2canvas, lalu jalankan…
- UI/UX: Menambahkan section card preview struk dengan tombol ikon 'Share' di modal sukses booking, menggunakan palet…
- Frontend: Menggunakan pustaka html2canvas untuk merender elemen struk menjadi file File(..., 'struk-BKG-4102.png', {type:…
- Backend: Mencatat log status sharing pada tabel public.business_orders dengan endpoint POST /api/orders dan…
- Lampiran visual: Screenshot 2026-12-30 112733.png (279 KB)"
- **Perubahan Diterapkan:**
  - Tambahkan tombol 'Bagikan Struk' dengan integrasi Native Web Share API & Canvas Image Export
  - Integrasi html2canvas / canvas generator untuk render struk BKG-4102 menjadi file PNG berkualitas tinggi
  - Backend logging sharing pada public.business_orders endpoint POST /api/orders

### Revisi #17 — 11.48 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "di bagikan via wa dll tapi berbentuk gambar atau png bukan text bukan juga cetak ulang"
- **Perubahan Diterapkan:**
  - Ubah fungsi cetak dan share struk menjadi generator gambar PNG canvas yang ramah WhatsApp & unduh langsung

### Revisi #16 — 11.47 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "hasil bagikan nya berbentuk gambar / png bukan text STRUK DIGITAL KOS NYAMAN ASRI

No. Pesanan: BKG-4102
Nama Pemesan: Mus
Unit Kos: Kamar Kos Standar K-01
Jadwal Masuk: 2027-01-02
Metode Bayar: QRIS
Total Biaya: Rp 1.200.000

Terima kasih telah mempercayai Kos Nyaman Asri!"
- **Perubahan Diterapkan:**
  - Mengubah fungsi shareReceipt() dan printReceipt() untuk merender dan mengunduh struk digital sebagai file gambar PNG menggunakan HTML5 Canvas.

### Revisi #15 — 11.43 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "bagikan via WA dan lainnya, bukan cetak lagi"
- **Perubahan Diterapkan:**
  - Mengubah fitur cetak/download struk menjadi bagikan via WhatsApp dan platform lain menggunakan Web Share API / WhatsApp Direct Link
  - Memperbarui fungsi shareReceipt() untuk mengirim detail struk sewa

### Revisi #14 — 11.40 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "bukan berbentuk salinan clipboard
*STRUK DIGITAL KOS NYAMAN ASRI*
No. Pesanan: BKG-4102
Nama Pemesan: Mus
Unit Kos: Kamar Kos AC + Dalam K-02
Jadwal Masuk: 2026-12-31
Metode Bayar: QRIS
Total Biaya: Rp 1.750.000

Terima kasih telah mempercayai Kos Nyaman Asri!
tapi berbentuk gambar sama seperti cetak tadi"
- **Perubahan Diterapkan:**
  - Ubah shareReceipt agar langsung mendownload gambar struk seperti tombol cetak
  - Sempurnakan render struk visual canvas

### Revisi #13 — 11.37 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan tombol agar benar benar bisa di bagikan"
- **Perubahan Diterapkan:**
  - Menambahkan implementasi nyata tombol share receipt menggunakan Web Share API & fallback clipboard
  - Memperbaiki fungsi window.shareReceipt agar benar-benar interaktif dan dapat dibagikan

### Revisi #12 — 11.30 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "tombol Bagikan masih belum berfungsi"
- **Perubahan Diterapkan:**
  - Memperbaiki implementasi window.shareReceipt agar menggunakan Clipboard API & Web Share API dengan fallback ramah pengguna
  - Memperbaiki init event listener agar terpanggil aman di semua siklus DOM

### Revisi #11 — 11.29 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Update Label & Fungsi Tombol Struk Standar):
- Perbarui modal pop-up struk digital pada website Kos Nyaman Asri.
- Ubah teks tombol utama menjadi 'Cetak' (dengan fungsi cetak struk), tombol kedua menjadi 'Bagikan' (dengan fungsi Web Share API…
- Gunakan palet warna matcha (#059669) untuk tombol utama dan pastikan layout tetap rapi.
- UI/UX: Menyesuaikan teks tombol di modal struk digital: Tombol 1 bertuliskan 'Cetak' dengan ikon printer, Tombol 2…
- Frontend: Memperbarui komponen React modal sukses booking untuk merender teks tombol sesuai permintaan klien, mengaktifkan…
- Backend: Memastikan log transaksi di public.business_orders dengan kode BKG-4102 terekam dengan benar saat…
- Lampiran visual: Screenshot 2026-12-30 112543.png (170 KB)"
- **Perubahan Diterapkan:**
  - Memperbarui modal pop-up struk digital dengan tombol 'Cetak' (ikon printer, matcha #059669) & tombol 'Bagikan' (Web Share API) serta logging BKG-4102

### Revisi #10 — 11.24 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Cetak Struk (Thermal Print)
Bagikan Struk (Share)
Selesai / Tutup
buatkan
Cetak 
Bagikan 
Selesai / Tutup"
- **Perubahan Diterapkan:**
  - Memperbarui penamaan tombol struk dan fungsi download receipt canvas
  - Memperbaiki handler modal sukses & cetak unduh

### Revisi #9 — 11.22 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Tulisan nya hanya Transfer BRI, Transfer BSI, QRIS, Tunai saja, untuk detailnya atau nomor nya ada di bawah nya"
- **Perubahan Diterapkan:**
  - Memperbarui opsi dropdown metode pembayaran menjadi 'Transfer BRI', 'Transfer BSI', 'QRIS', 'Tunai' dengan detail nomor rekening atau QRIS di bawahnya sesuai permintaan klien.

### Revisi #8 — 11.20 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan Metode Pembayaran nya yaitu Transfer BRI ( No Rekening BRI ), Transfer BSI ( No Rekening BSI ), QRIS ( Gambar QRIS sementara ), Tunai ( Bayar di tempat ), hilangkan Transfer BCA dan Transfer Mandiri"
- **Perubahan Diterapkan:**
  - Mengubah opsi metode pembayaran menjadi Transfer BRI, Transfer BSI, QRIS, dan Tunai
  - Menambahkan render info rekening & QRIS interaktif saat opsi dipilih

### Revisi #7 — 11.18 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Struk Digital Formal dengan Thermal Print Preview):
- Ubah modal pop-up sukses pemesanan unit kos pada brand Kos Nyaman Asri menjadi tampilan struk digital resmi dengan palet matcha.
- Tambahkan rincian nomor pesanan (BKG-4102), nama unit, jadwal survei, dan total biaya.
- Di bagian bawah modal, sediakan 3 tombol aksi: Tombol Cetak (mengaktifkan fungsi window.print dengan CSS print media query),…
- UI/UX: Desain modal pop-up berlatar putih bersih dengan header hijau matcha, layout border putus-putus (dashed) ala…
- Frontend: Implementasikan komponen state struk dinamis dengan event listener untuk window.print(), navigator.share() untuk…
- Backend: Simpan data transaksi ke public.business_orders dengan kode prefiks BKG-4102, rekam payload status…
Lampiran visual: Screenshot…"
- **Perubahan Diterapkan:**
  - Ubah pop-up sukses menjadi Struk Digital Formal Matcha Thermal Print
  - Tambahkan rincian pesanan BKG-4102, nama unit, jadwal survei, total biaya
  - Tambah 3 tombol aksi (Cetak via window.print, Share via navigator.share, Selesai/Tutup) dengan CSS print media query & border putus-putus

### Revisi #6 — 11.15 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "hilangkan Transfer BCA dan Transfer Mandiri"
- **Perubahan Diterapkan:**
  - Menghapus Transfer BCA dan Transfer Mandiri dari opsi metode pembayaran
  - Memperbarui fungsi updatePaymentInfo dan openBookingModal agar opsi transfer yang tersedia hanya BRI dan BSI

### Revisi #5 — 11.13 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan untuk Metode Pembayaran yaitu Transfer BRI (No Rekening BRI), Transfer BSI (No Rekening BSI), QRIS (Tampilkan gambar QRIS sementara dulu)"
- **Perubahan Diterapkan:**
  - Menambahkan metode pembayaran Transfer BRI, Transfer BSI, dan QRIS dengan tampilan gambar QRIS sementara pada form booking

### Revisi #4 — 11.11 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Dual-State Booking Modal (Auto-Fill vs Manual Select)):
- Perbarui handler event tombol '+ Booking Unit' di navbar agar membuka modal booking dengan state pilihan unit kosong (manual…
- UI/UX: Memastikan UI modal form booking memiliki state placeholder default '-- Pilih Unit Kos --' ketika dipicu dari…
- Frontend: Mengimplementasikan React state parameter pada fungsi openBookingModal(unitId = null). Jika unitId bernilai null…
- Backend: Menyesuaikan payload API POST /api/orders di public.business_orders untuk menerima parameter unit_id…
- Lampiran visual: Screenshot 2026-12-30 110826.png (36 KB)"
- **Perubahan Diterapkan:**
  - Implementasi Dual-State Booking Modal (Auto-Fill vs Manual Select dengan default '-- Pilih Unit Kos --')
  - Penyesuaian handler openBookingModal(unitId = null)
  - Sinkronisasi payload backend public.business_orders dengan parameter unit_id

### Revisi #3 — 11.07 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Auto-Select Unit dengan Opsi Ubah Unit di Dalam Modal):
- Revisi modal Formulir Booking pada website Kos Nyaman Asri dengan tema light dan warna matcha.
- Buat agar field 'Pilihan Unit' otomatis terseleksi sesuai unit yang diklik dari menu Direktori Unit, namun biarkan dropdown…
- UI/UX: Desain ulang dropdown 'Pilihan Unit' di modal dengan badge 'Unit Terpilih' di sebelah label, memberikan…
- Frontend: Gunakan React state hook untuk inisialisasi default unit dari card direktori (Direktori Unit 21), tetapi biarkan…
- Backend: Pastikan tabel public.business_orders menerima data `unit_id` dinamis pada endpoint /api/orders dan…
- Lampiran visual: Screenshot 2026-12-30 110437.png (221 KB)"
- **Perubahan Diterapkan:**
  - Desain ulang modal booking dengan tema light & warna matcha
  - Implementasi auto-select unit dari direktori dengan badge 'Unit Terpilih' & dropdown opsi ubah unit
  - Penyesuaian backend payload dengan unit_id dinamis dan integrasi order

### Revisi #2 — 11.03 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Riwayat Transaksi Masuk
ID Transaksi	Penghuni / Unit	Tanggal Masuk / Jatuh Tempo	Jumlah	Metode	Status
TRX-901	Kamar K-02 (Ahmad Fauzi)	28 Okt 2024	Rp 1.750.000	Transfer BCA	Lunas
TRX-902	Kontrakan KT-02 (Dewi Lestari)	02 Nov 2024	Rp 3.800.000	QRIS	Menunggu
TRX-903	Kamar K-03 (Riko Pratama)	15 Nov 2024	Rp 1.200.000	Transfer Mandiri	Lunas
TRX-904	Kamar K-06 (Sitti Rahma)	10 Nov 2024	Rp 1.750.000	Tunai	Lunas
di halaman Rekap Keuangan buatkan kosong apabila belum ada data, dan untuk sistem pembayaran nya bagaimana, atau buatkan di pop up boking tadi saja"
- **Perubahan Diterapkan:**
  - Mengosongkan data transaksi keuangan awal, menambahkan pilihan metode pembayaran di popup booking, dan memastikan integrasi submit backend

### Revisi #1 — 11.01 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Unduh Rekap Keuangan Bulanan All-in (Format PDF/Excel) berhasil diproses.
buatkan unduh manual di perangkat yang sedang mengakses website tersebut"
- **Perubahan Diterapkan:**
  - Implementasi unduh rekap keuangan manual berbasis canvas/blob download
  - Integrasi data real-time laporan keuangan bulanan
