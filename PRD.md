# PRD.md — Spesifikasi Hasil Akhir Produk (Pondok Pesantren As Salafiyyah As Syafiiyyah)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Pondok Pesantren As Salafiyyah As Syafiiyyah |
| **Kategori Industri** | Pesantren Modern & Edutech |
| **Tagline** | Membangun Generasi Unggul Berkarakter Salaf Berwawasan Modern |
| **Slug URL** | `pondok-pesantren-as-salafiyyah-as-syafiiyyah` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 2 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 10.22.11 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-as-syafiiyyah&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Develop a comprehensive web platform for 'Pondok Pesantren As Salafiyyah As Syafiiyyah' utilizing a Professional Tosca Blue and Light Gray theme. Core functional features: 1. Dynamic Registration module with document upload capability and real-time status tracking. 2. Integrated Payment Gateway simulation for bank transfers supporting unique payment codes and verification workflow. 3. Functional Santri Book Store with search, category filter, cart, and order summary generation. 4. Clean dashboard interface optimized for both prospective santri guardians and administrative staff.
- **Masalah / Tantangan yang Diselesaikan:** Mengelola proses pendaftaran santri baru, simulasi pembayaran transparan, dan sistem pemesanan kitab secara digital yang terintegrasi dengan baik.
- **Target Pasar Utama:** Orang tua santri, calon santri, serta masyarakat yang ingin mengakses informasi dan literatur pesantren secara online.
- **Tujuan & Konversi Utama:** Modul pendaftaran dinamis dengan upload dokumen, simulasi payment gateway untuk transfer bank, toko kitab online dengan filter kategori, serta dashboard admin dan wali santri.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Islami, Profesional, Terpercaya, dan Edukatif
- **Hero Badge:** Pendaftaran Santri Baru • Tahun Ajaran 2025/2026
- **Hero Headline:** Membangun Generasi Unggul Berkarakter Salaf Berwawasan Modern
- **Hero Subheadline:** Daftarkan putra-putri Anda secara online, nikmati simulasi pembayaran transparan, dan lengkapi kebutuhan literatur santri langsung dari pesantren.
- **Metrik Social Proof:** **25+** (Tahun Pengabdian) • **1.500+** (Santri Aktif) • **100%** (Kurikulum Terpadu)
- **CTA WhatsApp Aktif:** `Daftar Santri Sekarang` → `https://wa.me/6282179783208?text=Halo%20Panitia%20PSB%20As%20Salafiyyah%20As%20Syafiiyyah%2C%20saya%20ingin%20melakukan%20konfirmasi%20pembayaran%20pendaftaran%2Fkitab%20melalui%20QRIS%20%2F%20Virtual%20Account.`

---

## 4. Alur Bisnis Fungsional Produksi (`package_registration`)

- **Judul Modul:** Pendaftaran Santri & Metode Pembayaran
- **Deskripsi Modul:** Pilih program pendidikan atau paket kitab, lalu lakukan pembayaran via QRIS atau Virtual Account bank utama.
- **Slot Jam Operasional:** `Gelombang 1 (01 Januari - 31 Maret)`, `Gelombang 2 (01 April - 30 Juni)`, `Jalur Prestasi (Dibuka Setiap Bulan)`, `Pemesanan Kitab (Setiap Hari 08:00 - 16:00)`

### Langkah Alur Transaksi End-to-End
1. Pilih program pendidikan atau paket kitab yang diinginkan
2. Isi formulir data diri dan unggah dokumen pendukung
3. Scan QRIS dinamis atau transfer via Virtual Account BCA, Mandiri, BNI, BRI
4. Klik tombol konfirmasi pembayaran otomatis via WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Pendaftaran Santri Baru - Program Salaf Terpadu** | Pendaftaran PSB | Rp 750.000 / pendaftar | Sisa Kuota: 45 Kursi |
| 2 | **Paket Kitab Kuning Standar Kelas 1 Tsanawiyah** | Toko Kitab | Rp 320.000 / paket | Ready Stock |
| 3 | **Pendaftaran Santri Baru - Program Tahfidz Al-Qur'an** | Pendaftaran PSB | Rp 850.000 / pendaftar | Sisa Kuota: 20 Kursi |
| 4 | **Paket Kitab Kuning Lanjutan Kelas 1 Aliyah** | Toko Kitab | Rp 450.000 / paket | Ready Stock |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — package_registration)
4. Tentang Kami / About (#about — Tentang Pondok Pesantren As Salafiyyah As Syafiiyyah)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Pendaftaran Online Terintegrasi** (Proses Cepat) — Formulir pendaftaran santri baru yang mudah diakses kapan saja dengan fitur unggah dokumen persyaratan yang aman.
2. **Simulasi Pembayaran Transparan** (100% Transparan) — Simulasikan total biaya daftar ulang dan SPP secara real-time dengan pilihan rekening bank resmi pesantren.
3. **Pojok Kitab & Literasi Salaf** (Lengkap & Asli) — Belanja kitab kuning, buku panduan, dan seragam santri langsung dari galeri koperasi pondok pesantren.
4. **Dashboard Wali Santri** (Akses 24/7) — Pantau perkembangan akademik, status pembayaran, dan rekam jejak kegiatan santri secara berkala.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[10.22]** "Tambahkan section metode pembayaran pada alur registrasi, tampilkan pilihan QRIS dinamis untuk semua e-wallet dan logo bank utama (BCA, Mandiri, BNI, BRI) dengan nomor virtual account, serta tambahkan tombol konfirmasi pembayaran otomatis via WhatsApp." → Pesan otomatis WhatsApp diperbarui; Daftar pertanyaan FAQ diperbarui; Daftar Keunggulan / Fitur diperbarui (4 item)
2. **[09.50]** "rubah semua nomor whatsapp nya jadi nomor saya 082179783208, rubah semuanya yang bersangkutan dengan whatsapp" → Mengubah nomor WhatsApp tujuan menjadi 6282179783208 pada seluruh tombol dan integrasi pesan otomatis.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
