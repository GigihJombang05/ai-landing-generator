# AGENTS.md — Daftar Prompt Permintaan & Revisi Klien

Dokumen resmi ini merangkum **prompt permintaan dan riwayat revisi klien** untuk proyek **TerasTech — AI Landing Page Generator (Multi-Agent System)** dan disinkronkan secara otomatis melalui endpoint `POST /api/docs/agents` pada backend pusat `terastech-api` (`http://localhost:4000`).

---

## Identitas Proyek

| Atribut | Detail |
| :--- | :--- |
| **Brand Software House** | TerasTech |
| **Nama Produk** | TerasTech — AI Landing Page Generator (Multi-Agent System) |
| **Platform & Stack** | Next.js (App Router, TypeScript, Tailwind CSS) — Static Export (`GitHub Pages`) |
| **Base Path** | `/ai-landing-generator` |

---

## Kumpulan Prompt & Permintaan Klien

### 1. Arsitektur 2 Halaman Terpisah
- **Pemisahan Halaman & URL:** Halaman **Portal Generator** (`/ai-landing-generator/`) dan **Halaman Hasil Website** (`/ai-landing-generator/site/?id=<slug>`) harus terpisah menjadi 2 halaman dengan alamat URL berbeda, menggunakan static route + query parameter `?id=` di dalam `<Suspense>` (aman untuk `output: 'export'`).
- **Akses Cepat Setelah Generate:** Begitu proses generate 3 AI Agent selesai, langsung tampilkan kartu sukses berisi **Link Online Website** dengan tombol **Buka di Tab Baru** dan **Salin Link**.
- **Mode Website Asli / Live Bersih (`&mode=live`):** Ketika link hasil publikasi (`/ai-landing-generator/site/?id=<slug>&mode=live`) dibuka atau dibagikan ke pelanggan akhir, **100% elemen generator** (`Kembali ke Generator`, indikator `Tersimpan otomatis`, toggle `Desktop / Mobile`, tombol `Salin Link`, tombol `Setujui & Publish`, serta **Floating AI Revision Widget**) wajib disembunyikan sehingga tampil murni full-screen sebagai website asli klien.

---

### 2. Branding & Tampilan Halaman Generator
- **Identitas Brand TerasTech:** Tampilkan nama brand software house **TerasTech** secara jelas dan profesional pada Header, Footer (`© 2026 TerasTech — AI Landing Page Generator`), serta metadata `<title>` (`TerasTech | AI Landing Page Generator`) khusus pada **Halaman Generator** (tidak menimpa nama brand klien di halaman `/site/`).
- **Toggle Light Mode & Dark Mode:** Sediakan tombol ikon **Matahari (Sun)** dan **Bulan (Moon)** di kanan atas Header Halaman Generator yang menyimpan pilihan tema di `localStorage` (`ai_lp_theme`) dengan kontras nyaman di kedua mode, tanpa mengganggu tema asli website hasil klien di `/site/`.
- **Tombol Reset Total:** Sediakan tombol **Reset** yang langsung mengosongkan seluruh input form (`Nama Brand / Produk`, `Tantangan Bisnis Klien`, `Target Pasar`, `Kebutuhan Utama`), membatalkan preset aktif (`Kafe Lokal`, `Klinik Kecantikan`, `Jasa Desain & Print`, `Akademi Digital`), serta mereset riwayat chat dan progress 3 AI Agent (tanpa menghapus daftar website yang sudah tersimpan di `ai_lp_sites`).

---

