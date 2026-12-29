# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 09.39.15 |
| **Brand / Produk Klien** | TransitGo Rental |
| **Slug Proyek** | `transitgo-rental` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 0 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transitgo-rental |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transitgo-rental&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan saya website penyewaan atau rental sepeda motor dan mobil

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** TransitGo Rental
- **Tantangan Bisnis:** Kesulitan calon pelanggan dalam memesan kendaraan secara cepat, transparan, dan mengecek ketersediaan unit motor serta mobil secara real-time.
- **Target Pasar:** Wisatawan domestik maupun mancanegara, pebisnis yang butuh kendaraan harian, serta mahasiswa di area perkotaan atau destinasi wisata.
- **Kebutuhan / Alur Utama:** Katalog unit kendaraan (motor & mobil) lengkap dengan harga per hari, fitur filter jenis kendaraan, kalkulator durasi sewa, serta tombol pemesanan instan via WhatsApp.
- **Nuansa & Warna:** Nuansa biru energik dan dinamis yang memberikan kesan terpercaya, profesional, dan siap jalan.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **TransitGo Rental** dengan palet **Biru Ocean Modern** (`ocean` — Primary `#0F62FE`, Secondary `#0EA5E9`) dan nuansa *Nuansa biru energik dan dinamis yang memberikan kesan terpercaya, profesional, dan siap jalan.*.
- **Target Audiens:** Wisatawan domestik maupun mancanegara, pebisnis yang butuh kendaraan harian, serta mahasiswa di area perkotaan atau destinasi wisata..
- **Keputusan Terakhir:** Palet "Biru Ocean Modern" & arsitektur 8 section dirancang khusus untuk TransitGo Rental.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk TransitGo Rental.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif.

---

## 5. Riwayat Revisi Klien Terkini (0)

_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._
