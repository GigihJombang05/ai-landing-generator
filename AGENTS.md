# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 13.17.45 |
| **Brand / Produk Klien** | EduSmart Academy |
| **Slug Proyek** | `edusmart-academy` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=edusmart-academy |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=edusmart-academy&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan portal resmi institusi pendidikan bernama EduSmart Academy dengan layanan pendaftaran online PSB kode REG dan kuota seat otomatis, cek status pendaftar, unggah bukti pembayaran, serta jadwal harian & brosur.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** EduSmart Academy
- **Tantangan Bisnis:** Orang tua calon siswa sering mengalami kesulitan dalam memantau sisa kuota kursi secara real-time, memverifikasi status kelulusan seleksi, dan mengunggah dokumen pendaftaran secara terpusat tanpa harus bolak-balik datang ke sekolah.
- **Target Pasar:** Orang tua murid milenial dan calon siswa baru dari tingkat SD, SMP, hingga SMA/K yang mencari institusi pendidikan unggulan dengan sistem administrasi yang transparan, modern, dan serba digital.
- **Kebutuhan / Alur Utama:** Formulir pendaftaran online PSB dengan kode unik REG dan kuota seat otomatis, sistem cek status pendaftar, fitur unggah bukti pembayaran, jadwal kegiatan harian, serta unduh brosur informasi sekolah.
- **Nuansa & Warna:** Nuansa institusi pendidikan yang profesional, terpercaya, dan modern dengan kombinasi warna biru navy, putih bersih, dan aksen emas elegan.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **EduSmart Academy** dengan palet **Ungu Royal Tech** (`royal` — Primary `#6D28D9`, Secondary `#8B5CF6`) dan nuansa *Nuansa institusi pendidikan yang profesional, terpercaya, dan modern dengan kombinasi warna biru navy, putih bersih, dan aksen emas elegan.*.
- **Target Audiens:** Orang tua murid milenial dan calon siswa baru dari tingkat SD, SMP, hingga SMA/K yang mencari institusi pendidikan unggulan dengan sistem administrasi yang transparan, modern, dan serba digital..
- **Keputusan Terakhir:** Palet "Ungu Royal Tech" & arsitektur 8 section dirancang khusus untuk EduSmart Academy.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk EduSmart Academy.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
