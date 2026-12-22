# AGENTS.md  Fast Client Revision & Auto-Deploy

Aturan wajib untuk AI Coding Agent (Antigravity) di setiap proyek agar revisi klien cepat, hasil maksimal, dan deploy otomatis ke GitHub Pages:

1. **Mode Revisi Cepat (Saat Ketemu Klien):**
   - Langsung eksekusi perubahan yang diminta klien tanpa berhenti untuk bertanya hal sepele atau membuat penjelasan panjang.
   - Ubah **hanya** file/komponen yang terdampak revisi; jangan merombak struktur proyek atau fitur yang sudah disetujui klien.
   - Jaga kualitas UI/UX tetap rapi, responsif (mobile & desktop), dan konsisten dengan palet warna proyek.

2. **Standar Arsitektur (GitHub Pages Ready):**
   - Next.js (App Router, TypeScript, Tailwind CSS) dengan static export (`output: 'export'`, `images: { unoptimized: true }`).
   - Dilarang menggunakan Vercel, Prisma, SQLite, atau API Routes (`/api/*`).

3. **Alur Lulus & Auto-Deploy (Zero-Touch):**
   - Setiap selesai melakukan revisi, **wajib** jalankan `npm run build` dan pastikan folder `./out` terbentuk tanpa error TypeScript/ESLint.
   - Jangan menyalakan dev server atau melakukan polling port kecuali diminta.
   - Setelah user mengonfirmasi revisi **lulus / setuju**, agen otomatis menyiapkan/menjalankan `git add .`, `git commit -m "rev: <ringkasan revisi>"`, dan `git push origin main` agar GitHub Actions langsung memperbarui link live tanpa user perlu membuka GitHub.
