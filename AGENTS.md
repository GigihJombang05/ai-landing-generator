# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 09.33.05 |
| **Brand / Produk Klien** | TransRoda Nusantara |
| **Slug Proyek** | `transroda-nusantara` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transroda-nusantara |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transroda-nusantara&mode=live |

---

## 2. Prompt Asli Klien

> buatkan saya website penyewaan atau rental sepeda motor dan mobil

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** TransRoda Nusantara
- **Tantangan Bisnis:** Kesulitan wisatawan dan masyarakat perkotaan dalam memesan kendaraan sewa (mobil dan motor) yang terpercaya, transparan, dan siap pakai secara online tanpa proses yang rumit.
- **Target Pasar:** Wisatawan domestik maupun mancanegara, pebisnis luar kota, serta mahasiswa yang membutuhkan transportasi harian atau mingguan yang fleksibel dan terjangkau.
- **Kebutuhan / Alur Utama:** Katalog unit mobil dan motor real-time, filter berdasarkan kapasitas & harga, kalkulator durasi sewa, formulir pemesanan instan terintegrasi WhatsApp, dan sistem konfirmasi ketersediaan jadwal.
- **Nuansa & Warna:** Dinamis, modern, dan tepercaya dengan kombinasi warna biru laut dan abu-abu metalik

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **TransRoda Nusantara** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Dinamis, modern, dan tepercaya dengan kombinasi warna biru laut dan abu-abu metalik*.
- **Target Audiens:** Wisatawan domestik maupun mancanegara, pebisnis luar kota, serta mahasiswa yang membutuhkan transportasi harian atau mingguan yang fleksibel dan terjangkau..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk TransRoda Nusantara.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** 5 blok komponen responsif (Desktop & Mobile) berhasil dirakit spesifik untuk TransRoda Nusantara.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
