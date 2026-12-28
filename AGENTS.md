# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 14.17.24 |
| **Brand / Produk Klien** | Kopi Senja |
| **Slug Proyek** | `kopi-senja` |
| **Jenis Alur Bisnis** | Katalog Produk & Keranjang Belanja (`catalog_cart`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=kopi-senja&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Kopi Senja
- **Tantangan Bisnis:** Pemilik kafe mengalami kesulitan dalam mengelola pesanan take-away dan reservasi meja secara digital, sehingga sering terjadi kesalahan pencatatan pesanan manual saat jam sibuk.
- **Target Pasar:** Anak muda, pekerja kantoran, mahasiswa, dan komunitas penikmat kopi serta matcha di perkotaan yang menyukai suasana nongkrong cozy.
- **Kebutuhan / Alur Utama:** Katalog menu interaktif, keranjang belanja online, integrasi checkout langsung ke WhatsApp, serta informasi lokasi dan jam operasional kafe.
- **Nuansa & Warna:** Nuansa hangat dan earthy dengan perpaduan warna coklat kopi, hijau matcha lembut, dan aksen krem yang cozy.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Kopi Senja** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa hangat dan earthy dengan perpaduan warna coklat kopi, hijau matcha lembut, dan aksen krem yang cozy.*.
- **Target Audiens:** Anak muda, pekerja kantoran, mahasiswa, dan komunitas penikmat kopi serta matcha di perkotaan yang menyukai suasana nongkrong cozy..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk Kopi Senja.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Katalog Produk & Keranjang Belanja (`catalog_cart`)
- **Instruksi Teknis:** Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Kopi Senja.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
