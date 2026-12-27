# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 03.56.06 |
| **Brand / Produk Klien** | PrintCepat |
| **Slug Proyek** | `printcepat` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 3 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=printcepat&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website percetakan dan desain kemasan custom bernama PrintCepat dengan form spesifikasi ukuran, bahan, jumlah, dan estimasi harga otomatis

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** PrintCepat
- **Tantangan Bisnis:** Kesulitan pelanggan dalam mendapatkan estimasi harga cetak kemasan custom secara transparan dan cepat tanpa harus menunggu balasan admin manual.
- **Target Pasar:** Pelaku UMKM kuliner, brand owner produk fashion/skincare, dan pemilik bisnis ritel yang membutuhkan kemasan custom berkualitas.
- **Kebutuhan / Alur Utama:** Form kalkulator spesifikasi ukuran, pemilihan bahan, input jumlah pesanan, estimasi harga otomatis, dan tombol direct order WhatsApp.
- **Nuansa & Warna:** Profesional, modern, dan kreatif dengan dominasi warna biru elektrik dan aksen oranye terang.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **PrintCepat** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Profesional, modern, dan kreatif dengan dominasi warna biru elektrik dan aksen oranye terang.*.
- **Target Audiens:** Pelaku UMKM kuliner, brand owner produk fashion/skincare, dan pemilik bisnis ritel yang membutuhkan kemasan custom berkualitas..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk PrintCepat.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk PrintCepat.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (3)

### Revisi #3 — 03.56 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "tambahkan tombol Tentang Kami di navbar atas"
- **Perubahan Diterapkan:**
  - Menambahkan navigasi tombol Tentang Kami di navbar atas agar pengunjung dapat langsung mengakses informasi profil perusahaan.

### Revisi #2 — 03.55 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "tambahkan juga tombol di navbar nya"
- **Perubahan Diterapkan:**
  - Menambahkan aksi tombol navigasi cepat (Navbar CTA) untuk memudahkan pengunjung mengakses WhatsApp secara instan dari header.

### Revisi #1 — 03.54 (Quick Chip • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Tambahkan halaman Tentang Kami (About)"
- **Perubahan Diterapkan:**
  - Mengaktifkan dan menampilkan section Tentang Kami (About) pada halaman utama.
