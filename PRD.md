# PRD.md — Spesifikasi Hasil Akhir Produk

## 1. Ringkasan Eksekutif & Identitas

- **Brand Software House:** TerasTech
- **Nama Produk:** TerasTech — AI Landing Page Generator (Multi-Agent System)
- **Tujuan Produk:** Membantu pemilik usaha dan UMKM mengubah tantangan bisnis menjadi landing page modern siap pakai melalui antarmuka percakapan **Mode Chat & Mode Voice Dua Arah**, orkestrasi **3 AI Agent spesialis**, serta revisi real-time langsung di halaman website hasil generate sebelum dipublikasikan dalam mode bersih (`&mode=live`).
- **Ruang Lingkup:** Aplikasi web 100% *client-side* berbasis static export untuk **GitHub Pages** tanpa ketergantungan backend server, database server, maupun payment gateway otomatis.

---

## 2. Arsitektur 2 Halaman & Mode Tampilan

Aplikasi dipisahkan menjadi dua halaman statis utama dengan tiga mode URL yang jelas:

| Halaman / Mode | Alamat URL | Fungsi & Perilaku |
| :--- | :--- | :--- |
| **Portal Generator** | `/ai-landing-generator/` | Workspace utama TerasTech untuk input brief klien (Chat/Voice/Preset/Form), orkestrasi 3 AI Agent bertahap, pengelolaan API Key Gemini, daftar situs tersimpan, dan kartu link hasil website. |
| **Mode Preview & Revisi** | `/ai-landing-generator/site/?id=<slug>` | Menampilkan website hasil generate full-screen lengkap dengan **Top Bar Minimalis** (`Kembali ke Generator`, auto-save, `Desktop / Mobile`, `Salin Link`, `Setujui & Publish`) dan **Floating AI Revision Widget** (Chat & Voice). |
| **Mode Website Asli (Live Bersih)** | `/ai-landing-generator/site/?id=<slug>&mode=live` | Menampilkan website klien **100% murni full-screen** tanpa toolbar generator, tanpa indikator editor, dan tanpa Floating AI Revision Widget — siap dibagikan ke pelanggan akhir. |

> **Catatan Static Export:** Halaman hasil menggunakan static route `src/app/site/page.tsx` yang membaca parameter `?id` dan `?mode` di dalam `<Suspense>` (bukan dynamic route `[slug]`) sehingga kompatibel penuh dengan `output: 'export'`.

---

## 3. Fitur Akhir yang Tersedia

### 3.1 Branding TerasTech & Theme Switcher (Halaman Generator)
- Menampilkan identitas **TerasTech** di Header, Footer (`© 2026 TerasTech — AI Landing Page Generator`), dan `<title>` (`TerasTech | AI Landing Page Generator`), tanpa menimpa branding klien di halaman `/site/`.
- Tombol toggle **Light Mode & Dark Mode (ikon Matahari & Bulan)** di sudut kanan atas Header dengan penyimpanan permanen pada `localStorage` (`ai_lp_theme`).

### 3.2 Client Challenge Portal (Smart Auto-Fill & Reset Total)
- Field brief terstruktur: `Nama Brand / Produk`, `Tantangan Bisnis Klien`, `Target Pasar`, `Kebutuhan Utama`, dan `Nuansa & Palet Warna` (8 palet adaptif: `matcha`, `ocean`, `royal`, `sunset`, `rose`, `crimson`, `obsidian`, `monochrome`).
- **4 Preset Demo Cepat:** *Kafe Lokal*, *Klinik Kecantikan*, *Jasa Desain & Print*, dan *Akademi Digital*.
- **Mode Chat (Teks) & Mode Voice (Suara Dua Arah):**
  - Menggunakan Web Speech API `SpeechRecognition` (`lang: 'id-ID'`) dengan akumulasi segmen kalimat utuh + guard anti-duplikasi dan `SpeechSynthesis` (`lang: 'id-ID'`) untuk balasan suara.
  - Baik Mode Chat maupun Mode Voice melewati jalur eksekusi identik untuk mengisi form brief secara otomatis (termasuk deteksi industri spesifik seperti *Travel Umroh & Haji*, *Sewa Lapangan Olahraga*, *F&B/Kafe*, *Klinik Kecantikan*, *Kasir/POS*, *Desain & Print*, *Akademi Digital*, *Properti*, dll.).
