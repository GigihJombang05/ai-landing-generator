# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 22.39.38 |
| **Brand / Produk Klien** | Kopi Senja & Matcha Bar |
| **Slug Proyek** | `kopi-senja-matcha-bar` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 5 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja-matcha-bar |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja-matcha-bar&mode=live |

---

## 2. Prompt Asli Klien

> Website Kopi Senja & Matcha Bar — Banyak pelanggan di sekitar kota belum tahu menu signature ceremonial matcha dan kopi susu gula aren kami, serta masih sering antre lama saat jam pulang kerja karena belum ada sistem pre-order cepat lewat WhatsApp.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Kopi Senja & Matcha Bar
- **Tantangan Bisnis:** Banyak pelanggan di sekitar kota belum tahu menu signature ceremonial matcha dan kopi susu gula aren kami, serta masih sering antre lama saat jam pulang kerja karena belum ada sistem pre-order cepat lewat WhatsApp.
- **Target Pasar:** Anak muda, pekerja remote, mahasiswa, dan pecinta kopi-matcha usia 19–35 tahun
- **Kebutuhan / Alur Utama:** Meningkatkan pesanan pre-order WhatsApp dan kunjungan dine-in akhir pekan
- **Nuansa & Warna:** Hijau matcha organik, hangat, estetik, dan menenangkan

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Kopi Senja & Matcha Bar** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Hijau matcha organik, hangat, estetik, dan menenangkan*.
- **Target Audiens:** Anak muda, pekerja remote, mahasiswa, dan pecinta kopi-matcha usia 19–35 tahun.
- **Keputusan Terakhir:** Design system "warm organic matcha" (#0F766E) & 8 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (55 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk Kopi Senja & Matcha Bar.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (5)

### Revisi #5 — 22.39 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Terapkan gaya referensi Modern Clean Corporate untuk Kopi Senja & Matcha Bar: ubah tema warna ke biru ocean terang yang bersih dan profesional (mode terang / light), gunakan komposisi hero split 2 kolom dengan tipografi modern Plus Jakarta Sans, rapikan ritme section agar terasa korporat, formal, dan terpercaya.

Rencana Teknis 3 Lapis:
- UI/UX: Gaya Modern Clean Corporate: Light Clean, komposisi Split Hero 2 Kolom, tipografi Plus Jakarta Sans.
- Frontend: Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya Modern Clean Corporate secara responsif.
- Backend: Simpan pembaruan paletteId (ocean), colorMode (light), dan fontPair ke PostgreSQL (POST /api/sites) & sinkronkan AGENTS.md/PRD.md."
- **Perubahan Diterapkan:**
  - Ubah palet warna ke Ocean Blue & Light Clean Corporate
  - Terapkan komposisi Split Hero 2 Kolom dengan Plus Jakarta Sans
  - Perbarui konfigurasi backend dan sinkronisasi PostgreSQL paletteId (ocean)

### Revisi #4 — 21.28 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Terapkan gaya referensi Editorial Warm & Aesthetic untuk Kopi Senja & Matcha Bar: ubah tema warna ke oranye sunset hangat dengan nuansa krem editorial (mode warm), gunakan gaya hero centered yang lega dengan tipografi serif editorial Playfair & DM Sans, serta tone bahasa lebih ramah dan elegan.

Rencana Teknis 3 Lapis:
- UI/UX: Gaya Editorial Warm & Aesthetic: Warm Editorial, komposisi Centered Editorial, tipografi Playfair + DM Sans.
- Frontend: Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya Editorial Warm & Aesthetic secara responsif.
- Backend: Simpan pembaruan paletteId (sunset), colorMode (warm), dan fontPair ke PostgreSQL (POST /api/sites) & sinkronkan AGENTS.md/PRD.md."
- **Perubahan Diterapkan:**
  - Ubah palet warna ke oranye sunset hangat (#EA580C) dan nuansa krem editorial (#FDFBF7)
  - Terapkan tipografi Playfair Display & DM Sans
  - Perbarui struktur Hero menjadi Centered Editorial yang lega dan elegan

### Revisi #3 — 21.26 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Terapkan gaya referensi Industrial Sharp Studio untuk Kopi Senja & Matcha Bar: gunakan tema warna merah crimson kontras tinggi dengan aksen tegas, hero full-bleed banner yang kuat, tipografi industrial Space Grotesk & Mono untuk angka/spesifikasi, serta ritme section presisi dan menonjol.

Rencana Teknis 3 Lapis:
- UI/UX: Gaya Industrial Sharp Studio: High-Contrast, komposisi Full-Bleed Banner, tipografi Space Grotesk + Mono.
- Frontend: Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya Industrial Sharp Studio secara responsif.
- Backend: Simpan pembaruan paletteId (crimson), colorMode (light), dan fontPair ke PostgreSQL (POST /api/sites) & sinkronkan AGENTS.md/PRD.md."
- **Perubahan Diterapkan:**
  - Terapkan gaya Industrial Sharp Studio dengan tema crimson kontras tinggi, tipografi Space Grotesk & Mono, serta full-bleed hero banner presisi
  - Perbarui palet warna backend paletteId ke crimson
  - Sinkronisasi PRD.md & AGENTS.md

### Revisi #2 — 21.24 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan bagian Keranjang Pre-Order berbentuk modal pop up yang tampil di tengah tengah website"
- **Perubahan Diterapkan:**
  - Mengubah keranjang pre-order dari slide-over drawer menjadi modal pop-up interaktif yang tampil tepat di tengah layar dengan backdrop blur

### Revisi #1 — 21.22 (Mode Chat • Fallback Lokal)
- **Instruksi Klien:** "buatkan bagian Keranjang Pre-Order berbentuk modal pop up yang tampil di tengah tengah website"
- **Perubahan Diterapkan:**
  - Gagal merevisi customHtml via gemini-3.5-flash-lite: Waktu tunggu ke Gemini API habis (timeout). Periksa koneksi internet Anda.. Silakan coba kirim ulang.
