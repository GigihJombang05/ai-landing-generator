# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File `PRD.md` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | 30 Desember 2026 pukul 13.13.53 |
| **Brand / Produk Klien** | PestaKita EO |
| **Slug Proyek** | `pestakita-eo` |
| **Jenis Alur Bisnis** | Spesifikasi Custom Order & Estimasi Harga (`custom_order`) |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi** | 5 revisi |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pestakita-eo |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pestakita-eo&mode=live |

---

## 2. Prompt Asli Klien

> Buat website PestaKita EO dengan gaya Dark Executive (#0b0f19 background, #6366f1 primary, #38bdf8 secondary, #f43f5e accent) dan tipografi Outfit + Plus Jakarta Sans. Sediakan fitur Role Switcher untuk 3 role: 1) Klien/Penyewa (katalog paket/satuan, cek ketersediaan tanggal real-time, simulasi DP otomatis, unduh surat booking, edit mandiri H-7), 2) Tim Kru Lapangan (jadwal pasang/bongkar, checklist muat barang, update status real-time, inspeksi kondisi baik/rusak/hilang), 3) Pemilik/Admin (kontrol stok terpusat, block otomatis tanggal bentrok, monitoring DP & pelunasan, rekap omzet & denda). Terapkan alur: Penyewa simulasi & booking -> Admin verifikasi & block tanggal -> Kru eksekusi & inspeksi lapangan.

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** PestaKita EO
- **Tantangan Bisnis:** Kesulitan dalam mengkoordinasikan jadwal vendor, manajemen stok peralatan event secara real-time, serta transparansi operasional antara klien, kru lapangan, dan admin.
- **Target Pasar:** Calon pengantin, penyelenggara acara perusahaan, vendor event organizer, dan tim operasional lapangan.
- **Kebutuhan / Alur Utama:** Role Switcher (Klien/Penyewa, Tim Kru Lapangan, Pemilik/Admin), katalog paket & satuan, cek ketersediaan tanggal real-time, simulasi DP & pelunasan otomatis, unduh surat booking, checklist muat/bongkar barang, serta kontrol stok terpusat.
- **Nuansa & Warna:** Dark Executive dengan latar belakang gelap elegan, aksen biru indigo, sky blue, dan sentuhan rose untuk status penting.

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **PestaKita EO** dengan palet **Obsidian Gold Luxury** (`obsidian` — Primary `#D9A441`, Secondary `#F5D07E`) dan nuansa *Dark Executive dengan latar belakang gelap elegan, aksen biru indigo, sky blue, dan sentuhan rose untuk status penting.*.
- **Target Audiens:** Calon pengantin, penyelenggara acara perusahaan, vendor event organizer, dan tim operasional lapangan..
- **Keputusan Terakhir:** Design system "dark bold" (#6D28D9) & 2 section dinamis dirancang oleh gemini-3.5-flash-lite.

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** Spesifikasi Custom Order & Estimasi Harga (`custom_order`)
- **Instruksi Teknis:** Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.
- **Status Implementasi:** Full customHtml interaktif (57 KB) berhasil dibangun oleh gemini-3.5-flash-lite untuk PestaKita EO.

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** `POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug`, `POST/GET /api/orders`, `POST /api/payment-proofs`, `POST/GET /api/history`, serta auto-sync `POST /api/docs/agents` & `POST /api/docs/prd`.
- **Status Penyimpanan:** Bridge submitOrderToBackend() (CQT-) & sinkronisasi PostgreSQL + WhatsApp siap.

---

## 5. Riwayat Revisi Klien Terkini (5)

### Revisi #5 — 13.13 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "di Booking Berhasil Disimpan
Kode Transaksi: CQT-9648
ubah tombol Unduh Surat Booking PDF jadi Unduh Surat Booking"
- **Perubahan Diterapkan:**
  - Ubah label tombol unduh surat booking di modal sukses & helper update
  - Pastikan konsistensi fungsi unduh surat booking

### Revisi #4 — 13.11 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "hasil nya png, tapi gak papa cukup ubah nama tombol menjadi Unduh Surat Booking, PDF nya hilangkan"
- **Perubahan Diterapkan:**
  - Mengubah teks tombol Unduh Draft PDF menjadi Unduh Surat Booking dan menyesuaikan fungsi unduh untuk menghasilkan format PNG tanpa opsi PDF

### Revisi #3 — 13.09 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "buatkan ketika mengklik tombol Unduh Surat Booking PDF maka PDF langsung terunduh otomatis di file manajer perangkat"
- **Perubahan Diterapkan:**
  - Otomatisasi unduh Surat Booking PDF menggunakan Canvas HTML5 dan unduhan file otomatis ke file manajer perangkat.

### Revisi #2 — 13.07 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "ketika saya memilih sewa
Sound System Line Array 10.000W
Perangkat audio profesional lengkap dengan sound engineer berpengalaman.

Harga
Rp 3.500.000 / hari
kemudian lanjut ke Formulir DP, maka pilihan Pilih Paket / Layanan Utama  sudah ada isinya yang saya sewa tadi"
- **Perubahan Diterapkan:**
  - SINKRONISASI SEWA KE FORMULIR DP
  - AUTO FILL PAKET UTAMA SAAT KLIK SEWA

### Revisi #1 — 13.05 (Mode Chat • Gemini AI (`gemini-3.5-flash-lite`))
- **Instruksi Klien:** "tombol Proses ke Formulir DP tidak berfungsi"
- **Perubahan Diterapkan:**
  - Tambahkan fungsi proceedToBookingForm dan perbaiki logika navigasi/scroll ke formulir DP
  - Lengkapi fungsi helper interaktif dan render data awal secara aman
