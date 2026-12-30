# PRD.md — Spesifikasi Hasil Akhir Produk (IndoMart Point POS)

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan `AGENTS.md` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | IndoMart Point POS |
| **Kategori Industri** | Kasir Minimarket Enterprise & POS |
| **Tagline** | Sistem POS Kasir Cepat, Offline-First, dan Kontrol Shift Ketat Tanpa Selisih |
| **Slug URL** | `indomart-point-pos` |
| **Status Publikasi** | Draft / Preview (Siap Revisi Akhir) |
| **Total Revisi Final** | 5 revisi |
| **Terakhir Disinkronkan** | 31 Desember 2026 pukul 01.04.10 |
| **URL Preview & Revisi** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos |
| **URL Website Asli (Live)** | https://gigihjombang05.github.io/ai-landing-generator/site/?id=indomart-point-pos&mode=live |

---

## 2. Tujuan Bisnis & Keselarasan dengan `AGENTS.md`

- **Prompt Acuan Klien:** Buat website enterprise POS 'IndoMart Point POS' kategori Kasir Minimarket Enterprise dengan 2 role: Kasir Terminal (Fitur: Penjualan POS, Scan Barcode, Hold Transaction 5 Slot dengan token struk sementara, Kalkulator Kembalian Visual, Sinkronisasi LocalStorage offline-first) dan Supervisor & Manager (Fitur: Audit Stok Opname dengan validasi selisih, Laporan Laba Rugi, Rekonsiliasi Shift blind count, Manajemen Promo & Otorisasi PIN Void/Diskon). Gaya visual: Corporate Deep Navy (#003E7E), Electric Blue (#1D4ED8), Amber Yellow (#EAB308), Background #090d16, Surface #111827, teks putih/terang, tipografi Plus Jakarta Sans dan JetBrains Mono. Alur flowchart: Buka sesi -> Scan/Hold transaksi -> Sinkronisasi & rekonsiliasi shift -> Laporan keuangan. Jawab audit klien: konflik stok offline ditangani antrean timestamp + validasi supervisor, void/diskon wajib PIN supervisor, rekonsiliasi shift memakai blind count fisik.
- **Masalah / Tantangan yang Diselesaikan:** Mengelola transaksi kasir yang cepat secara offline-first serta meminimalkan risiko selisih stok dan kecurangan shift melalui kontrol supervisor yang ketat.
- **Target Pasar Utama:** Kasir terminal, supervisor minimarket, dan manajer operasional enterprise
- **Tujuan & Konversi Utama:** Penjualan POS scan barcode, hold transaction, sinkronisasi offline-first, audit stok opname, rekonsiliasi shift blind count, dan otorisasi PIN void/diskon

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** Biru Ocean Modern (`ocean`) — Bersih, Profesional & Terpercaya
  - Primary: `#0F62FE` | Secondary: `#0EA5E9` | Accent: `#14B8A6`
- **Gaya Tata Letak & Tone:** `standard` — Profesional, Berteknologi Tinggi, Aman
- **Hero Badge:** Enterprise POS & Shift Audit System
- **Hero Headline:** Solusi Kasir Cepat Berbasis Offline-First dan Kontrol Supervisor Ketat
- **Hero Subheadline:** Optimalkan transaksi harian minimarket Anda dengan scan barcode instan, manajemen hold transaksi, serta rekonsiliasi shift blind count anti-selisih.
- **Metrik Social Proof:** **100%** (Produk Berkualitas) • **Same Day** (Proses Kirim Cepat) • **4.9/5** (Ulasan Pembeli)
- **CTA WhatsApp Aktif:** `Uji Coba Demo POS` → `https://wa.me/6281234567890?text=Halo%20IndoMart%20Point%20POS%2C%20saya%20tertarik%20dengan%20penjualan%20pos%20scan%20barcode%2C%20hold%20transaction%2C%20sinkronisasi%20offline-first%2C%20audit%20stok%20opname%2C%20rekonsiliasi%20shift%20blind%20count%2C%20dan%20otorisasi%20pin%20void%2Fdiskon.%20Boleh%20minta%20informasi%20lengkapnya%3F`

---

## 4. Alur Bisnis Fungsional Produksi (`catalog_cart`)

- **Judul Modul:** Katalog Produk & Keranjang Belanja IndoMart Point POS
- **Deskripsi Modul:** Pilih produk berkualitas, tambahkan ke keranjang, dan selesaikan pesanan dengan pengiriman cepat atau ambil di toko.

### Langkah Alur Transaksi End-to-End
1. Pilih Produk & Varian di Katalog
2. Tambahkan ke Keranjang Belanja
3. Pilih Ambil di Toko atau Pengiriman
4. Checkout & Konfirmasi Invoice via WA

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Scan Barcode POS Terminal** | Kasir Terminal | Rp 1.500.000 / bulan | Tersedia |
| 2 | **Offline-First Sync Engine** | Infrastruktur | Rp 750.000 / bulan | Tersedia |
| 3 | **Audit Stok Opname** | Supervisor | Rp 1.200.000 / bulan | Tersedia |
| 4 | **Rekonsiliasi Shift Blind Count** | Manajemen Keuangan | Rp 900.000 / bulan | Tersedia |
| 5 | **Otorisasi PIN Void & Diskon** | Keamanan | Rp 500.000 / bulan | Tersedia |

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
1. Sticky Glassmorphism Navbar & Smooth Navigation
2. Hero Section 2-Kolom Interaktif + Showcase Ketersediaan
3. Modul Alur Bisnis Produksi (#layanan — catalog_cart)
4. Tentang Kami / About (#about — Tentang IndoMart Point POS)
5. Tantangan & Solusi (#tentang)
6. Fitur Unggulan Bento Grid (#fitur — 4 kartu)
7. Testimoni Editorial 5-Bintang (#testimoni — 2 ulasan)
8. Tanya Jawab / FAQ Accordion (#faq — 4 pertanyaan)
9. Closing CTA Gradient (#cta) & Footer Klien Bersih

### Fitur & Keunggulan Utama
1. **Penjualan POS scan barcode** (Prioritas Utama) — Dirancang khusus di IndoMart Point POS untuk mendukung penjualan pos scan barcode secara cepat, rapi, dan nyaman bagi kasir terminal.
2. **Hold transaction** (Siap Pakai) — Dirancang khusus di IndoMart Point POS untuk mendukung hold transaction secara cepat, rapi, dan nyaman bagi kasir terminal.
3. **Kurasi Produk Terpilih** (Quality Check) — Setiap produk melalui pengecekan kualitas terlebih dahulu sebelum dikirim ke pelanggan.
4. **Checkout Keranjang Cepat** (Praktis) — Susun pesanan dalam sekali klik dan langsung terima invoice beserta konfirmasi WhatsApp.

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari `AGENTS.md`)

1. **[01.04]** "<!DOCTYPE html>
<html lang="id" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>IndoMart Point POS — Enterprise Offline-First Minimarket System</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Lucide Icons CDN -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <!-- Google Fonts: Plus Jakarta Sans & JetBrains Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            corp: {
              bg: '#090D16',
              surface: '#111827',
              card: '#0F172A',
              border: '#1E293B',
              navy: '#003E7E',
              blue: '#1D4ED8',
              blueBright: '#2563EB',
              yellow: '#EAB308',
              yellowBright: '#FACC15',
            }
          }
        }
      }
    };
  </script>

  <style>
    body {
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: #090D16;
      color: #F8FAFC;
    }
    .font-receipt { font-family: 'JetBrains Mono', monospace; }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: #0F172A; }
    ::-webkit-scrollbar-thumb { background: #334155; border-radius: 9999px; }
    ::-webkit-scrollbar-thumb:hover { background: #475569; }
    .receipt-paper {
      background: #FFFFFF;
      color: #0F172A;
      box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5);
    }
    @media print {
      body * { visibility: hidden; }
      #printable-receipt, #printable-receipt * { visibility: visible; }
      #printable-receipt {
        position: fixed; left: 0; top: 0; width: 80mm; margin: 0; padding: 12px;
        box-shadow: none !important; background: #fff !important; color: #000 !important;
      }
      .no-print { display: none !important; }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in { animation: fadeIn 0.2s ease-out forwards; }
  </style>
</head>
<body class="min-h-screen flex flex-col bg-[#090D16] text-slate-100">

  <!-- ==================== STICKY HEADER (SESUAI SCREENSHOT) ==================== -->
  <header class="sticky top-0 z-40 bg-[#090D16]/90 backdrop-blur-md border-b border-slate-800/80 no-print">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <!-- Brand -->
      <button onclick="window.switchView('overview')" class="flex items-center gap-3 text-left shrink-0">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg shadow-blue-900/40 border border-blue-400/30">
          <i data-lucide="store" class="w-5 h-5 text-white"></i>
        </div>
        <div class="leading-tight">
          <div class="font-extrabold text-base tracking-tight">IndoMart <span class="text-blue-400">Point</span> <span class="text-amber-400">POS</span></div>
          <div class="text-[11px] text-slate-400">Enterprise Minimarket System</div>
        </div>
      </button>

      <!-- Center Segmented Navigation -->
      <nav class="hidden md:flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
        <button data-nav="overview" onclick="window.switchView('overview')" class="nav-btn px-4 py-1.5 rounded-lg text-xs font-bold transition-all bg-blue-600 text-white">Overview</button>
        <button data-nav="pos" onclick="window.switchView('pos')" class="nav-btn px-4 py-1.5 rounded-lg text-xs font-bold transition-all text-slate-300 hover:text-white">Kasir POS</button>
        <button data-nav="ppob" onclick="window.switchView('ppob')" class="nav-btn px-4 py-1.5 rounded-lg text-xs font-bold transition-all text-slate-300 hover:text-white">PPOB</button>
        <button data-nav="shift" onclick="window.switchView('shift')" class="nav-btn px-4 py-1.5 rounded-lg text-xs font-bold transition-all text-slate-300 hover:text-white">Supervisor & Shift</button>
        <button data-nav="inventory" onclick="window.switchView('inventory')" class="nav-btn px-4 py-1.5 rounded-lg text-xs font-bold transition-all text-slate-300 hover:text-white">Katalog Modul</button>
      </nav>

      <!-- Right Status & Role Switcher -->
      <div class="flex items-center gap-2 shrink-0">
        <span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Online (Sync Active)
        </span>
        <button
          id="role-badge-btn"
          onclick="window.toggleRole()"
          title="Klik untuk ganti Role (Kasir / Supervisor)"
          class="px-3 py-1.5 rounded-lg bg-slate-900 border border-amber-500/40 text-amber-400 hover:bg-amber-500/10 text-xs font-bold transition-all"
        >
          Kasir Terminal
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Bar -->
    <div class="flex md:hidden items-center gap-1 overflow-x-auto px-4 pb-2.5">
      <button data-nav="overview" onclick="window.switchView('overview')" class="nav-btn shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white">Overview</button>
      <button data-nav="pos" onclick="window.switchView('pos')" class="nav-btn shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800">Kasir POS</button>
      <button data-nav="ppob" onclick="window.switchView('ppob')" class="nav-btn shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800">PPOB</button>
      <button data-nav="shift" onclick="window.switchView('shift')" class="nav-btn shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800">Shift</button>
      <button data-nav="inventory" onclick="window.switchView('inventory')" class="nav-btn shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800">Katalog</button>
    </div>
  </header>

  <!-- ==================== TOAST NOTIFICATION ==================== -->
  <div id="toast-container" class="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4 sm:px-0"></div>

  <!-- ==================== MAIN CONTENT ==================== -->
  <main class="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 no-print">

    <!-- 1. OVERVIEW (TAMPILAN AWAL PERSIS SCREENSHOT) -->
    <section id="view-overview" class="animate-fade-in space-y-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
        <!-- Left Hero -->
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-blue-500/30 text-blue-300 text-xs font-semibold">
            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-blue-400"></i>
            <span>Enterprise POS & Shift Audit System</span>
          </div>

          <h1 class="text-4xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight">
            Solusi Kasir Cepat Berbasis
            <span class="text-blue-400">Offline</span>-<span class="text-amber-400">First</span>
            & Kontrol Supervisor Ketat
          </h1>

          <p class="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
            Optimalkan transaksi harian minimarket Anda dengan scan barcode instan, manajemen hold transaksi multi-slot, serta rekonsiliasi shift blind count anti-selisih.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button onclick="window.switchView('pos')" class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/25 flex items-center gap-2 transition-all active:scale-95">
              <i data-lucide="shopping-cart" class="w-4 h-4"></i>
              <span>Uji Coba Demo POS</span>
            </button>
            <button onclick="window.switchView('inventory')" class="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-bold text-sm flex items-center gap-2 transition-all active:scale-95">
              <i data-lucide="boxes" class="w-4 h-4"></i>
              <span>Jelajahi Katalog Produk</span>
            </button>
          </div>

          <div class="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-lg">
            <div>
              <div class="text-2xl font-extrabold text-white">100%</div>
              <div class="text-xs text-slate-400 mt-0.5">Produk Berkualitas</div>
            </div>
            <div>
              <div class="text-2xl font-extrabold text-blue-400">Same Day</div>
              <div class="text-xs text-slate-400 mt-0.5">Proses Kirim Cepat</div>
            </div>
            <div>
              <div class="text-2xl font-extrabold text-amber-400">4.9/5</div>
              <div class="text-xs text-slate-400 mt-0.5">Ulasan Pembeli</div>
            </div>
          </div>
        </div>

        <!-- Right Session Card -->
        <div class="lg:col-span-5">
          <div class="bg-[#0F172A] border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <i data-lucide="monitor" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="font-bold text-sm text-white">Terminal Shift A-01</h3>
                  <p id="overview-cashier" class="text-xs text-slate-400">Kasir: Rina Wulandari</p>
                </div>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">Active Session</span>
            </div>

            <div class="space-y-3">
              <div class="bg-[#090D16] border border-slate-800 rounded-2xl px-4 py-3.5 flex items-center justify-between">
                <span class="text-xs text-slate-400 font-medium">Total Transaksi Hari Ini</span>
                <span id="overview-revenue" class="text-lg font-extrabold text-white font-mono">Rp 0</span>
              </div>
              <div class="bg-[#090D16] border border-slate-800 rounded-2xl px-4 py-3.5 flex items-center justify-between">
                <span class="text-xs text-slate-400 font-medium">Hold Transaksi (Slot)</span>
                <span id="overview-hold-count" class="text-sm font-extrabold text-amber-400 font-mono">0 / 5 Slot Aktif</span>
              </div>
              <div class="bg-[#090D16] border border-slate-800 rounded-2xl px-4 py-3.5 flex items-center justify-between">
                <span class="text-xs text-slate-400 font-medium">Status Sync Offline</span>
                <span class="text-sm font-extrabold text-emerald-400">Synced</span>
              </div>
            </div>

            <button onclick="window.switchView('pos')" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/20 transition-all">
              Buka Terminal Kasir
            </button>
          </div>
        </div>
      </div>

      <!-- 3 Audit Standard Cards -->
      <div class="pt-4">
        <div class="text-center mb-8">
          <h2 class="text-2xl sm:text-3xl font-extrabold text-white">Alur Operasional & Standar Audit Enterprise</h2>
          <p class="text-sm text-slate-400 mt-1.5">Menjawab standar keamanan ketat minimarket modern tanpa celah kecurangan.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-all">
            <div class="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <i data-lucide="wifi-off" class="w-5 h-5"></i>
            </div>
            <h3 class="text-base font-extrabold text-white">Konflik Stok Offline</h3>
            <p class="text-xs text-slate-400 leading-relaxed">Ditangani dengan antrean timestamp berurutan dan validasi supervisor saat koneksi internet pulih kembali secara otomatis.</p>
          </div>

          <div class="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-amber-500/40 transition-all">
            <div class="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <i data-lucide="key-round" class="w-5 h-5"></i>
            </div>
            <h3 class="text-base font-extrabold text-white">Void & Diskon PIN</h3>
            <p class="text-xs text-slate-400 leading-relaxed">Setiap pembatalan item (void) atau pemberian diskon khusus wajib mendapatkan otorisasi PIN supervisor (<code class="text-amber-300">1234</code>) yang tercatat dalam log audit.</p>
          </div>

          <div class="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-emerald-500/40 transition-all">
            <div class="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <i data-lucide="shield-check" class="w-5 h-5"></i>
            </div>
            <h3 class="text-base font-extrabold text-white">Rekonsiliasi Blind Count</h3>
            <p class="text-xs text-slate-400 leading-relaxed">Kasir menghitung uang fisik setoran tanpa melihat angka sistem untuk mencegah kecurangan, lalu dicocokkan dengan sistem otomatis.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. KASIR POS & KATALOG -->
    <section id="view-pos" class="hidden animate-fade-in">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <!-- Left Catalog -->
        <div class="lg:col-span-7 xl:col-span-8 flex flex-col gap-3">
          <div class="bg-[#0F172A] rounded-2xl p-4 border border-slate-800">
            <div class="flex flex-col sm:flex-row gap-2.5">
              <div class="relative flex-1">
                <i data-lucide="scan-barcode" class="w-5 h-5 text-blue-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
                <input id="pos-search-input" type="text" placeholder="Scan Barcode / ketik SKU atau nama barang lalu tekan Enter..."
                  class="w-full pl-11 pr-10 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 focus:border-blue-500 text-sm text-white placeholder-slate-500 focus:outline-none"
                  onkeydown="window.handleBarcodeEnter(event)" oninput="window.renderPosCatalog()" />
                <button onclick="window.clearPosSearch()" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"><i data-lucide="x" class="w-4 h-4"></i></button>
              </div>
              <button onclick="window.openQuickScannerHint()" class="px-4 py-2.5 rounded-xl bg-blue-600/20 text-blue-300 hover:bg-blue-600 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 border border-blue-500/30 transition-all shrink-0">
                <i data-lucide="zap" class="w-4 h-4"></i><span>Coba Barcode</span>
              </button>
            </div>
            <div id="pos-category-pills" class="flex items-center gap-1.5 overflow-x-auto pt-3 pb-1"></div>
          </div>

          <div class="bg-amber-500/10 border border-amber-500/30 rounded-2xl px-4 py-2.5 flex items-center justify-between text-xs">
            <div class="flex items-center gap-2 font-semibold text-amber-200">
              <span class="px-2 py-0.5 rounded bg-red-600 text-white font-extrabold text-[10px] uppercase">Tebus Murah</span>
              <span>Belanja minimal Rp50.000 berhak tebus murah produk pilihan!</span>
            </div>
            <span id="pos-catalog-count" class="text-[11px] font-bold text-slate-400 shrink-0">0 Produk</span>
          </div>

          <div id="pos-catalog-grid" class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3"></div>
        </div>

        <!-- Right Cart -->
        <div class="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-20 flex flex-col gap-3">
          <div class="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[calc(100vh-100px)]">
            <div class="bg-slate-950 px-4 py-3 flex items-center justify-between border-b border-slate-800">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center"><i data-lucide="shopping-bag" class="w-4 h-4"></i></div>
                <div>
                  <h2 class="text-sm font-bold text-white">Keranjang Belanja</h2>
                  <p id="cart-item-count" class="text-[10px] text-slate-400">0 item</p>
                </div>
              </div>
              <div class="flex items-center gap-1.5">
                <button onclick="window.holdCurrentTransaction()" class="px-2.5 py-1.5 rounded-lg bg-amber-500/15 text-amber-400 hover:bg-amber-500 hover:text-slate-950 text-[11px] font-bold flex items-center gap-1 border border-amber-500/30 transition-all">
                  <i data-lucide="pause-circle" class="w-3.5 h-3.5"></i><span>Hold</span>
                </button>
                <button onclick="window.openHeldModal()" class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-[11px] font-bold flex items-center gap-1">
                  <i data-lucide="clock" class="w-3.5 h-3.5"></i><span id="held-count-badge">0/5</span>
                </button>
                <button onclick="window.clearCartWithPin()" title="Kosongkan Keranjang (Wajib PIN Supervisor)" class="p-1.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-600 hover:text-white transition-all">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>

            <!-- Member PoinKu -->
            <div class="px-3.5 py-2.5 bg-blue-950/30 border-b border-slate-800">
              <div id="member-input-row" class="flex items-center gap-2">
                <input id="pos-member-phone" type="text" placeholder="No. HP Member (cth: 081234567890)"
                  class="flex-1 px-3 py-1.5 rounded-lg bg-[#090D16] border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  onkeydown="if(event.key==='Enter') window.lookupMember()" />
                <button onclick="window.lookupMember()" class="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-500">Cek</button>
              </div>
              <div id="member-active-card" class="hidden flex items-center justify-between gap-2 bg-[#090D16] rounded-xl p-2 border border-blue-500/40">
                <div>
                  <div class="flex items-center gap-1.5">
                    <span id="member-name" class="text-xs font-bold text-white"></span>
                    <span id="member-level" class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-400 text-slate-950"></span>
                  </div>
                  <p class="text-[10px] text-slate-400">Poin: <strong id="member-points" class="text-blue-400">0</strong> (1 poin = Rp100)</p>
                </div>
                <div class="flex items-center gap-1.5">
                  <label class="flex items-center gap-1 text-[10px] font-bold text-emerald-400 cursor-pointer">
                    <input type="checkbox" id="toggle-redeem-points" onchange="window.renderCart()" class="accent-emerald-500" />
                    <span>Tukar</span>
                  </label>
                  <button onclick="window.removeMember()" class="text-slate-400 hover:text-red-400"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
                </div>
              </div>
            </div>

            <!-- Cart Items -->
            <div id="pos-cart-items" class="flex-1 overflow-y-auto p-3 space-y-2 min-h-[160px]"></div>

            <!-- Tebus Murah -->
            <div id="pos-tebus-section" class="hidden px-3 py-2 bg-amber-500/10 border-t border-amber-500/30">
              <div class="flex items-center justify-between mb-1.5 text-[11px] font-extrabold text-amber-300">
                <span>TEBUS MURAH TERBUKA!</span>
                <span class="font-normal text-[10px]">Klik untuk tambah</span>
              </div>
              <div id="pos-tebus-list" class="flex gap-2 overflow-x-auto pb-1"></div>
            </div>

            <!-- Summary -->
            <div class="p-3.5 bg-slate-950 border-t border-slate-800 space-y-2">
              <label class="flex items-center justify-between text-xs bg-[#090D16] px-3 py-2 rounded-xl border border-slate-800 cursor-pointer">
                <span class="flex items-center gap-2 font-semibold text-slate-300">
                  <input type="checkbox" id="toggle-bag" onchange="window.renderCart()" class="accent-blue-500" />
                  <span>Kantong Belanja</span>
                </span>
                <span class="font-bold text-white">+Rp2.000</span>
              </label>

              <div class="space-y-1 text-xs text-slate-400 px-1">
                <div class="flex justify-between"><span>Subtotal</span><span id="cart-subtotal" class="text-slate-200 font-semibold">Rp0</span></div>
                <div id="cart-discount-row" class="hidden flex justify-between text-red-400 font-semibold"><span>Hemat Promo</span><span id="cart-discount">-Rp0</span></div>
                <div id="cart-points-row" class="hidden flex justify-between text-emerald-400 font-semibold"><span>Tukar Poin</span><span id="cart-points-discount">-Rp0</span></div>
                <div class="flex justify-between text-[11px]"><span>Termasuk PPN 11%</span><span id="cart-ppn">Rp0</span></div>
                <div class="flex justify-between items-baseline pt-2 border-t border-slate-800">
                  <span class="text-sm font-extrabold text-white">TOTAL BAYAR</span>
                  <span id="cart-grand-total" class="text-xl font-extrabold text-amber-400 font-mono">Rp0</span>
                </div>
              </div>

              <button id="btn-open-checkout" onclick="window.openCheckoutModal()" disabled
                class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all">
                <i data-lucide="credit-card" class="w-4 h-4"></i><span>BAYAR SEKARANG</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. LAYANAN PPOB -->
    <section id="view-ppob" class="hidden animate-fade-in max-w-5xl mx-auto">
      <div class="bg-[#0F172A] rounded-2xl p-6 border border-slate-800 space-y-5">
        <div>
          <h2 class="text-xl font-extrabold text-white">Layanan PPOB, E-Wallet & Keuangan</h2>
          <p class="text-xs text-slate-400 mt-0.5">Top-Up digital, token PLN, tagihan bulanan, serta tarik/setor tunai dengan biaya admin otomatis.</p>
        </div>
        <div id="ppob-service-cards" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"></div>
        <div class="bg-[#090D16] rounded-2xl p-5 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-300 mb-1">Provider / Produk</label>
            <select id="ppob-provider" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"></select>
          </div>
          <div>
            <label id="ppob-target-label" class="block text-xs font-bold text-slate-300 mb-1">Nomor HP / ID Pelanggan</label>
            <input id="ppob-target" type="text" placeholder="081234567890" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-300 mb-1">Nominal (Rp)</label>
            <input id="ppob-nominal" type="number" min="10000" step="5000" value="50000" oninput="window.updatePpobPreview()" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-white" />
            <div class="flex flex-wrap gap-1.5 mt-2">
              <button type="button" onclick="window.setPpobNominal(20000)" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-blue-600 text-[11px] font-bold">20rb</button>
              <button type="button" onclick="window.setPpobNominal(50000)" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-blue-600 text-[11px] font-bold">50rb</button>
              <button type="button" onclick="window.setPpobNominal(100000)" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-blue-600 text-[11px] font-bold">100rb</button>
              <button type="button" onclick="window.setPpobNominal(200000)" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-blue-600 text-[11px] font-bold">200rb</button>
            </div>
          </div>
          <div class="bg-slate-900 rounded-xl p-4 border border-slate-800 flex flex-col justify-between space-y-2 text-xs">
            <div class="flex justify-between text-slate-400"><span>Nominal</span><span id="ppob-preview-nominal" class="font-bold text-white">Rp50.000</span></div>
            <div class="flex justify-between text-slate-400"><span>Biaya Admin</span><span id="ppob-preview-admin" class="font-bold text-amber-400">Rp2.500</span></div>
            <div class="flex justify-between pt-2 border-t border-slate-800 text-sm font-extrabold text-blue-400"><span>Total Tagih</span><span id="ppob-preview-total">Rp52.500</span></div>
            <button onclick="window.addPpobToCart()" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs mt-1">Masukkan ke Keranjang Kasir</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. SUPERVISOR, SHIFT BLIND COUNT & AUDIT LOG -->
    <section id="view-shift" class="hidden animate-fade-in space-y-5 max-w-5xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-[#0F172A] rounded-2xl p-5 border border-slate-800 space-y-3">
          <h2 class="text-base font-extrabold text-white flex items-center gap-2"><i data-lucide="log-in" class="w-4 h-4 text-emerald-400"></i>Buka Shift & Modal Awal</h2>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Nama Kasir Bertugas</label>
            <input id="shift-cashier-name" type="text" value="Rina Wulandari" class="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Periode Shift</label>
            <select id="shift-period" class="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white">
              <option value="Shift Pagi">Shift Pagi (07:00 - 15:00)</option>
              <option value="Shift Siang">Shift Siang (15:00 - 23:00)</option>
              <option value="Shift Malam">Shift Malam (23:00 - 07:00)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Modal Awal Laci (Rp)</label>
            <input id="shift-initial-cash" type="number" value="500000" class="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm font-bold text-white" />
          </div>
          <button onclick="window.updateShiftOpen()" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs">Simpan Shift Aktif</button>
        </div>

        <div class="bg-[#0F172A] rounded-2xl p-5 border border-slate-800 space-y-3">
          <h2 class="text-base font-extrabold text-white flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-amber-400"></i>Rekonsiliasi Blind Count</h2>
          <p class="text-xs text-slate-400">Input total uang fisik di laci terlebih dahulu, lalu tekan verifikasi agar sistem mencocokkan selisihnya.</p>
          <div>
            <label class="block text-xs font-bold text-slate-300 mb-1">Uang Fisik Aktual di Laci (Rp)</label>
            <input id="shift-actual-cash" type="number" placeholder="Masukkan hasil hitung fisik..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm font-bold text-white" />
          </div>
          <button onclick="window.verifyBlindCount()" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs">Verifikasi Blind Count</button>
          <div id="blind-count-result" class="hidden bg-[#090D16] border border-slate-700 rounded-xl p-3.5 space-y-1.5 text-xs">
            <div class="flex justify-between"><span class="text-slate-400">Modal Awal</span><span id="bc-initial" class="font-bold text-white">Rp0</span></div>
            <div class="flex justify-between"><span class="text-slate-400">Penjualan Tunai</span><span id="bc-sales" class="font-bold text-emerald-400">Rp0</span></div>
            <div class="flex justify-between"><span class="text-slate-400">Saldo Seharusnya</span><span id="bc-expected" class="font-bold text-blue-400">Rp0</span></div>
            <div id="bc-diff-box" class="pt-2 border-t border-slate-800 flex justify-between font-extrabold">
              <span>Status Selisih</span><span id="bc-diff-text">-</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Audit Log -->
      <div class="bg-[#0F172A] rounded-2xl p-5 border border-slate-800">
        <h3 class="text-sm font-extrabold text-white mb-3 flex items-center gap-2"><i data-lucide="history" class="w-4 h-4 text-blue-400"></i>Log Audit Supervisor (Void / Diskon / Transaksi)</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-[#090D16] text-slate-400 uppercase text-[10px]">
              <tr>
                <th class="py-2 px-3">Waktu</th>
                <th class="py-2 px-3">Jenis</th>
                <th class="py-2 px-3">Keterangan</th>
              </tr>
            </thead>
            <tbody id="audit-log-tbody" class="divide-y divide-slate-800"></tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 5. KATALOG & INVENTARIS -->
    <section id="view-inventory" class="hidden animate-fade-in space-y-4">
      <div class="bg-[#0F172A] rounded-2xl p-5 border border-slate-800">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 class="text-lg font-extrabold text-white">Master Katalog & Inventaris Stok</h2>
            <p class="text-xs text-slate-400">Kelola produk, restock barang masuk, dan pantau status stok real-time.</p>
          </div>
          <div class="flex items-center gap-2">
            <input id="admin-inv-search" type="text" placeholder="Cari SKU / nama..." oninput="window.renderAdminInventory()" class="px-3 py-2 rounded-xl bg-[#090D16] border border-slate-700 text-xs text-white w-48" />
            <button onclick="window.openProductModal()" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold">+ Tambah Produk</button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-[#090D16] text-slate-400 uppercase text-[10px]">
              <tr>
                <th class="py-2.5 px-3">SKU</th>
                <th class="py-2.5 px-3">Nama Barang</th>
                <th class="py-2.5 px-3">Kategori</th>
                <th class="py-2.5 px-3 text-right">Hrg Jual</th>
                <th class="py-2.5 px-3 text-center">Stok</th>
                <th class="py-2.5 px-3 text-center">Status</th>
                <th class="py-2.5 px-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody id="admin-inventory-tbody" class="divide-y divide-slate-800"></tbody>
          </table>
        </div>
      </div>
    </section>
  </main>

  <!-- ==================== MODAL: CHECKOUT ==================== -->
  <div id="modal-checkout" class="hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 no-print">
    <div class="bg-[#0F172A] border border-slate-700 rounded-2xl max-w-md w-full overflow-hidden animate-fade-in">
      <div class="bg-blue-700 text-white px-5 py-3.5 flex items-center justify-between">
        <h3 class="font-extrabold text-sm">Pembayaran Kasir</h3>
        <button onclick="window.closeModal('modal-checkout')" class="text-blue-200 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="p-5 space-y-4">
        <div class="bg-[#090D16] rounded-xl p-3.5 border border-slate-800 flex items-center justify-between">
          <span class="text-xs text-slate-400 font-bold">Total Tagihan</span>
          <span id="checkout-total-display" class="text-2xl font-extrabold text-amber-400 font-mono">Rp0</span>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button onclick="window.selectPaymentMethod('Tunai')" data-method="Tunai" class="pay-method-btn px-3 py-2.5 rounded-xl border-2 border-blue-500 bg-blue-600/20 text-blue-300 font-bold text-xs">Tunai</button>
          <button onclick="window.selectPaymentMethod('QRIS')" data-method="QRIS" class="pay-method-btn px-3 py-2.5 rounded-xl border-2 border-slate-700 bg-slate-900 text-slate-300 font-bold text-xs">QRIS</button>
          <button onclick="window.selectPaymentMethod('Debit / Kredit')" data-method="Debit / Kredit" class="pay-method-btn px-3 py-2.5 rounded-xl border-2 border-slate-700 bg-slate-900 text-slate-300 font-bold text-xs">Debit / Kredit</button>
          <button onclick="window.selectPaymentMethod('E-Wallet')" data-method="E-Wallet" class="pay-method-btn px-3 py-2.5 rounded-xl border-2 border-slate-700 bg-slate-900 text-slate-300 font-bold text-xs">E-Wallet</button>
        </div>
        <div id="checkout-cash-section" class="space-y-2.5">
          <label class="block text-xs font-bold text-slate-300">Uang Diterima (Rp)</label>
          <input id="checkout-cash-input" type="number" oninput="window.updateCheckoutChange()" class="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-lg font-extrabold text-white font-mono" />
          <div class="flex flex-wrap gap-1.5">
            <button onclick="window.setQuickCash('exact')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 text-xs font-bold">Uang Pas</button>
            <button onclick="window.setQuickCash(20000)" class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs font-bold">20rb</button>
            <button onclick="window.setQuickCash(50000)" class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs font-bold">50rb</button>
            <button onclick="window.setQuickCash(100000)" class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs font-bold">100rb</button>
          </div>
          <div class="flex justify-between bg-[#090D16] rounded-xl px-3.5 py-2.5 text-sm font-bold border border-slate-800">
            <span class="text-slate-400">Kembalian</span>
            <span id="checkout-change-display" class="text-emerald-400 font-mono">Rp0</span>
          </div>
        </div>
        <button onclick="window.completeTransaction()" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm">Selesaikan & Cetak Struk</button>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL: RECEIPT ==================== -->
  <div id="modal-receipt" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
    <div class="max-w-sm w-full my-auto animate-fade-in">
      <div id="printable-receipt" class="receipt-paper rounded-xl p-5 font-receipt text-[11px] leading-snug">
        <div class="text-center border-b border-dashed border-slate-400 pb-2.5 mb-2.5">
          <p class="font-extrabold text-sm">INDOMART POINT POS</p>
          <p class="text-[10px]">Jl. Raya Gubeng No. 42, Surabaya</p>
        </div>
        <div id="receipt-content"></div>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-2 no-print">
        <button onclick="window.downloadReceiptPNG()" class="py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold">Unduh PNG</button>
        <button onclick="window.print()" class="py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold">Cetak Struk</button>
        <a id="receipt-wa-link" href="#" target="_blank" rel="noopener noreferrer" class="col-span-2 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold text-center">Kirim Struk ke WhatsApp</a>
        <button onclick="window.closeModal('modal-receipt')" class="col-span-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-bold text-xs">Tutup</button>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL: HOLD MULTI-SLOT ==================== -->
  <div id="modal-held" class="hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 no-print">
    <div class="bg-[#0F172A] border border-slate-700 rounded-2xl max-w-md w-full overflow-hidden">
      <div class="bg-slate-950 px-4 py-3 flex items-center justify-between border-b border-slate-800">
        <h3 class="font-bold text-sm text-white">Transaksi Tertahan (Maks. 5 Slot)</h3>
        <button onclick="window.closeModal('modal-held')" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div id="held-list-container" class="p-4 space-y-2.5 max-h-80 overflow-y-auto"></div>
    </div>
  </div>

  <!-- ==================== MODAL: TAMBAH PRODUK ==================== -->
  <div id="modal-product" class="hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 no-print">
    <div class="bg-[#0F172A] border border-slate-700 rounded-2xl max-w-md w-full overflow-hidden">
      <div class="bg-blue-700 px-5 py-3.5 flex items-center justify-between">
        <h3 class="font-bold text-sm text-white">Tambah Produk Baru</h3>
        <button onclick="window.closeModal('modal-product')" class="text-blue-200 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="p-5 space-y-3 text-xs">
        <input id="prod-sku" type="text" placeholder="SKU / Barcode" class="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-700 text-white" />
        <input id="prod-name" type="text" placeholder="Nama Barang" class="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-700 text-white" />
        <select id="prod-category" class="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-700 text-white">
          <option>Makanan & Snack</option><option>Minuman Dingin</option><option>Sembako</option>
          <option>Kebutuhan Rumah Tangga</option><option>Perawatan Tubuh</option><option>Produk Segar / Roti</option>
        </select>
        <div class="grid grid-cols-2 gap-2">
          <input id="prod-price" type="number" placeholder="Harga Jual (Rp)" class="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-700 text-white" />
          <input id="prod-stock" type="number" placeholder="Stok Awal" value="20" class="w-full px-3 py-2 rounded-xl bg-[#090D16] border border-slate-700 text-white" />
        </div>
        <button onclick="window.saveProduct()" class="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold">Simpan Produk</button>
      </div>
    </div>
  </div>

  <!-- ==================== JAVASCRIPT ==================== -->
  <script>
    const SUPERVISOR_PIN = '1234';
    const CATEGORIES = ['Semua', 'Makanan & Snack', 'Minuman Dingin', 'Sembako', 'Kebutuhan Rumah Tangga', 'Perawatan Tubuh', 'Produk Segar / Roti'];

    const state = {
      view: 'overview',
      role: 'Kasir Terminal',
      selectedCategory: 'Semua',
      tebusMinSpend: 50000,
      shift: { cashierName: 'Rina Wulandari', period: 'Shift Pagi', initialCash: 500000 },
      paymentMethod: 'Tunai',
      activeMember: null,
      lastReceipt: null,
      cart: [],
      heldTransactions: [],
      ppobActiveType: 'ewallet',
      transactions: [],
      auditLogs: [{ time: '07:00', type: 'Shift', note: 'Terminal Shift A-01 dibuka oleh Rina Wulandari' }],
      members: [
        { phone: '081234567890', name: 'Budi Santoso', level: 'Gold', points: 450 },
        { phone: '085678901234', name: 'Siti Aminah', level: 'Platinum', points: 1200 },
      ],
      tebusMurahItems: [
        { id: 901, sku: 'TM-001', name: 'Teh Pucuk 350ml (TM)', price: 2500, normalPrice: 4500 },
        { id: 902, sku: 'TM-002', name: 'Minyak 500ml (TM)', price: 8500, normalPrice: 12000 },
      ],
      products: [
        { id: 1, sku: '899886620011', name: 'Indomie Goreng Spesial 85g', category: 'Makanan & Snack', price: 3200, stock: 85, minStock: 20, promoType: 'none', promoValue: 0 },
        { id: 2, sku: '899600160022', name: 'Chitato Sapi Panggang 68g', category: 'Makanan & Snack', price: 12000, stock: 24, minStock: 10, promoType: 'discount', promoValue: 15 },
        { id: 3, sku: '899276113603', name: 'Oreo Vanilla 133g', category: 'Makanan & Snack', price: 10000, stock: 18, minStock: 8, promoType: 'none', promoValue: 0 },
        { id: 4, sku: '899100210104', name: 'SilverQueen Chunky Bar 95g', category: 'Makanan & Snack', price: 24500, stock: 6, minStock: 8, promoType: 'special', promoValue: 21500 },
        { id: 5, sku: '899800901205', name: 'Aqua Air Mineral 600ml', category: 'Minuman Dingin', price: 4000, stock: 120, minStock: 24, promoType: 'none', promoValue: 0 },
        { id: 6, sku: '899275310106', name: 'Teh Botol Sosro 330ml', category: 'Minuman Dingin', price: 5000, stock: 42, minStock: 12, promoType: 'b2g1', promoValue: 0 },
        { id: 7, sku: '899300110209', name: 'Beras Premium Ramos 5kg', category: 'Sembako', price: 74500, stock: 14, minStock: 5, promoType: 'none', promoValue: 0 },
        { id: 8, sku: '899300210210', name: 'Minyak Goreng Bimoli 2L', category: 'Sembako', price: 36900, stock: 9, minStock: 10, promoType: 'none', promoValue: 0 },
        { id: 9, sku: '899400110313', name: 'Sunlight Jeruk Nipis 755ml', category: 'Kebutuhan Rumah Tangga', price: 16500, stock: 20, minStock: 6, promoType: 'discount', promoValue: 10 },
        { id: 10, sku: '899400310315', name: 'Tissue Paseo Smart 250s', category: 'Kebutuhan Rumah Tangga', price: 14500, stock: 0, minStock: 8, promoType: 'none', promoValue: 0 },
        { id: 11, sku: '899500110416', name: 'Lifebuoy Sabun Cair 450ml', category: 'Perawatan Tubuh', price: 24900, stock: 17, minStock: 5, promoType: 'none', promoValue: 0 },
        { id: 12, sku: '899600110518', name: 'Sari Roti Tawar Kupas', category: 'Produk Segar / Roti', price: 16500, stock: 7, minStock: 6, promoType: 'none', promoValue: 0 },
      ]
    };

    const PPOB_SERVICES = {
      ewallet: { title: 'Top-Up E-Wallet', icon: 'wallet', admin: 2500, label: 'No. HP E-Wallet', providers: ['DANA', 'GoPay', 'OVO', 'ShopeePay'] },
      pulsa: { title: 'Pulsa & Data', icon: 'smartphone', admin: 1500, label: 'No. HP Tujuan', providers: ['Telkomsel', 'Indosat', 'XL', 'Tri'] },
      pln: { title: 'Token PLN', icon: 'zap', admin: 3000, label: 'No. Meter PLN', providers: ['PLN Prabayar', 'PLN Pascabayar'] },
      tagihan: { title: 'Bayar Tagihan', icon: 'file-text', admin: 3500, label: 'No. Tagihan', providers: ['PDAM', 'BPJS Kesehatan', 'IndiHome'] },
      tarik: { title: 'Tarik Tunai', icon: 'banknote', admin: 4000, label: 'No. Rekening / Kode', providers: ['Tarik Tunai Bank', 'Setor Tunai'] },
    };

    function formatRp(n) { return 'Rp' + Math.round(n || 0).toLocaleString('id-ID'); }
    function nowShort() { return new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); }
    function refreshIcons() { if (window.lucide) window.lucide.createIcons(); }
    function showToast(msg, type = 'success') {
      const c = document.getElementById('toast-container');
      const col = { success: 'bg-emerald-600', error: 'bg-red-600', info: 'bg-blue-600', warning: 'bg-amber-500 text-slate-950' };
      const el = document.createElement('div');
      el.className = `pointer-events-auto px-4 py-2.5 rounded-xl shadow-lg text-xs font-bold text-white animate-fade-in ${col[type] || col.info}`;
      el.textContent = msg;
      c.appendChild(el);
      setTimeout(() => el.remove(), 2600);
    }
    function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
    function addAudit(type, note) {
      state.auditLogs.unshift({ time: nowShort(), type, note });
      renderAuditLogs();
    }

    function updateOverviewStats() {
      const rev = state.transactions.reduce((s, t) => s + t.grandTotal, 0);
      document.getElementById('overview-revenue').textContent = formatRp(rev);
      document.getElementById('overview-hold-count').textContent = `${state.heldTransactions.length} / 5 Slot Aktif`;
      document.getElementById('overview-cashier').textContent = `Kasir: ${state.shift.cashierName}`;
    }

    function switchView(viewId) {
      state.view = viewId;
      ['overview', 'pos', 'ppob', 'shift', 'inventory'].forEach(v => {
        const el = document.getElementById('view-' + v);
        if (el) el.classList.toggle('hidden', v !== viewId);
      });
      document.querySelectorAll('.nav-btn').forEach(btn => {
        const active = btn.dataset.nav === viewId;
        btn.className = active
          ? 'nav-btn shrink-0 px-4 py-1.5 rounded-lg text-xs font-bold transition-all bg-blue-600 text-white'
          : 'nav-btn shrink-0 px-4 py-1.5 rounded-lg text-xs font-bold transition-all text-slate-300 hover:text-white';
      });
      if (viewId === 'overview') updateOverviewStats();
      if (viewId === 'pos') renderPosCatalog();
      if (viewId === 'ppob') renderPpobView();
      if (viewId === 'shift') renderAuditLogs();
      if (viewId === 'inventory') renderAdminInventory();
      refreshIcons();
    }

    function toggleRole() {
      state.role = state.role === 'Kasir Terminal' ? 'Supervisor' : 'Kasir Terminal';
      document.getElementById('role-badge-btn').textContent = state.role;
      showToast(`Mode aktif: ${state.role}`, 'info');
    }

    // POS Catalog
    function renderCategoryPills() {
      document.getElementById('pos-category-pills').innerHTML = CATEGORIES.map(cat => `
        <button onclick="window.selectCategory('${cat}')" class="px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap border transition-all ${
          state.selectedCategory === cat ? 'bg-blue-600 text-white border-blue-500' : 'bg-[#090D16] text-slate-400 border-slate-700 hover:text-white'
        }">${cat}</button>`).join('');
    }
    function selectCategory(cat) { state.selectedCategory = cat; renderCategoryPills(); renderPosCatalog(); }
    function clearPosSearch() { document.getElementById('pos-search-input').value = ''; renderPosCatalog(); }
    function openQuickScannerHint() {
      const sample = state.products[Math.floor(Math.random() * 5)];
      addToCartByProduct(sample);
    }
    function handleBarcodeEnter(e) {
      if (e.key !== 'Enter') return;
      const q = e.target.value.trim().toLowerCase();
      const match = state.products.find(p => p.sku.toLowerCase() === q || p.name.toLowerCase().includes(q));
      if (match) { addToCartByProduct(match); e.target.value = ''; renderPosCatalog(); }
      else showToast('Produk tidak ditemukan!', 'error');
    }

    function renderPosCatalog() {
      const q = (document.getElementById('pos-search-input')?.value || '').trim().toLowerCase();
      const list = state.products.filter(p => (state.selectedCategory === 'Semua' || p.category === state.selectedCategory) && (!q || p.name.toLowerCase().includes(q) || p.sku.includes(q)));
      document.getElementById('pos-catalog-count').textContent = `${list.length} Produk`;
      document.getElementById('pos-catalog-grid').innerHTML = list.map(p => {
        const out = p.stock <= 0;
        const badge = p.promoType === 'discount' ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-600 text-white">-${p.promoValue}%</span>`
          : p.promoType === 'b2g1' ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-600 text-white">B2G1</span>`
          : p.promoType === 'special' ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-400 text-slate-950">SPESIAL</span>` : '';
        return `
          <div class="bg-[#0F172A] border border-slate-800 hover:border-blue-500/50 rounded-2xl p-3 flex flex-col justify-between ${out ? 'opacity-50' : ''}">
            <div>
              <div class="flex justify-between items-center mb-1"><span class="text-[10px] font-mono text-slate-500">${p.sku}</span>${badge}</div>
              <h4 class="text-xs font-bold text-white leading-snug min-h-[2rem]">${p.name}</h4>
            </div>
            <div class="mt-2 pt-2 border-t border-slate-800">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm font-extrabold text-amber-400 font-mono">${formatRp(p.price)}</span>
                <span class="text-[10px] font-bold ${out ? 'text-red-400' : 'text-emerald-400'}">${out ? 'Habis' : `Stok ${p.stock}`}</span>
              </div>
              <button onclick="window.addToCartById(${p.id})" ${out ? 'disabled' : ''} class="w-full py-1.5 rounded-xl text-xs font-bold ${out ? 'bg-slate-800 text-slate-500' : 'bg-blue-600/20 text-blue-300 hover:bg-blue-600 hover:text-white'} transition-all">+ Tambah</button>
            </div>
          </div>`;
      }).join('');
    }

    // Cart
    function addToCartById(id) { const p = state.products.find(x => x.id === id); if (p) addToCartByProduct(p); }
    function addToCartByProduct(p) {
      if (p.stock <= 0) return showToast('Stok habis!', 'error');
      const ex = state.cart.find(c => c.id === p.id && !c.isSpecial);
      if (ex) {
        if (ex.qty >= p.stock) return showToast(`Stok maksimal ${p.stock}`, 'warning');
        ex.qty++;
      } else {
        state.cart.push({ id: p.id, name: p.name, price: p.price, qty: 1, promoType: p.promoType, promoValue: p.promoValue, isSpecial: false });
      }
      renderCart();
      showToast(`${p.name} ditambahkan`);
    }
    function addTebusMurah(id) {
      const tm = state.tebusMurahItems.find(x => x.id === id);
      if (!tm || state.cart.some(c => c.id === id && c.isSpecial)) return;
      state.cart.push({ id: tm.id, name: tm.name, price: tm.price, qty: 1, isSpecial: true });
      renderCart();
      showToast(`${tm.name} ditambahkan!`);
    }
    function changeCartQty(idx, d) {
      const item = state.cart[idx];
      if (!item) return;
      if (d < 0 && item.qty === 1) {
        const pin = prompt('Masukkan PIN Supervisor untuk void/hapus item (default: 1234):');
        if (pin !== SUPERVISOR_PIN) return showToast('PIN Supervisor salah!', 'error');
        addAudit('Void Item', `Hapus ${item.name} dari keranjang`);
      }
      item.qty += d;
      if (item.qty <= 0) state.cart.splice(idx, 1);
      renderCart();
    }
    function clearCartWithPin() {
      if (!state.cart.length) return;
      const pin = prompt('Kosongkan keranjang butuh PIN Supervisor (default: 1234):');
      if (pin !== SUPERVISOR_PIN) return showToast('PIN Supervisor salah!', 'error');
      addAudit('Void Keranjang', `Mengosongkan ${state.cart.length} jenis item`);
      clearCart();
    }
    function clearCart() {
      state.cart = [];
      state.activeMember = null;
      document.getElementById('member-input-row').classList.remove('hidden');
      document.getElementById('member-active-card').classList.add('hidden');
      document.getElementById('toggle-bag').checked = false;
      document.getElementById('toggle-redeem-points').checked = false;
      renderCart();
    }

    function calcTotals() {
      let sub = 0, disc = 0;
      state.cart.forEach(i => {
        sub += i.price * i.qty;
        if (!i.isSpecial) {
          if (i.promoType === 'discount') disc += Math.round(i.price * i.qty * (i.promoValue / 100));
          else if (i.promoType === 'special') disc += Math.max(0, (i.price - i.promoValue) * i.qty);
          else if (i.promoType === 'b2g1' && i.qty >= 3) disc += Math.floor(i.qty / 3) * i.price;
        }
      });
      const bag = document.getElementById('toggle-bag')?.checked ? 2000 : 0;
      const after = Math.max(0, sub - disc);
      let ptsDisc = 0, ptsUsed = 0;
      if (state.activeMember && document.getElementById('toggle-redeem-points')?.checked) {
        ptsDisc = Math.min(state.activeMember.points * 100, after);
        ptsUsed = Math.ceil(ptsDisc / 100);
      }
      const grandTotal = Math.max(0, after - ptsDisc + bag);
      const ppn = grandTotal - Math.round(grandTotal / 1.11);
      return { sub, disc, bag, ptsDisc, ptsUsed, grandTotal, ppn };
    }

    function renderCart() {
      const box = document.getElementById('pos-cart-items');
      document.getElementById('cart-item-count').textContent = `${state.cart.reduce((s, i) => s + i.qty, 0)} item`;
      box.innerHTML = state.cart.length ? state.cart.map((i, idx) => `
        <div class="bg-[#090D16] border border-slate-800 rounded-xl p-2.5 flex items-center justify-between gap-2">
          <div class="min-w-0 flex-1">
            <p class="text-xs font-bold text-white truncate">${i.name}</p>
            <p class="text-[11px] text-amber-400 font-mono">${formatRp(i.price)}</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="window.changeCartQty(${idx}, -1)" class="w-6 h-6 rounded bg-slate-800 text-white font-bold">-</button>
            <span class="w-5 text-center text-xs font-bold">${i.qty}</span>
            <button onclick="window.changeCartQty(${idx}, 1)" class="w-6 h-6 rounded bg-slate-800 text-white font-bold">+</button>
          </div>
        </div>`).join('') : `<div class="text-center text-xs text-slate-500 py-10">Keranjang masih kosong</div>`;

      const t = calcTotals();
      document.getElementById('cart-subtotal').textContent = formatRp(t.sub);
      document.getElementById('cart-ppn').textContent = formatRp(t.ppn);
      document.getElementById('cart-grand-total').textContent = formatRp(t.grandTotal);
      document.getElementById('cart-discount-row').classList.toggle('hidden', t.disc === 0);
      document.getElementById('cart-discount').textContent = '-' + formatRp(t.disc);
      document.getElementById('cart-points-row').classList.toggle('hidden', t.ptsDisc === 0);
      document.getElementById('cart-points-discount').textContent = '-' + formatRp(t.ptsDisc);

      const tebusSec = document.getElementById('pos-tebus-section');
      const eligible = (t.sub - t.disc) >= state.tebusMinSpend;
      tebusSec.classList.toggle('hidden', !eligible);
      if (eligible) {
        document.getElementById('pos-tebus-list').innerHTML = state.tebusMurahItems.map(tm => `
          <button onclick="window.addTebusMurah(${tm.id})" class="shrink-0 bg-[#090D16] border border-amber-500/40 rounded-xl px-2.5 py-1.5 text-left">
            <p class="text-[10px] font-bold text-white whitespace-nowrap">${tm.name}</p>
            <p class="text-[10px] font-bold text-amber-400">${formatRp(tm.price)}</p>
          </button>`).join('');
      }
      document.getElementById('btn-open-checkout').disabled = !state.cart.length;
      document.getElementById('held-count-badge').textContent = `${state.heldTransactions.length}/5`;
      refreshIcons();
    }

    function lookupMember() {
      const ph = document.getElementById('pos-member-phone').value.trim();
      const m = state.members.find(x => x.phone === ph);
      if (!m) return showToast('Member tidak ditemukan (coba: 081234567890)', 'error');
      state.activeMember = m;
      document.getElementById('member-input-row').classList.add('hidden');
      document.getElementById('member-active-card').classList.remove('hidden');
      document.getElementById('member-name').textContent = m.name;
      document.getElementById('member-level').textContent = m.level;
      document.getElementById('member-points').textContent = m.points;
      renderCart();
      showToast(`Member ${m.name} aktif`);
    }
    function removeMember() {
      state.activeMember = null;
      document.getElementById('member-input-row').classList.remove('hidden');
      document.getElementById('member-active-card').classList.add('hidden');
      renderCart();
    }

    // Hold 5 Slots
    function holdCurrentTransaction() {
      if (!state.cart.length) return showToast('Keranjang kosong!', 'warning');
      if (state.heldTransactions.length >= 5) return showToast('Maksimal 5 slot Hold penuh!', 'error');
      const token = 'H-' + String(Math.floor(100 + Math.random() * 900));
      state.heldTransactions.push({ token, time: nowShort(), cart: JSON.parse(JSON.stringify(state.cart)), member: state.activeMember });
      clearCart();
      updateOverviewStats();
      showToast(`Transaksi disimpan ke Hold (${token})`, 'info');
    }
    function openHeldModal() {
      const c = document.getElementById('held-list-container');
      c.innerHTML = state.heldTransactions.length ? state.heldTransactions.map((h, i) => `
        <div class="bg-[#090D16] border border-slate-800 rounded-xl p-3 flex items-center justify-between">
          <div><p class="text-xs font-bold text-amber-400">Token ${h.token} (${h.time})</p><p class="text-[11px] text-slate-400">${h.cart.length} item</p></div>
          <button onclick="window.resumeHeld(${i})" class="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold">Lanjutkan</button>
        </div>`).join('') : `<p class="text-center text-xs text-slate-500 py-6">Belum ada transaksi di-hold.</p>`;
      document.getElementById('modal-held').classList.remove('hidden');
    }
    function resumeHeld(i) {
      const h = state.heldTransactions.splice(i, 1)[0];
      state.cart = h.cart; state.activeMember = h.member;
      closeModal('modal-held'); renderCart(); updateOverviewStats();
      showToast(`Transaksi ${h.token} dilanjutkan`);
    }

    // Checkout & Receipt
    function openCheckoutModal() {
      const t = calcTotals();
      document.getElementById('checkout-total-display').textContent = formatRp(t.grandTotal);
      document.getElementById('checkout-cash-input').value = t.grandTotal;
      selectPaymentMethod('Tunai');
      updateCheckoutChange();
      document.getElementById('modal-checkout').classList.remove('hidden');
    }
    function selectPaymentMethod(m) {
      state.paymentMethod = m;
      document.querySelectorAll('.pay-method-btn').forEach(b => {
        const s = b.dataset.method === m;
        b.className = s ? 'pay-method-btn px-3 py-2.5 rounded-xl border-2 border-blue-500 bg-blue-600/20 text-blue-300 font-bold text-xs'
          : 'pay-method-btn px-3 py-2.5 rounded-xl border-2 border-slate-700 bg-slate-900 text-slate-300 font-bold text-xs';
      });
      document.getElementById('checkout-cash-section').classList.toggle('hidden', m !== 'Tunai');
    }
    function setQuickCash(v) {
      const t = calcTotals();
      document.getElementById('checkout-cash-input').value = v === 'exact' ? t.grandTotal : v;
      updateCheckoutChange();
    }
    function updateCheckoutChange() {
      const t = calcTotals();
      const paid = Number(document.getElementById('checkout-cash-input').value || 0);
      const diff = paid - t.grandTotal;
      const el = document.getElementById('checkout-change-display');
      el.textContent = diff >= 0 ? formatRp(diff) : `Kurang ${formatRp(Math.abs(diff))}`;
      el.className = diff >= 0 ? 'text-emerald-400 font-mono' : 'text-red-400 font-mono';
    }
    function completeTransaction() {
      const t = calcTotals();
      const paid = state.paymentMethod === 'Tunai' ? Number(document.getElementById('checkout-cash-input').value || 0) : t.grandTotal;
      if (state.paymentMethod === 'Tunai' && paid < t.grandTotal) return showToast('Uang tunai kurang!', 'error');
      const no = 'IDM-' + String(Date.now()).slice(-6);
      state.cart.forEach(i => {
        if (!i.isSpecial) { const p = state.products.find(x => x.id === i.id); if (p) p.stock = Math.max(0, p.stock - i.qty); }
      });
      const trx = { no, time: nowShort(), method: state.paymentMethod, items: JSON.parse(JSON.stringify(state.cart)), grandTotal: t.grandTotal, paid, change: Math.max(0, paid - t.grandTotal) };
      state.transactions.unshift(trx);
      state.lastReceipt = trx;
      addAudit('Transaksi', `${no} selesai (${formatRp(t.grandTotal)} • ${trx.method})`);
      closeModal('modal-checkout'); clearCart(); renderPosCatalog(); updateOverviewStats();
      showReceiptModal(trx);
    }
    function showReceiptModal(trx) {
      document.getElementById('receipt-content').innerHTML = `
        <div class="border-b border-dashed border-slate-400 pb-2 mb-2 text-[10px]">No: ${trx.no} | ${trx.time} | ${state.shift.cashierName}</div>
        <div class="border-b border-dashed border-slate-400 pb-2 mb-2">${trx.items.map(i => `<div class="flex justify-between"><span>${i.qty}x ${i.name}</span><span>${formatRp(i.qty * i.price)}</span></div>`).join('')}</div>
        <div class="flex justify-between font-bold text-xs"><span>TOTAL</span><span>${formatRp(trx.grandTotal)}</span></div>
        <div class="flex justify-between"><span>${trx.method}</span><span>${formatRp(trx.paid)}</span></div>
        <div class="flex justify-between"><span>KEMBALI</span><span>${formatRp(trx.change)}</span></div>
        <p class="text-center text-[10px] pt-3 font-bold">TERIMA KASIH ATAS KUNJUNGAN ANDA</p>`;
      const wa = encodeURIComponent(`*STRUK INDOMART POINT POS*\nNo: ${trx.no}\nTotal: ${formatRp(trx.grandTotal)}\nMetode: ${trx.method}`);
      document.getElementById('receipt-wa-link').href = `https://wa.me/?text=${wa}`;
      document.getElementById('modal-receipt').classList.remove('hidden');
    }
    function downloadReceiptPNG() {
      const trx = state.lastReceipt; if (!trx) return;
      const cv = document.createElement('canvas'); cv.width = 400; cv.height = 360 + trx.items.length * 24;
      const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#000'; ctx.font = 'bold 18px monospace'; ctx.textAlign = 'center';
      ctx.fillText('INDOMART POINT POS', 200, 36);
      ctx.font = '12px monospace'; ctx.textAlign = 'left';
      let y = 72; ctx.fillText(`No: ${trx.no} | ${trx.time}`, 24, y); y += 26;
      trx.items.forEach(i => { ctx.fillText(`${i.qty}x ${i.name.slice(0,22)}`, 24, y); ctx.textAlign = 'right'; ctx.fillText(formatRp(i.qty*i.price), 376, y); ctx.textAlign = 'left'; y += 22; });
      y += 14; ctx.font = 'bold 14px monospace'; ctx.fillText('TOTAL', 24, y); ctx.textAlign = 'right'; ctx.fillText(formatRp(trx.grandTotal), 376, y);
      const a = document.createElement('a'); a.download = `struk-${trx.no}.png`; a.href = cv.toDataURL(); a.click();
      showToast('Struk PNG diunduh');
    }

    // PPOB
    function renderPpobView() {
      document.getElementById('ppob-service-cards').innerHTML = Object.entries(PPOB_SERVICES).map(([k, s]) => `
        <button onclick="window.selectPpobService('${k}')" class="p-3 rounded-2xl border text-left transition-all ${state.ppobActiveType === k ? 'bg-blue-600/20 border-blue-500 text-blue-300' : 'bg-[#090D16] border-slate-800 text-slate-300'}">
          <i data-lucide="${s.icon}" class="w-5 h-5 mb-1.5"></i>
          <div class="text-xs font-bold">${s.title}</div>
          <div class="text-[10px] text-slate-400">Admin ${formatRp(s.admin)}</div>
        </button>`).join('');
      selectPpobService(state.ppobActiveType);
    }
    function selectPpobService(k) {
      state.ppobActiveType = k;
      const s = PPOB_SERVICES[k];
      document.getElementById('ppob-target-label').textContent = s.label;
      document.getElementById('ppob-provider').innerHTML = s.providers.map(p => `<option>${p}</option>`).join('');
      updatePpobPreview(); refreshIcons();
    }
    function setPpobNominal(v) { document.getElementById('ppob-nominal').value = v; updatePpobPreview(); }
    function updatePpobPreview() {
      const s = PPOB_SERVICES[state.ppobActiveType];
      const n = Number(document.getElementById('ppob-nominal').value || 0);
      document.getElementById('ppob-preview-nominal').textContent = formatRp(n);
      document.getElementById('ppob-preview-admin').textContent = formatRp(s.admin);
      document.getElementById('ppob-preview-total').textContent = formatRp(n + s.admin);
    }
    function addPpobToCart() {
      const s = PPOB_SERVICES[state.ppobActiveType];
      const prov = document.getElementById('ppob-provider').value;
      const tgt = document.getElementById('ppob-target').value.trim();
      const n = Number(document.getElementById('ppob-nominal').value || 0);
      if (!tgt || n <= 0) return showToast('Lengkapi nomor tujuan & nominal!', 'error');
      state.cart.push({ id: Date.now(), name: `${prov} (${tgt})`, price: n + s.admin, qty: 1, isSpecial: true });
      switchView('pos'); renderCart(); showToast(`${prov} masuk keranjang`);
    }

    // Shift & Blind Count
    function updateShiftOpen() {
      state.shift.cashierName = document.getElementById('shift-cashier-name').value.trim() || 'Kasir';
      state.shift.period = document.getElementById('shift-period').value;
      state.shift.initialCash = Number(document.getElementById('shift-initial-cash').value || 0);
      addAudit('Shift', `Update shift: ${state.shift.cashierName} (${state.shift.period})`);
      updateOverviewStats(); showToast('Shift aktif disimpan');
    }
    function verifyBlindCount() {
      const actual = Number(document.getElementById('shift-actual-cash').value);
      if (isNaN(actual) || document.getElementById('shift-actual-cash').value === '') return showToast('Masukkan uang fisik terlebih dahulu!', 'warning');
      const sales = state.transactions.filter(t => t.method === 'Tunai').reduce((s, t) => s + t.grandTotal, 0);
      const expected = state.shift.initialCash + sales;
      const diff = actual - expected;
      document.getElementById('blind-count-result').classList.remove('hidden');
      document.getElementById('bc-initial').textContent = formatRp(state.shift.initialCash);
      document.getElementById('bc-sales').textContent = formatRp(sales);
      document.getElementById('bc-expected').textContent = formatRp(expected);
      const dt = document.getElementById('bc-diff-text');
      dt.textContent = diff === 0 ? 'PAS (Rp0)' : (diff > 0 ? `LEBIH ${formatRp(diff)}` : `KURANG ${formatRp(Math.abs(diff))}`);
      dt.className = diff === 0 ? 'text-emerald-400' : (diff > 0 ? 'text-blue-400' : 'text-red-400');
      addAudit('Blind Count', `Fisik ${formatRp(actual)} vs Sistem ${formatRp(expected)} (${dt.textContent})`);
    }
    function renderAuditLogs() {
      document.getElementById('audit-log-tbody').innerHTML = state.auditLogs.map(l => `
        <tr><td class="py-2 px-3 font-mono text-slate-400">${l.time}</td><td class="py-2 px-3 font-bold text-amber-400">${l.type}</td><td class="py-2 px-3 text-slate-200">${l.note}</td></tr>`).join('');
    }

    // Inventory
    function renderAdminInventory() {
      const q = (document.getElementById('admin-inv-search')?.value || '').toLowerCase();
      document.getElementById('admin-inventory-tbody').innerHTML = state.products.filter(p => !q || p.name.toLowerCase().includes(q) || p.sku.includes(q)).map(p => `
        <tr class="hover:bg-slate-800/40">
          <td class="py-2.5 px-3 font-mono text-slate-400">${p.sku}</td>
          <td class="py-2.5 px-3 font-bold text-white">${p.name}</td>
          <td class="py-2.5 px-3 text-slate-400">${p.category}</td>
          <td class="py-2.5 px-3 text-right font-mono text-amber-400">${formatRp(p.price)}</td>
          <td class="py-2.5 px-3 text-center font-bold">${p.stock}</td>
          <td class="py-2.5 px-3 text-center"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${p.stock <= 0 ? 'bg-red-500/20 text-red-400' : (p.stock <= p.minStock ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400')}">${p.stock <= 0 ? 'Habis' : (p.stock <= p.minStock ? 'Menipis' : 'Aman')}</span></td>
          <td class="py-2.5 px-3 text-center"><button onclick="window.quickRestock(${p.id})" class="px-2.5 py-1 rounded-lg bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white font-bold text-[10px]">+10 Stok</button></td>
        </tr>`).join('');
    }
    function quickRestock(id) {
      const p = state.products.find(x => x.id === id); if (!p) return;
      p.stock += 10; addAudit('Restock', `+10 stok ${p.name}`); renderAdminInventory(); showToast(`+10 stok ${p.name}`);
    }
    function openProductModal() { document.getElementById('modal-product').classList.remove('hidden'); }
    function saveProduct() {
      const sku = document.getElementById('prod-sku').value.trim();
      const name = document.getElementById('prod-name').value.trim();
      const category = document.getElementById('prod-category').value;
      const price = Number(document.getElementById('prod-price').value || 0);
      const stock = Number(document.getElementById('prod-stock').value || 0);
      if (!sku || !name || price <= 0) return showToast('Lengkapi data produk!', 'error');
      state.products.push({ id: Date.now(), sku, name, category, price, stock, minStock: 5, promoType: 'none', promoValue: 0 });
      addAudit('Produk Baru', `${name} (${formatRp(price)})`);
      closeModal('modal-product'); renderAdminInventory(); showToast('Produk ditambahkan!');
    }

    Object.assign(window, {
      switchView, toggleRole, selectCategory, clearPosSearch, openQuickScannerHint,
      handleBarcodeEnter, renderPosCatalog, addToCartById, addTebusMurah,
      changeCartQty, clearCartWithPin, lookupMember, removeMember,
      holdCurrentTransaction, openHeldModal, resumeHeld, openCheckoutModal,
      selectPaymentMethod, setQuickCash, updateCheckoutChange, completeTransaction,
      downloadReceiptPNG, closeModal, selectPpobService, setPpobNominal,
      updatePpobPreview, addPpobToCart, updateShiftOpen, verifyBlindCount,
      renderAdminInventory, quickRestock, openProductModal, saveProduct
    });

    window.addEventListener('DOMContentLoaded', () => {
      renderCategoryPills();
      renderPosCatalog();
      renderCart();
      renderPpobView();
      renderAuditLogs();
      updateOverviewStats();
      refreshIcons();
    });
  </script>
</body>
</html>" → Upgrade ke Dark Theme Premium Enterprise (#090D16); Perhalus Kartu Rounded-2xl / Border Glassmorphism; Sempurnakan Sistem Tab & Fungsi Handler global POS IndoMart
2. **[01.00]** "HAPUS total halaman hero/landing page ("Solusi Kasir Cepat Berbasis Offline-First" dan kartu "Terminal Shift A-01"). Saya TIDAK mau ada landing page.

Ganti seluruh isi `customHtml` dari awal `<!DOCTYPE html>` sampai `</html>` agar **langsung terbuka ke aplikasi IndoMart Point POS** (bukan landing page) dengan aturan wajib berikut:

1. **Header Sticky (Biru `#0052A5`, garis bawah Kuning `#FACC15`):**
   - Kiri: Logo kotak putih `IM`, judul `IndoMart Point POS`, badge merah `Live`, info `Shift Pagi • Kasir: Rina Wulandari`.
   - Kanan: Jam WIB real-time, `Cabang Surabaya Gubeng #042`, dan **Role Switcher** (`Kasir` / `Supervisor`).
   - Baris bawah header: Tab navigasi sesuai role aktif.
2. **Pemisahan Halaman (Tanpa Hero):**
   - Default saat dibuka langsung tampil **Halaman Kasir** → tab **`Kasir POS & Katalog`** (split-screen: kiri katalog 19 produk + scan barcode + filter kategori, kanan keranjang belanja + Member PoinKu + Hold/Resume + Tebus Murah + Bayar Sekarang).
   - Tab Kasir lainnya: **`Layanan PPOB & Keuangan`** dan **`Shift & Tutup Laci`**.
   - Saat klik **`Supervisor`** di header, semua section Kasir disembunyikan (`hidden`) dan langsung tampil tab **`Dashboard Toko`**, **`Katalog & Inventaris Stok`**, **`Promo & Tebus Murah`**, dan **`Riwayat & Laporan Keuangan`**.
3. **Wajib Bebas Error JS (Supaya Semua Tombol Bisa Diklik):**
   - Jangan gunakan `printWindow.document.write(...)`. Gunakan `window.print()` dengan CSS `@media print`.
   - Jangan gunakan backtick atau tag `</script>` di dalam string JavaScript.
   - Daftarkan semua fungsi klik ke `window.*` (`window.switchRole`, `window.switchTab`, `window.selectCategory`, `window.addToCartById`, `window.changeCartQty`, `window.openCheckoutModal`, `window.completeTransaction`, dll.).
   - Jalankan inisialisasi di `window.addEventListener('DOMContentLoaded', ...)`." → Hapus total hero/landing page, langsung buka IndoMart Point POS, Header Sticky Biru (#0052A5) dengan garis bawah Kuning (#FACC15), pemisahan halaman Kasir & Supervisor, dan perbaikan tombol interaktif
3. **[00.58]** "Tolong perbarui struktur `customHtml` website **IndoMart Point POS** agar **halaman Kasir dan halaman Supervisor benar-benar terpisah** namun tetap berbagi data state yang sama (katalog 19 produk, stok, transaksi, mutasi, promo, member PoinKu, dan shift) dengan desain persis seperti `indomart_point_pos_final_2.html` (Light Mode: Biru `#0052A5`, Biru Gelap `#003E7E`, Kuning `#FACC15`, Merah `#DC2626`, latar `#F1F5F9`, font `Plus Jakarta Sans` & `JetBrains Mono`).

### 1. Pemisahan Halaman Kasir & Supervisor:
- Sediakan **Role Switcher** (`Kasir` / `Supervisor`) di pojok kanan atas header (plus sinkronisasi URL query/hash seperti `#kasir` dan `#supervisor` sehingga pengguna bisa langsung membuka halaman masing-masing secara terpisah).
- **Saat di Halaman Kasir (`#kasir`):**
  - Sembunyikan seluruh section Supervisor dari DOM tampilan aktif.
  - Tampilkan hanya navigasi tab milik Kasir:
    1. **Kasir POS & Katalog** (split-screen 7/8 kolom katalog + 5/4 kolom keranjang, scan barcode `Enter` + tombol `Coba Barcode`, filter kategori, 19 produk minimarket lengkap dengan promo `Beli 2 Gratis 1`, `Diskon %`, `Harga Spesial`, *Member PoinKu* + *Tukar Poin*, *Hold / Resume*, *Tebus Murah* otomatis `>= Rp50.000`, kantong belanja `+Rp2.000`, DPP & PPN 11%, modal pembayaran Tunai/QRIS/Debit/E-Wallet, serta struk vertikal dengan **Cetak Struk `@media print`**, **Unduh PNG**, dan **Kirim ke WhatsApp**).
    2. **Layanan PPOB & Keuangan** (Top-Up E-Wallet, Pulsa & Data, Token PLN, Bayar Tagihan, Tarik/Setor Tunai dengan tombol cepat nominal & tambah ke keranjang).
    3. **Shift & Tutup Laci** (Buka Shift & Modal Awal `Rp500.000`, Tutup Shift & rekonsiliasi uang fisik vs saldo sistem + rekap QRIS/Debit/E-Wallet).
- **Saat di Halaman Supervisor (`#supervisor`):**
  - Sembunyikan seluruh section Kasir dari DOM tampilan aktif.
  - Tampilkan hanya navigasi tab milik Supervisor:
    1. **Dashboard Toko** (4 KPI cards: Omzet Hari Ini, Total Transaksi, Rata-rata per Struk, Peringatan Stok Menipis; grafik batang Penjualan per Kategori; daftar Produk Paling Laris).
    2. **Katalog & Inventaris Stok** (tabel master produk SKU/Nama/Kategori/Hrg Beli/Hrg Jual/Margin/Stok/Status, modal Tambah/Edit Produk, modal Restock/Opname, dan tabel Riwayat Mutasi Inventaris).
    3. **Promo & Tebus Murah** (ubah minimal belanja Tebus Murah & atur promo per produk).
    4. **Riwayat & Laporan Keuangan** (Total Penjualan Kotor, Total HPP, Laba Kotor Harian, filter pencarian/metode, dan tombol **Lihat Struk**).

### 2. Keamanan & Stabilitas Kode (Wajib):
- Jangan pernah menulis `printWindow.document.write(...)` yang berisi tag `</script>` atau `</html>`. Gunakan `window.print()` dengan CSS `@media print` khusus `#printable-receipt` (lebar `80mm`).
- Ekspos seluruh fungsi event handler ke `window.*` (`window.switchRole`, `window.switchTab`, `window.addToCartById`, `window.completeTransaction`, dll.) dan jalankan inisialisasi di `DOMContentLoaded`." → Pemisahan halaman Kasir dan Supervisor via Role Switcher, URL hash router (#kasir dan #supervisor), serta sinkronisasi state global tanpa merusak fitur POS, PPOB, PoinKu, dan cetak struk.
4. **[00.55]** "Tolong perbaiki total `customHtml` website **IndoMart Point POS** ini agar **tampilan dan seluruh fiturnya sama persis dengan versi terang (Light Mode) khas minimarket modern** dan **semua tombol 100% bisa diklik tanpa ada kode JavaScript yang bocor ke tampilan**.

### 1. Perbaikan Bug Kritis (WAJIB):
- **Hapus seluruh penggunaan `printWindow.document.write(...)`** yang berisi tag `</script>` atau `</html>` karena itu menyebabkan kode JavaScript terpotong/bocor sebagai teks di bawah footer dan membuat semua tombol tidak berfungsi.
- Ganti fitur cetak struk menggunakan **`window.print()`** dengan CSS **`@media print`** khusus `#printable-receipt` (lebar `80mm`).
- Pastikan seluruh fungsi interaktif diekspos ke `window.*` (misalnya `window.switchRole`, `window.switchTab`, `window.addToCartById`, `window.changeCartQty`, `window.completeTransaction`, dll.) dan diinisialisasi di dalam `DOMContentLoaded`.

### 2. Tema & Desain (Light Mode Khas Minimarket):
- Gunakan **Tailwind CSS CDN**, **Lucide Icons CDN**, dan Google Fonts **`Plus Jakarta Sans`** (UI) + **`JetBrains Mono`** (struk).
- Palet warna: Biru Utama **`#0052A5`**, Biru Gelap **`#003E7E`**, Kuning Aksen **`#FACC15`**, Merah Diskon **`#DC2626`**, latar belakang **`#F1F5F9`**, kartu putih **`#FFFFFF`**.
- **Header Sticky:** Logo `IM` + `IndoMart Point POS` + badge `Live`, info shift & kasir (`Shift Pagi • Kasir: Rina Wulandari`), jam real-time WIB, nama cabang (`Cabang Surabaya Gubeng #042`), dan **Role Switcher** (`Kasir` / `Supervisor`).

### 3. Fitur Lengkap Dual Role:
**A. Role Kasir:**
1. **Tab Kasir POS & Katalog:**
   - Layout split-screen (kiri 7/8 kolom katalog, kanan 5/4 kolom keranjang).
   - Input scan barcode / pencarian produk (`Enter` untuk langsung tambah) + tombol **`Coba Barcode`** + filter kategori (`Semua`, `Makanan & Snack`, `Minuman Dingin`, `Sembako`, `Kebutuhan Rumah Tangga`, `Perawatan Tubuh`, `Produk Segar / Roti`).
   - Minimal **19 produk minimarket Indonesia** (Indomie Goreng, Chitato, Oreo, SilverQueen, Aqua, Teh Botol, Ultra Milk, Kopi Kenangan, Beras Ramos 5kg, Minyak Bimoli 2L, Gulaku, Telur, Sunlight, Rinso, Tissue Paseo stok 0, Lifebuoy, Pepsodent, Sari Roti Tawar, Sari Roti Sobek) lengkap dengan badge promo **Beli 2 Gratis 1**, **Diskon %**, dan **Harga Spesial**.
   - **Keranjang Belanja:** tombol **Hold** / **Daftar Hold (Resume)**, hapus item, kosongkan keranjang, **Member PoinKu** (contoh HP `081234567890` - Budi Santoso Gold 450 poin, opsi *Tukar Poin*), **Tebus Murah otomatis terbuka** saat belanja `>= Rp50.000`, opsi kantong belanja `+Rp2.000`, serta rincian DPP & PPN 11%.
   - **Modal Pembayaran:** pilihan `Tunai`, `QRIS`, `Debit/Kredit`, `E-Wallet`, tombol cepat uang pas/10rb/20rb/50rb/100rb, hitung kembalian otomatis.
   - **Modal Struk Vertikal:** **Cetak Struk** (`@media print`), **Unduh PNG** (pakai Canvas API), dan **Kirim ke WhatsApp** (`target="_blank"`).
2. **Tab Layanan PPOB & Keuangan:**
   - Pilihan `Top-Up E-Wallet` (admin Rp2.500), `Pulsa & Paket Data` (Rp1.500), `Token Listrik PLN` (Rp3.000), `Bayar Tagihan` (Rp3.500), dan `Tarik / Setor Tunai` (Rp4.000) dengan tombol cepat nominal dan tombol **Masukkan ke Keranjang Kasir**.
3. **Tab Shift & Tutup Laci:**
   - Form Buka Shift & Modal Awal (`Rp500.000`) + kalkulasi otomatis Tutup Shift (Modal Awal + Penjualan Tunai - Tarik Tunai), rekap Non-Tunai (QRIS/Debit/E-Wallet), serta input uang fisik untuk cek status selisih (`PAS`, `LEBIH`, atau `KURANG`).

**B. Role Supervisor:**
1. **Tab Dashboard Toko:** 4 KPI cards (`Omzet Hari Ini`, `Total Transaksi`, `Rata-rata per Struk`, `Peringatan Stok Menipis`), grafik batang `Penjualan per Kategori`, dan daftar `Produk Paling Laris`.
2. **Tab Katalog & Inventaris Stok:** Tabel master produk lengkap (SKU, Nama, Kategori, Hrg Beli, Hrg Jual, Margin, Stok, Status `Aman/Menipis/Habis`), modal **Tambah/Edit Produk**, modal **Restock / Opname**, dan tabel **Riwayat Mutasi Inventaris**.
3. **Tab Promo & Tebus Murah:** Ubah minimal belanja Tebus Murah dan atur promo per produk (`Normal`, `Diskon %`, `Harga Spesial`, `Beli 2 Gratis 1`).
4. **Tab Riwayat & Laporan Keuangan:** Ringkasan `Total Penjualan Kotor`, `Total HPP`, `Laba Kotor Harian`, filter pencarian/metode pembayaran, dan tombol **Lihat Struk** untuk cetak ulang." → Ubah tema total ke Light Mode khas minimarket modern (latar #F1F5F9, kartu #FFFFFF, teks gelap tajam); Ganti mekanisme cetak/struk murni menggunakan CSS @media print dan window.print() tanpa printWindow.document.write; Pastikan 100% tombol interaktif aman, terhubung ke window.*, dan siap iframe
5. **[00.52]** "Fokus Revisi (Integrasi UI/UX Full-Featured POS & PostgreSQL Sync):
- TERAPKAN seluruh UI, layout, dan fitur POS dari file indomart_point_pos_dark_full.html ke dalam website aktif.
- Gunakan palet dark ocean #090D16, aksen biru #0052A5 dan kuning #FACC15, tipografi Plus Jakarta Sans & JetBrains Mono, serta…
- UI/UX: Menyesuaikan layout grid kasir 12 kolom dengan panel katalog 7 kolom dan keranjang 5 kolom, menggunakan palet…
- Frontend: Mengimplementasikan fitur barcode scanner interaktif, manajemen kategori, keranjang belanja real-time, hold…
- Backend: Mendaftarkan endpoint PostgreSQL POST /api/sites untuk konfigurasi kasir, public.business_orders untuk…
- Lampiran referensi: indomart_point_pos_dark_full.html (113 KB)" → Integrasi UI/UX POS enterprise gelap penuh, manajemen katalog, keranjang real-time, hold transaksi 5 slot, audit stok opname, rekonsiliasi blind count, dan sinkronisasi PostgreSQL /api/sites & public.business_orders.

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** Gemini AI (`gemini-3.5-flash-lite`) • Visual Tone: **dark bold**
- **Spesifikasi Backend Website (`backendSpec`):**
  - **Entity Type:** `order`
  - **Prefix Kode Transaksi:** `ORD-`
  - **API Endpoint Transaksi:** `https://terastech-api.vercel.app/api/orders`
  - **Field Form Dinamis:** Nomor WhatsApp (`customerphone`, `text`, wajib), Paket / Modul POS (`item`, `select`, wajib), Nomor Shift / Terminal (`shiftid`, `text`, wajib)
- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: `output: 'export'`, `basePath: '/ai-landing-generator'`).
- **Backend REST API:** `NEXT_PUBLIC_API_URL` (lokal `http://localhost:4000` atau production Vercel) terhubung ke PostgreSQL (`terastech_db`).
- **Endpoint Aktif:**
  - `GET/POST /api/sites`, `GET /api/sites/:slug`, `DELETE /api/sites/:slug` → tabel `public.sites`
  - `POST /api/orders` & `GET /api/orders/:slug` → tabel `public.business_orders`
  - `POST /api/payment-proofs` → tabel `public.payment_proofs`
  - `POST /api/history` & `GET /api/history/:slug` → tabel `public.prompt_history`
  - `POST /api/docs/agents` & `POST /api/docs/prd` → penulisan otomatis langsung ke file `AGENTS.md` & `PRD.md` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
