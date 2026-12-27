# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 03.39.08 |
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
- **Tantangan Bisnis:** Menjangkau pelanggan lokal lebih luas secara online, memudahkan pemesanan menu kafe tanpa harus antre, serta meningkatkan penjualan produk kopi dan matcha secara digital.
- **Target Pasar:** Ancaman gen Z, pekerja kantoran, mahasiswa, dan penikmat kafe yang menyukai tempat nongkrong estetik serta memesan makanan dan minuman secara praktis.
- **Kebutuhan / Alur Utama:** Katalog menu interaktif, fitur keranjang belanja, integrasi checkout pesanan langsung ke WhatsApp, dan informasi lokasi kafe.
- **Nuansa & Warna:** Nuansa hangat dan earthy dengan perpaduan warna hijau matcha, cokelat kopi, dan krem natural yang memberikan kesan cozy dan santai.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Kopi Senja** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa hangat dan earthy dengan perpaduan warna hijau matcha, cokelat kopi, dan krem natural yang memberikan kesan cozy dan santai.*.
- **Target Audiens:** Ancaman gen Z, pekerja kantoran, mahasiswa, dan penikmat kafe yang menyukai tempat nongkrong estetik serta memesan makanan dan minuman secara praktis..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk Kopi Senja.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Kopi Senja.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (1)

### Revisi #1 — 03.39 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "rubah nomor whatsapp nya jadi nomor saya 082179783208, rubah semuanya yang bersangkutan dengan whatsapp"
- **Perubahan Diterapkan:**
  - Mengubah nomor WhatsApp tujuan menjadi 6282179783208 pada seluruh tombol dan integrasi pesan otomatis.
