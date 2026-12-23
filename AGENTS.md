# AGENTS.md — TerasTech Fast Client Revision & Auto-Deploy

Aturan wajib untuk AI Coding Agent (Antigravity) di proyek **TerasTech — AI Landing Page Generator** agar revisi klien cepat, hasil maksimal, dan deploy otomatis ke GitHub Pages:

1. **Mode Revisi Cepat & Kebebasan Setup AI Agent:**
   - Setup AI Agent boleh dirancang ulang dan diperdalam agar lebih kompleks/matang (tidak wajib terikat dengan setup demo pertemuan offline pertama).
   - Langsung eksekusi perubahan yang diminta klien tanpa berhenti untuk bertanya hal sepele atau membuat penjelasan panjang.
   - Ubah **hanya** file/komponen yang terdampak revisi; jangan merombak struktur proyek atau fitur yang sudah disetujui klien.
   - Jaga kualitas UI/UX tetap rapi, responsif (mobile & desktop), dan mendukung **Light/Dark Mode** di Halaman Generator tanpa merusak tema website klien di `/site/`.

2. **Standar Arsitektur 2 Halaman (GitHub Pages Ready):**
   - Next.js (App Router, TypeScript, Tailwind CSS) dengan static export (`output: 'export'`, `images: { unoptimized: true }`, `basePath: '/ai-landing-generator'`).
   - **Halaman 1 (`src/app/page.tsx`):** Portal Generator **TerasTech** (URL: `/ai-landing-generator/`).
   - **Halaman 2 (`src/app/site/page.tsx`):** Hasil Website Klien *full-screen* (URL: `/ai-landing-generator/site/?id=<slug>`). **Wajib** gunakan static route dengan query param `?id=` dibungkus `<Suspense>` (dilarang menggunakan dynamic route `[slug]`).
   - Dilarang menggunakan Vercel, Prisma, SQLite, payment gateway otomatis, atau API Routes (`/api/*`).

3. **Standar Kualitas Revisi & Fitur Kunci:**
   - Setiap fungsi revisi (Mode Chat & Mode Voice) di `src/lib/agentEngine.ts` wajib melakukan **immutable state update** (`{ ...prev, ... }`) dan langsung tersimpan ke `localStorage` via `saveSite(slug, data)`.
   - Dilarang menggunakan *fallback* salah tangkap (misal: instruksi tentang halaman `About` tidak boleh memicu perubahan garansi). Keyword matching harus akurat dan mendukung multi-instruksi serta revisi tombol/nomor/pesan WhatsApp.
   - Pembayaran menggunakan alur manual (**QRIS + Copy Rekening + Upload Bukti TF**).
   - Kuota generate normal adalah **10x free**, namun sementara **di-loss-in / unlimited** melalui konfigurasi flag (`LIMIT_ENABLED = false` di `src/config/appConfig.ts`).

4. **Alur Lulus & Auto-Deploy (Zero-Touch):**
   - Setiap selesai melakukan revisi, **wajib** jalankan `npx tsc --noEmit`, `npm run lint`, dan `npm run build`, lalu pastikan folder `./out` (`index.html` dan `site/index.html`) terbentuk tanpa error.
   - Jangan menyalakan dev server atau melakukan polling port kecuali diminta.
   - Setelah user mengonfirmasi revisi **lulus / setuju**, siapkan/jalankan `git add .`, `git commit -m "rev: <ringkasan revisi>"`, dan `git push origin main` agar GitHub Actions langsung memperbarui link live.