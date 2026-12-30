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
| **Total Revisi Final** | 6 revisi |
| **Terakhir Disinkronkan** | 31 Desember 2026 pukul 01.07.02 |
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

1. **[01.06]** "<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>IndoMart Point POS — Sistem Kasir & Manajemen Minimarket</title>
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
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            idm: {
              blue: '#0052A5',
              blueDark: '#003E7E',
              blueLight: '#1D4ED8',
              yellow: '#FACC15',
              yellowDark: '#EAB308',
              red: '#DC2626',
              redDark: '#B91C1C',
            }
          }
        }
      }
    };
  </script>

  <style>
    body {
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: #F1F5F9;
      color: #0F172A;
    }
    .font-receipt {
      font-family: 'JetBrains Mono', monospace;
    }
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: #F1F5F9;
    }
    ::-webkit-scrollbar-thumb {
      background: #CBD5E1;
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #94A3B8;
    }
    .receipt-paper {
      background: #FFFFFF;
      box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.12), 0 8px 10px -6px rgba(15, 23, 42, 0.08);
    }
    @media print {
      body * {
        visibility: hidden;
      }
      #printable-receipt, #printable-receipt * {
        visibility: visible;
      }
      #printable-receipt {
        position: fixed;
        left: 0;
        top: 0;
        width: 80mm;
        margin: 0;
        padding: 12px;
        box-shadow: none !important;
        background: #fff !important;
      }
      .no-print {
        display: none !important;
      }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fadeIn 0.2s ease-out forwards;
    }
  </style>
