# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 23.09.06 |
| **Brand / Produk Klien** | KasirPro Resto & KDS |
| **Slug Proyek** | `kasirpro-resto-kds` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 2 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirpro-resto-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirpro-resto-kds&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi **POS (Point of Sale) / Kasir Restoran** yang terintegrasi dengan **Manajemen Dapur (Kitchen Display System / KDS)** dan **Rekap Finansial** dalam satu tampilan aplikasi web modern yang responsif dan siap pakai.
> ### 1. Modul Kasir / Front of House (FOH):
> - **Daftar Menu Interaktif:** Tampilkan minimal 10 menu restoran (contoh: Lele Goreng Kriuk, Ayam Bakar, Nasi Goreng Spesial, Tahu/Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk, Kopi Susu, Paket Lele + Es Teh, dll.) lengkap dengan harga Rupiah, kategori (**Semua, Makanan, Minuman, Paket**), kotak pencarian real-time, filter kategori, dan tombol **+ Tambah**.
> - **Keranjang Pesanan Dinamis:** Mendukung multi-menu sekaligus, tombol tambah/kurang jumlah (`+` / `-`), hapus item, catatan per item, tombol **Reset**, serta perhitungan subtotal, pajak resto (10%), dan total pembayaran otomatis.
> - **Nomor Meja & Metode Pembayaran:**
>   - Input atau pilihan **Nomor Meja** (contoh: Meja 01 s/d Meja 12).
>   - Pilihan metode pembayaran: **Tunai (Cash)**, **Transfer Bank**, dan **QRIS**.
>   - Khusus **Tunai (Cash)**: sediakan tombol nominal cepat (**Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000**), input nominal manual, dan perhitungan **kembalian otomatis**.
> - **Checkout & Cetak Struk Thermal:** Saat tombol **Selesai / Checkout** ditekan, sistem otomatis:
>   - Membuat **nomor invoice unik** (`INV-...`).
>   - Menampilkan modal **preview struk printer thermal (58mm/80mm)** lengkap dengan tombol cetak (`window.print()`).
>   - Memasukkan pesanan langsung ke **Dashboard Dapur (KDS)** dan **Rekap Finansial**.
> ### 2. Modul Dashboard Dapur & Rekap Produksi Massal (KDS):
> - **Rekap Produksi Otomatis (Batch Summary):** Agregasi otomatis seluruh menu dari semua invoice yang sedang aktif/antre (misalnya dari beberapa invoice berbeda yang masing-masing memesan 3, 7, 6, dan 1 porsi Lele, sistem langsung menampilkan total: **"Lele Goreng Kriuk: 17 porsi perlu digoreng"** dan **"Es Teh Manis Jumbo: 10 gelas perlu dibuat"**).
> - **Daftar Antrean Per Invoice / Meja:** Menampilkan kartu setiap invoice lengkap dengan nomor meja, rincian menu, catatan, dan tombol ubah status (**Antre → Dimasak → Siap Antar → Selesai**) agar setelah dimasak massal, pesanan mudah dipisahkan kembali sesuai meja masing-masing.
> - Sediakan 2-3 data contoh invoice awal di KDS agar fitur agregasi produksi langsung terlihat bekerja saat halaman pertama kali dibuka.
> ### 3. Modul Rekap Finansial:
> - Ringkasan **Total Omzet**, **Total Transaksi**, dan **Menu Paling Laris** yang otomatis diperbarui setiap ada transaksi checkout baru.
> - Pemisahan pemasukan berdasarkan metode pembayaran (**Tunai, Transfer Bank, QRIS**).
> - Tabel riwayat invoice lengkap dengan status, meja, metode bayar, dan total tagihan.
> ### Persyaratan Teknis Wajib:
> - Buat seluruh navigasi tab (**Kasir POS**, **Dapur KDS**, **Rekap Finansial**) berfungsi penuh dalam satu halaman tanpa reload.
> - Pastikan seluruh fungsi JavaScript (`renderMenu`, `addToCart`, `updateQty`, `clearCart`, `setQuickCash`, `checkoutOrder`, `updateOrderStatus`, `renderKDS`, `renderFinancials`, dll.) dideklarasikan lengkap di dalam `<script>` tanpa ada error `ReferenceError`.
> - Pastikan kode HTML, CSS (Tailwind), dan JavaScript ditulis tuntas sampai `</script></body></html>` dan daftar menu langsung ter-render saat halaman dibuka.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** KasirPro Resto & KDS
- **Tantangan Bisnis:** Restoran sering mengalami kesulitan sinkronisasi antara pesanan kasir dan dapur yang menyebabkan antrean lambat, salah hidangan, serta rekap keuangan harian yang berantakan.
- **Target Pasar:** Pemilik restoran, kafe, rumah makan, dan kasir F&B yang membutuhkan sistem POS modern dan manajemen dapur terpadu.
- **Kebutuhan / Alur Utama:** Modul kasir POS interaktif, keranjang dinamis, kalkulator kembalian otomatis, preview struk thermal, KDS agregasi produksi dapur, dan rekap finansial real-time.
- **Nuansa & Warna:** Nuansa warna biru modern dan profesional yang bersih dan cepat diakses untuk operasional cepat restoran.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **KasirPro Resto & KDS** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Nuansa warna biru modern dan profesional yang bersih dan cepat diakses untuk operasional cepat restoran.*.
- **Target Audiens:** Pemilik restoran, kafe, rumah makan, dan kasir F&B yang membutuhkan sistem POS modern dan manajemen dapur terpadu..
- **Keputusan Terakhir:** Design system "clean corporate" (#0284C7) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (65 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk KasirPro Resto & KDS.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (2)

### Revisi #2 — 23.09 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "kembalikan"
- **Perubahan Diterapkan:**
  - Mengembalikan kode HTML penuh dengan integritas tag penutup script dan html yang utuh
  - Menyempurnakan sinkronisasi global function dan event handler POS & KDS

### Revisi #1 — 23.07 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "perbagus tampilan halaman Kasir POS, Dapur KDS, dan Rekap Finansial"
- **Perubahan Diterapkan:**
  - Redesain halaman Kasir POS dengan layout grid kategori modern & keranjang sticky interaktif
  - Peningkatan Dapur KDS dengan sistem kanban status order & kartu batch produksi warna-warni
  - Perapian Rekap Finansial dengan metrik card modern dan tabel riwayat transaksi responsif
