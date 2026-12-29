# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 23.16.50 |
| **Brand / Produk Klien** | RestoPOS & KDS |
| **Slug Proyek** | `restopos-kds` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 1 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=restopos-kds&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web **POS (Point of Sale) / Kasir Restoran**, **Kitchen Display System (KDS)**, dan **Rekap Finansial** dalam satu halaman (Single Page Application) yang modern, responsif, dan siap pakai menggunakan **HTML5, Tailwind CSS CDN, Lucide Icons CDN, dan Vanilla JavaScript**.
> ### Desain & Arah Visual (UI/UX):
> - Gunakan gaya **modern clean SaaS** dengan font **Plus Jakarta Sans** (Google Fonts), nuansa warna utama **emerald/teal** atau **slate-indigo**, latar bersih (`#F8FAFC`), kartu putih dengan *subtle border* dan *soft shadow*.
> - **Header Sticky:** Logo & nama aplikasi (**RestoPOS & KDS**), navigasi tab (**Kasir POS**, **Dapur KDS**, **Rekap Finansial**) dengan *badge* jumlah antrean dapur aktif, serta jam digital real-time.
> - Gunakan ikon dari **Lucide Icons** untuk seluruh tombol dan indikator (jangan mengandalkan emoji berlebihan).
> - Wajib responsif penuh: nyaman digunakan di layar **tablet/desktop kasir** maupun **smartphone**.
> ### 1. Modul Kasir / Front of House (FOH):
> - **Layout Split 2 Kolom** (kiri: katalog menu ±65%, kanan: keranjang pesanan sticky ±35%).
> - **Daftar Menu Interaktif (10–12 item):** Minimal mencakup kategori **Makanan** (Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng), **Minuman** (Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral), dan **Paket** (Paket Lele + Es Teh, Paket Ayam Bakar + Es Jeruk). Setiap kartu menampilkan kategori, visual/ikon menarik, nama, harga Rupiah terformat, dan tombol **+ Tambah**.
> - **Pencarian & Filter Real-Time:** Kotak pencarian nama menu + tombol tab filter (**Semua, Makanan, Minuman, Paket**).
> - **Keranjang Pesanan Dinamis:**
>   - Multi-menu sekaligus, kontrol kuantitas (`-` / `+`), hapus item, kolom catatan singkat per item (misal: *"pedas sedang, tanpa es"*), dan tombol **Reset Keranjang**.
>   - Kalkulasi otomatis: **Subtotal**, **Pajak Resto (10%)**, dan **Total Pembayaran**.
> - **Nomor Meja & Pembayaran:**
>   - Pilihan **Nomor Meja** (Meja 01 s/d Meja 12 atau *Takeaway*).
>   - Pilihan metode pembayaran: **Tunai (Cash)**, **Transfer Bank**, dan **QRIS**.
>   - Khusus **Tunai**: tampilkan tombol nominal cepat (**Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000**), input nominal manual, validasi jika uang kurang, dan hitung **kembalian otomatis**.
> - **Checkout & Preview Struk Thermal:**
>   - Validasi minimal 1 item & nomor meja sebelum checkout.
>   - Saat **Selesai / Checkout** diklik: buat **nomor invoice unik** (`INV-XXXX`), tampilkan **modal preview struk printer thermal (58mm/80mm)** yang rapi lengkap dengan tombol **Cetak Struk** (`window.print()`), lalu otomatis kirim pesanan ke **Dapur KDS** dan **Rekap Finansial**.
> ### 2. Modul Dashboard Dapur & Rekap Produksi Massal (KDS):
> - **Panel Rekap Produksi Otomatis (Batch Cooking Summary):** Agregasi otomatis seluruh item dari semua invoice berstatus **Antre** dan **Dimasak** (contoh: jika Meja 01 pesan 3 Lele, Meja 04 pesan 7 Lele, Meja 07 pesan 6 Lele, Meja 09 pesan 1 Lele → sistem menampilkan kartu besar **"Lele Goreng Kriuk: 17 porsi perlu digoreng"** dan total minuman yang perlu dibuat sekaligus).
> - **Papan Antrean Per Invoice / Meja:** Kartu tiap invoice menampilkan nomor invoice, meja, waktu masuk, daftar item beserta catatan, serta tombol transisi status (**Antre → Dimasak → Siap Antar → Selesai**). Saat status diubah ke **Siap Antar / Selesai**, angka pada **Batch Summary** otomatis berkurang.
> - Sertakan **3 data contoh invoice awal** yang sedang antre/dimasak agar fitur agregasi produksi massal langsung terlihat bekerja saat halaman pertama kali dibuka.
> ### 3. Modul Rekap Finansial:
> - **Kartu KPI Ringkasan:** **Total Omzet**, **Total Transaksi**, **Rata-rata Nilai Invoice**, dan **Menu Terlaris** (semuanya ter-update otomatis setiap ada transaksi baru).
> - **Rincian Per Metode Pembayaran:** Pemisahan total pemasukan dari **Tunai**, **Transfer Bank**, dan **QRIS**.
> - **Tabel Riwayat Invoice:** Menampilkan seluruh transaksi (invoice, meja, ringkasan item, metode bayar, status dapur, dan total tagihan) lengkap dengan dukungan `overflow-x-auto` untuk layar kecil.
> ### Standar Teknis Wajib:
> - Seluruh navigasi tab (**Kasir POS**, **Dapur KDS**, **Rekap Finansial**) berpindah tampilan secara instan tanpa reload halaman.
> - Simpan state sementara di memori / `localStorage` agar data menu, keranjang, dan transaksi terasa hidup.
> - **Semua fungsi JavaScript** (`renderMenu`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, `renderFinancials`, `switchTab`) wajib dideklarasikan lengkap di scope global (`window`) di dalam `<script>` tanpa ada `ReferenceError`.
> - Panggil fungsi inisialisasi (`renderMenu`, `renderKDS`, `renderFinancials`, `lucide.createIcons()`) secara langsung di akhir `<script>` dengan pengecekan `document.readyState` agar tampilan langsung ter-render di dalam `<iframe srcDoc>`.
> - Pastikan seluruh kode HTML, CSS, dan JavaScript ditulis tuntas hingga tag penutup `</script></body></html>`.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** RestoPOS & KDS
- **Tantangan Bisnis:** Mengoptimalkan operasional restoran dari kasir, manajemen antrean dapur, hingga rekap finansial harian dalam satu sistem yang cepat dan akurat.
- **Target Pasar:** Pemilik restoran, kasir, dan chef/koki yang membutuhkan sistem POS dan KDS modern serta real-time.
- **Kebutuhan / Alur Utama:** Modul kasir POS split layout, manajemen dapur KDS dengan rekap produksi massal, kalkulasi pajak otomatis, preview struk thermal, dan rekap finansial real-time.
- **Nuansa & Warna:** Nuansa emerald/teal modern clean SaaS dengan latar belakang bersih dan aksen profesional.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **RestoPOS & KDS** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa emerald/teal modern clean SaaS dengan latar belakang bersih dan aksen profesional.*.
- **Target Audiens:** Pemilik restoran, kasir, dan chef/koki yang membutuhkan sistem POS dan KDS modern serta real-time..
- **Keputusan Terakhir:** Design system "emerald prestige" (#047857) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (62 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk RestoPOS & KDS.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (1)

### Revisi #1 — 23.16 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Tampilan HTML dan CSS (Tailwind) halaman **RestoPOS & KDS** ini sudah sangat bagus, jangan ubah desainnya.

Masalahnya: seluruh JavaScript saat ini tidak berjalan (jam masih 00:00:00, badge Dapur KDS masih 0, daftar menu kosong, dan tombol tidak merespons).

Tolong perbaiki dengan cara menulis ulang blok `<script>...</script>` secara LENGKAP, RINGKAS, dan BEBAS ERROR sebelum `</body>`:
1. Pastikan array `menuItems` berisi 10 menu restoran (Lele Goreng Kriuk, Ayam Bakar Madu, Nasi Goreng Spesial, Tahu & Tempe Goreng, Es Teh Manis Jumbo, Es Jeruk Segar, Kopi Susu Gula Aren, Air Mineral, Paket Lele + Es Teh, Paket Ayam + Es Jeruk).
2. Pastikan array `orders` berisi 3 invoice awal berstatus `Antre` / `Dimasak` agar badge Dapur KDS langsung terisi dan fitur rekap produksi massal (batch cooking) langsung terlihat.
3. Jalankan `setInterval` untuk jam digital real-time di header (`00:00:00` → jam saat ini).
4. Deklarasikan semua fungsi di global scope (`window`): `switchTab`, `renderMenu`, `filterCategory`, `addToCart`, `updateQty`, `removeItem`, `clearCart`, `setPaymentMethod`, `setQuickCash`, `calculateChange`, `checkoutOrder`, `closeReceiptModal`, `updateOrderStatus`, `renderKDS`, dan `renderFinancials`.
5. Pastikan elemen DOM target (`id`) yang dipanggil di JS benar-benar cocok dengan `id` elemen yang ada di HTML di atasnya.
6. Panggil semua fungsi inisialisasi (`renderMenu()`, `renderKDS()`, `renderFinancials()`, `updateClock()`) di baris terakhir script dan bungkus dengan `try { ... } catch(e) { console.error(e); }` agar aman."
- **Perubahan Diterapkan:**
  - Melengkapi seluruh blok JavaScript di global scope
  - Memperbaiki fungsi render menu, KDS, dan rekap finansial
  - Mengaktifkan jam real-time dan interaksi kasir
