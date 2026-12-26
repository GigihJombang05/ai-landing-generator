# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 26 Desember 2026 pukul 19.03.53 |
| **Brand / Produk Klien** | Aura Glow Aesthetic Clinic |
| **Slug Proyek** | `aura-glow-aesthetic-clinic` |
| **Jenis Alur Bisnis** | Reservasi & Janji Temu (`appointment`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=aura-glow-aesthetic-clinic |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=aura-glow-aesthetic-clinic&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website Aura Glow Aesthetic Clinic — Calon pasien sering ragu mencoba treatment wajah karena takut hasilnya tidak natural, harga kurang transparan, dan bingung memilih perawatan yang cocok untuk kulit sensitif atau berjerawat.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Aura Glow Aesthetic Clinic
- **Tantangan Bisnis:** Calon pasien sering ragu mencoba treatment wajah karena takut hasilnya tidak natural, harga kurang transparan, dan bingung memilih perawatan yang cocok untuk kulit sensitif atau berjerawat.
- **Target Pasar:** Wanita karier & ibu muda usia 23–45 tahun yang mencari perawatan kulit aman bersertifikat dokter
- **Kebutuhan / Alur Utama:** Mengonversi pengunjung menjadi booking konsultasi kulit gratis via WhatsApp
- **Nuansa & Warna:** Rose pearl elegan, bersih, lembut, dan terasa premium

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Aura Glow Aesthetic Clinic** dengan palet **Rose Pearl Aesthetic** (`rose` — Primary `#BE3E6A`, Secondary `#E07A9A`) dan nuansa *Rose pearl elegan, bersih, lembut, dan terasa premium*.
- **Target Audiens:** Wanita karier & ibu muda usia 23–45 tahun yang mencari perawatan kulit aman bersertifikat dokter.
- **Keputusan Terakhir:** Palet "Rose Pearl Aesthetic" & arsitektur 8 section dirancang khusus untuk Aura Glow Aesthetic Clinic.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Reservasi & Janji Temu (`appointment`)
- **Instruksi Teknis:** Render pemilihan layanan/treatment, kalender tanggal & slot jam kedatangan, form keluhan/catatan, dan kartu reservasi (`APT-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Aura Glow Aesthetic Clinic.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
