# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 22.41.48 |
| **Brand / Produk Klien** | KasirKilat Pro |
| **Slug Proyek** | `kasirkilat-pro` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirkilat-pro |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirkilat-pro&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi POS Restoran dan KDS berteknologi tinggi dengan tema Dark Mode profesional dan aksen Amber. Sediakan grid menu interaktif dengan filter kategori, keranjang belanja dinamis ber-catatan, pemilihan nomor meja, modal pembayaran (Tunai dengan tombol cepat Uang Pas, 10rb, 20rb, 50rb, 100rb plus kalkulator kembalian otomatis, Transfer, QRIS), serta cetak struk thermal otomatis. Integrasikan dengan Dashboard KDS yang memiliki fitur Rekap Produksi Otomatis (Batch Summary total item antre) dan manajemen status pesanan (Antre, Dimasak, Siap Antar, Selesai). Lengkapi dengan halaman Rekap Finansial harian/bulanan berdasarkan metode pembayaran.
> Rencana Teknis 3 Lapis:
> - UI/UX: UI/UX: Layout 2 kolom (Grid menu kiri, keranjang dinamis & pembayaran kanan). Hero section POS full-screen tanpa scroll. Palet warna: Dark Slate (#0F172A), Accent Amber/Orange (#F59E0B) untuk tombol aksi cepat, Success Green (#10B981). Tipografi: Inter (sans-serif modern). Section: POS Utama, Grid KDS Dapur, Laporan Keuangan. Responsif penuh untuk Tablet Kasir & TV Layar Dapur.
> - Frontend: Frontend: Keranjang belanja dinamis dengan state management (React Context/Zustand), kalkulator kembalian instan dengan tombol nominal cepat, modal cetak struk thermal CSS (@media print), dan tab status KDS (Antre -> Dimasak -> Siap Antar -> Selesai).
> - Backend: Backend: PostgreSQL tables: public.sites, public.pos_orders (invoice unik, table_id, payment_method, status), public.order_items (item_id, qty, notes), public.kitchen_batch_summary. Endpoints: POST /api/orders, GET /api/orders/active, PATCH /api/orders/:id/status, GET /api/financial/summary. Prefix transaksi: INV-.
> Permintaan Asli Klien: Buatkan aplikasi **POS (Point of Sale) / Kasir Restoran** yang terintegrasi dengan **Manajemen Dapur (Kitchen Display System / KDS)** dan **Rekap Finansial**.
> ### 1. Alur Pemesanan & Kasir (Front of House):
> - Customer datang dan memesan banyak menu sekaligus (keranjang pesanan dinamis dengan jumlah/qty dan catatan per item).
> - Setelah memilih menu, kasir memilih **nomor meja** tujuan.
> - Pilih **metode pembayaran**:
>   - **Tunai (Cash)**: sediakan tombol nominal cepat (**Uang Pas, Rp10.000, Rp20.000, Rp50.000, Rp100.000**) plus input nominal manual dan perhitungan **kembalian otomatis**.
>   - **Transfer Bank**.
>   - **QRIS**.
> - Saat tombol **Selesai / Checkout** ditekan:
>   - Otomatis memicu tampilan **struk siap cetak untuk printer thermal** (58mm/80mm).
>   - Pesanan langsung tersimpan sebagai **invoice unik** dan otomatis terkirim ke **Dashboard Dapur**.
> ### 2. Dashboard Dapur & Rekap Produksi Massal (KDS):
> - Dapur menerima daftar seluruh invoice aktif (misalnya 10 invoice berbeda dengan jumlah pesanan lele masing-masing: 3, 7, 6, 1, dst.).
> - Sediakan fitur **Rekap Produksi Otomatis (Batch Summary)**: sistem menjumlahkan otomatis total bahan/menu yang harus dimasak sekaligus dari seluruh invoice yang sedang antre (contoh: total berapa ekor lele yang harus digoreng, total berapa gelas es teh yang harus dibuat, dll.).
> - Tujuannya agar proses produksi dapur jauh lebih cepat dan efisien (masak sekali untuk banyak pesanan), lalu setelah matang kasir/waiter tinggal **memisahkan kembali sesuai masing-masing invoice** untuk diantar ke **nomor meja** yang tepat.
> - Sertakan tombol status per invoice (Antre → Dimasak → Siap Antar → Selesai).
> ### 3. Rekap Finansial:
> - Ringkasan omzet harian/bulanan otomatis.
> - Pemisahan total pemasukan berdasarkan metode pembayaran (**Tunai, Transfer, QRIS**).
> - Riwayat invoice lengkap beserta jumlah menu terjual dan menu paling laris.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** KasirKilat Pro
- **Tantangan Bisnis:** Pencatatan penjualan dan stok barang masih manual sehingga rawan selisih serta sulit memantau omzet harian.
- **Target Pasar:** Tombol aksi cepat
- **Kebutuhan / Alur Utama:** Rekap Produksi Otomatis (Batch Summary total item antre) dan manajemen status pesanan (Antre
- **Nuansa & Warna:** Hijau Matcha Organik — Hangat, Natural & Artisanal

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **KasirKilat Pro** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Hijau Matcha Organik — Hangat, Natural & Artisanal*.
- **Target Audiens:** Tombol aksi cepat.
- **Keputusan Terakhir:** Design system "dark bold" (#0F766E) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (39 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk KasirKilat Pro.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