</head>
<body class="min-h-screen flex flex-col">

  <!-- ==================== STICKY HEADER / NAVBAR ==================== -->
  <header class="sticky top-0 z-40 bg-idm-blue text-white shadow-lg border-b-4 border-idm-yellow no-print">
    <div class="max-w-[1600px] mx-auto px-3 sm:px-5">
      <div class="flex flex-wrap items-center justify-between gap-2 py-2.5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-inner shrink-0 border-2 border-idm-yellow">
            <span class="font-extrabold text-idm-blue text-lg tracking-tighter">IM</span>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h1 class="font-extrabold text-base sm:text-lg leading-none tracking-tight">IndoMart <span class="text-idm-yellow">Point POS</span></h1>
              <span class="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-idm-red text-white">Live</span>
            </div>
            <p class="text-[11px] text-blue-100 mt-0.5 flex items-center gap-1.5">
              <span id="header-shift-dot" class="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
              <span id="header-shift-info">Shift Pagi • Kasir: Rina Wulandari</span>
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2 sm:gap-3">
          <div class="hidden md:flex flex-col items-end mr-1 leading-tight">
            <span id="header-clock" class="text-xs font-mono font-bold text-idm-yellow">20:23:00 WIB</span>
            <span id="header-date" class="text-[10px] text-blue-100">Cabang Surabaya Gubeng #042</span>
          </div>

          <div class="flex items-center bg-idm-blueDark/80 p-1 rounded-xl border border-blue-400/30 shadow-inner">
            <button
              id="btn-role-cashier"
              onclick="window.switchRole('cashier')"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all bg-idm-yellow text-slate-900 shadow-sm"
            >
              <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i>
              <span>Kasir</span>
            </button>
            <button
              id="btn-role-admin"
              onclick="window.switchRole('admin')"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all text-blue-100 hover:text-white"
            >
              <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
              <span>Supervisor</span>
            </button>
          </div>
        </div>
      </div>

      <nav id="main-nav" class="flex items-center gap-1 overflow-x-auto pb-0 -mb-[4px] pt-1"></nav>
    </div>
  </header>

  <div id="toast-container" class="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4 sm:px-0"></div>

  <main class="flex-1 max-w-[1600px] w-full mx-auto p-3 sm:p-5 no-print">

    <!-- ROLE 1 - TAB 1: KASIR POS & KATALOG -->
    <section id="view-pos" class="animate-fade-in">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">

        <div class="lg:col-span-7 xl:col-span-8 flex flex-col gap-3">
          <div class="bg-white rounded-2xl p-3 sm:p-4 shadow-sm border border-slate-200/80">
            <div class="flex flex-col sm:flex-row gap-2.5">
              <div class="relative flex-1">
                <i data-lucide="scan-barcode" class="w-5 h-5 text-idm-blue absolute left-3.5 top-1/2 -translate-y-1/2"></i>
                <input
                  id="pos-search-input"
                  type="text"
                  placeholder="Scan Barcode / ketik SKU atau nama barang lalu tekan Enter..."
                  class="w-full pl-11 pr-10 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-idm-blue focus:bg-white focus:outline-none text-sm font-medium transition-all"
                  onkeydown="window.handleBarcodeEnter(event)"
                  oninput="window.renderPosCatalog()"
                />
                <button onclick="window.clearPosSearch()" title="Bersihkan pencarian" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  <i data-lucide="x" class="w-4 h-4"></i>
                </button>
              </div>
              <button
                onclick="window.openQuickScannerHint()"
                class="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-idm-blue/10 text-idm-blue hover:bg-idm-blue hover:text-white font-bold text-xs transition-all shrink-0 border border-idm-blue/20"
              >
                <i data-lucide="zap" class="w-4 h-4"></i>
                <span>Coba Barcode</span>
              </button>
            </div>
            <div id="pos-category-pills" class="flex items-center gap-1.5 overflow-x-auto pt-3 pb-1"></div>
          </div>

          <div id="pos-promo-banner" class="hidden bg-gradient-to-r from-idm-yellow/30 via-amber-100 to-yellow-50 border border-idm-yellowDark/50 rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2 text-slate-800 font-semibold">
              <span class="px-2 py-0.5 rounded-md bg-idm-red text-white font-extrabold text-[10px] uppercase">Tebus Murah</span>
              <span id="pos-tebus-banner-text">Belanja minimal Rp50.000 berhak tebus murah produk pilihan!</span>
            </div>
            <span id="pos-catalog-count" class="text-[11px] font-bold text-slate-600 shrink-0">0 Produk</span>
          </div>

          <div id="pos-catalog-grid" class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3"></div>
        </div>

        <div class="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-[116px] flex flex-col gap-3">
          <div class="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden flex flex-col max-h-[calc(100vh-136px)]">

            <div class="bg-slate-900 text-white px-4 py-3 flex items-center justify-between shrink-0">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-lg bg-idm-yellow text-slate-900 flex items-center justify-center font-extrabold text-xs">
                  <i data-lucide="shopping-bag" class="w-4 h-4"></i>
                </div>
                <div>
                  <h2 class="text-sm font-bold leading-tight">Keranjang Belanja</h2>
                  <p id="cart-item-count" class="text-[10px] text-slate-300">0 item</p>
                </div>
              </div>
              <div class="flex items-center gap-1.5">
                <button onclick="window.holdCurrentTransaction()" title="Tahan Transaksi Sementara (Hold)" class="px-2.5 py-1.5 rounded-lg bg-amber-500/20 text-idm-yellow hover:bg-amber-500 hover:text-slate-900 text-[11px] font-bold flex items-center gap-1 transition-all border border-amber-400/30">
                  <i data-lucide="pause-circle" class="w-3.5 h-3.5"></i>
                  <span>Hold</span>
                </button>
                <button onclick="window.openHeldModal()" title="Daftar Transaksi Tertahan" class="relative px-2.5 py-1.5 rounded-lg bg-slate-700 text-white hover:bg-slate-600 text-[11px] font-bold flex items-center gap-1 transition-all">
                  <i data-lucide="clock" class="w-3.5 h-3.5"></i>
                  <span id="held-count-badge" class="hidden px-1.5 rounded-full bg-idm-red text-white text-[9px]">0</span>
                </button>
                <button onclick="window.clearCart()" title="Kosongkan Keranjang" class="p-1.5 rounded-lg bg-red-500/20 text-red-300 hover:bg-idm-red hover:text-white transition-all">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>

            <div class="px-3.5 py-2.5 bg-blue-50/70 border-b border-blue-100 shrink-0">
              <div id="member-input-row" class="flex items-center gap-2">
                <div class="relative flex-1">
                  <i data-lucide="user-check" class="w-3.5 h-3.5 text-idm-blue absolute left-2.5 top-1/2 -translate-y-1/2"></i>
                  <input id="pos-member-phone" type="text" placeholder="No. HP Member (cth: 081234567890)" class="w-full pl-8 pr-2 py-1.5 rounded-lg bg-white border border-blue-200 text-xs font-medium focus:outline-none focus:border-idm-blue" onkeydown="if(event.key==='Enter') window.lookupMember()" />
                </div>
                <button onclick="window.lookupMember()" class="px-3 py-1.5 rounded-lg bg-idm-blue text-white text-xs font-bold hover:bg-idm-blueDark transition-all shrink-0">Cek Member</button>
              </div>
              <div id="member-active-card" class="hidden flex items-center justify-between gap-2 bg-white rounded-xl p-2 border border-blue-200 shadow-sm">
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5">
                    <span id="member-name" class="text-xs font-extrabold text-slate-900 truncate">Budi Santoso</span>
                    <span id="member-level" class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-idm-yellow text-slate-900">Gold</span>
                  </div>
                  <p class="text-[10px] text-slate-500">Sisa Poin: <strong id="member-points" class="text-idm-blue">450</strong> poin (1 poin = Rp100)</p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <label class="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200 cursor-pointer">
                    <input type="checkbox" id="toggle-redeem-points" onchange="window.renderCart()" class="rounded text-emerald-600" />
                    <span>Tukar Poin</span>
                  </label>
                  <button onclick="window.removeMember()" class="p-1 text-slate-400 hover:text-idm-red" title="Lepas Member"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
                </div>
              </div>
            </div>

            <div id="pos-cart-items" class="flex-1 overflow-y-auto p-3 space-y-2 min-h-[160px]"></div>

            <div id="pos-tebus-section" class="hidden px-3 py-2 bg-amber-50 border-t border-amber-200 shrink-0">
              <div class="flex items-center justify-between mb-1.5">
                <span class="text-[11px] font-extrabold text-amber-900 flex items-center gap-1">
                  <i data-lucide="sparkles" class="w-3.5 h-3.5 text-idm-red"></i>
                  TEBUS MURAH TERBUKA!
                </span>
                <span class="text-[10px] font-semibold text-amber-700">Klik untuk tambah</span>
              </div>
              <div id="pos-tebus-list" class="flex gap-2 overflow-x-auto pb-1"></div>
            </div>

            <div class="p-3.5 bg-slate-50 border-t border-slate-200 shrink-0 space-y-2">
              <label class="flex items-center justify-between text-xs bg-white px-3 py-2 rounded-xl border border-slate-200 cursor-pointer hover:border-idm-blue/40 transition-all">
                <span class="flex items-center gap-2 font-semibold text-slate-700">
                  <input type="checkbox" id="toggle-bag" onchange="window.renderCart()" class="w-4 h-4 rounded accent-idm-blue" />
                  <span>Kantong Belanja Ramah Lingkungan</span>
                </span>
                <span class="font-bold text-slate-900">+Rp2.000</span>
              </label>

              <div class="space-y-1 text-xs text-slate-600 px-1">
                <div class="flex justify-between"><span>Subtotal Normal</span><span id="cart-subtotal" class="font-semibold text-slate-800">Rp0</span></div>
                <div id="cart-discount-row" class="hidden flex justify-between text-idm-red font-semibold"><span>Hemat Promo / Diskon</span><span id="cart-discount">-Rp0</span></div>
                <div id="cart-points-row" class="hidden flex justify-between text-emerald-600 font-semibold"><span>Potongan Tukar Poin</span><span id="cart-points-discount">-Rp0</span></div>
                <div class="flex justify-between text-[11px] text-slate-400"><span>Termasuk PPN 11% (DPP)</span><span id="cart-ppn">Rp0</span></div>
                <div class="flex justify-between items-baseline pt-2 border-t border-slate-200">
                  <span class="text-sm font-extrabold text-slate-900">TOTAL BAYAR</span>
                  <span id="cart-grand-total" class="text-xl font-extrabold text-idm-blue">Rp0</span>
                </div>
              </div>

              <button id="btn-open-checkout" onclick="window.openCheckoutModal()" disabled class="w-full py-3 rounded-xl bg-idm-blue hover:bg-idm-blueDark disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm shadow-lg shadow-blue-900/15 flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                <i data-lucide="credit-card" class="w-4 h-4"></i>
                <span>BAYAR SEKARANG</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROLE 1 - TAB 2: LAYANAN PPOB & KEUANGAN -->
    <section id="view-ppob" class="hidden animate-fade-in">
      <div class="max-w-5xl mx-auto">
        <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 mb-4">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">Layanan PPOB, E-Wallet & Keuangan</h2>
              <p class="text-xs text-slate-500 mt-0.5">Layani Top-Up digital, token PLN, tagihan bulanan, serta tarik/setor tunai dengan biaya admin otomatis.</p>
            </div>
            <span class="px-3 py-1 rounded-full bg-blue-50 text-idm-blue text-xs font-bold border border-blue-100">Transaksi Non-Retail</span>
          </div>

          <div id="ppob-service-cards" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-5"></div>

          <div class="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200">
            <h3 id="ppob-form-title" class="text-sm font-extrabold text-slate-900 mb-3 flex items-center gap-2">
              <i data-lucide="smartphone" class="w-4 h-4 text-idm-blue"></i>
              <span>Top-Up E-Wallet</span>
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Provider / Produk</label>
                <select id="ppob-provider" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm font-medium focus:outline-none focus:border-idm-blue"></select>
              </div>
              <div>
                <label id="ppob-target-label" class="block text-xs font-bold text-slate-700 mb-1">Nomor HP / ID Pelanggan</label>
                <input id="ppob-target" type="text" placeholder="Contoh: 081234567890" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm font-medium focus:outline-none focus:border-idm-blue" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Nominal (Rp)</label>
                <input id="ppob-nominal" type="number" min="10000" step="5000" value="50000" oninput="window.updatePpobPreview()" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm font-bold focus:outline-none focus:border-idm-blue" />
                <div class="flex flex-wrap gap-1.5 mt-2">
                  <button type="button" onclick="window.setPpobNominal(20000)" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-idm-blue text-[11px] font-bold">20rb</button>
                  <button type="button" onclick="window.setPpobNominal(50000)" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-idm-blue text-[11px] font-bold">50rb</button>
                  <button type="button" onclick="window.setPpobNominal(100000)" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-idm-blue text-[11px] font-bold">100rb</button>
                  <button type="button" onclick="window.setPpobNominal(200000)" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-idm-blue text-[11px] font-bold">200rb</button>
                  <button type="button" onclick="window.setPpobNominal(500000)" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-idm-blue text-[11px] font-bold">500rb</button>
                </div>
              </div>
              <div class="bg-white rounded-xl p-3.5 border border-slate-200 flex flex-col justify-between">
                <div class="space-y-1 text-xs">
                  <div class="flex justify-between text-slate-600"><span>Nominal Transaksi</span><span id="ppob-preview-nominal" class="font-bold text-slate-900">Rp50.000</span></div>
                  <div class="flex justify-between text-slate-600"><span>Biaya Admin Kasir</span><span id="ppob-preview-admin" class="font-bold text-idm-red">Rp2.500</span></div>
                  <div class="flex justify-between pt-2 border-t border-slate-200 text-sm font-extrabold text-idm-blue"><span>Total Tagih Pelanggan</span><span id="ppob-preview-total">Rp52.500</span></div>
                </div>
                <button onclick="window.addPpobToCart()" class="mt-3 w-full py-2.5 rounded-xl bg-idm-blue hover:bg-idm-blueDark text-white font-bold text-xs flex items-center justify-center gap-2 transition-all">
                  <i data-lucide="plus-circle" class="w-4 h-4"></i>
                  <span>Masukkan ke Keranjang Kasir</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROLE 1 - TAB 3: SHIFT & TUTUP LACI -->
    <section id="view-shift" class="hidden animate-fade-in">
      <div class="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div class="flex items-center gap-2.5 mb-4">
            <div class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center"><i data-lucide="log-in" class="w-5 h-5"></i></div>
            <div>
              <h2 class="text-base font-extrabold text-slate-900">Buka Shift & Modal Awal</h2>
              <p class="text-xs text-slate-500">Catat nama kasir dan modal kembalian di laci.</p>
            </div>
          </div>
          <div class="space-y-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Nama Kasir Bertugas</label>
              <input id="shift-cashier-name" type="text" value="Rina Wulandari" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-idm-blue" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Periode Shift</label>
              <select id="shift-period" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-idm-blue">
                <option value="Shift Pagi">Shift Pagi (07:00 - 15:00)</option>
                <option value="Shift Siang">Shift Siang (15:00 - 23:00)</option>
                <option value="Shift Malam">Shift Malam (23:00 - 07:00)</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Modal Awal Laci (Rp)</label>
              <input id="shift-initial-cash" type="number" min="0" step="10000" value="500000" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:border-idm-blue" />
            </div>
            <button onclick="window.updateShiftOpen()" class="w-full py-2.5 rounded-xl bg-idm-blue hover:bg-idm-blueDark text-white font-bold text-sm transition-all">Simpan / Mulai Shift Aktif</button>
          </div>
        </div>

        <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div class="flex items-center gap-2.5 mb-4">
            <div class="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center"><i data-lucide="calculator" class="w-5 h-5"></i></div>
            <div>
              <h2 class="text-base font-extrabold text-slate-900">Tutup Shift & Selisih Laci</h2>
              <p class="text-xs text-slate-500">Bandingkan kas sistem dengan uang fisik di laci.</p>
            </div>
          </div>

          <div class="space-y-2 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200 mb-4">
            <div class="flex justify-between"><span class="text-slate-600">Modal Awal Laci</span><span id="shift-summary-initial" class="font-bold text-slate-900">Rp500.000</span></div>
            <div class="flex justify-between"><span class="text-slate-600">Penjualan Tunai (+)</span><span id="shift-summary-cash-sales" class="font-bold text-emerald-700">Rp0</span></div>
            <div class="flex justify-between"><span class="text-slate-600">Tarik Tunai Pelanggan (-)</span><span id="shift-summary-cash-out" class="font-bold text-idm-red">-Rp0</span></div>
            <div class="flex justify-between pt-2 border-t border-slate-200 text-sm font-extrabold"><span>Uang Tunai Seharusnya</span><span id="shift-summary-expected" class="text-idm-blue">Rp500.000</span></div>
            <div class="pt-2 border-t border-slate-200 space-y-1 text-[11px]">
              <div class="flex justify-between text-slate-500"><span>Non-Tunai (QRIS)</span><span id="shift-summary-qris" class="font-semibold">Rp0</span></div>
              <div class="flex justify-between text-slate-500"><span>Non-Tunai (Debit / Kredit)</span><span id="shift-summary-debit" class="font-semibold">Rp0</span></div>
              <div class="flex justify-between text-slate-500"><span>Non-Tunai (E-Wallet)</span><span id="shift-summary-ewallet" class="font-semibold">Rp0</span></div>
            </div>
          </div>

          <div class="space-y-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Input Uang Fisik di Laci (Rp)</label>
              <input id="shift-actual-cash" type="number" min="0" placeholder="Masukkan hasil hitung uang fisik..." oninput="window.calculateShiftDiff()" class="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-300 text-sm font-bold focus:outline-none focus:border-idm-blue" />
            </div>
            <div id="shift-diff-box" class="p-3 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-between text-xs font-bold">
              <span>Status Selisih Kas:</span>
              <span id="shift-diff-text" class="text-slate-600">Belum dihitung</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROLE 2 - TAB 1: SUPERVISOR DASHBOARD -->
    <section id="view-admin-dashboard" class="hidden animate-fade-in space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-slate-500">Omzet Hari Ini</span>
            <div class="w-8 h-8 rounded-lg bg-blue-100 text-idm-blue flex items-center justify-center"><i data-lucide="wallet" class="w-4 h-4"></i></div>
          </div>
          <p id="kpi-revenue" class="text-2xl font-extrabold text-slate-900">Rp0</p>
          <p class="text-[11px] text-emerald-600 font-semibold mt-1">Real-time dari transaksi kasir</p>
        </div>
        <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-slate-500">Total Transaksi (Struk)</span>
            <div class="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center"><i data-lucide="receipt" class="w-4 h-4"></i></div>
          </div>
          <p id="kpi-trx-count" class="text-2xl font-extrabold text-slate-900">0</p>
          <p class="text-[11px] text-slate-500 font-medium mt-1">Struk belanja & PPOB selesai</p>
        </div>
        <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-slate-500">Rata-rata per Struk</span>
            <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center"><i data-lucide="trending-up" class="w-4 h-4"></i></div>
          </div>
          <p id="kpi-avg-basket" class="text-2xl font-extrabold text-slate-900">Rp0</p>
          <p class="text-[11px] text-slate-500 font-medium mt-1">Basket size harian</p>
        </div>
        <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-slate-500">Peringatan Stok Menipis</span>
            <div class="w-8 h-8 rounded-lg bg-red-100 text-idm-red flex items-center justify-center"><i data-lucide="alert-triangle" class="w-4 h-4"></i></div>
          </div>
          <p id="kpi-low-stock" class="text-2xl font-extrabold text-idm-red">0</p>
          <p class="text-[11px] text-slate-500 font-medium mt-1">Perlu segera restock</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-7 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <h3 class="text-sm font-extrabold text-slate-900 mb-4 flex items-center gap-2"><i data-lucide="bar-chart-3" class="w-4 h-4 text-idm-blue"></i><span>Penjualan per Kategori</span></h3>
          <div id="admin-category-chart" class="space-y-3"></div>
        </div>
        <div class="lg:col-span-5 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <h3 class="text-sm font-extrabold text-slate-900 mb-4 flex items-center gap-2"><i data-lucide="flame" class="w-4 h-4 text-idm-red"></i><span>Produk Paling Laris</span></h3>
          <div id="admin-best-sellers" class="space-y-2.5"></div>
        </div>
      </div>
    </section>

    <!-- ROLE 2 - TAB 2: KATALOG & INVENTARIS STOK -->
    <section id="view-admin-inventory" class="hidden animate-fade-in space-y-4">
      <div class="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 class="text-lg font-extrabold text-slate-900">Master Katalog & Inventaris Stok</h2>
            <p class="text-xs text-slate-500">Tambah produk, ubah harga, restock barang masuk, atau lakukan penyesuaian opname.</p>
          </div>
          <div class="flex items-center gap-2">
            <input id="admin-inv-search" type="text" placeholder="Cari SKU / nama..." oninput="window.renderAdminInventory()" class="px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium focus:outline-none focus:border-idm-blue w-48" />
            <button onclick="window.openProductModal()" class="px-4 py-2 rounded-xl bg-idm-blue hover:bg-idm-blueDark text-white text-xs font-bold flex items-center gap-1.5 transition-all">
              <i data-lucide="plus" class="w-4 h-4"></i>
              <span>Tambah Produk</span>
            </button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-100 text-slate-600 uppercase text-[10px] tracking-wider">
                <th class="py-2.5 px-3 rounded-l-lg">SKU / Barcode</th>
                <th class="py-2.5 px-3">Nama Barang</th>
                <th class="py-2.5 px-3">Kategori</th>
                <th class="py-2.5 px-3 text-right">Hrg Beli</th>
                <th class="py-2.5 px-3 text-right">Hrg Jual</th>
                <th class="py-2.5 px-3 text-right">Margin</th>
                <th class="py-2.5 px-3 text-center">Stok</th>
                <th class="py-2.5 px-3 text-center">Status</th>
                <th class="py-2.5 px-3 rounded-r-lg text-center">Aksi</th>
              </tr>
            </thead>
            <tbody id="admin-inventory-tbody" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-extrabold text-slate-900 flex items-center gap-2"><i data-lucide="history" class="w-4 h-4 text-idm-blue"></i><span>Riwayat Mutasi Inventaris (Stok Masuk / Keluar / Opname)</span></h3>
          <span id="mutation-count-label" class="text-[11px] font-bold text-slate-500">0 catatan</span>
        </div>
        <div class="overflow-x-auto max-h-72 overflow-y-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead class="sticky top-0 bg-slate-100 text-slate-600 uppercase text-[10px]">
              <tr>
                <th class="py-2 px-3">Waktu</th>
                <th class="py-2 px-3">Produk</th>
                <th class="py-2 px-3">Jenis Mutasi</th>
                <th class="py-2 px-3 text-center">Jumlah</th>
                <th class="py-2 px-3">Keterangan</th>
              </tr>
            </thead>
            <tbody id="admin-mutation-tbody" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ROLE 2 - TAB 3: KELOLA PROMO & TEBUS MURAH -->
    <section id="view-admin-promos" class="hidden animate-fade-in space-y-4">
      <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
        <h2 class="text-lg font-extrabold text-slate-900 mb-1">Aturan Tebus Murah Kasir</h2>
        <p class="text-xs text-slate-500 mb-4">Perubahan nominal minimal belanja langsung berlaku di layar Kasir POS.</p>
        <div class="flex flex-wrap items-end gap-3 bg-amber-50 p-4 rounded-xl border border-amber-200">
          <div>
            <label class="block text-xs font-bold text-amber-900 mb-1">Minimal Belanja Tebus Murah (Rp)</label>
            <input id="promo-min-spend-input" type="number" min="0" step="5000" value="50000" class="px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-sm font-bold focus:outline-none focus:border-idm-blue w-52" />
          </div>
          <button onclick="window.saveTebusMinSpend()" class="px-5 py-2.5 rounded-xl bg-idm-blue hover:bg-idm-blueDark text-white font-bold text-xs transition-all">Simpan Aturan</button>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
        <h2 class="text-lg font-extrabold text-slate-900 mb-1">Kelola Promo Produk</h2>
        <p class="text-xs text-slate-500 mb-4">Aktifkan promo Beli 2 Gratis 1, Diskon %, atau Harga Spesial pada produk tertentu.</p>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-100 text-slate-600 uppercase text-[10px]">
                <th class="py-2.5 px-3">Produk</th>
                <th class="py-2.5 px-3 text-right">Harga Normal</th>
                <th class="py-2.5 px-3">Jenis Promo</th>
                <th class="py-2.5 px-3">Nilai Promo (Rp / %)</th>
                <th class="py-2.5 px-3 text-center">Simpan</th>
              </tr>
            </thead>
            <tbody id="admin-promo-tbody" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ROLE 2 - TAB 4: RIWAYAT TRANSAKSI & LAPORAN -->
    <section id="view-admin-transactions" class="hidden animate-fade-in space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p class="text-xs font-bold text-slate-500">Total Penjualan Kotor</p>
          <p id="report-gross-sales" class="text-xl font-extrabold text-idm-blue mt-1">Rp0</p>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p class="text-xs font-bold text-slate-500">Total HPP (Harga Beli)</p>
          <p id="report-total-cogs" class="text-xl font-extrabold text-slate-700 mt-1">Rp0</p>
        </div>
        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p class="text-xs font-bold text-slate-500">Laba Kotor Harian</p>
          <p id="report-gross-profit" class="text-xl font-extrabold text-emerald-600 mt-1">Rp0</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 class="text-lg font-extrabold text-slate-900">Riwayat Transaksi & Struk</h2>
          <div class="flex items-center gap-2">
            <input id="admin-trx-search" type="text" placeholder="Cari no. struk / kasir..." oninput="window.renderAdminTransactions()" class="px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-idm-blue" />
            <select id="admin-trx-method" onchange="window.renderAdminTransactions()" class="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:outline-none focus:border-idm-blue">
              <option value="all">Semua Metode</option>
              <option value="Tunai">Tunai</option>
              <option value="QRIS">QRIS</option>
              <option value="Kartu Debit/Kredit">Kartu Debit/Kredit</option>
              <option value="E-Wallet">E-Wallet</option>
            </select>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-100 text-slate-600 uppercase text-[10px]">
                <th class="py-2.5 px-3">No. Struk</th>
                <th class="py-2.5 px-3">Waktu</th>
                <th class="py-2.5 px-3">Kasir</th>
                <th class="py-2.5 px-3">Metode</th>
                <th class="py-2.5 px-3 text-right">Total Bayar</th>
                <th class="py-2.5 px-3 text-center">Struk</th>
              </tr>
            </thead>
            <tbody id="admin-trx-tbody" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>
    </section>

  </main>

  <!-- ==================== MODAL: CHECKOUT PEMBAYARAN ==================== -->
  <div id="modal-checkout" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 no-print">
    <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-fade-in">
      <div class="bg-idm-blue text-white px-5 py-3.5 flex items-center justify-between">
        <h3 class="font-extrabold text-base flex items-center gap-2"><i data-lucide="wallet" class="w-5 h-5 text-idm-yellow"></i><span>Pembayaran Kasir</span></h3>
        <button onclick="window.closeModal('modal-checkout')" class="text-blue-200 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="p-5 space-y-4">
        <div class="bg-slate-50 rounded-xl p-3.5 border border-slate-200 flex items-center justify-between">
          <span class="text-xs font-bold text-slate-600">Total Tagihan</span>
          <span id="checkout-total-display" class="text-2xl font-extrabold text-idm-blue">Rp0</span>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-2">Pilih Metode Pembayaran</label>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="window.selectPaymentMethod('Tunai')" data-method="Tunai" class="pay-method-btn px-3 py-2.5 rounded-xl border-2 border-idm-blue bg-blue-50 text-idm-blue font-bold text-xs flex items-center justify-center gap-1.5"><i data-lucide="banknote" class="w-4 h-4"></i><span>Tunai</span></button>
            <button onclick="window.selectPaymentMethod('QRIS')" data-method="QRIS" class="pay-method-btn px-3 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"><i data-lucide="qr-code" class="w-4 h-4"></i><span>QRIS</span></button>
            <button onclick="window.selectPaymentMethod('Kartu Debit/Kredit')" data-method="Kartu Debit/Kredit" class="pay-method-btn px-3 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"><i data-lucide="credit-card" class="w-4 h-4"></i><span>Debit / Kredit</span></button>
            <button onclick="window.selectPaymentMethod('E-Wallet')" data-method="E-Wallet" class="pay-method-btn px-3 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"><i data-lucide="smartphone" class="w-4 h-4"></i><span>E-Wallet</span></button>
          </div>
        </div>

        <div id="checkout-cash-section" class="space-y-2.5">
          <label class="block text-xs font-bold text-slate-700">Uang Diterima (Rp)</label>
          <input id="checkout-cash-input" type="number" min="0" oninput="window.updateCheckoutChange()" class="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-300 text-lg font-extrabold text-slate-900 focus:outline-none focus:border-idm-blue" />
          <div class="flex flex-wrap gap-1.5">
            <button type="button" onclick="window.setQuickCash('exact')" class="px-2.5 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200 text-xs font-bold">Uang Pas</button>
            <button type="button" onclick="window.setQuickCash(10000)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">10rb</button>
            <button type="button" onclick="window.setQuickCash(20000)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">20rb</button>
            <button type="button" onclick="window.setQuickCash(50000)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">50rb</button>
            <button type="button" onclick="window.setQuickCash(100000)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">100rb</button>
          </div>
          <div class="flex items-center justify-between bg-slate-100 rounded-xl px-3.5 py-2.5 text-sm font-bold">
            <span class="text-slate-600">Kembalian</span>
            <span id="checkout-change-display" class="text-emerald-700 font-extrabold">Rp0</span>
          </div>
        </div>

        <button onclick="window.completeTransaction()" class="w-full py-3 rounded-xl bg-idm-blue hover:bg-idm-blueDark text-white font-extrabold text-sm shadow-lg transition-all">Selesaikan & Cetak Struk</button>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL: STRUK BELANJA VERTIKAL ==================== -->
  <div id="modal-receipt" class="hidden fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
    <div class="max-w-sm w-full my-auto animate-fade-in">
      <div id="printable-receipt" class="receipt-paper rounded-xl p-5 font-receipt text-[11px] text-slate-900 leading-snug">
        <div class="text-center border-b border-dashed border-slate-400 pb-2.5 mb-2.5">
          <p class="font-extrabold text-sm tracking-tight">INDOMART POINT POS</p>
          <p class="text-[10px]">PT. Retail Nusantara Modern</p>
          <p class="text-[10px]">Jl. Raya Gubeng No. 42, Surabaya</p>
          <p class="text-[10px]">Telp: (031) 555-0192</p>
        </div>
        <div id="receipt-content"></div>
      </div>

      <div class="mt-3 grid grid-cols-2 gap-2 no-print">
        <button onclick="window.downloadReceiptPNG()" class="py-2.5 rounded-xl bg-idm-blue hover:bg-idm-blueDark text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"><i data-lucide="download" class="w-4 h-4"></i><span>Unduh PNG</span></button>
        <button onclick="window.print()" class="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"><i data-lucide="printer" class="w-4 h-4"></i><span>Cetak Struk</span></button>
        <a id="receipt-wa-link" href="#" target="_blank" rel="noopener noreferrer" class="col-span-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"><i data-lucide="message-circle" class="w-4 h-4"></i><span>Kirim Struk ke WhatsApp</span></a>
        <button onclick="window.closeModal('modal-receipt')" class="col-span-2 py-2 rounded-xl bg-white text-slate-700 font-bold text-xs border border-slate-300">Tutup Pratinjau</button>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL: HELD TRANSACTIONS ==================== -->
  <div id="modal-held" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 no-print">
    <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-fade-in">
      <div class="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
        <h3 class="font-bold text-sm">Daftar Transaksi Tertahan (Hold)</h3>
        <button onclick="window.closeModal('modal-held')" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div id="held-list-container" class="p-4 space-y-2.5 max-h-80 overflow-y-auto"></div>
    </div>
  </div>

  <!-- ==================== MODAL: TAMBAH / EDIT PRODUK ==================== -->
  <div id="modal-product" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 no-print">
    <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-fade-in">
      <div class="bg-idm-blue text-white px-5 py-3.5 flex items-center justify-between">
        <h3 id="modal-product-title" class="font-bold text-sm">Tambah Produk Baru</h3>
        <button onclick="window.closeModal('modal-product')" class="text-blue-200 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="p-5 space-y-3 text-xs">
        <input type="hidden" id="prod-edit-id" />
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-bold text-slate-700 mb-1">Barcode / SKU</label><input id="prod-sku" type="text" placeholder="8991234567" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>
          <div><label class="block font-bold text-slate-700 mb-1">Satuan</label><input id="prod-unit" type="text" value="pcs" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>
        </div>
        <div><label class="block font-bold text-slate-700 mb-1">Nama Barang</label><input id="prod-name" type="text" placeholder="Contoh: Susu UHT Cokelat 250ml" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Kategori</label>
          <select id="prod-category" class="w-full px-3 py-2 rounded-xl border border-slate-300">
            <option>Makanan & Snack</option><option>Minuman Dingin</option><option>Sembako</option>
            <option>Kebutuhan Rumah Tangga</option><option>Perawatan Tubuh</option><option>Produk Segar / Roti</option>
          </select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-bold text-slate-700 mb-1">Harga Beli (Rp)</label><input id="prod-cost" type="number" min="0" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>
          <div><label class="block font-bold text-slate-700 mb-1">Harga Jual (Rp)</label><input id="prod-price" type="number" min="0" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-bold text-slate-700 mb-1">Stok Saat Ini</label><input id="prod-stock" type="number" min="0" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>
          <div><label class="block font-bold text-slate-700 mb-1">Stok Minimum</label><input id="prod-min-stock" type="number" min="1" value="5" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>
        </div>
        <button onclick="window.saveProduct()" class="w-full py-2.5 rounded-xl bg-idm-blue hover:bg-idm-blueDark text-white font-bold text-sm mt-2">Simpan Produk</button>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL: RESTOCK / OPNAME ==================== -->
  <div id="modal-stock-adjust" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 no-print">
    <div class="bg-white rounded-2xl max-w-sm w-full shadow-2xl overflow-hidden animate-fade-in">
      <div class="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
        <h3 class="font-bold text-sm">Restock / Opname Stok</h3>
        <button onclick="window.closeModal('modal-stock-adjust')" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="p-4 space-y-3 text-xs">
        <input type="hidden" id="adj-prod-id" />
        <p class="font-bold text-slate-900 text-sm" id="adj-prod-name">Nama Barang</p>
        <p class="text-slate-500">Stok saat ini: <strong id="adj-current-stock" class="text-idm-blue">0</strong></p>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Jenis Mutasi</label>
          <select id="adj-type" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold">
            <option value="Restock">Stok Masuk / Restock (+)</option>
            <option value="Opname">Penyesuaian / Opname (Set Langsung)</option>
          </select>
        </div>
        <div><label class="block font-bold text-slate-700 mb-1">Jumlah</label><input id="adj-qty" type="number" min="0" value="10" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold" /></div>
        <div><label class="block font-bold text-slate-700 mb-1">Keterangan</label><input id="adj-note" type="text" placeholder="Contoh: Pengiriman DC Surabaya" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>
        <button onclick="window.submitStockAdjustment()" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs">Simpan Perubahan Stok</button>
      </div>
    </div>
  </div>

  <!-- ==================== JAVASCRIPT APPLICATION LOGIC ==================== -->
  <script>
    const CATEGORIES = ['Semua', 'Makanan & Snack', 'Minuman Dingin', 'Sembako', 'Kebutuhan Rumah Tangga', 'Perawatan Tubuh', 'Produk Segar / Roti'];

    const state = {
      role: 'cashier',
      activeTab: 'pos',
      selectedCategory: 'Semua',
      tebusMinSpend: 50000,
      shift: { cashierName: 'Rina Wulandari', period: 'Shift Pagi', initialCash: 500000 },
      paymentMethod: 'Tunai',
      activeMember: null,
      lastReceipt: null,
      cart: [],
      heldTransactions: [],
      ppobActiveType: 'ewallet',
      products: [
        { id: 1, sku: '899886620011', name: 'Indomie Goreng Spesial 85g', category: 'Makanan & Snack', cost: 2700, price: 3200, stock: 85, minStock: 20, unit: 'bks', promoType: 'none', promoValue: 0 },
        { id: 2, sku: '899600160022', name: 'Chitato Sapi Panggang 68g', category: 'Makanan & Snack', cost: 9200, price: 12000, stock: 24, minStock: 10, unit: 'bks', promoType: 'discount', promoValue: 15 },
        { id: 3, sku: '899276113603', name: 'Oreo Vanilla 133g', category: 'Makanan & Snack', cost: 7500, price: 10000, stock: 18, minStock: 8, unit: 'bks', promoType: 'none', promoValue: 0 },
        { id: 4, sku: '899100210104', name: 'SilverQueen Chunky Bar 95g', category: 'Makanan & Snack', cost: 18500, price: 24500, stock: 6, minStock: 8, unit: 'pcs', promoType: 'special', promoValue: 21500 },
        { id: 5, sku: '899800901205', name: 'Aqua Air Mineral 600ml', category: 'Minuman Dingin', cost: 2500, price: 4000, stock: 120, minStock: 24, unit: 'btl', promoType: 'none', promoValue: 0 },
        { id: 6, sku: '899275310106', name: 'Teh Botol Sosro Kotak 330ml', category: 'Minuman Dingin', cost: 3200, price: 5000, stock: 42, minStock: 12, unit: 'ktk', promoType: 'b2g1', promoValue: 0 },
        { id: 7, sku: '899190610107', name: 'Ultra Milk Cokelat 250ml', category: 'Minuman Dingin', cost: 4800, price: 6500, stock: 30, minStock: 10, unit: 'ktk', promoType: 'none', promoValue: 0 },
        { id: 8, sku: '899700410108', name: 'Kopi Kenangan Mantan 220ml', category: 'Minuman Dingin', cost: 7200, price: 9900, stock: 4, minStock: 8, unit: 'btl', promoType: 'special', promoValue: 8500 },
        { id: 9, sku: '899300110209', name: 'Beras Premium Ramos 5kg', category: 'Sembako', cost: 64000, price: 74500, stock: 14, minStock: 5, unit: 'sak', promoType: 'none', promoValue: 0 },
        { id: 10, sku: '899300210210', name: 'Minyak Goreng Bimoli 2L', category: 'Sembako', cost: 31500, price: 36900, stock: 9, minStock: 10, unit: 'pch', promoType: 'none', promoValue: 0 },
        { id: 11, sku: '899300310211', name: 'Gula Pasir Gulaku 1kg', category: 'Sembako', cost: 15000, price: 17500, stock: 26, minStock: 8, unit: 'bks', promoType: 'none', promoValue: 0 },
        { id: 12, sku: '899300410212', name: 'Telur Ayam Negeri 10 pcs', category: 'Sembako', cost: 17000, price: 21000, stock: 11, minStock: 6, unit: 'pack', promoType: 'none', promoValue: 0 },
        { id: 13, sku: '899400110313', name: 'Sunlight Jeruk Nipis 755ml', category: 'Kebutuhan Rumah Tangga', cost: 13000, price: 16500, stock: 20, minStock: 6, unit: 'pch', promoType: 'discount', promoValue: 10 },
        { id: 14, sku: '899400210314', name: 'Rinso Anti Noda 770g', category: 'Kebutuhan Rumah Tangga', cost: 21000, price: 26900, stock: 15, minStock: 6, unit: 'bks', promoType: 'none', promoValue: 0 },
        { id: 15, sku: '899400310315', name: 'Tissue Paseo Smart 250s', category: 'Kebutuhan Rumah Tangga', cost: 10500, price: 14500, stock: 0, minStock: 8, unit: 'pack', promoType: 'none', promoValue: 0 },
        { id: 16, sku: '899500110416', name: 'Lifebuoy Sabun Cair 450ml', category: 'Perawatan Tubuh', cost: 19500, price: 24900, stock: 17, minStock: 5, unit: 'pch', promoType: 'none', promoValue: 0 },
        { id: 17, sku: '899500210417', name: 'Pepsodent Herbal 190g', category: 'Perawatan Tubuh', cost: 11500, price: 15500, stock: 22, minStock: 8, unit: 'pcs', promoType: 'none', promoValue: 0 },
        { id: 18, sku: '899600110518', name: 'Sari Roti Tawar Kupas', category: 'Produk Segar / Roti', cost: 12000, price: 16500, stock: 7, minStock: 6, unit: 'bks', promoType: 'none', promoValue: 0 },
        { id: 19, sku: '899600210519', name: 'Sari Roti Sobek Cokelat Keju', category: 'Produk Segar / Roti', cost: 14000, price: 19000, stock: 5, minStock: 5, unit: 'bks', promoType: 'none', promoValue: 0 },
      ],
      tebusMurahItems: [
        { id: 901, sku: 'TM-001', name: 'Teh Pucuk Harum 350ml (TM)', category: 'Tebus Murah', cost: 2000, price: 2500, normalPrice: 4500 },
        { id: 902, sku: 'TM-002', name: 'Minyak Goreng 500ml (TM)', category: 'Tebus Murah', cost: 7000, price: 8500, normalPrice: 12000 },
        { id: 903, sku: 'TM-003', name: 'Biskuit Roma Kelapa (TM)', category: 'Tebus Murah', cost: 5500, price: 7000, normalPrice: 11000 },
      ],
      members: [
        { phone: '081234567890', name: 'Budi Santoso', level: 'Gold', points: 450 },
        { phone: '085678901234', name: 'Siti Aminah', level: 'Platinum', points: 1200 },
        { phone: '081122334455', name: 'Andi Wijaya', level: 'Silver', points: 180 },
      ],
      transactions: [],
      mutations: [
        { time: '07:05', productName: 'Indomie Goreng Spesial 85g', type: 'Restock', qty: '+40', note: 'Pengiriman DC Surabaya' },
        { time: '07:10', productName: 'Aqua Air Mineral 600ml', type: 'Restock', qty: '+60', note: 'Pengiriman DC Surabaya' },
        { time: '07:15', productName: 'Tissue Paseo Smart 250s', type: 'Opname', qty: '0', note: 'Stok fisik habis menunggu kiriman' },
      ]
    };

    const PPOB_SERVICES = {
      ewallet: { title: 'Top-Up E-Wallet', icon: 'wallet', admin: 2500, label: 'Nomor HP E-Wallet', providers: ['DANA', 'GoPay', 'OVO', 'ShopeePay', 'LinkAja'] },
      pulsa: { title: 'Pulsa & Paket Data', icon: 'smartphone', admin: 1500, label: 'Nomor HP Tujuan', providers: ['Telkomsel', 'Indosat Ooredoo', 'XL Axiata', 'Tri', 'Smartfren'] },
      pln: { title: 'Token Listrik PLN', icon: 'zap', admin: 3000, label: 'ID Pelanggan / No. Meter', providers: ['PLN Prabayar (Token)', 'PLN Pascabayar'] },
      tagihan: { title: 'Bayar Tagihan', icon: 'file-text', admin: 3500, label: 'Nomor Tagihan / Kontrak', providers: ['PDAM Kota', 'BPJS Kesehatan', 'Cicilan FIF/ADIRA', 'IndiHome'] },
      tarik: { title: 'Tarik / Setor Tunai', icon: 'banknote', admin: 4000, label: 'No. Rekening / Kode Tarik', providers: ['Tarik Tunai BCA/BRI/Mandiri', 'Setor Tunai Bank'] },
    };

    function formatRp(num) { return 'Rp' + Math.round(num || 0).toLocaleString('id-ID'); }
    function nowTimeStr() { return new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
    function nowDateTimeStr() { const d = new Date(); return d.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); }
    function showToast(msg, type = 'success') {
      const container = document.getElementById('toast-container');
      const colors = { success: 'bg-emerald-600 text-white', error: 'bg-idm-red text-white', info: 'bg-idm-blue text-white', warning: 'bg-amber-500 text-slate-900' };
      const el = document.createElement('div');
      el.className = `pointer-events-auto px-4 py-2.5 rounded-xl shadow-lg text-xs font-bold flex items-center gap-2 animate-fade-in ${colors[type] || colors.info}`;
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; setTimeout(() => el.remove(), 250); }, 2800);
    }
    function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
    function refreshIcons() { if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons(); }

    function renderNav() {
      const nav = document.getElementById('main-nav');
      const tabs = state.role === 'cashier'
        ? [{ id: 'pos', label: 'Kasir POS & Katalog', icon: 'shopping-cart' }, { id: 'ppob', label: 'Layanan PPOB & Keuangan', icon: 'zap' }, { id: 'shift', label: 'Shift & Tutup Laci', icon: 'calculator' }]
        : [{ id: 'admin-dashboard', label: 'Dashboard Toko', icon: 'layout-dashboard' }, { id: 'admin-inventory', label: 'Katalog & Inventaris Stok', icon: 'boxes' }, { id: 'admin-promos', label: 'Promo & Tebus Murah', icon: 'tag' }, { id: 'admin-transactions', label: 'Riwayat & Laporan Keuangan', icon: 'file-spreadsheet' }];
      nav.innerHTML = tabs.map(t => `<button onclick="window.switchTab('${t.id}')" class="flex items-center gap-1.5 px-3.5 py-2 rounded-t-xl text-xs font-bold whitespace-nowrap transition-all border-b-4 ${state.activeTab === t.id ? 'bg-slate-100 text-idm-blue border-idm-yellow' : 'text-blue-100 hover:text-white hover:bg-white/10 border-transparent'}"><i data-lucide="${t.icon}" class="w-3.5 h-3.5"></i><span>${t.label}</span></button>`).join('');
      refreshIcons();
    }

    function switchRole(role) {
      state.role = role;
      const btnCashier = document.getElementById('btn-role-cashier');
      const btnAdmin = document.getElementById('btn-role-admin');
      if (role === 'cashier') {
        btnCashier.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all bg-idm-yellow text-slate-900 shadow-sm';
        btnAdmin.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all text-blue-100 hover:text-white';
        switchTab('pos');
      } else {
        btnAdmin.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all bg-idm-yellow text-slate-900 shadow-sm';
        btnCashier.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all text-blue-100 hover:text-white';
        switchTab('admin-dashboard');
      }
      showToast(`Beralih ke mode ${role === 'cashier' ? 'Kasir / Frontliner' : 'Supervisor / Kepala Toko'}`, 'info');
    }

    function switchTab(tabId) {
      state.activeTab = tabId;
      ['view-pos', 'view-ppob', 'view-shift', 'view-admin-dashboard', 'view-admin-inventory', 'view-admin-promos', 'view-admin-transactions'].forEach(s => {
        const el = document.getElementById(s); if (el) el.classList.add('hidden');
      });
      const target = document.getElementById('view-' + tabId); if (target) target.classList.remove('hidden');
      renderNav();
      if (tabId === 'pos') renderPosCatalog();
      if (tabId === 'ppob') renderPpobView();
      if (tabId === 'shift') renderShiftSummary();
      if (tabId === 'admin-dashboard') renderAdminDashboard();
      if (tabId === 'admin-inventory') { renderAdminInventory(); renderAdminMutations(); }
      if (tabId === 'admin-promos') renderAdminPromos();
      if (tabId === 'admin-transactions') renderAdminTransactions();
    }

    function renderCategoryPills() {
      document.getElementById('pos-category-pills').innerHTML = CATEGORIES.map(cat => `<button onclick="window.selectCategory('${cat}')" class="px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all border ${state.selectedCategory === cat ? 'bg-idm-blue text-white border-idm-blue shadow-sm' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}">${cat}</button>`).join('');
    }
    function selectCategory(cat) { state.selectedCategory = cat; renderCategoryPills(); renderPosCatalog(); }
    function clearPosSearch() { document.getElementById('pos-search-input').value = ''; renderPosCatalog(); }
    function openQuickScannerHint() { const input = document.getElementById('pos-search-input'); const sample = state.products[Math.floor(Math.random() * 6)]; input.value = sample.sku; addToCartByProduct(sample); input.value = ''; renderPosCatalog(); }
    function handleBarcodeEnter(e) {
      if (e.key !== 'Enter') return;
      const q = e.target.value.trim().toLowerCase(); if (!q) return;
      const match = state.products.find(p => p.sku.toLowerCase() === q) || state.products.find(p => p.name.toLowerCase().includes(q));
      if (match) { addToCartByProduct(match); e.target.value = ''; renderPosCatalog(); } else { showToast('Barcode / produk tidak ditemukan!', 'error'); }
    }

    function renderPosCatalog() {
      const q = (document.getElementById('pos-search-input')?.value || '').trim().toLowerCase();
      const grid = document.getElementById('pos-catalog-grid');
      const filtered = state.products.filter(p => (state.selectedCategory === 'Semua' || p.category === state.selectedCategory) && (!q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)));
      document.getElementById('pos-promo-banner').classList.remove('hidden');
      document.getElementById('pos-tebus-banner-text').textContent = `Belanja minimal ${formatRp(state.tebusMinSpend)} berhak tebus murah produk pilihan!`;
      document.getElementById('pos-catalog-count').textContent = `${filtered.length} Produk`;
      if (!filtered.length) { grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl p-8 text-center text-slate-400 text-sm border border-dashed border-slate-300">Tidak ada produk yang cocok dengan pencarian.</div>`; return; }
      grid.innerHTML = filtered.map(p => {
        const isOut = p.stock <= 0, isLow = p.stock > 0 && p.stock <= p.minStock;
        let promoBadge = '';
        if (p.promoType === 'b2g1') promoBadge = `<span class="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-idm-red text-white">BELI 2 GRATIS 1</span>`;
        else if (p.promoType === 'discount') promoBadge = `<span class="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-idm-red text-white">DISKON ${p.promoValue}%</span>`;
        else if (p.promoType === 'special') promoBadge = `<span class="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-idm-yellow text-slate-900">HARGA SPESIAL</span>`;
        const displayPrice = p.promoType === 'special' && p.promoValue > 0 ? p.promoValue : (p.promoType === 'discount' ? Math.round(p.price * (1 - p.promoValue / 100)) : p.price);
        return `
          <div class="bg-white rounded-2xl p-3 border border-slate-200 hover:border-idm-blue/50 hover:shadow-md transition-all flex flex-col justify-between ${isOut ? 'opacity-60' : ''}">
            <div>
              <div class="flex items-start justify-between gap-1 mb-1.5"><span class="text-[10px] font-mono text-slate-400">${p.sku}</span>${promoBadge}</div>
              <h4 class="text-xs font-extrabold text-slate-900 leading-snug line-clamp-2 min-h-[2.2rem]">${p.name}</h4>
              <p class="text-[10px] text-slate-500 mt-1">${p.category}</p>
            </div>
            <div class="mt-2.5 pt-2 border-t border-slate-100">
              <div class="flex items-center justify-between mb-2">
                <div>${displayPrice < p.price ? `<span class="text-[10px] line-through text-slate-400 block leading-none">${formatRp(p.price)}</span>` : ''}<span class="text-sm font-extrabold text-idm-blue">${formatRp(displayPrice)}</span></div>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${isOut ? 'bg-red-100 text-idm-red' : (isLow ? 'bg-amber-100 text-amber-800' : 'bg-emerald-50 text-emerald-700')}">${isOut ? 'Habis' : `Stok: ${p.stock}`}</span>
              </div>
              <button onclick="window.addToCartById(${p.id})" ${isOut ? 'disabled' : ''} class="w-full py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all ${isOut ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-idm-blue/10 text-idm-blue hover:bg-idm-blue hover:text-white'}"><i data-lucide="plus" class="w-3.5 h-3.5"></i><span>${isOut ? 'Stok Habis' : 'Tambah'}</span></button>
            </div>
          </div>`;
      }).join('');
      refreshIcons();
    }

    function addToCartById(id) { const p = state.products.find(x => x.id === id); if (p) addToCartByProduct(p); }
    function addToCartByProduct(p) {
      if (p.stock <= 0) { showToast(`Stok ${p.name} sedang habis!`, 'error'); return; }
      const existing = state.cart.find(c => c.id === p.id && !c.isSpecialItem);
      if (existing) { if (existing.qty >= p.stock) { showToast(`Maksimal stok tersedia untuk ${p.name} adalah ${p.stock}!`, 'warning'); return; } existing.qty += 1; }
      else { state.cart.push({ id: p.id, sku: p.sku, name: p.name, price: p.price, cost: p.cost, promoType: p.promoType, promoValue: p.promoValue, qty: 1, isSpecialItem: false }); }
      renderCart(); showToast(`${p.name} ditambahkan`, 'success');
    }
    function addTebusMurah(tmId) {
      const tm = state.tebusMurahItems.find(x => x.id === tmId); if (!tm) return;
      if (state.cart.find(c => c.id === tm.id && c.isSpecialItem)) { showToast('Item tebus murah ini sudah ada di keranjang.', 'info'); return; }
      state.cart.push({ id: tm.id, sku: tm.sku, name: tm.name, price: tm.price, cost: tm.cost, promoType: 'none', promoValue: 0, qty: 1, isSpecialItem: true, isTebusMurah: true });
      renderCart(); showToast(`${tm.name} ditambahkan!`, 'success');
    }
    function changeCartQty(idx, delta) {
      const item = state.cart[idx]; if (!item) return;
      if (delta > 0 && !item.isSpecialItem) { const prod = state.products.find(p => p.id === item.id); if (prod && item.qty >= prod.stock) { showToast(`Stok ${prod.name} hanya tersisa ${prod.stock}!`, 'warning'); return; } }
      item.qty += delta; if (item.qty <= 0) state.cart.splice(idx, 1); renderCart();
    }
    function removeCartItem(idx) { state.cart.splice(idx, 1); renderCart(); }
    function clearCart() {
      if (!state.cart.length) return;
      state.cart = []; state.activeMember = null;
      document.getElementById('member-input-row').classList.remove('hidden');
      document.getElementById('member-active-card').classList.add('hidden');
      document.getElementById('toggle-bag').checked = false;
      document.getElementById('toggle-redeem-points').checked = false;
      renderCart(); showToast('Keranjang dikosongkan', 'info');
    }

    function calculateCartTotals() {
      let normalSubtotal = 0, totalDiscount = 0, totalCost = 0;
      state.cart.forEach(item => {
        const lineNormal = item.price * item.qty; normalSubtotal += lineNormal; totalCost += (item.cost || 0) * item.qty;
        if (!item.isSpecialItem) {
          if (item.promoType === 'discount' && item.promoValue > 0) totalDiscount += Math.round(lineNormal * (item.promoValue / 100));
          else if (item.promoType === 'special' && item.promoValue > 0) totalDiscount += Math.max(0, (item.price - item.promoValue) * item.qty);
          else if (item.promoType === 'b2g1' && item.qty >= 3) totalDiscount += Math.floor(item.qty / 3) * item.price;
        }
      });
      const bagFee = document.getElementById('toggle-bag')?.checked ? 2000 : 0;
      const afterPromo = Math.max(0, normalSubtotal - totalDiscount);
      let pointsDiscount = 0, pointsUsed = 0;
      if (state.activeMember && document.getElementById('toggle-redeem-points')?.checked && afterPromo > 0) {
        pointsDiscount = Math.min(state.activeMember.points * 100, afterPromo);
        pointsUsed = Math.ceil(pointsDiscount / 100);
      }
      const grandTotal = Math.max(0, afterPromo - pointsDiscount + bagFee);
      const dpp = Math.round(grandTotal / 1.11);
      return { normalSubtotal, totalDiscount, bagFee, pointsDiscount, pointsUsed, grandTotal, dpp, ppn: grandTotal - dpp, pointsEarned: Math.floor(grandTotal / 10000), totalCost };
    }

    function renderCart() {
      const container = document.getElementById('pos-cart-items');
      document.getElementById('cart-item-count').textContent = `${state.cart.reduce((s, i) => s + i.qty, 0)} item`;
      if (!state.cart.length) {
        container.innerHTML = `<div class="h-full flex flex-col items-center justify-center text-slate-400 py-8 text-center"><i data-lucide="shopping-cart" class="w-10 h-10 mb-2 opacity-30"></i><p class="text-xs font-bold">Keranjang masih kosong</p><p class="text-[11px] mt-0.5">Scan barcode atau pilih produk di katalog</p></div>`;
      } else {
        container.innerHTML = state.cart.map((item, idx) => {
          let lineLabel = '';
          if (item.promoType === 'b2g1') lineLabel = `<span class="text-[9px] font-bold text-idm-red">Beli 2 Gratis 1</span>`;
          if (item.promoType === 'discount') lineLabel = `<span class="text-[9px] font-bold text-idm-red">Diskon ${item.promoValue}%</span>`;
          if (item.promoType === 'special') lineLabel = `<span class="text-[9px] font-bold text-amber-700">Hrg Spesial ${formatRp(item.promoValue)}</span>`;
          if (item.isTebusMurah) lineLabel = `<span class="text-[9px] font-bold text-amber-700">Tebus Murah</span>`;
          if (item.isPpob) lineLabel = `<span class="text-[9px] font-bold text-idm-blue">PPOB / Digital</span>`;
          return `<div class="bg-slate-50 rounded-xl p-2.5 border border-slate-200 flex items-center justify-between gap-2"><div class="min-w-0 flex-1"><p class="text-xs font-bold text-slate-900 truncate">${item.name}</p><div class="flex items-center gap-2 mt-0.5"><span class="text-[11px] font-semibold text-idm-blue">${formatRp(item.price)}</span>${lineLabel}</div></div><div class="flex items-center gap-1.5 shrink-0"><button onclick="window.changeCartQty(${idx}, -1)" class="w-6 h-6 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 font-bold">-</button><span class="w-6 text-center text-xs font-extrabold">${item.qty}</span><button onclick="window.changeCartQty(${idx}, 1)" class="w-6 h-6 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 font-bold">+</button><button onclick="window.removeCartItem(${idx})" class="ml-1 text-slate-400 hover:text-idm-red"><i data-lucide="x" class="w-3.5 h-3.5"></i></button></div></div>`;
        }).join('');
      }
      const totals = calculateCartTotals();
      document.getElementById('cart-subtotal').textContent = formatRp(totals.normalSubtotal);
      document.getElementById('cart-ppn').textContent = formatRp(totals.ppn);
      document.getElementById('cart-grand-total').textContent = formatRp(totals.grandTotal);
      document.getElementById('cart-discount-row').classList.toggle('hidden', totals.totalDiscount <= 0);
      document.getElementById('cart-discount').textContent = '-' + formatRp(totals.totalDiscount);
      document.getElementById('cart-points-row').classList.toggle('hidden', totals.pointsDiscount <= 0);
      document.getElementById('cart-points-discount').textContent = '-' + formatRp(totals.pointsDiscount);
      const eligible = (totals.normalSubtotal - totals.totalDiscount) >= state.tebusMinSpend;
      document.getElementById('pos-tebus-section').classList.toggle('hidden', !eligible);
      if (eligible) {
        document.getElementById('pos-tebus-list').innerHTML = state.tebusMurahItems.map(tm => `<button onclick="window.addTebusMurah(${tm.id})" class="shrink-0 bg-white border border-amber-300 hover:border-idm-red rounded-xl px-2.5 py-1.5 text-left transition-all"><p class="text-[10px] font-bold text-slate-900 whitespace-nowrap">${tm.name}</p><p class="text-[10px] font-extrabold text-idm-red">${formatRp(tm.price)} <span class="line-through text-slate-400 font-normal">${formatRp(tm.normalPrice)}</span></p></button>`).join('');
      }
      document.getElementById('btn-open-checkout').disabled = state.cart.length === 0;
      refreshIcons();
    }

    function lookupMember() {
      const phone = document.getElementById('pos-member-phone').value.trim();
      const found = state.members.find(m => m.phone === phone);
      if (!found) { showToast('Member tidak ditemukan. Coba: 081234567890', 'error'); return; }
      state.activeMember = found;
      document.getElementById('member-input-row').classList.add('hidden');
      document.getElementById('member-active-card').classList.remove('hidden');
      document.getElementById('member-name').textContent = found.name;
      document.getElementById('member-level').textContent = found.level;
      document.getElementById('member-points').textContent = found.points;
      renderCart(); showToast(`Member ${found.name} (${found.level}) aktif!`, 'success');
    }
    function removeMember() {
      state.activeMember = null;
      document.getElementById('toggle-redeem-points').checked = false;
      document.getElementById('member-input-row').classList.remove('hidden');
      document.getElementById('member-active-card').classList.add('hidden');
      document.getElementById('pos-member-phone').value = '';
      renderCart();
    }

    function holdCurrentTransaction() {
      if (!state.cart.length) { showToast('Tidak ada item untuk ditahan.', 'warning'); return; }
      state.heldTransactions.push({ id: Date.now(), time: nowTimeStr(), cart: JSON.parse(JSON.stringify(state.cart)), member: state.activeMember });
      clearCart(); updateHeldBadge(); showToast('Transaksi berhasil ditahan (Hold).', 'info');
    }
    function updateHeldBadge() {
      const badge = document.getElementById('held-count-badge');
      badge.classList.toggle('hidden', state.heldTransactions.length === 0);
      badge.textContent = state.heldTransactions.length;
    }
    function openHeldModal() {
      const container = document.getElementById('held-list-container');
      container.innerHTML = state.heldTransactions.length ? state.heldTransactions.map((h, i) => `<div class="bg-slate-50 rounded-xl p-3 border border-slate-200 flex items-center justify-between gap-2"><div><p class="text-xs font-extrabold text-slate-900">Hold #${i + 1} (${h.time})</p><p class="text-[11px] text-slate-500">${h.cart.length} jenis item ${h.member ? '• ' + h.member.name : ''}</p></div><button onclick="window.resumeHeld(${i})" class="px-3 py-1.5 rounded-lg bg-idm-blue text-white text-xs font-bold">Lanjutkan</button></div>`).join('') : `<p class="text-center text-xs text-slate-400 py-6">Tidak ada transaksi tertahan.</p>`;
      document.getElementById('modal-held').classList.remove('hidden');
    }
    function resumeHeld(idx) {
      const h = state.heldTransactions.splice(idx, 1)[0]; if (!h) return;
      state.cart = h.cart; state.activeMember = h.member;
      if (h.member) {
        document.getElementById('member-input-row').classList.add('hidden');
        document.getElementById('member-active-card').classList.remove('hidden');
        document.getElementById('member-name').textContent = h.member.name;
        document.getElementById('member-level').textContent = h.member.level;
        document.getElementById('member-points').textContent = h.member.points;
      }
      updateHeldBadge(); renderCart(); closeModal('modal-held'); showToast('Transaksi dilanjutkan kembali.', 'success');
    }

    function openCheckoutModal() {
      const totals = calculateCartTotals();
      document.getElementById('checkout-total-display').textContent = formatRp(totals.grandTotal);
      document.getElementById('checkout-cash-input').value = totals.grandTotal;
      selectPaymentMethod('Tunai'); updateCheckoutChange();
      document.getElementById('modal-checkout').classList.remove('hidden');
    }
    function selectPaymentMethod(method) {
      state.paymentMethod = method;
      document.querySelectorAll('.pay-method-btn').forEach(btn => {
        btn.className = btn.dataset.method === method
          ? 'pay-method-btn px-3 py-2.5 rounded-xl border-2 border-idm-blue bg-blue-50 text-idm-blue font-bold text-xs flex items-center justify-center gap-1.5'
          : 'pay-method-btn px-3 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5';
      });
      document.getElementById('checkout-cash-section').classList.toggle('hidden', method !== 'Tunai');
    }
    function setQuickCash(val) { const totals = calculateCartTotals(); document.getElementById('checkout-cash-input').value = val === 'exact' ? totals.grandTotal : val; updateCheckoutChange(); }
    function updateCheckoutChange() {
      const totals = calculateCartTotals(), paid = Number(document.getElementById('checkout-cash-input').value || 0), change = paid - totals.grandTotal;
      const el = document.getElementById('checkout-change-display');
      el.textContent = change >= 0 ? formatRp(change) : `Kurang ${formatRp(Math.abs(change))}`;
      el.className = change >= 0 ? 'text-emerald-700 font-extrabold' : 'text-idm-red font-extrabold';
    }
    function completeTransaction() {
      const totals = calculateCartTotals();
      const cashPaid = state.paymentMethod === 'Tunai' ? Number(document.getElementById('checkout-cash-input').value || 0) : totals.grandTotal;
      if (state.paymentMethod === 'Tunai' && cashPaid < totals.grandTotal) { showToast('Nominal uang tunai kurang dari total bayar!', 'error'); return; }
      const receiptNo = 'IDM-' + String(Date.now()).slice(-7), timeStr = nowDateTimeStr();
      state.cart.forEach(item => {
        if (!item.isSpecialItem) {
          const prod = state.products.find(p => p.id === item.id);
          if (prod) { prod.stock = Math.max(0, prod.stock - item.qty); state.mutations.unshift({ time: nowTimeStr().slice(0, 5), productName: prod.name, type: 'Terjual', qty: '-' + item.qty, note: `Struk ${receiptNo}` }); }
        }
      });
      let memberName = null;
      if (state.activeMember) { memberName = state.activeMember.name; state.activeMember.points = Math.max(0, state.activeMember.points - totals.pointsUsed + totals.pointsEarned); }
      const trx = { receiptNo, time: timeStr, cashier: state.shift.cashierName, method: state.paymentMethod, items: JSON.parse(JSON.stringify(state.cart)), bagFee: totals.bagFee, normalSubtotal: totals.normalSubtotal, discount: totals.totalDiscount, pointsDiscount: totals.pointsDiscount, pointsEarned: totals.pointsEarned, grandTotal: totals.grandTotal, totalCost: totals.totalCost, dpp: totals.dpp, ppn: totals.ppn, cashPaid, change: Math.max(0, cashPaid - totals.grandTotal), memberName };
      state.transactions.unshift(trx); state.lastReceipt = trx;
      closeModal('modal-checkout'); clearCart(); renderPosCatalog(); showReceiptModal(trx); showToast(`Transaksi ${receiptNo} berhasil!`, 'success');
    }

    function showReceiptModal(trx) {
      const lines = trx.items.map(i => `<div class="mb-1"><p class="font-semibold truncate">${i.name}</p><div class="flex justify-between"><span>${i.qty} x ${formatRp(i.price)}</span><span>${formatRp(i.qty * i.price)}</span></div></div>`).join('');
      document.getElementById('receipt-content').innerHTML = `
        <div class="border-b border-dashed border-slate-400 pb-2 mb-2 text-[10px] space-y-0.5"><div class="flex justify-between"><span>No: ${trx.receiptNo}</span><span>${trx.time}</span></div><div>Kasir: ${trx.cashier}</div>${trx.memberName ? `<div>Member: ${trx.memberName}</div>` : ''}</div>
        <div class="border-b border-dashed border-slate-400 pb-2 mb-2">${lines}${trx.bagFee > 0 ? `<div class="flex justify-between"><span>Kantong Belanja</span><span>${formatRp(trx.bagFee)}</span></div>` : ''}</div>
        <div class="space-y-0.5 border-b border-dashed border-slate-400 pb-2 mb-2"><div class="flex justify-between"><span>Subtotal</span><span>${formatRp(trx.normalSubtotal + trx.bagFee)}</span></div>${trx.discount > 0 ? `<div class="flex justify-between"><span>Hemat Promo</span><span>-${formatRp(trx.discount)}</span></div>` : ''}${trx.pointsDiscount > 0 ? `<div class="flex justify-between"><span>Tukar Poin</span><span>-${formatRp(trx.pointsDiscount)}</span></div>` : ''}<div class="flex justify-between font-bold text-xs pt-1"><span>TOTAL</span><span>${formatRp(trx.grandTotal)}</span></div><div class="flex justify-between"><span>${trx.method}</span><span>${formatRp(trx.cashPaid)}</span></div><div class="flex justify-between"><span>KEMBALI</span><span>${formatRp(trx.change)}</span></div></div>
        <div class="text-[10px] text-center space-y-0.5"><p>DPP: ${formatRp(trx.dpp)} | PPN 11%: ${formatRp(trx.ppn)}</p>${trx.memberName ? `<p class="font-bold">Poin Didapat: +${trx.pointsEarned} poin</p>` : ''}<p class="pt-1 font-bold">TERIMA KASIH ATAS KUNJUNGAN ANDA</p><p>Barang yang sudah dibeli tidak dapat dikembalikan</p></div>`;
      const waText = encodeURIComponent(`*STRUK INDOMART POINT POS*\nNo: ${trx.receiptNo}\nTanggal: ${trx.time}\nKasir: ${trx.cashier}\n----------------\n${trx.items.map(i => `${i.name} (${i.qty}x) = ${formatRp(i.qty * i.price)}`).join('\n')}\n----------------\nTotal: ${formatRp(trx.grandTotal)}\nMetode: ${trx.method}\nTerima kasih telah berbelanja!`);
      document.getElementById('receipt-wa-link').href = `https://wa.me/?text=${waText}`;
      document.getElementById('modal-receipt').classList.remove('hidden');
      refreshIcons();
    }

    function downloadReceiptPNG() {
      const trx = state.lastReceipt; if (!trx) return;
      const canvas = document.createElement('canvas'), w = 420, h = 420 + trx.items.length * 42;
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#0F172A'; ctx.textAlign = 'center'; ctx.font = 'bold 20px monospace'; ctx.fillText('INDOMART POINT POS', w / 2, 38);
      ctx.font = '12px monospace'; ctx.fillText('Jl. Raya Gubeng No. 42, Surabaya', w / 2, 58); ctx.fillText('------------------------------------------', w / 2, 78);
      ctx.textAlign = 'left'; let y = 100;
      ctx.fillText(`No   : ${trx.receiptNo}`, 24, y); y += 18; ctx.fillText(`Tgl  : ${trx.time}`, 24, y); y += 18; ctx.fillText(`Kasir: ${trx.cashier}`, 24, y); y += 20; ctx.fillText('------------------------------------------', 24, y); y += 20;
      trx.items.forEach(i => { ctx.fillText(i.name.slice(0, 36), 24, y); y += 16; ctx.fillText(`${i.qty} x ${formatRp(i.price)}`, 24, y); ctx.textAlign = 'right'; ctx.fillText(formatRp(i.qty * i.price), w - 24, y); ctx.textAlign = 'left'; y += 22; });
      ctx.fillText('------------------------------------------', 24, y); y += 22; ctx.font = 'bold 15px monospace'; ctx.fillText('TOTAL', 24, y); ctx.textAlign = 'right'; ctx.fillText(formatRp(trx.grandTotal), w - 24, y);
      ctx.textAlign = 'left'; y += 22; ctx.font = '12px monospace'; ctx.fillText(`Bayar (${trx.method})`, 24, y); ctx.textAlign = 'right'; ctx.fillText(formatRp(trx.cashPaid), w - 24, y);
      ctx.textAlign = 'left'; y += 18; ctx.fillText('Kembalian', 24, y); ctx.textAlign = 'right'; ctx.fillText(formatRp(trx.change), w - 24, y);
      ctx.textAlign = 'center'; y += 38; ctx.fillText('TERIMA KASIH ATAS KUNJUNGAN ANDA', w / 2, y);
      const link = document.createElement('a'); link.download = `struk-${trx.receiptNo}.png`; link.href = canvas.toDataURL('image/png'); link.click();
      showToast('Struk PNG berhasil diunduh!', 'success');
    }

    function renderPpobView() {
      document.getElementById('ppob-service-cards').innerHTML = Object.entries(PPOB_SERVICES).map(([key, srv]) => `<button onclick="window.selectPpobService('${key}')" class="p-3 rounded-2xl border-2 text-left transition-all ${state.ppobActiveType === key ? 'border-idm-blue bg-blue-50 text-idm-blue shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-idm-blue/40'}"><i data-lucide="${srv.icon}" class="w-5 h-5 mb-2"></i><p class="text-xs font-extrabold leading-tight">${srv.title}</p><p class="text-[10px] text-slate-500 mt-0.5">Admin ${formatRp(srv.admin)}</p></button>`).join('');
      selectPpobService(state.ppobActiveType); refreshIcons();
    }
    function selectPpobService(key) {
      state.ppobActiveType = key; const srv = PPOB_SERVICES[key];
      document.getElementById('ppob-form-title').innerHTML = `<i data-lucide="${srv.icon}" class="w-4 h-4 text-idm-blue"></i><span>${srv.title}</span>`;
      document.getElementById('ppob-target-label').textContent = srv.label;
      document.getElementById('ppob-provider').innerHTML = srv.providers.map(p => `<option value="${p}">${p}</option>`).join('');
      updatePpobPreview(); refreshIcons();
    }
    function setPpobNominal(val) { document.getElementById('ppob-nominal').value = val; updatePpobPreview(); }
    function updatePpobPreview() {
      const srv = PPOB_SERVICES[state.ppobActiveType], nom = Number(document.getElementById('ppob-nominal').value || 0);
      document.getElementById('ppob-preview-nominal').textContent = formatRp(nom);
      document.getElementById('ppob-preview-admin').textContent = formatRp(srv.admin);
      document.getElementById('ppob-preview-total').textContent = formatRp(nom + srv.admin);
    }
    function addPpobToCart() {
      const srv = PPOB_SERVICES[state.ppobActiveType], provider = document.getElementById('ppob-provider').value, target = document.getElementById('ppob-target').value.trim(), nom = Number(document.getElementById('ppob-nominal').value || 0);
      if (!target || nom <= 0) { showToast('Lengkapi nomor tujuan dan nominal!', 'error'); return; }
      state.cart.push({ id: Date.now(), sku: 'PPOB', name: `${provider} (${target})`, price: nom + srv.admin, cost: nom, promoType: 'none', promoValue: 0, qty: 1, isSpecialItem: true, isPpob: true, isCashOut: state.ppobActiveType === 'tarik' && provider.includes('Tarik'), cashOutAmount: state.ppobActiveType === 'tarik' && provider.includes('Tarik') ? nom : 0 });
      switchTab('pos'); renderCart(); showToast(`${provider} ditambahkan ke keranjang!`, 'success');
    }

    function updateShiftOpen() {
      state.shift.cashierName = document.getElementById('shift-cashier-name').value.trim() || 'Kasir';
      state.shift.period = document.getElementById('shift-period').value;
      state.shift.initialCash = Number(document.getElementById('shift-initial-cash').value || 0);
      document.getElementById('header-shift-info').textContent = `${state.shift.period} • Kasir: ${state.shift.cashierName}`;
      renderShiftSummary(); showToast('Data shift aktif diperbarui!', 'success');
    }
    function renderShiftSummary() {
      const cashSales = state.transactions.filter(t => t.method === 'Tunai').reduce((s, t) => s + t.grandTotal, 0);
      const qris = state.transactions.filter(t => t.method === 'QRIS').reduce((s, t) => s + t.grandTotal, 0);
      const debit = state.transactions.filter(t => t.method === 'Kartu Debit/Kredit').reduce((s, t) => s + t.grandTotal, 0);
      const ewallet = state.transactions.filter(t => t.method === 'E-Wallet').reduce((s, t) => s + t.grandTotal, 0);
      const cashOut = state.transactions.reduce((s, t) => s + t.items.filter(i => i.isCashOut).reduce((a, b) => a + (b.cashOutAmount || 0), 0), 0);
      document.getElementById('shift-summary-initial').textContent = formatRp(state.shift.initialCash);
      document.getElementById('shift-summary-cash-sales').textContent = formatRp(cashSales);
      document.getElementById('shift-summary-cash-out').textContent = '-' + formatRp(cashOut);
      document.getElementById('shift-summary-expected').textContent = formatRp(state.shift.initialCash + cashSales - cashOut);
      document.getElementById('shift-summary-qris').textContent = formatRp(qris);
      document.getElementById('shift-summary-debit').textContent = formatRp(debit);
      document.getElementById('shift-summary-ewallet').textContent = formatRp(ewallet);
      calculateShiftDiff();
    }
    function calculateShiftDiff() {
      const actualVal = document.getElementById('shift-actual-cash').value, box = document.getElementById('shift-diff-box'), txt = document.getElementById('shift-diff-text');
      if (actualVal === '') { txt.textContent = 'Belum dihitung'; box.className = 'p-3 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-between text-xs font-bold'; return; }
      const cashSales = state.transactions.filter(t => t.method === 'Tunai').reduce((s, t) => s + t.grandTotal, 0);
      const cashOut = state.transactions.reduce((s, t) => s + t.items.filter(i => i.isCashOut).reduce((a, b) => a + (b.cashOutAmount || 0), 0), 0);
      const diff = Number(actualVal) - (state.shift.initialCash + cashSales - cashOut);
      if (diff === 0) { txt.textContent = 'PAS (Rp0)'; box.className = 'p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-between text-xs font-extrabold'; }
      else if (diff > 0) { txt.textContent = `LEBIH ${formatRp(diff)}`; box.className = 'p-3 rounded-xl bg-blue-50 border border-blue-200 text-idm-blue flex items-center justify-between text-xs font-extrabold'; }
      else { txt.textContent = `KURANG ${formatRp(Math.abs(diff))}`; box.className = 'p-3 rounded-xl bg-red-50 border border-red-200 text-idm-red flex items-center justify-between text-xs font-extrabold'; }
    }

    function renderAdminDashboard() {
      const revenue = state.transactions.reduce((s, t) => s + t.grandTotal, 0), count = state.transactions.length;
      document.getElementById('kpi-revenue').textContent = formatRp(revenue);
      document.getElementById('kpi-trx-count').textContent = count;
      document.getElementById('kpi-avg-basket').textContent = formatRp(count > 0 ? Math.round(revenue / count) : 0);
      document.getElementById('kpi-low-stock').textContent = state.products.filter(p => p.stock <= p.minStock).length;
      const catSales = {}, prodSales = {};
      state.transactions.forEach(t => t.items.forEach(i => { const prod = state.products.find(p => p.id === i.id); const cat = prod ? prod.category : (i.isPpob ? 'PPOB & Digital' : 'Lainnya'); catSales[cat] = (catSales[cat] || 0) + (i.qty * i.price); prodSales[i.name] = (prodSales[i.name] || 0) + i.qty; }));
      const entries = Object.entries(catSales), chartEl = document.getElementById('admin-category-chart');
      chartEl.innerHTML = !entries.length ? `<p class="text-xs text-slate-400 py-6 text-center">Belum ada transaksi hari ini.</p>` : entries.map(([cat, val]) => `<div><div class="flex justify-between text-xs font-bold mb-1"><span class="text-slate-700">${cat}</span><span class="text-idm-blue">${formatRp(val)}</span></div><div class="w-full h-3 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-gradient-to-r from-idm-blue to-blue-400 rounded-full" style="width:${Math.max(8, Math.round((val / Math.max(...entries.map(e => e[1]))) * 100))}%"></div></div></div>`).join('');
      const top = Object.entries(prodSales).sort((a, b) => b[1] - a[1]).slice(0, 5);
      document.getElementById('admin-best-sellers').innerHTML = !top.length ? `<p class="text-xs text-slate-400 py-6 text-center">Belum ada produk terjual.</p>` : top.map(([name, qty], i) => `<div class="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 text-xs"><span class="font-bold text-slate-800 truncate">${i + 1}. ${name}</span><span class="px-2 py-0.5 rounded-full bg-idm-yellow text-slate-900 font-extrabold shrink-0">${qty} terjual</span></div>`).join('');
    }

    function renderAdminInventory() {
      const q = (document.getElementById('admin-inv-search')?.value || '').trim().toLowerCase();
      document.getElementById('admin-inventory-tbody').innerHTML = state.products.filter(p => !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)).map(p => {
        const status = p.stock <= 0 ? 'Habis' : (p.stock <= p.minStock ? 'Menipis' : 'Aman');
        const badgeClass = p.stock <= 0 ? 'bg-red-100 text-idm-red' : (p.stock <= p.minStock ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700');
        return `<tr class="hover:bg-slate-50"><td class="py-2.5 px-3 font-mono text-[11px] text-slate-500">${p.sku}</td><td class="py-2.5 px-3 font-bold text-slate-900">${p.name}</td><td class="py-2.5 px-3 text-slate-600">${p.category}</td><td class="py-2.5 px-3 text-right">${formatRp(p.cost)}</td><td class="py-2.5 px-3 text-right font-bold text-idm-blue">${formatRp(p.price)}</td><td class="py-2.5 px-3 text-right text-emerald-700 font-semibold">${formatRp(p.price - p.cost)}</td><td class="py-2.5 px-3 text-center font-extrabold">${p.stock} ${p.unit}</td><td class="py-2.5 px-3 text-center"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeClass}">${status}</span></td><td class="py-2.5 px-3 text-center"><div class="flex items-center justify-center gap-1"><button onclick="window.openStockAdjust(${p.id})" class="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white font-bold text-[10px]">+ Stok</button><button onclick="window.openProductModal(${p.id})" class="px-2 py-1 rounded-lg bg-blue-50 text-idm-blue hover:bg-idm-blue hover:text-white font-bold text-[10px]">Edit</button></div></td></tr>`;
      }).join('');
    }
    function renderAdminMutations() {
      document.getElementById('mutation-count-label').textContent = `${state.mutations.length} catatan`;
      document.getElementById('admin-mutation-tbody').innerHTML = state.mutations.map(m => {
        const badge = m.type === 'Restock' ? 'bg-emerald-100 text-emerald-700' : (m.type === 'Terjual' ? 'bg-blue-100 text-idm-blue' : 'bg-amber-100 text-amber-800');
        return `<tr><td class="py-2 px-3 font-mono text-[11px] text-slate-500">${m.time}</td><td class="py-2 px-3 font-semibold text-slate-900">${m.productName}</td><td class="py-2 px-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${badge}">${m.type}</span></td><td class="py-2 px-3 text-center font-extrabold">${m.qty}</td><td class="py-2 px-3 text-slate-600">${m.note}</td></tr>`;
      }).join('');
    }

    function openProductModal(id = null) {
      document.getElementById('prod-edit-id').value = id || '';
      if (id) {
        const p = state.products.find(x => x.id === id);
        document.getElementById('modal-product-title').textContent = 'Edit Produk';
        document.getElementById('prod-sku').value = p.sku; document.getElementById('prod-name').value = p.name; document.getElementById('prod-category').value = p.category;
        document.getElementById('prod-unit').value = p.unit; document.getElementById('prod-cost').value = p.cost; document.getElementById('prod-price').value = p.price;
        document.getElementById('prod-stock').value = p.stock; document.getElementById('prod-min-stock').value = p.minStock;
      } else {
        document.getElementById('modal-product-title').textContent = 'Tambah Produk Baru';
        document.getElementById('prod-sku').value = '899' + Math.floor(100000000 + Math.random() * 899999999);
        document.getElementById('prod-name').value = ''; document.getElementById('prod-unit').value = 'pcs'; document.getElementById('prod-cost').value = '';
        document.getElementById('prod-price').value = ''; document.getElementById('prod-stock').value = 20; document.getElementById('prod-min-stock').value = 5;
      }
      document.getElementById('modal-product').classList.remove('hidden');
    }
    function saveProduct() {
      const id = document.getElementById('prod-edit-id').value, sku = document.getElementById('prod-sku').value.trim(), name = document.getElementById('prod-name').value.trim();
      const category = document.getElementById('prod-category').value, unit = document.getElementById('prod-unit').value.trim() || 'pcs';
      const cost = Number(document.getElementById('prod-cost').value || 0), price = Number(document.getElementById('prod-price').value || 0);
      const stock = Number(document.getElementById('prod-stock').value || 0), minStock = Number(document.getElementById('prod-min-stock').value || 5);
      if (!sku || !name || price <= 0) { showToast('Lengkapi SKU, nama barang, dan harga jual!', 'error'); return; }
      if (id) { Object.assign(state.products.find(x => x.id == id), { sku, name, category, unit, cost, price, stock, minStock }); showToast('Produk berhasil diperbarui!', 'success'); }
      else { state.products.push({ id: Date.now(), sku, name, category, unit, cost, price, stock, minStock, promoType: 'none', promoValue: 0 }); state.mutations.unshift({ time: nowTimeStr().slice(0, 5), productName: name, type: 'Restock', qty: '+' + stock, note: 'Stok awal produk baru' }); showToast('Produk baru berhasil ditambahkan!', 'success'); }
      closeModal('modal-product'); renderAdminInventory(); renderAdminMutations();
    }
    function openStockAdjust(id) {
      const p = state.products.find(x => x.id === id);
      document.getElementById('adj-prod-id').value = p.id; document.getElementById('adj-prod-name').textContent = p.name;
      document.getElementById('adj-current-stock').textContent = `${p.stock} ${p.unit}`; document.getElementById('adj-qty').value = 10; document.getElementById('adj-note').value = '';
      document.getElementById('modal-stock-adjust').classList.remove('hidden');
    }
    function submitStockAdjustment() {
      const id = Number(document.getElementById('adj-prod-id').value), type = document.getElementById('adj-type').value, qty = Number(document.getElementById('adj-qty').value || 0);
      const note = document.getElementById('adj-note').value.trim() || (type === 'Restock' ? 'Restock gudang' : 'Opname fisik'), p = state.products.find(x => x.id === id); if (!p) return;
      if (type === 'Restock') { p.stock += qty; state.mutations.unshift({ time: nowTimeStr().slice(0, 5), productName: p.name, type: 'Restock', qty: `+${qty}`, note }); }
      else { p.stock = qty; state.mutations.unshift({ time: nowTimeStr().slice(0, 5), productName: p.name, type: 'Opname', qty: `=${qty}`, note }); }
      closeModal('modal-stock-adjust'); renderAdminInventory(); renderAdminMutations(); showToast(`Stok ${p.name} diperbarui menjadi ${p.stock}!`, 'success');
    }

    function renderAdminPromos() {
      document.getElementById('promo-min-spend-input').value = state.tebusMinSpend;
      document.getElementById('admin-promo-tbody').innerHTML = state.products.map(p => `<tr><td class="py-2 px-3 font-bold text-slate-900">${p.name}</td><td class="py-2 px-3 text-right">${formatRp(p.price)}</td><td class="py-2 px-3"><select id="promo-type-${p.id}" class="px-2 py-1 rounded-lg border border-slate-300 text-xs"><option value="none" ${p.promoType === 'none' ? 'selected' : ''}>Normal (Tanpa Promo)</option><option value="discount" ${p.promoType === 'discount' ? 'selected' : ''}>Diskon Persen (%)</option><option value="special" ${p.promoType === 'special' ? 'selected' : ''}>Harga Spesial (Rp)</option><option value="b2g1" ${p.promoType === 'b2g1' ? 'selected' : ''}>Beli 2 Gratis 1</option></select></td><td class="py-2 px-3"><input id="promo-val-${p.id}" type="number" min="0" value="${p.promoValue || 0}" class="w-28 px-2 py-1 rounded-lg border border-slate-300 text-xs" /></td><td class="py-2 px-3 text-center"><button onclick="window.saveProductPromo(${p.id})" class="px-3 py-1 rounded-lg bg-idm-blue text-white font-bold text-[11px]">Simpan</button></td></tr>`).join('');
    }
    function saveTebusMinSpend() { state.tebusMinSpend = Number(document.getElementById('promo-min-spend-input').value || 0); showToast(`Minimal belanja Tebus Murah diatur ke ${formatRp(state.tebusMinSpend)}`, 'success'); }
    function saveProductPromo(id) { const p = state.products.find(x => x.id === id); if (!p) return; p.promoType = document.getElementById(`promo-type-${id}`).value; p.promoValue = Number(document.getElementById(`promo-val-${id}`).value || 0); showToast(`Promo ${p.name} disimpan!`, 'success'); }

    function renderAdminTransactions() {
      const q = (document.getElementById('admin-trx-search')?.value || '').trim().toLowerCase(), method = document.getElementById('admin-trx-method')?.value || 'all';
      const filtered = state.transactions.filter(t => (!q || t.receiptNo.toLowerCase().includes(q) || t.cashier.toLowerCase().includes(q)) && (method === 'all' || t.method === method));
      const grossSales = state.transactions.reduce((s, t) => s + t.grandTotal, 0), totalCogs = state.transactions.reduce((s, t) => s + t.totalCost, 0);
      document.getElementById('report-gross-sales').textContent = formatRp(grossSales);
      document.getElementById('report-total-cogs').textContent = formatRp(totalCogs);
      document.getElementById('report-gross-profit').textContent = formatRp(grossSales - totalCogs);
      document.getElementById('admin-trx-tbody').innerHTML = !filtered.length ? `<tr><td colspan="6" class="text-center py-6 text-slate-400">Belum ada riwayat transaksi.</td></tr>` : filtered.map((t, i) => `<tr class="hover:bg-slate-50"><td class="py-2.5 px-3 font-mono font-bold text-idm-blue">${t.receiptNo}</td><td class="py-2.5 px-3 text-slate-600">${t.time}</td><td class="py-2.5 px-3">${t.cashier}</td><td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px]">${t.method}</span></td><td class="py-2.5 px-3 text-right font-extrabold">${formatRp(t.grandTotal)}</td><td class="py-2.5 px-3 text-center"><button onclick="window.reprintReceipt(${i})" class="px-2.5 py-1 rounded-lg bg-idm-blue/10 text-idm-blue hover:bg-idm-blue hover:text-white font-bold text-[10px]">Lihat Struk</button></td></tr>`).join('');
    }
    function reprintReceipt(idx) { const t = state.transactions[idx]; if (!t) return; state.lastReceipt = t; showReceiptModal(t); }

    Object.assign(window, {
      switchRole, switchTab, selectCategory, clearPosSearch, openQuickScannerHint,
      handleBarcodeEnter, renderPosCatalog, addToCartById, addTebusMurah,
      changeCartQty, removeCartItem, clearCart, lookupMember, removeMember,
      holdCurrentTransaction, openHeldModal, resumeHeld, openCheckoutModal,
      selectPaymentMethod, setQuickCash, updateCheckoutChange, completeTransaction,
      downloadReceiptPNG, closeModal, selectPpobService, setPpobNominal,
      updatePpobPreview, addPpobToCart, updateShiftOpen, calculateShiftDiff,
      renderAdminInventory, openProductModal, saveProduct, openStockAdjust,
      submitStockAdjustment, saveTebusMinSpend, saveProductPromo, renderAdminTransactions,
      reprintReceipt
    });

    function startClock() { const el = document.getElementById('header-clock'); if (el) el.textContent = nowTimeStr() + ' WIB'; }
    window.addEventListener('DOMContentLoaded', () => { renderNav(); renderCategoryPills(); renderPosCatalog(); renderCart(); renderPpobView(); refreshIcons(); startClock(); setInterval(startClock, 1000); });
  </script>
