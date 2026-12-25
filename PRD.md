# PRD.md — Spesifikasi Hasil Akhir Website

Dokumen spesifikasi produk ini dihasilkan otomatis oleh **TerasTech — AI Landing Page Generator** berdasarkan hasil racikan **3 AI Agent** (UI/UX, Frontend, Backend) dan revisi terakhir klien.

---

## 1. Ringkasan Bisnis & Identitas Website

| Field | Spesifikasi |
| :--- | :--- |
| **Nama Brand / Produk** | Nawa Living Kost |
| **Kategori Industri** | Manajemen Properti & Kos Eksklusif |
| **Tagline** | Hunian Nyaman, Strategis, dan Modern untuk Gaya Hidup Urban Anda |
| **Slug URL** | `nawa-living-kost` |
| **Status Publikasi** | Draft / Preview |
| **Total Revisi Diterapkan** | 0 revisi |
| **Waktu Pembaruan** | 25 Desember 2026 pukul 17.08.50 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nawa-living-kost |
| **URL Website Live Bersih** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=nawa-living-kost&mode=live |

---

## 2. Desain Visual & Copywriting Utama

- **Palet Warna:** Hijau Matcha Organik (`matcha`) — Hangat, Natural & Artisanal
  - Primary: `#2F6B4F` | Secondary: `#5B8E70` | Accent: `#C89B54`
- **Gaya Tata Letak & Tone:** `standard` — Hangat, ramah, profesional, dan meyakinkan
- **Hero Badge:** Lokasi Strategis • Legalitas Lengkap
- **Hero Headline:** Temukan Hunian Nyaman & Bernilai Investasi di Nawa Living Kost
- **Hero Subheadline:** Dirancang untuk Mahasiswa rantau dan pekerja muda / profesional urban yang mencari hunian nyaman, strategis, dan fasilitas lengkap dengan spesifikasi bangunan transparan, lingkungan asri, dan kemudahan jadwal survei lokasi bersama Nawa Living Kost. Fokus solusi: Informasi ketersediaan kamar real-time, galeri foto lengkap, rincian fasilitas dan harga sewa, serta tombol pemesanan atau jadwal survei langsung ke WhatsApp.
- **Metrik Social Proof:** **100%** (Legalitas SHM Terjamin) • **5 Menit** (Akses Fasilitas Utama) • **500+** (Unit Terhuni & Terjual)
- **CTA WhatsApp Aktif:** `Booking Jadwal via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20Nawa%20Living%20Kost%2C%20saya%20tertarik%20dengan%20informasi%20ketersediaan%20kamar%20real-time%2C%20galeri%20foto%20lengkap%2C%20rincian%20fasilitas%20dan%20harga%20sewa%2C%20serta%20tombol%20pemesanan%20atau%20jadwal%20survei%20langsung%20ke%20whatsapp.%20Boleh%20minta%20informasi%20lengkapnya%3F`

### Daftar Section Aktif
1. Sticky Glassmorphism Navbar
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — appointment)
4. Tentang Kami / About (#about — Tentang Nawa Living Kost)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Closing CTA Gradient (#cta) & Footer Klien

---

## 3. Modul Alur Bisnis Produksi (`appointment`)

- **Judul Modul:** Jadwalkan Survei Lokasi & Cek Tipe Unit
- **Deskripsi Modul:** Pilih tipe unit di Nawa Living Kost dan atur jadwal kunjungan langsung bersama konsultan resmi kami.
- **Slot Jam Operasional:** `09:00`, `11:00`, `13:30`, `15:00`, `16:30`

### Langkah Alur Transaksi
1. Pilih Tipe Unit / Cluster
2. Pilih Tanggal & Jam Survei
3. Isi Nama & Nomor WhatsApp
4. Terima Konfirmasi Jadwal Survei

### Daftar Item Layanan / Paket / Produk & Harga

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Tipe 45/72 — Modern Minimalis** | 2 KT • 1 KM | Rp 485.000.000 / unit | SHM Ready • Booking Fee Ringan |
| 2 | **Tipe 65/90 — Family Signature** | 3 KT • 2 KM | Rp 695.000.000 / unit | SHM Ready • 2 Lantai |
| 3 | **Tipe 90/120 — Executive Corner** | 4 KT • 3 KM | Rp 980.000.000 / unit | Unit Hook Terbatas • SHM |

---

## 4. Fitur & Keunggulan Utama

1. **Informasi ketersediaan kamar real-time** (Prioritas Utama) — Dirancang khusus di Nawa Living Kost untuk mendukung informasi ketersediaan kamar real-time secara cepat, rapi, dan nyaman bagi mahasiswa rantau dan pekerja muda / profesional urban yang mencari hunian nyaman.
2. **Galeri foto lengkap** (Siap Pakai) — Dirancang khusus di Nawa Living Kost untuk mendukung galeri foto lengkap secara cepat, rapi, dan nyaman bagi mahasiswa rantau dan pekerja muda / profesional urban yang mencari hunian nyaman.
3. **Legalitas Aman & Transparan** (Verified SHM) — Dokumen kepemilikan lengkap dan jelas sehingga investasi maupun hunian Anda terasa tenang.
4. **Desain Arsitektur Modern** (Modern Living) — Pencahayaan alami optimal, sirkulasi udara lega, dan material bangunan berkualitas tinggi.

---

## 5. Integrasi PostgreSQL & Arsitektur Teknis

- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API Pusat:** `NEXT_PUBLIC_API_URL` (default `http://localhost:4000`) terhubung ke database PostgreSQL (`terastech_db`), dengan fallback otomatis ke `localStorage` saat server offline / diakses dari GitHub Pages.
- **Endpoint & Tabel PostgreSQL:**
  - `POST /api/sites` & `GET /api/sites/:slug` → tabel `public.sites` (penyimpanan website, revisi & status publikasi)
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders` (transaksi booking, keranjang, registrasi paket & kunci slot terbooking)
  - `POST /api/payment-proofs` → tabel `public.payment_proofs` (metadata bukti transfer QRIS manual)
  - `POST /api/docs/agents` & `POST /api/docs/prd` → sinkronisasi otomatis file `AGENTS.md` dan `PRD.md` di root proyek.
