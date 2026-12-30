# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 14.12.26 |
| **Brand / Produk Klien** | Perpustakaan Cendekia |
| **Slug Proyek** | `perpustakaan-cendekia` |
| **Jenis Alur Bisnis** | Pendaftaran Paket & Kuota Seat (`package_registration`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 5 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=perpustakaan-cendekia |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=perpustakaan-cendekia&mode=live |

---

## 2. Prompt Asli Klien

> Bangun aplikasi web 'Perpustakaan Cendekia' (Perpustakaan Umum & Sekolah) dengan 2 role: 1. Anggota & Siswa (Fitur: Jelajah Koleksi 2000+ judul, Booking mandiri 24 jam, Riwayat Peminjaman, Kartu Anggota Digital ber-QR Code). 2. Pustakawan & Admin (Fitur: Sirkulasi Pinjam/Kembali, Kalkulasi denda otomatis, Kelola Inventaris buku termasuk status Rusak/Hilang & denda harga beli, Laporan & Buku Terpopuler, serta pengingat WA H-1). Gunakan tema Botanical / Quiet Sanctuary (Palet: #2b4c3f, #738678, #d4a373, #f4f1ea, Teks #2c3531), tipografi Lora + Plus Jakarta Sans, mode terang. Alur: Anggota cari & booking buku -> Pustakawan verifikasi sirkulasi -> Pengembalian & denda otomatis -> Laporan akhir.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** Perpustakaan Cendekia
- **Tantangan Bisnis:** Mengelola sirkulasi peminjaman ribuan buku, inventaris fisik yang rawan rusak/hilang, serta pencatatan denda secara manual yang tidak efisien bagi anggota dan pustakawan.
- **Target Pasar:** Siswa sekolah, masyarakat umum pembaca setia, serta tim pustakawan dan admin sekolah/daerah
- **Kebutuhan / Alur Utama:** Jelajah koleksi 2000+ judul, booking mandiri 24 jam, kartu anggota digital ber-QR Code, sirkulasi pinjam-kembali, kalkulator denda otomatis, kelola inventaris, laporan buku terpopuler, dan integrasi pengingat WhatsApp H-1.
- **Nuansa & Warna:** Botanical Quiet Sanctuary dengan nuansa hijau daun segar, cokelat kayu hangat, dan krem lembut yang menenangkan

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **Perpustakaan Cendekia** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Botanical Quiet Sanctuary dengan nuansa hijau daun segar, cokelat kayu hangat, dan krem lembut yang menenangkan*.
- **Target Audiens:** Siswa sekolah, masyarakat umum pembaca setia, serta tim pustakawan dan admin sekolah/daerah.
- **Keputusan Terakhir:** Design system "emerald prestige" (#0F766E) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Pendaftaran Paket & Kuota Seat (`package_registration`)
- **Instruksi Teknis:** Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (42 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk Perpustakaan Cendekia.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (REG-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (5)

### Revisi #5 — 14.12 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "ubah nomor whatsapp nya jadi 082179783208, ubah semua yang bersangkutan dengan whatsapp"
- **Perubahan Diterapkan:**
  - Mengubah nomor WhatsApp default dan placeholder formulir menjadi 082179783208
  - Menyesuaikan fungsi submitOrderToBackend untuk nomor baru

### Revisi #4 — 14.08 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "ubah nomor whatsapp nya jadi nomor pemboking yang di masukan ke formulir booking tadi"
- **Perubahan Diterapkan:**
  - Mengarahkan nomor WhatsApp tujuan konfirmasi menggunakan nomor WhatsApp yang diinputkan pengguna pada formulir booking

### Revisi #3 — 13.56 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan langsung mengarah ke wa buka aplikasi wa"
- **Perubahan Diterapkan:**
  - Mengubah URL WhatsApp pada submit order agar langsung membuka aplikasi WhatsApp (wa.me) dengan format teks yang rapi

### Revisi #2 — 13.55 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "api.whatsapp.com diblokir.
api.whatsapp.com menolak untuk terhubung.
ERR_BLOCKED_BY_RESPONSE"
- **Perubahan Diterapkan:**
  - Mengganti domain api.whatsapp.com/wa.me yang diblokir dengan fallback aman wa.link atau mailto/copy clipboard interaktif
  - Memperbaiki fungsionalitas submit WhatsApp

### Revisi #1 — 13.53 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "di bagian pop upBooking Berhasil Dicatat buatkan di tombol Kirim Konfirmasi ke WhatsApp menuju ke nomor pembooking ( contoh Alex, WA : 082179783208 )"
- **Perubahan Diterapkan:**
  - Memperbarui tombol Kirim Konfirmasi ke WhatsApp di pop up booking agar mengarah ke nomor pembooking yang diinput (contoh: 082179783208)
