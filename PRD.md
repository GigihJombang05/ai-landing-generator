# PRD.md — Spesifikasi Hasil Akhir Produk (Pondok Pesantren As Salafiyyah Asy Syafiiyyah)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | Pondok Pesantren As Salafiyyah Asy Syafiiyyah |
| **Kategori Industri** | Pendidikan Islam & Pesantren |
| **Tagline** | Mencetak Generasi Unggul Berlandaskan Ilmu Salaf dan Akhlakul Karimah |
| **Slug URL** | `pondok-pesantren-as-salafiyyah-asy-syafiiyyah` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 28 Desember 2026 pukul 01.42.43 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=pondok-pesantren-as-salafiyyah-asy-syafiiyyah&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** buatkan saya website portal salaf pondok pesantren as salafiyyah asy syafiiyyah
- **Masalah / Tantangan yang Diselesaikan:** Belum adanya platform digital terpusat untuk menyampaikan informasi pendaftaran santri baru (PSB), kurikulum berbasis kitāb kuning, serta transparansi kegiatan pesantren bagi wali santri dan masyarakat.
- **Target Pasar Utama:** Orang tua/wali murid calon santri baru, para alumni, serta masyarakat luas yang ingin mendalami pendidikan Islam berbasis salaf.
- **Tujuan & Konversi Utama:** Informasi profil pesantren, pendaftaran santri baru (PSB) online, jadwal kegiatan harian santri, galeri fasilitas, dan tombol konsultasi via WhatsApp.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Religius, tenang, berwibawa, dan informatif
- **Hero Badge:** Penerimaan Santri Baru • Tahun Ajaran 2024/2025
- **Hero Headline:** Mencetak Generasi Unggul Berlandaskan Ilmu Salaf dan Akhlakul Karimah
- **Hero Subheadline:** Pondok Pesantren As Salafiyyah Asy Syafiiyyah memadukan kajian Kitab Kuning klasik dengan pembinaan karakter Islam yang kokoh untuk masa depan buah hati Anda.
- **Metrik Social Proof:** **35+** (Tahun Mengabdi Umat) • **1.200+** (Santri Aktif Mukim) • **100%** (Sanad Keilmuan Teruji)
- **CTA WhatsApp Aktif:** `Konsultasi Pendaftaran via WhatsApp` → `https://wa.me/6281234567890?text=Assalamu'alaikum%2C%20saya%20ingin%20mendapatkan%20informasi%20lengkap%20mengenai%20pendaftaran%20santri%20baru%20di%20Pondok%20Pesantren%20As%20Salafiyyah%20Asy%20Syafiiyyah.`

---

## 4. Alur Bisnis Fungsional Produksi (`package_registration`)

- **Judul Modul:** Pilihan Jenjang Pendidikan & Pendaftaran Santri Baru
- **Deskripsi Modul:** Pilih program pendidikan unggulan sesuai jenjang usia putra-putri Anda dan daftarkan segera.
- **Slot Jam Operasional:** `Gelombang 1: 01 Oktober - 31 Desember`, `Gelombang 2: 01 Januari - 30 April`, `Gelombang 3: 01 Mei - 15 Juli`

### Langkah Alur Transaksi End-to-End
1. Pilih jenjang pendidikan (Tsanawiyah / Aliyah / Tahfidz)
2. Klik daftar dan konsultasi via WhatsApp dengan panitia PSB
3. Lengkapi berkas administrasi dan ikuti tes penempatan
4. Santri resmi diterima dan siap masuk asrama pesantren

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Madrasah Tsanawiyah (MTs) Salafiyah** | Jenjang SLTP (Setingkat SMP) | Rp 1.750.000 / pendaftaran | Sisa Kuota: 35 Santri |
| 2 | **Madrasah Aliyah (MA) Salafiyah** | Jenjang SLTA (Setingkat SMA) | Rp 2.000.000 / pendaftaran | Sisa Kuota: 25 Santri |
| 3 | **Program khusus Tahfidz & Kitab** | Takhassus 1 Tahun | Rp 1.500.000 / pendaftaran | Sisa Kuota: 15 Santri |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — package_registration)
4. Tentang Kami / About (#about — Tentang Pondok Pesantren As Salafiyyah Asy Syafiiyyah)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Kajian Kitab Kuning Klasik** (Kurikulum Salaf) — Mengkaji kitab-kitab para ulama mu'tabarah (Fathul Qarib, Alfiyah Ibnu Malik, Riyadhus Shalihin) secara mendalam.
2. **Pengasuhan 24 Jam** (Amanah & Disiplin) — Santri dibimbing langsung oleh pengasuh dan dewan guru yang tinggal di dalam komplek pesantren.
3. **Tahfidzul Quran & Bahasa** (Kecakapan Ganda) — Program pendukung hafalan Al-Quran juz 30 dan pembiasaan percakapan bahasa Arab serta Inggris harian.
4. **Fasilitas Asrama & Masjid** (Nyaman & Bersih) — Kamar santri bersih, aula pertemuan, koperasi santri, dan masjid representatif untuk pusat ibadah dan taklim.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.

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
