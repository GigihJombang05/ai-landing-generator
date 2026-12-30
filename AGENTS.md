# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 31 Desember 2026 pukul 00.52.28 |
| **Brand / Produk Klien** | IndoMart Point POS |
| **Slug Proyek** | `indomart-point-pos` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 1 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos&mode=live |

---

## 2. Prompt Asli Klien

> Buat website enterprise POS 'IndoMart Point POS' kategori Kasir Minimarket Enterprise dengan 2 role: Kasir Terminal (Fitur: Penjualan POS, Scan Barcode, Hold Transaction 5 Slot dengan token struk sementara, Kalkulator Kembalian Visual, Sinkronisasi LocalStorage offline-first) dan Supervisor & Manager (Fitur: Audit Stok Opname dengan validasi selisih, Laporan Laba Rugi, Rekonsiliasi Shift blind count, Manajemen Promo & Otorisasi PIN Void/Diskon). Gaya visual: Corporate Deep Navy (#003E7E), Electric Blue (#1D4ED8), Amber Yellow (#EAB308), Background #090d16, Surface #111827, teks putih/terang, tipografi Plus Jakarta Sans dan JetBrains Mono. Alur flowchart: Buka sesi -> Scan/Hold transaksi -> Sinkronisasi & rekonsiliasi shift -> Laporan keuangan. Jawab audit klien: konflik stok offline ditangani antrean timestamp + validasi supervisor, void/diskon wajib PIN supervisor, rekonsiliasi shift memakai blind count fisik.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** IndoMart Point POS
- **Tantangan Bisnis:** Mengelola transaksi kasir yang cepat secara offline-first serta meminimalkan risiko selisih stok dan kecurangan shift melalui kontrol supervisor yang ketat.
- **Target Pasar:** Kasir terminal, supervisor minimarket, dan manajer operasional enterprise
- **Kebutuhan / Alur Utama:** Penjualan POS scan barcode, hold transaction, sinkronisasi offline-first, audit stok opname, rekonsiliasi shift blind count, dan otorisasi PIN void/diskon
- **Nuansa & Warna:** Corporate Deep Navy dengan aksen Electric Blue dan Amber Yellow yang profesional dan berteknologi tinggi

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **IndoMart Point POS** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Corporate Deep Navy dengan aksen Electric Blue dan Amber Yellow yang profesional dan berteknologi tinggi*.
- **Target Audiens:** Kasir terminal, supervisor minimarket, dan manajer operasional enterprise.
- **Keputusan Terakhir:** Design system "dark bold" (#1E3A8A) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (71 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk IndoMart Point POS.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (1)

### Revisi #1 — 00.52 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Fokus Revisi (Integrasi UI/UX Full-Featured POS & PostgreSQL Sync):
- TERAPKAN seluruh UI, layout, dan fitur POS dari file indomart_point_pos_dark_full.html ke dalam website aktif.
- Gunakan palet dark ocean #090D16, aksen biru #0052A5 dan kuning #FACC15, tipografi Plus Jakarta Sans & JetBrains Mono, serta…
- UI/UX: Menyesuaikan layout grid kasir 12 kolom dengan panel katalog 7 kolom dan keranjang 5 kolom, menggunakan palet…
- Frontend: Mengimplementasikan fitur barcode scanner interaktif, manajemen kategori, keranjang belanja real-time, hold…
- Backend: Mendaftarkan endpoint PostgreSQL POST /api/sites untuk konfigurasi kasir, public.business_orders untuk…
- Lampiran referensi: indomart_point_pos_dark_full.html (113 KB)"
- **Perubahan Diterapkan:**
  - Integrasi UI/UX POS enterprise gelap penuh, manajemen katalog, keranjang real-time, hold transaksi 5 slot, audit stok opname, rekonsiliasi blind count, dan sinkronisasi PostgreSQL /api/sites & public.business_orders.
