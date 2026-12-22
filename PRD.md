# PRD.md — AI Landing Page Generator (Multi-Agent System)

## 1. Nama & Tujuan Proyek
- **Nama Proyek:** AI Landing Page Generator (Multi-Agent Portal)
- **Tujuan Utama:** Mengubah data dan tantangan bisnis klien (*client challenge portal*) menjadi landing page profesional secara otomatis melalui **AI Assistant (Mode Chat & Mode Voice dua arah)** serta orkestrasi **3 AI Agent spesialis**.

## 2. Alur Utama (Client Challenge Portal)
1. **Pengumpulan Data Klien:** Klien menyampaikan Tantangan Bisnis, Nama Produk/Layanan, Target Pasar, Identitas Merek (warna/nuansa), dan Kebutuhan Utama. Tersedia juga tombol *preset* contoh bisnis untuk demo cepat.
2. **Dua Mode Interaksi AI Assistant (Toggle/Tab):**
   - **Mode Chat (Teks):** Klien mengetik kebutuhan atau instruksi revisi, lalu AI membalas lewat teks sekaligus memperbarui *live preview*.
   - **Mode Voice (Suara Dua Arah):** Klien berbicara lewat mikrofon (`SpeechRecognition` `id-ID`) dengan tampilan orb/gelombang suara interaktif, dan AI membalas langsung dengan **suara** (`SpeechSynthesis` Bahasa Indonesia `id-ID`) sambil memperbarui *live preview*.
3. **Orkestrasi 3 AI Agent:** Sistem menjalankan 3 agent secara bertahap dengan visualisasi progress dan log singkat:
   - **UI/UX Agent:** Menganalisis input klien dan merancang konsep visual, palet warna, struktur section, & *copywriting*.
   - **Frontend Agent:** Merakit komponen landing page yang responsif (Hero, Masalah/Tantangan, Solusi/Fitur, Testimoni, CTA).
   - **Backend Agent:** Menyiapkan konfigurasi data statis, metadata SEO, struktur export HTML/JSON, dan kesiapan publikasi otomatis.
4. **Live Preview & Revisi Instan:** Klien dapat meninjau hasil landing page secara langsung (toggle **Desktop / Mobile**), meminta revisi lewat **Mode Chat** maupun **Mode Voice**, dan langsung melihat perubahan secara *real-time*.
5. **Persetujuan & Publish:** Tombol **"Setujui & Publish"** menampilkan modal konfirmasi status *live* lengkap dengan ringkasan proyek serta fitur **Salin / Unduh Kode HTML** siap pakai.

## 3. Batasan Teknis
- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS) dengan static export (`output: 'export'`, `images: { unoptimized: true }`, `basePath: '/ai-landing-generator'`).
- **Arsitektur:** Berjalan 100% di *client-side* (siap untuk GitHub Pages dengan GitHub Actions, tanpa Vercel, Prisma, SQLite, atau API Routes `/api/*`).
- **Penyimpanan:** Simpan riwayat proyek/draft klien di `localStorage` dengan pengaman `typeof window !== 'undefined'`.