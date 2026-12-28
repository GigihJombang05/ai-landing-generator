# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 14.01.33 |
| **Brand / Produk Klien** | Aksara Digital Corpora |
| **Slug Proyek** | `aksara-digital-corpora` |
| **Jenis Alur Bisnis** | Konsultasi & Penawaran B2B (`lead_consultation`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 1 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=aksara-digital-corpora |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=aksara-digital-corpora&mode=live |

---

## 2. Prompt Asli Klien

> Buat landing page jasa pembuatan website korporat dengan gaya Clean Professional berpalet warna Navy Blue dan Gold. Menampilkan section testimoni klien ternama, badge garansi keamanan, tombol booking konsultasi gratis berkalender, serta alur pemesanan custom order bertahap (multi-step form).

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Aksara Digital Corpora
- **Tantangan Bisnis:** Banyak perusahaan besar kesulitan menemukan partner pengembang web yang mampu menghadirkan standar keamanan enterprise, performa tinggi, dan estetika profesional yang selaras dengan citra brand mereka.
- **Target Pasar:** Direktur IT, VP Marketing, dan pemilik perusahaan menengah hingga korporasi besar yang membutuhkan transformasi digital dan pembuatan website profesional.
- **Kebutuhan / Alur Utama:** Section testimoni klien ternama, badge garansi keamanan, tombol booking konsultasi gratis berkalender, serta alur pemesanan custom order bertahap (multi-step form).
- **Nuansa & Warna:** Navy Blue dan Gold untuk kesan korporat yang mewah, tepercaya, dan profesional.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Aksara Digital Corpora** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Navy Blue dan Gold untuk kesan korporat yang mewah, tepercaya, dan profesional.*.
- **Target Audiens:** Direktur IT, VP Marketing, dan pemilik perusahaan menengah hingga korporasi besar yang membutuhkan transformasi digital dan pembuatan website profesional..
- **Keputusan Terakhir:** Palet "Ungu Royal Tech" & arsitektur 8 section dirancang khusus untuk Aksara Digital Corpora.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Konsultasi & Penawaran B2B (`lead_consultation`)
- **Instruksi Teknis:** Render pilihan paket layanan B2B/agensi, form perusahaan, estimasi budget, target timeline, kebutuhan proyek, dan pengajuan penawaran (`KNS-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Aksara Digital Corpora.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (1)

### Revisi #1 — 14.01 (Mode Voice • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "ganti jadi warna biru"
- **Perubahan Diterapkan:**
  - Primary Color: #6D28D9 → #0284C7
  - Accent Color: → #38BDF8
  - Daftar pertanyaan FAQ diperbarui
  - Daftar Keunggulan / Fitur diperbarui (4 item)
