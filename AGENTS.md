# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 10.15.48 |
| **Brand / Produk Klien** | SenyumRapi Dental Care |
| **Slug Proyek** | `senyumrapi-dental-care` |
| **Jenis Alur Bisnis** | Reservasi & Janji Temu (`appointment`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=senyumrapi-dental-care |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=senyumrapi-dental-care&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website untuk klinik gigi modern bernama "SenyumRapi Dental Care".
> Nuansa visual: terang, higienis, ramah, dan menenangkan dengan kombinasi warna putih bersih, hijau mint/teal lembut, dan abu-abu gelap untuk teks.
> Fitur dan alur bisnis utama:
> 1. Hero bersih dengan judul "Perawatan Gigi Nyaman & Modern untuk Seluruh Keluarga" dan indikator "Buka Hari Ini: 09.00 - 21.00 WIB".
> 2. Daftar layanan beserta estimasi durasi dan harga:
>    - Scaling & Pembersihan Karang Gigi (45 menit - Rp 250.000)
>    - Tambal Gigi Estetik (45 menit - Rp 300.000)
>    - Bleaching / Pemutihan Gigi (60 menit - Rp 1.500.000)
>    - Konsultasi & Pemasangan Behel (60 menit - mulai Rp 4.500.000)
> 3. Fitur Booking Jadwal 3 langkah: pilih layanan, pilih tanggal & slot jam tersedia, lalu isi nama dan nomor WhatsApp untuk mendapatkan kode booking.
> 4. Profil singkat tim dokter gigi (3 dokter), testimoni pasien, FAQ singkat, dan lokasi klinik lengkap dengan tombol arah peta.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** SenyumRapi Dental Care
- **Tantangan Bisnis:** Memberikan kemudahan bagi pasien dalam mengakses informasi layanan kesehatan gigi yang transparan, melihat estimasi harga dan durasi, serta melakukan booking jadwal secara online tanpa antre.
- **Target Pasar:** Keluarga modern, pekerja profesional, dan masyarakat umum yang mengutamakan kesehatan dan estetika gigi dengan pelayanan yang nyaman serta higienis.
- **Kebutuhan / Alur Utama:** Fitur booking jadwal 3 langkah (pilih layanan, tanggal/slot jam, konfirmasi WhatsApp), katalog layanan lengkap dengan harga dan durasi, profil dokter gigi, testimoni pasien, serta informasi lokasi klinik.
- **Nuansa & Warna:** Terang, higienis, ramah, dan menenangkan dengan kombinasi putih bersih, hijau mint/teal lembut, dan abu-abu gelap.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **SenyumRapi Dental Care** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Terang, higienis, ramah, dan menenangkan dengan kombinasi putih bersih, hijau mint/teal lembut, dan abu-abu gelap.*.
- **Target Audiens:** Keluarga modern, pekerja profesional, dan masyarakat umum yang mengutamakan kesehatan dan estetika gigi dengan pelayanan yang nyaman serta higienis..
- **Keputusan Terakhir:** Palet "Hijau Matcha Organik" & arsitektur 8 section dirancang khusus untuk SenyumRapi Dental Care.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Reservasi & Janji Temu (`appointment`)
- **Instruksi Teknis:** Render pemilihan layanan/treatment, kalender tanggal & slot jam kedatangan, form keluhan/catatan, dan kartu reservasi (`APT-...`) ke `/api/orders`.
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk SenyumRapi Dental Care.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
