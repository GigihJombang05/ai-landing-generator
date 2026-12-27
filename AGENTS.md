# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 28 Desember 2026 pukul 01.42.41 |
| **Brand / Produk Klien** | Pondok Pesantren As Salafiyyah Asy Syafiiyyah |
| **Slug Proyek** | `pondok-pesantren-as-salafiyyah-asy-syafiiyyah` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah&mode=live |

---

## 2. Prompt Asli Klien

> buatkan saya website portal salaf pondok pesantren as salafiyyah asy syafiiyyah

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Pondok Pesantren As Salafiyyah Asy Syafiiyyah
- **Tantangan Bisnis:** Belum adanya platform digital terpusat untuk menyampaikan informasi pendaftaran santri baru (PSB), kurikulum berbasis kitāb kuning, serta transparansi kegiatan pesantren bagi wali santri dan masyarakat.
- **Target Pasar:** Orang tua/wali murid calon santri baru, para alumni, serta masyarakat luas yang ingin mendalami pendidikan Islam berbasis salaf.
- **Kebutuhan / Alur Utama:** Informasi profil pesantren, pendaftaran santri baru (PSB) online, jadwal kegiatan harian santri, galeri fasilitas, dan tombol konsultasi via WhatsApp.
- **Nuansa & Warna:** Nuansa religius, tenang, dan berwibawa dengan kombinasi hijau zamrud khas pesantren, putih bersih, dan aksen emas.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Pondok Pesantren As Salafiyyah Asy Syafiiyyah** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa religius, tenang, dan berwibawa dengan kombinasi hijau zamrud khas pesantren, putih bersih, dan aksen emas.*.
- **Target Audiens:** Orang tua/wali murid calon santri baru, para alumni, serta masyarakat luas yang ingin mendalami pendidikan Islam berbasis salaf..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk Pondok Pesantren As Salafiyyah Asy Syafiiyyah.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk Pondok Pesantren As Salafiyyah Asy Syafiiyyah.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