- **Tombol Reset Total:** Mengosongkan semua input brief, membatalkan preset aktif, mereset chat & status 3 agent, serta menghapus draft sementara tanpa menghapus website yang sudah tersimpan di `ai_lp_sites`.

### 3.3 Integrasi AI Sungguhan (Google Gemini BYOK) + Fallback Lokal
- Menggunakan REST API Google Gemini model **`gemini-3.5-flash-lite`** dengan `responseMimeType: "application/json"` langsung dari sisi klien.
- **Pengaturan AI (BYOK):** Modal `AiSettingsModal` dapat diakses baik dari Header Halaman Generator maupun langsung dari tombol **`Atur API Key`** di widget revisi `/site/`.
  - API Key otomatis dibersihkan dengan `.trim()` dan disimpan aman hanya di `localStorage` (`ai_lp_gemini_key`).
  - Dilengkapi tombol **`Tes Koneksi`** yang melakukan ping langsung ke `gemini-3.5-flash-lite` dan menampilkan status berhasil atau pesan error asli dari Google API.
  - Jika API Key kosong atau terjadi error (HTTP 400/401/403/404/429/jaringan), sistem otomatis jatuh kembali ke engine lokal cerdas di `src/lib/agentEngine.ts` disertai pemberitahuan status yang transparan.

### 3.4 Orkestrasi 3 AI Agent Real-Time
1. **UI/UX Agent:** Menganalisis konteks industri klien, memilih palet warna kontras-aman, tone copywriting, serta blueprint section (termasuk aktivasi otomatis section `About` bila relevan).
2. **Frontend Agent:** Merakit data komponen responsif (Navbar Glassmorphism, Hero 2-Kolom + Glassmorphism Showcase Card, Tentang Kami `#about`, Tantangan & Solusi `#tentang`, Bento Grid Fitur Unggulan `#fitur`, **Modul Alur Bisnis Interaktif `#transaksi`**, Testimoni 5-Bintang `#testimoni`, FAQ `#faq`, Banner Promo, Closing CTA `rounded-3xl`, dan Footer bersih khusus brand klien) dengan tautan WhatsApp `https://wa.me/...` aktif.
3. **Backend Agent:** Memvalidasi metadata SEO, membentuk slug unik, menyimpan proyek ke `localStorage` (`ai_lp_sites`), menaikkan counter pemakaian (`ai_lp_usage_count`), serta menyiapkan link **Preview/Revisi** dan **Website Live (`&mode=live`)**.

### 3.4b Modul Alur Bisnis Fungsional (`BusinessFlowModule` — `#transaksi`)
Setiap website klien dilengkapi modul transaksi produksi interaktif yang otomatis dipilih AI (`gemini-3.5-flash-lite` + fallback lokal) sesuai jenis usahanya dan berjalan penuh di mode preview maupun `&mode=live`:
- **`booking_schedule` (Sewa Lapangan / Venue):** Pilih lapangan, tanggal, dan grid slot jam real-time (hijau = kosong, merah = terbooking dari `ai_lp_orders_<slug>`), hitung total otomatis, simpan booking + kode booking + tombol kirim ke WhatsApp.
- **`catalog_cart` (Kafe / Kuliner / Toko / Percetakan / Kasir):** Kartu produk dengan `+ Tambah`, keranjang belanja interaktif (`+/-` & hapus), subtotal otomatis, form alamat/catatan, dan checkout ke WhatsApp.
- **`package_registration` (Travel Umroh / Haji / Tour / Kursus):** Kartu paket dengan harga & kuota seat tersisa yang berkurang otomatis setelah pendaftaran, jumlah peserta/jamaah, kode pendaftaran, dan konfirmasi WhatsApp.
- **`appointment` (Klinik Kecantikan / Salon / Bengkel / Properti):** Pilih layanan, tanggal & jam kunjungan, form data/keluhan singkat, kartu reservasi instan, dan konfirmasi WhatsApp.
- **`lead_consultation`:** Pilihan paket layanan & formulir permintaan konsultasi cepat dengan kode konsultasi dan kirim WhatsApp.
- **Riwayat Transaksi / Pesanan Saya:** Tab riwayat transaksi tersimpan per proyek di `localStorage` (`ai_lp_orders_<slug>`) lengkap dengan kode transaksi, rincian item, total biaya, dan tombol kirim ulang via WhatsApp.
- **Revisi Item via AI:** Mendukung revisi harga maupun penambahan/penghapusan item transaksi dari Floating AI Revision Widget (misal *"ubah harga sewa lapangan 1 jadi 60 ribu"*, *"tambah paket umroh Ramadhan 35 juta"*, *"tambah menu es kopi matcha 22 ribu"*).

