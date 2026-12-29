# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 29 Desember 2026 pukul 14.30.28 |
| **Brand / Produk Klien** | SmashArena Badminton |
| **Slug Proyek** | `smasharena-badminton` |
| **Jenis Alur Bisnis** | Booking Jadwal & Slot Jam (`booking_schedule`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 1 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=smasharena-badminton&mode=live |

---

## 2. Prompt Asli Klien

> Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** SmashArena Badminton
- **Tantangan Bisnis:** Kesulitan mengelola jadwal booking secara manual yang sering berbenturan dan minimnya visibilitas slot jam kosong bagi calon penyewa.
- **Target Pasar:** Pecinta olahraga bulu tangkis, komunitas klub badminton, dan panitia turnamen lokal yang membutuhkan kemudahan sewa lapangan secara online.
- **Kebutuhan / Alur Utama:** Sistem kalender pemilihan tanggal, pilihan slot jam real-time, kalkulasi harga otomatis, dan generate kode booking via WhatsApp.
- **Nuansa & Warna:** Enerjik dan modern dengan kombinasi hijau lapangan, putih bersih, dan aksen biru gelap sporty.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **SmashArena Badminton** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Enerjik dan modern dengan kombinasi hijau lapangan, putih bersih, dan aksen biru gelap sporty.*.
- **Target Audiens:** Pecinta olahraga bulu tangkis, komunitas klub badminton, dan panitia turnamen lokal yang membutuhkan kemudahan sewa lapangan secara online..
- **Keputusan Terakhir:** Design system "emerald prestige with sporty blue accent" (#1E3A8A) & 9 section dinamis dirancang oleh gemini-3.8-flash.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Booking Jadwal & Slot Jam (`booking_schedule`)
- **Instruksi Teknis:** Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).
- **Status Implementasi:** Konten asli & 9 section interaktif berhasil dirakit untuk SmashArena Badminton.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Skema booking (BKG-), 4 field validasi & API PostgreSQL siap.

---

## 5. Riwayat Revisi Klien Terkini (1)

### Revisi #1 — 14.30 (Mode Chat • Gemini AI (`gemini-3.8-flash`))
- **Instruksi Klien:** "Ubah tema jadi mode gelap (dark mode), gunakan tipografi bold Space Grotesk, ubah tampilan lebih modern editorial, dan buat CTA lebih menonjol

Rencana Teknis 3 Lapis:
- UI/UX: Ubah tema ke mode gelap obsidian dengan aksen cyan/emas, terapkan tipografi bold Space Grotesk, dan komposisi hero menonjol yang responsif.
- Frontend: Perbarui state tema kartu Alur Sewa Lapangan Sangat Mudah dengan efek hover halus, filter kategori cepat, dan penyesuaian gambar visual relevan.
- Backend: Persist perubahan paletteId, colorMode, dan fontPair ke PostgreSQL (POST /api/sites), simpan log revisi ke POST /api/history, dan pertahankan endpoint /api/orders (BKG-) & /api/payment-proofs.

Permintaan Asli Klien: untuk aplikasi websitenya jangan buatkan tampilan UU x-nya saja tetapi buatkan juga front and back end nya"
- **Perubahan Diterapkan:**
  - Primary Color: #1E3A8A → #06B6D4
  - Accent Color: → #F59E0B
  - Mode Tema: Terang → Gelap
  - Gaya Tata Letak: standard → bold
  - Tombol Masuk Portal ditambahkan ke Navbar
  - Daftar pertanyaan FAQ diperbarui
  - Daftar Keunggulan / Fitur diperbarui (3 item)
