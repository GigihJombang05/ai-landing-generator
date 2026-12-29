# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 22.20.19 |
| **Brand / Produk Klien** | SmashArena Badminton Center |
| **Slug Proyek** | `smasharena-badminton-center` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 2 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton-center |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton-center&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** SmashArena Badminton Center
- **Tantangan Bisnis:** Kesulitan mengelola jadwal booking secara manual sering menyebabkan bentrok jadwal, antrean panjang, dan hilangnya potensi pendapatan dari penyewa lapangan.
- **Target Pasar:** Klub badminton lokal, komunitas olahraga kantor, mahasiswa, dan masyarakat umum yang hobi bermain bulu tangkis secara rutin.
- **Kebutuhan / Alur Utama:** Sistem booking lapangan online, kalender pemilihan tanggal dan slot jam real-time, kalkulasi harga otomatis, serta generator kode booking via WhatsApp.
- **Nuansa & Warna:** Nuansa sporty dan segar menggunakan kombinasi hijau lapangan, putih, dan aksen hitam elegan.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **SmashArena Badminton Center** dengan palet **Hijau Matcha Organik** (`matcha` — Primary `#2F6B4F`, Secondary `#5B8E70`) dan nuansa *Nuansa sporty dan segar menggunakan kombinasi hijau lapangan, putih, dan aksen hitam elegan.*.
- **Target Audiens:** Klub badminton lokal, komunitas olahraga kantor, mahasiswa, dan masyarakat umum yang hobi bermain bulu tangkis secara rutin..
- **Keputusan Terakhir:** Design system "emerald prestige" (#0F766E) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Full customHtml interaktif (27 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk SmashArena Badminton Center.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (BKG-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (2)

### Revisi #2 — 22.20 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "Ubah struktur navigasi navbar 'Daftar Lapangan' menjadi routing halaman terpisah ke '/courts'. Tampilkan grid 4 paket lapangan dengan filter jam operasional dan integrasikan tombol booking langsung ke tabel public.business_orders dengan kode BKG-.

Rencana Teknis 3 Lapis:
- UI/UX: Membuat layout halaman dedicated '/courts' dengan grid card 4 paket lapangan yang lebih detail, lengkap dengan filter kategori waktu.
- Frontend: Menggunakan client-side routing (React Router/Next.js Link) untuk perpindahan halaman, serta menambahkan modal konfirmasi booking instan.
- Backend: Mengintegrasikan endpoint /api/orders untuk mencatat transaksi booking dengan kode unik BKG- dan sinkronisasi data pesanan ke public.business_orders PostgreSQL.

Permintaan Asli Klien: di halaman website ini bagian navbar atas nya ketika diklik misal daftar lapangan tapi hasil halaman yang diklik tidak muncul dengan semestinya"
- **Perubahan Diterapkan:**
  - Menambahkan routing halaman dedicated '/courts' dengan grid 4 paket lapangan dan filter jam operasional
  - Mengintegrasikan tombol booking instan dengan kode unik BKG- dan sinkronisasi ke public.business_orders
  - Memperbaiki navigasi navbar 'Daftar Lapangan' agar langsung mengarah ke halaman/seksi lapangan dengan mulus

### Revisi #1 — 22.17 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "ubah nomor whatsapp nya jadi 082179783208, ubah semua yang bersangkutan dengan wa"
- **Perubahan Diterapkan:**
  - Mengubah nomor WhatsApp tujuan menjadi 082179783208 pada fungsi backend JavaScript