### 3.5 Floating AI Revision Widget di `/site/`
- Mendukung **Mode Chat** dan **Mode Voice (Dua Arah)** dengan badge transparan **`AI Aktif (Gemini)`** vs **`Mode Lokal`** dan akses langsung **`Atur API Key`**.
- **Multi-Intent Revision Engine:** Menangani banyak instruksi sekaligus dalam satu kalimat — tema/warna/layout, penulisan ulang Hero/Tantangan/Solusi/CTA, promo/diskon, fitur, testimoni, tambah/edit/hapus section **`About` (`#about`)** dan **`FAQ` (`#faq`)** disertai **smooth scroll otomatis**, serta revisi teks, nomor (`62...`), dan pesan otomatis tombol **WhatsApp**.
- Dilengkapi **immutable state update**, penyimpanan otomatis ke `localStorage` (`saveSite`), **riwayat perubahan spesifik**, **tombol Undo**, **proteksi kalimat tanya** agar tidak merusak teks Hero, dan pelaporan error transparan jika request Gemini gagal.

### 3.6 Alur Setujui & Publish → Pembayaran Manual → Export
- **Tahap 1 — Publikasi & Pembayaran Manual:** Menampilkan ringkasan proyek, gambar **QRIS**, informasi rekening **`TerasTech`** lengkap dengan **tombol Copy**, serta **Upload Bukti Transfer** (gambar `jpg`/`png`/`webp` dengan pratinjau dan status **`Menunggu Verifikasi`** tersimpan per `slug`).
- **Tahap 2 — Link Website Online & Export HTML:** Menyediakan tombol **Salin Link Website Online (`&mode=live`)**, **Buka Website Asli**, serta **Salin / Unduh Kode HTML** mandiri (menggunakan Tailwind CDN & font `Plus Jakarta Sans` yang selaras dengan desain live tanpa toolbar editor).

### 3.7 Sistem Kuota Generate
- Terkonfigurasi terpusat di `src/config/appConfig.ts`:
  - `FREE_GENERATE_LIMIT: 10`
  - `LIMIT_ENABLED: false` (sementara mode *unlimited* untuk pengujian kualitas AI Agent; menampilkan badge **`Mode Uji Coba • Unlimited`** dan tidak memblokir tombol Generate berapa pun jumlah pemakaian).
- Penghitung `ai_lp_usage_count` tetap tercatat di latar belakang; ketika `LIMIT_ENABLED` diubah ke `true`, badge otomatis berubah menjadi **`Kuota Gratis: X / 10`** dan memblokir generate setelah 10x pemakaian.

---

## 4. Spesifikasi Teknis & Batasan

### 4.1 Stack & Deployment
- **Framework:** Next.js 16 (App Router, TypeScript, Tailwind CSS v4)
- **Konfigurasi Static Export (`next.config.ts`):**
  - `output: "export"`
  - `trailingSlash: true`
  - `images: { unoptimized: true }`
  - `basePath: "/ai-landing-generator"`
- **Deployment:** Otomatis ke **GitHub Pages** melalui **GitHub Actions** (`.github/workflows/deploy.yml`).
- **Batasan Arsitektur:** 100% *client-side* — **tanpa** API Routes (`/api/*`), database server (Prisma/SQLite/PostgreSQL), Vercel server functions, maupun payment gateway otomatis.

### 4.2 Penyimpanan Lokal (`localStorage`)
Seluruh akses `localStorage` dilindungi guard `typeof window !== 'undefined'`:

