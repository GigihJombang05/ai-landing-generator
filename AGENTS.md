# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 10.47.09 |
| **Brand / Produk Klien** | SDN 2 Sugihwaras Sukakarya |
| **Slug Proyek** | `sdn-2-sugihwaras-sukakarya` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 1 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sdn-2-sugihwaras-sukakarya |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=sdn-2-sugihwaras-sukakarya&mode=live |

---

## 2. Prompt Asli Klien

> buatkan saya website sekolah SDN 2 Sugihwaras Sukakarya

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** SDN 2 Sugihwaras Sukakarya
- **Tantangan Bisnis:** Menyediakan informasi profil sekolah, kurikulum, dan kegiatan ekstrakurikuler secara transparan dan mudah diakses oleh calon orang tua murid serta masyarakat.
- **Target Pasar:** Orang tua calon siswa baru, komite sekolah, alumni, dan masyarakat umum yang mencari informasi pendaftaran peserta didik baru (PPDB).
- **Kebutuhan / Alur Utama:** Formulir pendaftaran PPDB online, galeri kegiatan sekolah, informasi guru dan staf, jadwal pelajaran, serta pengumuman resmi.
- **Nuansa & Warna:** Biru toska dan putih yang mencerminkan dunia pendidikan dasar yang ramah, bersih, dan terpercaya.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **SDN 2 Sugihwaras Sukakarya** dengan palet **Sunset Energetic** (`sunset` — Primary `#EA580C`, Secondary `#F59E0B`) dan nuansa *Biru toska dan putih yang mencerminkan dunia pendidikan dasar yang ramah, bersih, dan terpercaya.*.
- **Target Audiens:** Orang tua calon siswa baru, komite sekolah, alumni, dan masyarakat umum yang mencari informasi pendaftaran peserta didik baru (PPDB)..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk SDN 2 Sugihwaras Sukakarya.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk SDN 2 Sugihwaras Sukakarya.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (1)

### Revisi #1 — 10.47 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "rubah jadi warna kuning"
- **Perubahan Diterapkan:**
  - Primary Color: #0F62FE → #CA8A04
  - Accent Color: → #FACC15
  - Daftar pertanyaan FAQ diperbarui
  - Daftar Keunggulan / Fitur diperbarui (4 item)
