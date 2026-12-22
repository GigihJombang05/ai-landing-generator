# arsitektur.md  Arsitektur Cepat Revisi & Modular

- **Pola:** Static Export Next.js (App Router, Client-Side Rendering).
- **Modularitas (Agar Revisi Cepat):**
  - `src/data/`  Pisahkan semua teks, harga, produk, atau konten ke file data statis agar permintaan ubah konten dari klien selesai dalam hitungan detik.
  - `src/components/`  Satu komponen satu tanggung jawab (Search, Filter, Card, Modal) sehingga revisi tampilan tidak merusak fitur lain.
  - `src/app/`  Layout dan routing utama.
  - `.github/workflows/deploy.yml`  Pipeline CI/CD otomatis ke GitHub Pages.
- **Konfigurasi Wajib (`next.config.ts`):** `output: 'export'`, `images: { unoptimized: true }`, dan `basePath` disesuaikan dengan nama folder/repository GitHub proyek aktif (`'/<nama-repo>'`).
