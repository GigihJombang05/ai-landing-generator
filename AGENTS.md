# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 09.45.42 |
| **Brand / Produk Klien** | Pondok Pesantren As Salafiyyah As Syafiiyyah |
| **Slug Proyek** | `pondok-pesantren-as-salafiyyah-as-syafiiyyah` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah&mode=live |

---

## 2. Prompt Asli Klien

> Buat website responsif untuk Pondok Pesantren As Salafiyyah As Syafiiyyah dengan palet warna hijau emerald dan emas. Halaman utama memiliki menu: 1. Pendaftaran Santri Baru (formulir multi-step lengkap dengan upload berkas), 2. Portal Pembayaran Syahriah & Daftar Ulang (integrasi pilihan transfer bank & konfirmasi otomatis), 3. Rak Kitab & Buku Santri Digital (menampilkan daftar buku panduan, yasin & tahlil, diba', manaqib dengan fitur baca preview atau unduh PDF). Desain harus ramah seluler (mobile-first), tipografi elegan dengan nuansa pondok pesantren modern.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Pondok Pesantren As Salafiyyah As Syafiiyyah
- **Tantangan Bisnis:** Menyediakan portal digital terpadu untuk pendaftaran santri baru, transparansi pembayaran syahriah, dan akses literatur kitab secara digital yang ramah seluler bagi wali santri.
- **Target Pasar:** Orang tua/wali santri baru, calon santri, serta masyarakat umum yang membutuhkan akses informasi dan literatur keagamaan secara cepat dan transparan.
- **Kebutuhan / Alur Utama:** Formulir pendaftaran santri baru multi-step dengan upload berkas, portal pembayaran syahriah & daftar ulang dengan pilihan transfer bank, serta e-library kitab dan buku santri digital yang mendukung fitur baca preview dan unduh PDF.
- **Nuansa & Warna:** Hijau emerald yang elegan dikombinasikan dengan aksen emas untuk menciptakan kesan religius, modern, dan berwibawa.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Pondok Pesantren As Salafiyyah As Syafiiyyah** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Hijau emerald yang elegan dikombinasikan dengan aksen emas untuk menciptakan kesan religius, modern, dan berwibawa.*.
- **Target Audiens:** Orang tua/wali santri baru, calon santri, serta masyarakat umum yang membutuhkan akses informasi dan literatur keagamaan secara cepat dan transparan..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk Pondok Pesantren As Salafiyyah As Syafiiyyah.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Pondok Pesantren As Salafiyyah As Syafiiyyah.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