</body>
</html>" → Memperbaiki logika POS, pencarian barcode, subtab kasir, keranjang belanja, kalkulator kembalian, pemesanan WhatsApp, dan pencetakan struk thermal tanpa error
2. **[01.04]** "<!DOCTYPE html>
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
3. **[01.00]** "HAPUS total halaman hero/landing page ("Solusi Kasir Cepat Berbasis Offline-First" dan kartu "Terminal Shift A-01"). Saya TIDAK mau ada landing page.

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
4. **[00.58]** "Tolong perbarui struktur `customHtml` website **IndoMart Point POS** agar **halaman Kasir dan halaman Supervisor benar-benar terpisah** namun tetap berbagi data state yang sama (katalog 19 produk, stok, transaksi, mutasi, promo, member PoinKu, dan shift) dengan desain persis seperti `indomart_point_pos_final_2.html` (Light Mode: Biru `#0052A5`, Biru Gelap `#003E7E`, Kuning `#FACC15`, Merah `#DC2626`, latar `#F1F5F9`, font `Plus Jakarta Sans` & `JetBrains Mono`).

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
5. **[00.55]** "Tolong perbaiki total `customHtml` website **IndoMart Point POS** ini agar **tampilan dan seluruh fiturnya sama persis dengan versi terang (Light Mode) khas minimarket modern** dan **semua tombol 100% bisa diklik tanpa ada kode JavaScript yang bocor ke tampilan**.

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
6. **[00.52]** "Fokus Revisi (Integrasi UI/UX Full-Featured POS & PostgreSQL Sync):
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
