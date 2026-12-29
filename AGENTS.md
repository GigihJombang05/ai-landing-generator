# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 14.21.10 |
| **Brand / Produk Klien** | KasirPro Resto & Kitchen |
| **Slug Proyek** | `kasirpro-resto-kitchen` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirpro-resto-kitchen |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kasirpro-resto-kitchen&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website studio kemasan custom dan percetakan kreatif bernama BentukStudio Packaging dengan tema minimalis monokrom bersih, form custom order (ukuran, material finishing, jumlah batch), estimasi biaya otomatis, FAQ, dan konfirmasi WhatsApp.
> Rencana Teknis 3 Lapis:
> - UI/UX: Palet minimalis monokrom bersih (mode terang), tipografi geometris tajam, layout split hero + showcase hasil cetak responsif.
> - Frontend: Stepper spesifikasi kemasan (material, laminasi, jumlah batch), estimasi biaya real-time, FAQ produksi, dan form kirim brief WA.
> - Backend: Persist data website ke public.sites, transaksi custom order berkode ORD- ke public.business_orders (POST /api/orders), dan sinkronisasi PRD.md.
> Permintaan Asli Klien: saya ingin membuat aplikasi vos atau kasir yang metodenya adalah Customer datang kemudian dia memesan banyak menu kemudian diselamatkan banyak menu akan memilih meja Kemudian kami memilih meja dia akan memilih pembayarannya menggunakan tunai kemudian transfer atau juris yang tunai nanti membutuhkan juga tombol uang gunanya dia berapa Apakah uang pas kemudian uang Rp10.000 Rp20.000 Rp20.000 Rp100.000 dengan adik model pembelajaran Kemudian pada saat saya pencet ee selesai atau check out maka akan masuk ke proses cetak printer thermal atau dan sekaligus masuk ke dashboard-nya saya untuk bisa itu akan mulai mengolah misalnya 10 invoice eee masing-masing voice lelenya itu ada tiga tujuh enam satu per info lebih beda-beda dan di dashboard-nya di-shot itu tidak langsung muncul otomatis untuk memisah dan mereka eee 10 itu sebenarnya butuh menggoreng lele berapa membuat SK berapa dan sebelumnya proses produksi menjadi lebih kecil karena tidak perlu memproduksi atau memproduksi Nah karena sudah per info seperti tadi eee Sehingga nantinya Setelah semua selesai maka dan saya akan memisah sesuai dengan invoice untuk diberikan ke media masing-masing seperti itu poes plus manajemen ee dapur dan juga layanan finansial rekab

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** KasirPro Resto & Kitchen
- **Tantangan Bisnis:** Restoran sering kewalahan mengelola pesanan dine-in manual yang kompleks, perhitungan kembalian kasir yang lambat, serta rekapitulasi resep dapur terpusat yang sering salah hitung bahan baku per invoice.
- **Target Pasar:** Pemilik restoran, kafe, dan pemilik usaha kuliner yang membutuhkan sistem POS terintegrasi manajemen meja, cetak struk thermal otomatis, dan rekap produksi dapur berbasis invoice.
- **Kebutuhan / Alur Utama:** Sistem POS kasir, pemilihan meja, kalkulator uang tunai & QRIS, cetak struk printer thermal, manajemen dapur multi-invoice, dan rekapitulasi finansial otomatis.
- **Nuansa & Warna:** Nuansa profesional, bersih, dan fungsional untuk operasional kasir F&B dengan warna kontras yang jelas

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **KasirPro Resto & Kitchen** dengan palet **Minimalis Monokrom** (`monochrome` — Primary `#111827`, Secondary `#374151`) dan nuansa *Nuansa profesional, bersih, dan fungsional untuk operasional kasir F&B dengan warna kontras yang jelas*.
- **Target Audiens:** Pemilik restoran, kafe, dan pemilik usaha kuliner yang membutuhkan sistem POS terintegrasi manajemen meja, cetak struk thermal otomatis, dan rekap produksi dapur berbasis invoice..
- **Keputusan Terakhir:** Design system "clean corporate" (#18181B) & 9 section dinamis dirancang oleh gemini-3.8-flash.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Konten asli & 9 section interaktif berhasil dirakit untuk KasirPro Resto & Kitchen.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