| Key `localStorage` | Kegunaan |
| :--- | :--- |
| `ai_lp_sites` | Dictionary seluruh website hasil generate berdasarkan `slug` (termasuk revisi, log agent, dan bukti transfer). |
| `ai_lp_theme` | Preferensi tema Halaman Generator (`light` / `dark`). |
| `ai_lp_gemini_key` | Gemini API Key (BYOK) milik pengguna yang disimpan lokal di browser. |
| `ai_lp_usage_count` | Penghitung jumlah generate yang dilakukan pengguna di browser. |
| `ai_lp_orders_<slug>` | Penyimpanan transaksi/booking/keranjang/pendaftaran/reservasi untuk masing-masing website klien (`BusinessFlowModule`). |
| `ai_landing_generator_draft_v1` | Draft sementara form brief & sesi chat pada Halaman Generator. |

### 4.3 Struktur File Utama

```text
ai-landing-generator/
├── AGENT.md                                # Daftar prompt & permintaan klien
├── PRD.md                                  # Spesifikasi hasil akhir produk
├── supabase/
│   └── schema.sql                          # Skema PostgreSQL (generated_sites & business_orders + RLS)
├── next.config.ts                          # Konfigurasi static export GitHub Pages
└── src/
    ├── config/
    │   └── appConfig.ts                    # Konfigurasi brand, kuota (10x / LIMIT_ENABLED), bank & QRIS
    ├── types/
    │   └── generator.ts                    # Definisi tipe data LandingPageData, BusinessFlow, FAQ, dll.
    ├── app/
    │   ├── page.tsx                        # Halaman 1: Portal Generator TerasTech
    │   └── site/
    │       └── page.tsx                    # Halaman 2: Static route /site/?id=<slug>(&mode=live)
    ├── components/
    │   ├── HeaderBar.tsx                   # Header TerasTech, toggle Dark/Light, badge kuota, tombol AI Settings
    │   ├── ClientChallengePortal.tsx       # Input brief, 4 preset, Mode Chat & Mode Voice 2 arah
    │   ├── AgentOrchestrationPanel.tsx     # Visualisasi progress real-time 3 AI Agent
    │   ├── GeneratedSiteCard.tsx           # Kartu link hasil website & daftar situs tersimpan
    │   ├── LiveSiteExperience.tsx          # Controller /site/ (Preview/Revisi vs Clean Mode ?mode=live)
    │   ├── LiveWebsiteView.tsx             # Renderer visual agensi modern (Hero 2-kolom, Bento, FAQ, CTA)
    │   ├── BusinessFlowModule.tsx          # Modul transaksi fungsional (Booking, Cart, Pendaftaran, Reservasi, Cek Status)
    │   ├── FloatingRevisionWidget.tsx      # Widget revisi Chat/Voice, status AI, Undo & tombol Atur API Key
    │   ├── AiSettingsModal.tsx             # Modal input Gemini API Key (BYOK) + tombol Tes Koneksi
    │   └── PublishModal.tsx                # Modal Setujui & Publish, QRIS, Copy Rekening, Upload TF, Export HTML
    ├── hooks/
    │   ├── useSpeechRecognition.ts         # Web Speech API (STT id-ID) akumulasi kalimat utuh & dedupe
    │   └── useSpeechSynthesis.ts           # Web Speech API (TTS id-ID) balasan suara dua arah
    └── lib/
        ├── supabaseClient.ts               # Klien PostgreSQL / Supabase PostgREST (fallback otomatis localStorage)
        ├── aiClient.ts                     # Klien Google Gemini (gemini-3.5-flash-lite JSON Mode) & Tes Koneksi
        ├── agentEngine.ts                  # Engine 3 Agent lokal, deteksi industri & multi-intent revision fallback
        ├── siteStorage.ts                  # CRUD localStorage (ai_lp_sites) + sinkronisasi PostgreSQL
        ├── orderStorage.ts                 # Transaksi per situs (ai_lp_orders_<slug>) + sinkronisasi PostgreSQL
        ├── quotaStorage.ts                 # Helper penghitung kuota ai_lp_usage_count
        └── htmlExporter.ts                 # Generator file HTML mandiri berbasis Tailwind CDN
```
