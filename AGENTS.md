# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 11.17.43 |
| **Brand / Produk Klien** | Pondok Pesantren As-Salafiyyah Asy-Syafiiyyah Tambakberas Jombang |
| **Slug Proyek** | `pondok-pesantren-as-salafiyyah-asy-syafiiyyah-ta` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah-ta |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah-ta&mode=live |

---

## 2. Prompt Asli Klien

> Buat website portal terpadu untuk Pondok Pesantren As-Salafiyyah Asy-Syafiiyyah Tambakberas Jombang menggunakan gaya minimalis modern bernuansa Emerald Green (#0A5C36) dan putih bersih. Layout menggunakan card grid fasilitas seperti referensi gambar Pondok1.jpg. Fitur utama wajib mencakup: 1. Portal Wali Santri untuk cek & bayar SPP bulanan + histori pembayaran. 2. Pustaka Kitab & Wirid (Buku Panduan, Tahlil, Yasin, Diba', Manaqib) dengan mode baca malam (dark mode) agar nyaman diakses santri di pondok.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Pondok Pesantren As-Salafiyyah Asy-Syafiiyyah Tambakberas Jombang
- **Tantangan Bisnis:** Keterbatasan akses informasi wali santri terkait tagihan SPP dan perlunya digitalisasi pustaka kitab serta wirid harian agar mudah diakses santri secara mandiri.
- **Target Pasar:** Wali santri, calon santri baru, serta para santri aktif yang membutuhkan akses cepat ke informasi akademik, keuangan, dan literatur kepesantrenan.
- **Kebutuhan / Alur Utama:** Portal Wali Santri untuk cek dan bayar SPP bulanan beserta histori pembayaran, serta Pustaka Kitab & Wirid digital lengkap dengan mode baca malam (dark mode).
- **Nuansa & Warna:** Emerald Green elegan (#0A5C36) yang dipadukan dengan putih bersih untuk kesan Islami, modern, dan menenangkan.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Pondok Pesantren As-Salafiyyah Asy-Syafiiyyah Tambakberas Jombang** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Emerald Green elegan (#0A5C36) yang dipadukan dengan putih bersih untuk kesan Islami, modern, dan menenangkan.*.
- **Target Audiens:** Wali santri, calon santri baru, serta para santri aktif yang membutuhkan akses cepat ke informasi akademik, keuangan, dan literatur kepesantrenan..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk Pondok Pesantren As-Salafiyyah Asy-Syafiiyyah Tambakberas Jombang.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Pondok Pesantren As-Salafiyyah Asy-Syafiiyyah Tambakberas Jombang.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