### 3. Input Cerdas (Mode Chat & Mode Voice Dua Arah)
- **Auto-Fill dari Percakapan Alami:** Klien cukup mengetik di **Mode Chat** atau berbicara langsung lewat **Mode Voice** (`SpeechRecognition` & `SpeechSynthesis` `lang: 'id-ID'`) untuk menceritakan kebutuhan website/aplikasinya; sistem otomatis mengekstrak dan mengisi keempat field form brief serta membalas konfirmasi (termasuk lewat suara di Mode Voice).
- **Integrasi AI Sungguhan (BYOK) + Fallback Lokal:**
  - Terintegrasi dengan Google Gemini API (**`gemini-3.5-flash-lite`** via JSON Mode) menggunakan mekanisme **BYOK** (API Key disimpan aman di `localStorage` `ai_lp_gemini_key`, tidak pernah di-hardcode di repositori) lengkap dengan tombol **`Tes Koneksi`**.
  - Otomatis jatuh ke fallback lokal (`agentEngine.ts`) yang cerdas saat API Key kosong atau terjadi gangguan jaringan/kuota, disertai pembersihan frasa basa-basi/perintah (*"tolong buatkan"*, *"untuk detail-detailnya"*, *"tolong anda buatkan"*, *"aplikasi website"*).
- **Contoh Kasus Nyata dari Klien:**
  - *"buatkan saya website penyewaan lapangan bulu tangkis untuk detail detailnya tolong anda buatkan"*
  - *"tolong buatkan saya aplikasi website travel umroh dan untuk detail detailnya tolong anda buatkan"*

---

### 4. Revisi Real-Time di Halaman Hasil Website (`/site/`)
- **Floating AI Revision Widget:** Fitur revisi berbasis **Mode Chat** dan **Mode Voice (Dua Arah)** ditempatkan langsung pada halaman hasil website (`/site/?id=<slug>`) dalam bentuk widget mengambang yang bisa dibuka/tutup, lengkap dengan indikator status **`AI Aktif (Gemini)`** vs **`Mode Lokal`**, tombol **`Atur API Key`**, **riwayat perubahan (`changes[]`)**, **tombol Undo**, dan penyimpanan otomatis ke `localStorage`.
- **Cakupan Revisi Multi-Instruksi:**
  - Mengubah tema & palet warna secara menyeluruh (gelap/elegan, terang, hijau matcha, biru ocean, merah crimson, rose, sunset, royal, minimalis monokrom).
  - Mengubah judul Hero, subjudul/deskripsi, badge atas, banner promo/diskon, daftar fitur unggulan, dan testimoni pelanggan.
  - Menambah, mengubah, atau menghapus section dinamis seperti **Tentang Kami / About (`#about`)** dan **FAQ / Tanya Jawab (`#faq`)** lengkap dengan tautan navigasi dan **auto-scroll halus** ke section terkait.
  - Mengubah harga maupun menambah/menghapus item pada modul transaksi bisnis (misal *"ubah harga sewa lapangan 1 jadi 60 ribu"*, *"tambah paket umroh Ramadhan 35 juta"*, *"tambah menu es kopi matcha 22 ribu"*).
  - Mengubah teks tombol, nomor HP/WA (otomatis normalisasi ke format internasional `62...`), dan pesan otomatis pada tombol **Hubungi via WhatsApp** (`https://wa.me/...`).
- **Anti-Fallback Salah Tangkap:**
  - Instruksi yang menyebut `About` / `Tentang Kami` tidak boleh salah memicu perubahan badge garansi (`garansi`/`jaminan` hanya aktif jika disebut eksplisit).
  - Kalimat tanya (misalnya *"cara merubah judul heronya"*) harus menghasilkan balasan panduan yang membantu tanpa merusak teks Hero yang sudah ada.
  - Kegagalan koneksi Gemini API (key tidak valid, kuota habis, error jaringan) wajib dilaporkan secara transparan pada log widget.

---

### 5. Kualitas Visual & Pipeline Multi-Agent
- **Orkestrasi 3 AI Agent Real-Time & Bertahap:**
  1. **UI/UX Agent** — Menganalisis industri klien, menentukan palet warna, tone copywriting, dan struktur section.
  2. **Frontend Agent** — Merakit komponen responsif (Desktop & Mobile), copywriting spesifik industri, modul alur bisnis interaktif, anchor navigasi, dan CTA WhatsApp aktif.
  3. **Backend Agent** — Memvalidasi metadata SEO, membuat slug unik, menyimpan proyek ke `localStorage` (`ai_lp_sites`), serta menyiapkan link Preview dan link Live (`&mode=live`).
