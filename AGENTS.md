# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 31 Desember 2026 pukul 18.33.04 |
| **Brand / Produk Klien** | NusaPustaka Digital |
| **Slug Proyek** | `nusapustaka-digital` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Published (Siap Live) |
| **Total Revisi** | 2 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nusapustaka-digital |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nusapustaka-digital&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan aplikasi web Single-Page Sistem Informasi Perpustakaan 'NusaPustaka Digital' berbasis Executive Command Center menggunakan HTML, Tailwind CSS CDN, Lucide Icons, dan JS modular. Sediakan 3 role: User (katalog, booking BKG-, cek denda), Kasir (peminjaman fisik, pengembalian, cetak struk 80mm), dan Admin (kelola buku, approval booking kurangi stok, laporan A4). Terapkan palet warna Slate #F8FAFC, Indigo #1E3A8A, Emerald #10B981, font Inter & Fira Code. Aturan: booking berlaku 48 jam, denda mutlak sistem (Rp1.000-Rp5.000/hari), dan stok berkurang saat admin approve booking. Buat UI interaktif dengan role switcher dan state tunggal.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** NusaPustaka Digital
- **Tantangan Bisnis:** Mengelola sirkulasi buku fisik dan pemesanan digital secara terintegrasi dengan pencatatan denda otomatis serta pelaporan akurat untuk efisiensi operasional perpustakaan.
- **Target Pasar:** Anggota perpustakaan, petugas sirkulasi atau kasir, serta kepala perpustakaan atau admin yang membutuhkan sistem kontrol terpusat.
- **Kebutuhan / Alur Utama:** Executive Command Center 3 role (User, Kasir, Admin), sistem katalog dan booking online, manajemen peminjaman fisik, pencetakan struk 80mm, kalkulasi denda otomatis, dan laporan sirkulasi format A4.
- **Nuansa & Warna:** Slate modern dengan aksen Indigo profesional dan Emerald untuk status sukses.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **NusaPustaka Digital** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Slate modern dengan aksen Indigo profesional dan Emerald untuk status sukses.*.
- **Target Audiens:** Anggota perpustakaan, petugas sirkulasi atau kasir, serta kepala perpustakaan atau admin yang membutuhkan sistem kontrol terpusat..
- **Keputusan Terakhir:** Design system "clean corporate" (#047857) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (56 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk NusaPustaka Digital.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (BKG-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (2)

### Revisi #2 — 18.11 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "semua tombol tombol dalam website ini tidak berfungsi"
- **Perubahan Diterapkan:**
  - Perbaikan event handler global window dan sinkronisasi fungsionalitas tombol booking, kasir, admin, dan pencarian

### Revisi #1 — 18.10 (Mode Chat • Fallback Lokal)
- **Instruksi Klien:** "semua tombol dari website ini tidak berfungsi"
- **Perubahan Diterapkan:**
  - Gagal merevisi customHtml via gemini-3.5-flash-lite: Validasi sintaks JavaScript belum lolos setelah 0x sambung otomatis (Tag <script> belum tertutup (kode JavaScript terpotong sebelum </script>).). Coba kirim instruksi revisi yang lebih ringkas & spesifik untuk 1 bagian/fitur dulu.
