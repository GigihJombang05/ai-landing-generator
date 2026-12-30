# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 31 Desember 2026 pukul 01.46.04 |
| **Brand / Produk Klien** | Kopi Senja |
| **Slug Proyek** | `kopi-senja` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 1 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Kopi Senja
- **Tantangan Bisnis:** Menjangkau pelanggan lokal lebih luas secara online, memudahkan pemesanan menu secara digital, serta meningkatkan penjualan langsung via WhatsApp tanpa ribet.
- **Target Pasar:** Anak muda, pekerja kantoran, dan pencinta kuliner kopi serta matcha di perkotaan yang menyukai suasana santai dan kepraktisan.
- **Kebutuhan / Alur Utama:** Katalog menu interaktif, fitur keranjang belanja, dan tombol checkout pesanan langsung ke WhatsApp.
- **Nuansa & Warna:** Nuansa hijau matcha natural berpadu dengan cokelat kopi yang hangat dan ramah.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Kopi Senja** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa hijau matcha natural berpadu dengan cokelat kopi yang hangat dan ramah.*.
- **Target Audiens:** Anak muda, pekerja kantoran, dan pencinta kuliner kopi serta matcha di perkotaan yang menyukai suasana santai dan kepraktisan..
- **Keputusan Terakhir:** Design system "warm editorial" (#0F766E) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (56 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk Kopi Senja.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (ORD-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (1)

### Revisi #1 — 01.46 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan halaman keranjang nya jadi modal pop up tampil di tengah"
- **Perubahan Diterapkan:**
  - Ubah drawer keranjang menjadi modal pop-up tampil di tengah layar
