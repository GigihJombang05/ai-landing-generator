# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 09.44.38 |
| **Brand / Produk Klien** | Pondok Pesantren As Salafiyyah As Syafiiyyah |
| **Slug Proyek** | `pondok-pesantren-as-salafiyyah-as-syafiiyyah` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah&mode=live |

---

## 2. Prompt Asli Klien

> Buat website portal resmi Pondok Pesantren As Salafiyyah As Syafiiyyah bergaya minimalis modern dengan warna toska segar dan putih bersih. Struktur halaman terbagi menjadi: 1. Pendaftaran Online Cepat (alur pendaftaran singkat dengan validasi NIK), 2. Dashboard Pembayaran (fitur riwayat pembayaran SPP/infaq via transfer bank dan VA), 3. E-Library Buku Santri (katalog interaktif buku panduan ibadah, yasin, tahlil, maulid diba', dan manaqib yang dilengkapi mode baca malam dan pencarian cepat). Pastikan UX sangat intuitif dan tombol CTA menonjol.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Pondok Pesantren As Salafiyyah As Syafiiyyah
- **Tantangan Bisnis:** Menyediakan portal digital terpadu untuk pendaftaran santri baru, transparansi pembayaran keuangan, dan akses literatur kitab secara online yang mudah diakses oleh wali santri.
- **Target Pasar:** Orang tua/wali santri baru, calon santri, serta para santri aktif yang membutuhkan akses informasi dan literatur keagamaan secara cepat.
- **Kebutuhan / Alur Utama:** Pendaftaran online cepat dengan validasi NIK, dashboard riwayat pembayaran SPP/infaq via transfer bank dan VA, serta E-Library buku santri interaktif dengan mode baca malam.
- **Nuansa & Warna:** Toska segar yang dikombinasikan dengan putih bersih untuk menciptakan kesan religius, modern, rapi, dan menenangkan.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Pondok Pesantren As Salafiyyah As Syafiiyyah** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Toska segar yang dikombinasikan dengan putih bersih untuk menciptakan kesan religius, modern, rapi, dan menenangkan.*.
- **Target Audiens:** Orang tua/wali santri baru, calon santri, serta para santri aktif yang membutuhkan akses informasi dan literatur keagamaan secara cepat..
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
