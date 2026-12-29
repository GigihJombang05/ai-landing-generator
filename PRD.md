# PRD.md — Spesifikasi Hasil Akhir Produk (TransRoda Nusantara)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | TransRoda Nusantara |
| **Kategori Industri** | Sewa Kendaraan & Transportasi |
| **Tagline** | Solusi Sewa Mobil & Motor Terpercaya untuk Setiap Perjalanan Anda |
| **Slug URL** | `transroda-nusantara` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 0 revisi |
| **Terakhir Disinkronkan** | 29 Desember 2026 pukul 09.33.06 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transroda-nusantara |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=transroda-nusantara&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** buatkan saya website penyewaan atau rental sepeda motor dan mobil
- **Masalah / Tantangan yang Diselesaikan:** Kesulitan wisatawan dan masyarakat perkotaan dalam memesan kendaraan sewa (mobil dan motor) yang terpercaya, transparan, dan siap pakai secara online tanpa proses yang rumit.
- **Target Pasar Utama:** Wisatawan domestik maupun mancanegara, pebisnis luar kota, serta mahasiswa yang membutuhkan transportasi harian atau mingguan yang fleksibel dan terjangkau.
- **Tujuan & Konversi Utama:** Katalog unit mobil dan motor real-time, filter berdasarkan kapasitas & harga, kalkulator durasi sewa, formulir pemesanan instan terintegrasi WhatsApp, dan sistem konfirmasi ketersediaan jadwal.

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, dinamis, tepercaya, dan ramah pengguna
- **Hero Badge:** Itinerary Jelas • Harga All-In Transparan
- **Hero Headline:** Nikmati Perjalanan Wisata Nyaman & Berkesan Bersama TransRoda Nusantara
- **Hero Subheadline:** Pilihan paket perjalanan domestik & internasional terkurasi untuk Wisatawan domestik maupun mancanegara, pebisnis luar kota, serta mahasiswa yang membutuhkan transportasi harian atau mingguan yang fleksibel dan terjangkau. dengan jadwal pasti dan pelayanan profesional dari TransRoda Nusantara. Fokus solusi: Katalog unit mobil dan motor real-time, filter berdasarkan kapasitas & harga, kalkulator durasi sewa, formulir pemesanan instan terintegrasi WhatsApp, dan sistem konfirmasi ketersediaan jadwal.
- **Metrik Social Proof:** **4.9/5** (Rating Kepuasan Peserta) • **350+** (Trip Sukses Terlaksana) • **All-In** (Harga Jujur Tanpa Hidden Fee)
- **CTA WhatsApp Aktif:** `Booking Jadwal via WhatsApp` → `https://wa.me/6281234567890?text=Halo%20TransRoda%20Nusantara%2C%20saya%20tertarik%20dengan%20katalog%20unit%20mobil%20dan%20motor%20real-time%2C%20filter%20berdasarkan%20kapasitas%20%26%20harga%2C%20kalkulator%20durasi%20sewa%2C%20formulir%20pemesanan%20instan%20terintegrasi%20whatsapp%2C%20dan%20sistem%20konfirmasi%20ketersediaan%20jadwal.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`package_registration`)

- **Judul Modul:** Pendaftaran Paket Wisata TransRoda Nusantara
- **Deskripsi Modul:** Pilih paket perjalanan favorit, tentukan jumlah peserta, dan kunci jadwal keberangkatan Anda.

### Langkah Alur Transaksi End-to-End
1. Pilih Paket Wisata
2. Atur Jumlah Peserta
3. Lengkapi Data Pemesan
4. Konfirmasi Seat via WhatsApp

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Paket Family Escape 3H2M** | Private / Keluarga | Rp 1.850.000 / orang | 3 Hari 2 Malam • Sisa 14 Seat |
| 2 | **Paket Explore Nusantara 4H3M** | Open Trip / Rombongan | Rp 2.750.000 / orang | 4 Hari 3 Malam • Sisa 10 Seat |
| 3 | **Paket Corporate Gathering VIP** | Perusahaan & Instansi | Rp 2.250.000 / orang | 3 Hari • Min. 10 Peserta • Sisa 25 Seat |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — package_registration)
4. Tentang Kami / About (#about — Tentang TransRoda Nusantara)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Katalog unit mobil** (Prioritas Utama) — Dirancang khusus di TransRoda Nusantara untuk mendukung katalog unit mobil secara cepat, rapi, dan nyaman bagi wisatawan domestik maupun mancanegara.
2. **Motor real-time** (Siap Pakai) — Dirancang khusus di TransRoda Nusantara untuk mendukung motor real-time secara cepat, rapi, dan nyaman bagi wisatawan domestik maupun mancanegara.
3. **Itinerary Terkurasi & Fleksibel** (Custom Trip) — Rute perjalanan disusun efisien tanpa terburu-buru, cocok untuk keluarga hingga rombongan kantor.
4. **Harga All-In Tanpa Biaya Dadakan** (Transparan) — Seluruh komponen hotel, transportasi, makan, dan tiket destinasi dirinci jelas sejak awal.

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