- **Standar Desain Website Hasil Generate:**
  - Navbar sticky glassmorphism (`backdrop-blur-md`) dengan CTA WhatsApp `rounded-full`.
  - Hero section 2-kolom modern dengan latar *radial gradient mesh/glow* dan **Glassmorphism Visual Showcase Card** (statistik & highlight layanan).
  - Perbandingan 2 kartu kontras (*Sebelum • Tantangan* vs *Solusi Bersama Brand* dengan border glow & ikon `CheckCircle2`).
  - **Bento Card Grid** untuk Fitur Unggulan dengan efek `hover:-translate-y-1`.
  - Kartu **Testimoni Editorial** lengkap dengan 5 bintang amber dan avatar inisial.
  - Blok **CTA Penutup** gradient kontras tinggi (`rounded-3xl`) dengan tombol WhatsApp aktif, serta footer bersih khusus brand klien.

---

### 6. Pembayaran Manual, Kuota Generate & Kebebasan Setup AI Agent
- **Alur Pembayaran Manual (Tanpa Payment Gateway):** Modal **Setujui & Publish** → **Publikasi & Pembayaran** menyediakan:
  - Tampilan **QRIS**,
  - **Nomor Rekening `TerasTech`** lengkap dengan tombol **Salin (Copy)**,
  - **Upload Bukti Transfer** dengan pratinjau gambar dan status **`Menunggu Verifikasi`** di `localStorage`,
  - Tahap lanjutan untuk **Salin Link Website Online (`&mode=live`)**, **Buka Website Asli**, dan **Salin / Unduh Kode HTML** siap pakai.
- **Sistem Kuota Generate 10x Free (Mode Unlimited Sementara):**
  - Kuota normal gratis ditetapkan **`10x`** (`FREE_GENERATE_LIMIT = 10`).
  - Sementara **di-loss-in / tanpa limit** (`LIMIT_ENABLED = false`) untuk menguji kualitas racikan AI Agent tanpa pemblokiran, sembari tetap mencatat jumlah pemakaian di belakang layar (`ai_lp_usage_count`).
- **Kebebasan Pengembangan Setup AI Agent:** Racikan AI Agent (prompt, pipeline, deteksi industri, dan parser revisi) boleh dirancang ulang secara lebih matang dan kompleks sesuai kebutuhan produksi, tidak lagi terikat dengan batasan setup demo pertemuan offline pertama.

---

### 7. Modul Alur Bisnis Fungsional (Business Flow Produksi)
- **Bukan Sekadar Landing Page Statis:** Setiap website hasil generate wajib memiliki **modul transaksi/operasional nyata** yang benar-benar bisa digunakan sesuai jenis usaha klien (berjalan 100% client-side dengan `localStorage` `ai_lp_orders_<slug>` dan tombol kirim rincian otomatis ke **WhatsApp**):
  - **Sewa Lapangan / Venue (`booking_schedule`):** Form pilih lapangan, tanggal, dan grid slot jam real-time (hijau = kosong, merah/abu = *"Terbooking"* setelah disimpan), total biaya otomatis, kode booking, dan konfirmasi WhatsApp.
  - **Kafe / Kuliner / Toko / Percetakan (`catalog_cart`):** Katalog menu/produk dengan tombol `+ Tambah`, panel keranjang belanja (`+/-` & hapus), subtotal otomatis, dan checkout via WhatsApp.
  - **Travel Umroh / Haji / Tour / Kursus (`package_registration`):** Pilihan paket lengkap harga & sisa kuota seat (berkurang otomatis setelah pendaftaran), jumlah peserta/jamaah, kode registrasi, dan konfirmasi WhatsApp.
  - **Klinik Kecantikan / Jasa / Servis / Properti (`appointment`):** Pilih layanan, tanggal & jam kunjungan, form keluhan/catatan singkat, tiket reservasi instan, dan konfirmasi WhatsApp.
- **Tab Riwayat Transaksi / Pesanan Saya:** Menampilkan riwayat booking, pesanan, pendaftaran, dan janji temu yang tersimpan di sesi browser klien sebagai bukti alur bisnis produksi berjalan penuh dari hulu ke hilir.
