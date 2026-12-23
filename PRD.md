# PRD.md — TerasTech AI Landing Page Generator (Multi-Agent System)

## 1. Nama & Tujuan Proyek
- **Brand Software House:** TerasTech
- **Nama Proyek:** TerasTech — AI Landing Page Generator (Multi-Agent Portal)
- **Tujuan Utama:** Mengubah data dan tantangan bisnis klien (*client challenge portal*) menjadi landing page profesional secara otomatis melalui **AI Assistant (Mode Chat & Mode Voice dua arah)** serta orkestrasi **3 AI Agent spesialis** yang siap dikembangkan lebih kompleks di luar setup demo pertemuan offline.

## 2. Arsitektur 2 Halaman (Terpisah)
1. **Halaman 1 — Portal Generator (`/`):**
   - Menampilkan identitas brand **TerasTech** di Header & Footer serta `<title>` metadata (`TerasTech | AI Landing Page Generator`).
   - Dilengkapi tombol toggle **Matahari / Bulan (Light Mode & Dark Mode)** yang tersimpan di `localStorage` (`ai_lp_theme`).
   - Fokus pada input kebutuhan klien, *preset* contoh bisnis, simulasi orkestrasi 3 AI Agent, dan kartu link hasil website yang siap dibuka di tab baru.
2. **Halaman 2 — Hasil Website Live (`/site/?id=<slug>`):**
   - Menampilkan landing page klien secara **full-screen** (terpisah dari dashboard generator).
   - Dilengkapi **Top Bar Minimalis** (`Kembali ke Generator`, toggle `Desktop / Mobile`, `Salin Link`, `Setujui & Publish`, indikator auto-save).
   - Dilengkapi **Floating AI Revision Widget** di pojok kanan bawah untuk melakukan revisi langsung di halaman website.

## 3. Alur & Fitur Utama
1. **Client Challenge Portal & Smart Auto-Fill:**
   - Field input: `Nama Brand / Produk`, `Tantangan Bisnis Klien`, `Target Pasar`, dan `Kebutuhan Utama`.
   - Tersedia tombol **Preset Contoh** (Kafe Lokal, Klinik Kecantikan, Jasa Desain & Print, Akademi Digital).
   - **Auto-Fill dari Chat/Voice:** Saat klien mengetik atau berbicara tentang proyek/aplikasi baru, sistem mengekstrak informasi dan otomatis mengisi keempat field di atas.
   - **Tombol Reset Total:** Mengosongkan seluruh field form, membatalkan pilihan preset aktif, mereset log/chat/progress 3 agent, serta menghapus draft sementara (tanpa menghapus website yang sudah ter-publish di `ai_lp_sites`).
2. **Dua Mode Interaksi AI Assistant (Dua Arah):**
   - **Mode Chat (Teks):** Percakapan interaktif berbasis teks.
   - **Mode Voice (Suara Dua Arah):** Input suara via `SpeechRecognition` (`id-ID`) dengan tampilan interaktif dan balasan suara via `SpeechSynthesis` (`id-ID`).
3. **Orkestrasi 3 AI Agent (Setup Baru & Fleksibel):**
   - **UI/UX Agent:** Menganalisis input klien, merancang konsep visual, palet warna, struktur section (termasuk section dinamis seperti `About / Tentang Kami`), & *copywriting*.
   - **Frontend Agent:** Merakit komponen landing page responsif (Hero, Tentang Kami/About, Masalah/Tantangan, Solusi/Fitur, Testimoni, CTA WhatsApp aktif `https://wa.me/...`).
   - **Backend Agent:** Menyiapkan konfigurasi data statis, metadata SEO, penyimpanan `siteStorage.ts`, export HTML/JSON, dan kesiapan publikasi.
4. **Live Revision Maksimal di Halaman `/site/`:**
   - Mendukung **multi-intent revision** (ubah tema/warna, judul/subjudul, badge, banner promo, fitur, testimoni, tambah/hapus section `About` + auto-scroll ke `#about`, serta ubah teks/nomor/pesan tombol WhatsApp).
   - Dilengkapi **riwayat perubahan spesifik**, notifikasi toast *"Perubahan diterapkan & tersimpan otomatis"*, dan **tombol Undo**.
5. **Persetujuan, Pembayaran Manual & Export:**
   - Tombol **"Setujui & Publish"** membuka modal konfirmasi publikasi beserta tombol **Salin / Unduh Kode HTML**.
   - **Pembayaran Manual (Tanpa Payment Gateway):** Cukup menampilkan gambar **QRIS**, nomor rekening dengan **tombol Copy (Salin)**, dan **tombol Upload Bukti Transfer** (dengan status *"Menunggu Verifikasi"*).
6. **Sistem Kuota Generate:**
   - Kuota normal gratis per klien: **10x generate** (`FREE_GENERATE_LIMIT = 10`).
   - **Status Saat Ini:** Di-*loss*-in / *unlimited* sementara (`LIMIT_ENABLED = false` di `src/config/appConfig.ts`) untuk fokus menguji kualitas racikan AI Agent.

## 4. Batasan Teknis
- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS) dengan static export (`output: 'export'`, `images: { unoptimized: true }`, `basePath: '/ai-landing-generator'`).
- **Arsitektur:** Berjalan 100% *client-side* (GitHub Pages + GitHub Actions). Tanpa Vercel, Prisma, SQLite, payment gateway otomatis, atau API Routes (`/api/*`).
- **Penyimpanan:** Data website hasil generate (`ai_lp_sites`), tema (`ai_lp_theme`), dan penghitung kuota sementara disimpan di `localStorage` dengan guard `typeof window !== 'undefined'`.