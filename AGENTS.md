# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 31 Desember 2026 pukul 00.08.20 |
| **Brand / Produk Klien** | IndoMart Point POS |
| **Slug Proyek** | `indomart-point-pos` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 4 revisi |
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

## 5. Riwayat Revisi Klien Terkini (4)

### Revisi #4 — 00.08 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Modern Executive POS & Franchise Hub (Dark Slate & Neon…):
- Build Modern Executive POS & Franchise Hub with Dark Slate theme (#0F172A), neon cyan (#06B6D4) and yellow (#FACC15) accents,…
- Create a high-performance cashier interface featuring multi-category instant search, smooth cart transition states, automated…
- Wire backend integration to POST /api/orders and POST /api/sites with PostgreSQL persistence.
- UI/UX: Menggunakan skema warna Dark Mode dengan latar belakang #0F172A, aksen neon cyan (#06B6D4) dan yellow (#FACC15).…
- Frontend: Menambahkan filter pencarian instan multi-kategori, animasi transisi cart yang halus, kalkulator diskon member…
- Backend: Mengonfigurasi endpoint API backend /api/sites untuk menyimpan konfigurasi cabang, serta sinkronisasi…"
- **Perubahan Diterapkan:**
  - Upgrade Modern Executive POS & Franchise Hub
  - Skema Dark Slate (#0F172A) & Neon Cyan (#06B6D4) & Yellow (#FACC15)
  - Integrasi Backend API /api/orders & /api/sites
  - Filter Pencarian Multi-Kategori Instan & Kalkulator Diskon Member PoinKu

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
