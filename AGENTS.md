# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 00.24.29 |
| **Brand / Produk Klien** | MitraSolusi |
| **Slug Proyek** | `mitrasolusi` |
| **Jenis Alur Bisnis** | Konsultasi & Penawaran B2B (`lead_consultation`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 1 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=mitrasolusi |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=mitrasolusi&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website jasa konsultan digital dan agensi B2B bernama MitraSolusi dengan pilihan paket layanan, form kebutuhan proyek, dan pengajuan penawaran

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** MitraSolusi
- **Tantangan Bisnis:** Banyak perusahaan B2B kesulitan menemukan agensi digital terpercaya yang transparan mengenai ruang lingkup proyek, estimasi biaya, dan ROI yang terukur.
- **Target Pasar:** Direktur, Manajer Pemasaran, dan Pimpinan Perusahaan B2B yang ingin melakukan transformasi digital atau memperluas pangsa pasar online.
- **Kebutuhan / Alur Utama:** Pilihan paket layanan digital, form kebutuhan proyek interaktif, kalkulator estimasi budget, dan pengajuan penawaran instan.
- **Nuansa & Warna:** Profesional, modern, dan terpercaya dengan kombinasi warna biru tua, abu-abu korporat, dan aksen hijau toska.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **MitraSolusi** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Profesional, modern, dan terpercaya dengan kombinasi warna biru tua, abu-abu korporat, dan aksen hijau toska.*.
- **Target Audiens:** Direktur, Manajer Pemasaran, dan Pimpinan Perusahaan B2B yang ingin melakukan transformasi digital atau memperluas pangsa pasar online..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk MitraSolusi.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Konsultasi & Penawaran B2B (`lead_consultation`)
- **Instruksi Teknis:** Render pilihan paket layanan B2B/agensi, form perusahaan, estimasi budget, target timeline, kebutuhan proyek, dan pengajuan penawaran (`KNS-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk MitraSolusi.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (1)

### Revisi #1 — 00.24 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan nomor whatsapp nya ganti nomor saya yaitu 082179783208, buatkan semuanya yang bersangkutan dengan whatsapp"
- **Perubahan Diterapkan:**
  - Mengubah nomor WhatsApp menjadi 6282179783208
  - Menyesuaikan pesan otomatis WhatsApp sesuai permintaan baru
