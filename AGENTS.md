# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 31 Desember 2026 pukul 00.16.52 |
| **Brand / Produk Klien** | IndoMart Point POS |
| **Slug Proyek** | `indomart-point-pos` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 5 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website aplikasi 'IndoMart Point POS' untuk domain Retail Minimarket & PPOB Hub. Terapkan gaya visual Dark Executive (Background #090d16, Primary #1D4ED8, Secondary #FACC15, Accent #16A34A, font Plus Jakarta Sans & JetBrains Mono). Sediakan role switcher untuk 2 role: 1) Kasir (Frontliner) dengan fitur Katalog Produk, PPOB & E-Wallet, Floating Drawer Keranjang, dan Stepper Pembayaran multi-metode serta validasi PoinKu; 2) Supervisor / Manager dengan fitur Omzet Harian, Manajemen Restock, Mutasi Stok, dan otorisasi PIN Supervisor untuk void/limit shift. Ikuti alur flowchart dari inisiasi shift kasir, transaksi keranjang, pembayaran QRIS/Tunai, hingga monitoring laporan supervisor. Terapkan hasil audit klien: wajib PIN Supervisor untuk void PPOB, mutasi stok otomatis masuk laporan penyesuaian, dan limit transaksi harian per kasir.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** IndoMart Point POS
- **Tantangan Bisnis:** Mengelola transaksi ritel minimarket dan layanan PPOB yang cepat dengan kontrol otorisasi ketat untuk mencegah selisih kas dan kesalahan mutasi stok.
- **Target Pasar:** Kasir minimarket, frontliner PPOB, serta Supervisor atau Manager operasional toko harian
- **Kebutuhan / Alur Utama:** Role switcher instan Kasir dan Supervisor, katalog produk retail, PPOB & E-wallet, floating drawer keranjang, stepper pembayaran multi-metode, manajemen restock, mutasi stok otomatis, dan otorisasi PIN Supervisor untuk void transaksi.
- **Nuansa & Warna:** Dark Executive bernuansa biru profesional dengan aksen kuning dan hijau yang elegan

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **IndoMart Point POS** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Dark Executive bernuansa biru profesional dengan aksen kuning dan hijau yang elegan*.
- **Target Audiens:** Kasir minimarket, frontliner PPOB, serta Supervisor atau Manager operasional toko harian.
- **Keputusan Terakhir:** Design system "dark bold" (#0F766E) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (63 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk IndoMart Point POS.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (5)

### Revisi #5 — 00.16 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Full POS & Minimarket Ecosystem (Ocean Dark Theme)):
- TERAPKAN arsitektur IndoMart Point POS sesuai file indomart_point_pos.html dan referensi gambar.
- Gunakan tema ocean dark (#0052A5, #FACC15), font Plus Jakarta Sans & JetBrains Mono.
- Bangun fitur lengkap: Kasir POS dengan barcode scanner & keranjang, manajemen inventaris stok, kelola promo & tebus murah,…
- UI/UX: Layout dual-pane POS kasir dengan kategori, keranjang belanja interaktif, indikator stok menipis, serta toggle…
- Frontend: Implementasi logika keranjang dinamis, kalkulator kembalian otomatis, fitur hold transaksi, pencarian barcode…
- Backend: Integrasi endpoint POST /api/sites untuk konfigurasi toko, public.business_orders untuk transaksi…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2…"
- **Perubahan Diterapkan:**
  - Tema Ocean Dark (#0052A5, #FACC15)
  - Fitur POS Kasir Lengkap & Keranjang Dinamis
  - Kalkulator Kembalian Otomatis & Hold Transaksi
  - Integrasi PostgreSQL & API Sites

### Revisi #4 — 00.13 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Supervisor & Cashier Dual Dashboard POS):
- GELAR arsitektur Supervisor & Cashier Dashboard untuk IndoMart Point POS.
- Gunakan palet ocean dengan mode tampilan dual desktop & mobile PWA.
- Sediakan fitur Dashboard Omzet, Manajemen Stok & Mutasi, Shift & Tutup Laci Kasir, serta modul PPOB & Keuangan lengkap.
- UI/UX: Desain halaman supervisor dengan tab Dashboard Omzet, Katalog Inventaris Stok, Laporan Keuangan, dan Shift Tutup…
- Frontend: State management role switcher (Cashier vs Supervisor), grafik interaktif penjualan per kategori, filter metode…
- Backend: Penyimpanan data shift kasir, mutasi stok, laporan laba kotor, dan rekapitulasi transaksi harian di…
lampiran referensi: Gemini_Generated_Image_f4e14b1e6efd3ff2 (6).jpeg, Gemini_Generated_Image_f4e14b1e6efd3ff2…"
- **Perubahan Diterapkan:**
  - Arsitektur Dual Dashboard POS ditingkatkan dengan mode Ocean Deep, toggle tampilan Desktop vs Mobile PWA preview interaktif, modul laporan keuangan laba kotor, manajemen stok mutasi & shift kasir live.

### Revisi #3 — 00.04 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Full POS & PPOB Mini-Market Suite (Classic IDM Blue &…):
- Build Full POS & PPOB Mini-Market Suite using Tailwind CSS with official IndoMart palette (IDM Blue #0052A5, IDM Yellow #FACC15,…
- Implement 2-column POS layout with active barcode scanner simulation, category pills, member PoinKu lookup, Hold/Recall…
- Connect all checkout actions to POST /api/orders with format REG-POS-[timestamp] and persist transaction logs in PostgreSQL table…
- UI/UX: Memakai palet ocean (IDM Blue #0052A5, IDM Yellow #FACC15, Red #DC2626) dengan mode dark/light yang bersih.…
- Frontend: Mengaktifkan state keranjang belanja real-time, fungsi scan barcode, kalkulator kembalian otomatis, tombol…
Backend: Menghubungkan tombol checkout ke tabel public.business_orders dengan format kode…"
- **Perubahan Diterapkan:**
  - Fix POS State & Barcode Scanner
  - Implement Full POS & PPOB Checkout flow to public.business_orders

### Revisi #2 — 23.40 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Pemisahan Role Dinamis berbasis Autentikasi Kasir &…):
- Terapkan pemisahan menu dinamis sesuai role: Role Kasir menampilkan tab Beranda Kasir, Layanan PPOB, dan Shift & Laci (seperti…
- Role Supervisor menampilkan tab Dashboard Toko, Katalog & Inventaris Stok, Promo & Tebus Murah, dan Riwayat & Laporan Keuangan…
- Gunakan palet ocean dark mode dan integrasikan state router berbasis otentikasi role.
- UI/UX: Membuat 2 layout terpisah: Layout Kasir dengan bilah atas (Beranda Kasir, Layanan PPOB, Shift & Laci) serta…
- Frontend: Implementasi state manajemen role (auth.role === 'cashier' | 'supervisor') yang mengatur render komponen React…
- Backend: Pembaruan endpoint PostgreSQL di /api/sites untuk menyimpan role-based configuration, pencatatan…
lampiran referensi: Gemini_Gen…"
- **Perubahan Diterapkan:**
  - Implementasi Pemisahan Role Dinamis (Kasir vs Supervisor)
  - Palet Ocean Dark Mode & Layout Terpisah
  - Integrasi State Router Auth Role & Sub-tab Dinamis Sesuai Referensi

### Revisi #1 — 23.36 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Industrial Sharp Studio):
- Terapkan gaya referensi Industrial Sharp Studio untuk IndoMart Point POS: gunakan tema warna merah crimson kontras tinggi dengan…
- UI/UX: Gaya Industrial Sharp Studio: High-Contrast, komposisi Full-Bleed Banner, tipografi Space Grotesk + Mono.
- Frontend: Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya Industrial Sharp Studio secara…
- Backend: Simpan pembaruan paletteId (crimson), colorMode (light), dan fontPair ke PostgreSQL (POST /api/sites) &…"
- **Perubahan Diterapkan:**
  - Gaya Industrial Sharp Studio Crimson
  - Sinkronisasi Backend & State API POS
