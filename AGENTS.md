# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 11.43.28 |
| **Brand / Produk Klien** | Lumina Skill Academy |
| **Slug Proyek** | `lumina-skill-academy` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=lumina-skill-academy |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=lumina-skill-academy&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website Lumina Skill Academy — Banyak lulusan baru dan karyawan ingin naik level di bidang AI, desain produk, dan digital marketing, namun kesulitan mengikuti materi yang terlalu teoritis tanpa studi kasus nyata dan mentoring.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Lumina Skill Academy
- **Tantangan Bisnis:** Banyak lulusan baru dan karyawan ingin naik level di bidang AI, desain produk, dan digital marketing, namun kesulitan mengikuti materi yang terlalu teoritis tanpa studi kasus nyata dan mentoring.
- **Target Pasar:** Fresh graduate, freelancer, dan profesional muda usia 20–34 tahun
- **Kebutuhan / Alur Utama:** Meningkatkan pendaftaran kelas batch terbaru dan konsultasi kurikulum
- **Nuansa & Warna:** Ungu Royal Tech — Inovatif, Futuristik & Eksklusif

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Lumina Skill Academy** dengan palet **Ungu Royal Tech** (`royal` — Primary `#6D28D9`, Secondary `#8B5CF6`) dan nuansa *Ungu Royal Tech — Inovatif, Futuristik & Eksklusif*.
- **Target Audiens:** Fresh graduate, freelancer, dan profesional muda usia 20–34 tahun.
- **Keputusan Terakhir:** Palet "Ungu Royal Tech" & arsitektur 8 section dirancang khusus untuk Lumina Skill Academy.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Lumina Skill Academy.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
