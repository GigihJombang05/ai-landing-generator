# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 08.56.05 |
| **Brand / Produk Klien** | SportArena |
| **Slug Proyek** | `sportarena` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 3 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sportarena |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sportarena&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web Single Page **SportArena - Aplikasi Reservasi Lapangan Olahraga** (Booking Lapangan, Manajemen Jadwal, & Kasir Sewa) dalam 1 file HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS yang **ringkas, bersih, dan bebas komentar panjang** agar kode selesai penuh sampai `</script></body></html>`.
> ### Desain & Navigasi:
> - Gaya modern sporty & premium SaaS, font `Plus Jakarta Sans`, warna utama electric indigo (`#4F46E5`), emerald (`#10B981`), dan latar slate bersih (`#F8FAFC`).
> - Header sticky: logo **SportArena**, 3 tab navigasi (**Pilih Lapangan & Booking**, **Jadwal & Status Lapangan**, **Laporan Sewa & Kasir**), serta jam digital real-time.
> - Responsif penuh untuk desktop & smartphone.
> ### 1. Tab Pilih Lapangan & Booking:
> - Filter jenis olahraga: **Semua**, **Futsal**, **Badminton**, **Mini Soccer**, **Tennis**.
> - Tampilkan minimal 6 lapangan (contoh: Lapangan Futsal Vinyl, Futsal Interlock, Badminton Court A, Badminton Court B, Mini Soccer Turf, Tennis Hardcourt) lengkap dengan harga per jam, fasilitas, status ketersediaan, dan foto/ikon representatif.
> - Form booking interaktif (sticky sidebar di kanan):
>   - Nama Pemesan, No. WhatsApp, Pilih Tanggal, Jam Mulai & Selesai (durasi jam), serta Nomor Lapangan.
>   - Perhitungan otomatis: Durasi x Harga Lapangan + biaya sewa raket/sepatu opsional = **Total Tagihan**.
>   - Pilihan metode bayar: **Transfer Bank**, **QRIS**, dan **Tunai di Kasir**.
>   - Tombol **Konfirmasi Booking**: menghasilkan kode booking unik (`RSV-XXXX`), otomatis menampilkan modal **E-Kwitansi / Bukti Booking siap cetak & unduh sebagai gambar (.png via HTML5 canvas)**, serta langsung memperbarui status jadwal lapangan.
> ### 2. Tab Jadwal & Status Lapangan (Time Grid):
> - Tampilan grid waktu per jam (07:00 - 23:00) untuk seluruh lapangan.
> - Kartu blok waktu yang menunjukkan lapangan mana saja yang sedang **Booked (Terisi)**, **Pending Konfirmasi**, atau **Available (Kosong)**.
> - Tombol aksi cepat di setiap booking: **Batalkan**, **Ubah Jam**, atau **Check-In (Mulai Main)**.
> - Sertakan 3 data contoh booking aktif agar grid jadwal langsung terlihat penuh dan fungsional saat dibuka.
> ### 3. Tab Laporan Sewa & Kasir (Finansial):
> - Kartu KPI: **Total Pendapatan Hari Ini**, **Total Jam Terpakai**, **Tingkat Okupansi Lapangan (%)**, dan **Lapangan Paling Favorit**.
> - Grafik mini/progress bar distribusi pemesanan per jenis olahraga.
> - Tabel riwayat transaksi lengkap dengan filter status pembayaran, detail waktu, dan tombol cetak ulang bukti bayar.
> ### Aturan Teknis Wajib:
> - Tulis HTML, CSS, dan JS secara ringkas dan efisien tanpa komentar panjang atau spasi berlebih agar tidak terpotong batas token.
> - Gunakan data contoh awal (3 booking aktif) agar seluruh fitur langsung hidup saat dibuka.
> - Deklarasikan seluruh fungsi secara global (`window.*`): `switchTab`, `renderVenues`, `filterCategory`, `selectVenue`, `calculateTotal`, `confirmBooking`, `downloadReceiptPng`, `renderScheduleGrid`, `renderFinancials`, dan `cancelBooking`.
> - Jalankan inisialisasi (`renderVenues()`, `renderScheduleGrid()`, `renderFinancials()`, `lucide.createIcons()`) langsung di akhir `<script>` dan tutup dengan `</script></body></html>`.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** SportArena
- **Tantangan Bisnis:** Kesulitan mengelola reservasi lapangan olahraga secara real-time, menghindari bentrok jadwal, serta mencatat laporan keuangan sewa secara manual.
- **Target Pasar:** Pengelola dan pemilik venue olahraga (futsal, badminton, mini soccer, tenis) serta komunitas dan pemain yang ingin booking cepat
- **Kebutuhan / Alur Utama:** Sistem booking lapangan interaktif, manajemen jadwal time grid, kalkulator harga otomatis, kasir sewa, dan export e-kwitansi PNG
- **Nuansa & Warna:** Modern sporty & premium SaaS dengan warna electric indigo dan emerald

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **SportArena** dengan palet **Ungu Royal Tech** (`royal` — Primary `#6D28D9`, Secondary `#8B5CF6`) dan nuansa *Modern sporty & premium SaaS dengan warna electric indigo dan emerald*.
- **Target Audiens:** Pengelola dan pemilik venue olahraga (futsal, badminton, mini soccer, tenis) serta komunitas dan pemain yang ingin booking cepat.
- **Keputusan Terakhir:** Design system "clean corporate" (#047857) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (45 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk SportArena.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (CQT-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (3)

### Revisi #3 — 08.56 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Jadwal & Status Lapangan Real-Time
Pantau ketersediaan slot lapangan harian untuk menghindari bentrok.


30/12/2026
Refresh
Jam / Venue	Lapangan Futsal Obsidian Pro	Badminton VIP Court A	Mini Soccer Arena Luxe	Tennis Court Obsidian
07:00	Available	Available	Available	Available
08:00	Available	Available	Available	Available
09:00	Available	
Alex
Pending
Available	Available
10:00	Available	Available	Available	Available
11:00	Available	Available	Available	Available
13:00	Available	Available	Available	Available
14:00	Available	Available	Available	Available
15:00	Available	Available	Available	Available
16:00	Available	Available	Available	Available
17:00	Available	Available	Available	Available
18:00	Available	Available	Available	Available
19:00	Available	Available	Available	Available
20:00	Available	Available	Available	Available
21:00	Available	Available	Available	Available
kenapa available semua, buatkan semuanya normal"
- **Perubahan Diterapkan:**
  - Hapus data dummy Alex pada jadwal
  - Perbaiki render slot agar menampilkan status normal secara dinamis

### Revisi #2 — 08.52 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan kosong atau belum ada data untuk halaman Jadwal Lapangan dan Laporan & Kasir apabila belum ada data jadwal yang di pesan"
- **Perubahan Diterapkan:**
  - Mengosongkan data awal bookingsData menjadi array kosong agar halaman Jadwal Lapangan dan Laporan & Kasir bersih saat belum ada pesanan.

### Revisi #1 — 08.51 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Dark Bold Agency):
- Terapkan gaya referensi Dark Bold Agency untuk SportArena: ubah tema ke mode gelap obsidian elegan dengan aksen cyan/emas yang…
- UI/UX: Gaya Dark Bold Agency: Dark Executive, komposisi Bento Showcase, tipografi Space Grotesk Bold.
- Frontend: Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya Dark Bold Agency secara responsif.
- Backend: Simpan pembaruan paletteId (obsidian), colorMode (dark), dan fontPair ke PostgreSQL (POST /api/sites) &…"
- **Perubahan Diterapkan:**
  - Ubah tema ke Dark Bold Agency (Obsidian #0B0F19, aksen Cyan & Emas)
  - Gunakan tipografi Space Grotesk & Bento Showcase
  - Perbarui penyimpanan backend POST /api/sites untuk paletteId obsidian & colorMode dark
