# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 00.38.11 |
| **Brand / Produk Klien** | RestoPOS & KDS |
| **Slug Proyek** | `restopos-kds` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 5 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web Single Page **RestoPOS & KDS** (Kasir Restoran, Kitchen Display System, dan Rekap Finansial) dalam 1 file HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS yang **ringkas, bersih, dan bebas komentar panjang** agar kode tuntas sampai `</script></body></html>`.
> ### Desain & Navigasi:
> - Gaya modern clean SaaS, font `Plus Jakarta Sans`, warna utama emerald (`#059669`) + slate bersih (`#F8FAFC`).
> - Header sticky: logo **RestoPOS & KDS**, 3 tab (**Kasir POS**, **Dapur KDS** dengan badge jumlah invoice aktif, **Rekap Finansial**), dan jam digital real-time.
> - Responsif penuh (desktop kasir & HP).
> ### 1. Kasir POS (FOH):
> - Split 2 kolom: katalog menu di kiri, keranjang sticky di kanan.
> - Minimal 10 menu (`Makanan`, `Minuman`, `Paket`): Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral, Paket Lele + Es Teh, Paket Ayam + Es Jeruk.
> - Fitur pencarian real-time & filter tab kategori (**Semua, Makanan, Minuman, Paket**).
> - Keranjang dinamis: multi-menu, qty `-`/`+`, hapus item, catatan singkat per item, tombol **Reset**, serta kalkulasi otomatis Subtotal, Pajak Resto 10%, dan Total Bayar.
> - Pilih **Nomor Meja** (Meja 01–12 / Takeaway) & metode bayar (**Tunai, Transfer, QRIS**).
> - Khusus **Tunai**: tombol nominal cepat (**Uang Pas, 10rb, 20rb, 50rb, 100rb**), input manual, dan hitung **kembalian otomatis**.
> - Klik **Selesai & Cetak Struk**: buat invoice unik (`INV-XXXX`), buka modal **preview struk thermal 58mm/80mm** dengan tombol `window.print()`, lalu otomatis masukkan ke **Dapur KDS** dan **Rekap Finansial**.
> ### 2. Dapur KDS (Batch Cooking):
> - **Rekap Produksi Massal Otomatis:** jumlahkan otomatis seluruh item dari semua invoice berstatus `Antre` & `Dimasak` (misal: *"Lele Goreng Kriuk: 17 porsi perlu digoreng"*).
> - **Antrean Per Invoice/Meja:** kartu tiap invoice dengan nomor meja, waktu, daftar menu + catatan, dan tombol status (**Antre → Dimasak → Siap Antar → Selesai**). Saat status jadi `Siap Antar`/`Selesai`, angka Batch Summary otomatis berkurang.
> - Sertakan 3 invoice contoh awal berstatus `Antre`/`Dimasak` agar agregasi langsung terlihat saat halaman dibuka.
> ### 3. Rekap Finansial:
> - KPI ringkasan otomatis: **Total Omzet**, **Total Transaksi**, **Menu Terlaris**.
> - Rincian pemasukan per metode bayar (**Tunai, Transfer, QRIS**).
> - Tabel riwayat invoice lengkap (responsive `overflow-x-auto`).
> ### Aturan Kode Wajib:
> - Tulis HTML, CSS, dan JS secara efisien dan ringkas (tanpa komentar/spasi berlebihan) agar tidak terpotong batas token.
> - Deklarasikan semua fungsi (`switchTab`, `renderMenu`, `filterCategory`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `calculateChange`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, `renderFinancials`) secara global (`window.*`).
> - Panggil fungsi inisialisasi (`renderMenu`, `renderKDS`, `renderFinancials`, `updateClock`, `lucide.createIcons()`) langsung di akhir `<script>` dan pastikan tag penutup `</script></body></html>` lengkap.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** RestoPOS & KDS
- **Tantangan Bisnis:** Restoran sering mengalami kesulitan dalam sinkronisasi pesanan antara kasir (FOH) dan dapur (KDS) secara real-time, yang berpotensi menyebabkan kesalahan menu dan keterlambatan penyajian.
- **Target Pasar:** Pemilik restoran, kafe, rumah makan, dan kasir yang membutuhkan sistem POS dan KDS yang ringkas, cepat, dan mudah dioperasikan.
- **Kebutuhan / Alur Utama:** Kasir POS dengan split katalog & keranjang, KDS dapur dengan rekap produksi massal, kalkulasi pajak & kembalian otomatis, serta rekap finansial real-time.
- **Nuansa & Warna:** Emerald bersih dengan nuansa modern SaaS yang profesional

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **RestoPOS & KDS** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Emerald bersih dengan nuansa modern SaaS yang profesional*.
- **Target Audiens:** Pemilik restoran, kafe, rumah makan, dan kasir yang membutuhkan sistem POS dan KDS yang ringkas, cepat, dan mudah dioperasikan..
- **Keputusan Terakhir:** Design system "emerald prestige" (#047857) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (41 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk RestoPOS & KDS.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (5)

### Revisi #5 — 00.38 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "di bagian Preview Struk Pesanan tombol Cetak tidak berfungsi, buatkan agar tombol tersebut bisa berfungsi dan hasil cetak nya langsung terunduh di semua perangkat (laptop, hp, dll), yang ketika di cetak ada loading langsung terunduh, kalau di laptop terlihat di pojok kanan atas icon unduh"
- **Perubahan Diterapkan:**
  - Memperbaiki fungsi Cetak struk dengan simulasi loading dan auto-download file struk berbasis Blob di semua perangkat
  - Menjamin fungsi global terdaftar rapi tanpa error

### Revisi #4 — 00.21 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "perkecil tampilan Keranjang Pesanan dan buatkan tombol Tambah di setiap menu jadi bukan mengklik menu nya lalu masuk ke keranjang tapi mengklik tombol tambah"
- **Perubahan Diterapkan:**
  - Perkecil keranjang pesanan dan buat tombol Tambah eksklusif pada setiap menu katalog
  - Hapus aksi klik kartu menu masuk keranjang langsung agar lebih presisi
  - Sempurnakan tata letak UI POS dengan grid responsif

### Revisi #3 — 00.19 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan bagian Keranjang Pesanan berada di bawah daftar menu jadi tampilan nya tidak terpotong"
- **Perubahan Diterapkan:**
  - Ubah struktur layout POS menjadi satu kolom vertikal di mana bagian Keranjang Pesanan berada di bawah daftar menu agar tidak terpotong

### Revisi #2 — 00.17 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "perbagus tampilan di setiap halaman Kasir POS, Dapur KDS, Rekap Finansial"
- **Perubahan Diterapkan:**
  - Redesain Tampilan Kasir POS, Dapur KDS, dan Rekap Finansial dengan estetika modern, kartu interaktif yang diperhalus, badge status dinamis, dan tipografi Plus Jakarta Sans & Inter yang elegan.

### Revisi #1 — 00.15 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan kosong atau belum ada pesanan atau apalah itu di halaman Dapur KDS dan Rekap Finansial apabila belum ada pesanan dan riwayat pesanan"
- **Perubahan Diterapkan:**
  - Ubah data awal pesanan (orders) menjadi kosong ([]) agar halaman Dapur KDS dan Rekap Finansial menampilkan state kosong (belum ada pesanan / riwayat) saat aplikasi pertama kali dimuat.
  - Tambahkan tampilan state kosong yang rapi, profesional, dan informatif menggunakan ikon dan teks panduan pada grid KDS, rangkuman batch produksi, tabel riwayat transaksi finansial, serta rekap metode pembayaran.
