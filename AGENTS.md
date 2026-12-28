# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 13.15.12 |
| **Brand / Produk Klien** | Business Pro Studio |
| **Slug Proyek** | `business-pro-studio` |
| **Jenis Alur Bisnis** | Reservasi & Janji Temu (`appointment`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=business-pro-studio |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=business-pro-studio&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website agensi digital dan software house profesional bernama Business Pro Studio bertema dark editorial modern dengan studi kasus berfilter, proses kerja 4 tahap, dan form Request Proposal otomatis via WhatsApp.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Business Pro Studio
- **Tantangan Bisnis:** Banyak calon klien korporat kesulitan menemukan agensi digital dan software house yang transparan, memiliki rekam jejak portofolio teruji, serta alur kerja kolaborasi yang jelas.
- **Target Pasar:** Perusahaan skala menengah hingga besar, startup berkembang, serta decision-maker (CTO, VP Product, Founder) yang membutuhkan partner teknologi dan pengembangan software profesional.
- **Kebutuhan / Alur Utama:** Studi kasus interaktif dengan sistem filter, penjelasan proses kerja 4 tahap secara transparan, serta form Request Proposal terintegrasi otomatis dengan WhatsApp.
- **Nuansa & Warna:** Nuansa gelap elegan khas editorial modern dengan aksen warna tajam yang profesional dan eksklusif.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Business Pro Studio** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Nuansa gelap elegan khas editorial modern dengan aksen warna tajam yang profesional dan eksklusif.*.
- **Target Audiens:** Perusahaan skala menengah hingga besar, startup berkembang, serta decision-maker (CTO, VP Product, Founder) yang membutuhkan partner teknologi dan pengembangan software profesional..
- **Keputusan Terakhir:** Palet "Obsidian Gold Luxury" & arsitektur 8 section dirancang khusus untuk Business Pro Studio.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Reservasi & Janji Temu (`appointment`)
- **Instruksi Teknis:** Render pemilihan layanan/treatment, kalender tanggal & slot jam kedatangan, form keluhan/catatan, dan kartu reservasi (`APT-...`) ke `/api/orders`.
- **Status Implementasi:** 5 blok komponen responsif (Desktop & Mobile) berhasil dirakit spesifik untuk Business Pro Studio.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
