import { THEME_PALETTES } from "@/data/presets";
import { resolveCtaHref } from "@/lib/agentEngine";
import type { LandingPageData } from "@/types/generator";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function generateStandaloneHtml(page: LandingPageData): string {
  const palette = THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha;
  const ctaLabel =
    page.ctaText ||
    page.cta.buttonText ||
    page.hero.primaryCta ||
    "Hubungi via WhatsApp";
  const ctaHref = resolveCtaHref(page);

  const statsHtml = page.hero.stats
    .map(
      (stat) => `
        <div class="stat-card">
          <div class="stat-value">${escapeHtml(stat.value)}</div>
          <div class="stat-label">${escapeHtml(stat.label)}</div>
        </div>`
    )
    .join("");

  const challengesHtml = page.challengeSolution.challenges
    .map((item) => `<li><span>✕</span><p>${escapeHtml(item)}</p></li>`)
    .join("");

  const solutionsHtml = page.challengeSolution.solutions
    .map((item) => `<li><span>✓</span><p>${escapeHtml(item)}</p></li>`)
    .join("");

  const featuresHtml = page.features.items
    .map(
      (feat) => `
        <article class="feature-card">
          <div class="feature-metric">${escapeHtml(feat.metric)}</div>
          <h3>${escapeHtml(feat.title)}</h3>
          <p>${escapeHtml(feat.description)}</p>
        </article>`
    )
    .join("");

  const testimonialsHtml = page.testimonials.items
    .map(
      (item) => `
        <blockquote class="testimonial-card">
          <div class="stars">${"★".repeat(item.rating)}</div>
          <p class="quote">"${escapeHtml(item.quote)}"</p>
          <footer>
            <strong>${escapeHtml(item.name)}</strong>
            <span>${escapeHtml(item.role)}</span>
          </footer>
        </blockquote>`
    )
    .join("");

  const promoHtml = page.promoBanner.enabled
    ? `
  <div class="promo-bar">
    <span class="promo-badge">${escapeHtml(page.promoBanner.badge)}</span>
    <span>${escapeHtml(page.promoBanner.text)}</span>
  </div>`
    : "";

  const aboutNavHtml = page.showAbout
    ? `<a href="#about" class="nav-link nav-link-primary">Tentang Kami</a>`
    : "";

  const aboutHighlightsHtml = (page.aboutHighlights ?? [])
    .map(
      (item, idx) => `
          <div class="about-card">
            <span class="about-num">0${idx + 1}</span>
            <p>${escapeHtml(item)}</p>
          </div>`
    )
    .join("");

  const aboutSectionHtml = page.showAbout
    ? `
    <section id="about" class="about-section">
      <div class="container">
        <div class="eyebrow">Tentang Kami • About</div>
        <h2>${escapeHtml(page.aboutTitle || `Tentang ${page.brandName}`)}</h2>
        <p class="about-desc">${escapeHtml(page.aboutDescription || "")}</p>
        <div class="about-grid">${aboutHighlightsHtml}
        </div>
      </div>
    </section>`
    : "";

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(page.seo.title)}</title>
  <meta name="description" content="${escapeHtml(page.seo.description)}" />
  <meta name="keywords" content="${escapeHtml(page.seo.keywords.join(", "))}" />
  <meta property="og:title" content="${escapeHtml(page.seo.title)}" />
  <meta property="og:description" content="${escapeHtml(page.seo.description)}" />
  <meta property="og:type" content="website" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --primary: ${palette.primary};
      --primary-hover: ${palette.primaryHover};
      --accent: ${palette.accent};
      --page-bg: ${palette.pageBg};
      --surface-bg: ${palette.surfaceBg};
      --subtle-bg: ${palette.subtleBg};
      --border: ${palette.borderColor};
      --heading: ${palette.headingText};
      --body: ${palette.bodyText};
      --muted: ${palette.mutedText};
      --badge-bg: ${palette.badgeBg};
      --badge-text: ${palette.badgeText};
      --on-primary: ${palette.onPrimaryText};
    }
    html { scroll-behavior: smooth; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background: var(--page-bg);
      color: var(--body);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .container { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 24px; }
    .promo-bar {
      background: var(--primary);
      color: var(--on-primary);
      padding: 10px 16px;
      text-align: center;
      font-size: 14px;
      font-weight: 500;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .promo-badge {
      background: rgba(255,255,255,0.2);
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.04em;
    }
    header.site-nav {
      background: var(--surface-bg);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 20;
    }
    .nav-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 0;
      gap: 16px;
    }
    .brand { font-size: 18px; font-weight: 800; color: var(--heading); }
    .nav-links { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
    .nav-link { font-size: 13px; font-weight: 600; color: var(--body); text-decoration: none; }
    .nav-link-primary { color: var(--primary); font-weight: 700; }
    .nav-cta {
      background: var(--primary);
      color: var(--on-primary);
      text-decoration: none;
      padding: 10px 18px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 600;
    }
    .hero {
      background: ${palette.heroGradient};
      padding: 72px 0 64px;
      border-bottom: 1px solid var(--border);
    }
    .badge {
      display: inline-block;
      background: var(--badge-bg);
      color: var(--badge-text);
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 20px;
    }
    .hero h1 {
      font-size: clamp(2rem, 4.5vw, 3.35rem);
      line-height: 1.15;
      color: var(--heading);
      max-width: 780px;
      margin-bottom: 18px;
      font-weight: 800;
    }
    .hero p {
      font-size: 1.08rem;
      color: var(--muted);
      max-width: 640px;
      margin-bottom: 28px;
    }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 40px; }
    .btn-primary {
      background: var(--primary);
      color: var(--on-primary);
      padding: 14px 26px;
      border-radius: 12px;
      text-decoration: none;
      font-weight: 700;
      display: inline-block;
    }
    .btn-secondary {
      background: var(--surface-bg);
      color: var(--heading);
      border: 1px solid var(--border);
      padding: 14px 24px;
      border-radius: 12px;
      text-decoration: none;
      font-weight: 600;
      display: inline-block;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 16px;
    }
    .stat-card {
      background: var(--surface-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 18px 20px;
    }
    .stat-value { font-size: 1.5rem; font-weight: 800; color: var(--primary); }
    .stat-label { font-size: 0.875rem; color: var(--muted); margin-top: 4px; }
    section { padding: 68px 0; }
    .eyebrow {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-weight: 700;
      color: var(--primary);
      margin-bottom: 10px;
    }
    h2 {
      font-size: clamp(1.55rem, 3vw, 2.25rem);
      color: var(--heading);
      margin-bottom: 14px;
      line-height: 1.22;
    }
    .section-subtitle { color: var(--muted); max-width: 640px; margin-bottom: 32px; }
    .about-section {
      background: var(--surface-bg);
      border-bottom: 1px solid var(--border);
    }
    .about-desc {
      color: var(--body);
      max-width: 740px;
      margin-bottom: 28px;
      font-size: 1.02rem;
    }
    .about-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 16px;
    }
    .about-card {
      background: var(--page-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 20px;
    }
    .about-num {
      display: inline-block;
      background: var(--badge-bg);
      color: var(--badge-text);
      font-size: 12px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 8px;
      margin-bottom: 10px;
    }
    .about-card p { font-size: 0.94rem; color: var(--heading); font-weight: 500; }
    .compare-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 20px;
      margin-top: 28px;
    }
    .compare-card {
      background: var(--surface-bg);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 28px;
    }
    .compare-card.solution {
      background: var(--subtle-bg);
      border-color: var(--primary);
    }
    .compare-card h3 { color: var(--heading); margin-bottom: 16px; font-size: 1.15rem; }
    .compare-card ul { list-style: none; display: flex; flex-direction: column; gap: 12px; }
    .compare-card li { display: flex; gap: 10px; align-items: flex-start; font-size: 0.95rem; }
    .compare-card li span { font-weight: 800; color: var(--primary); }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 20px;
    }
    .feature-card {
      background: var(--surface-bg);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 24px;
    }
    .feature-metric {
      display: inline-block;
      background: var(--badge-bg);
      color: var(--badge-text);
      font-size: 12px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 14px;
    }
    .feature-card h3 { color: var(--heading); margin-bottom: 8px; font-size: 1.08rem; }
    .feature-card p { color: var(--muted); font-size: 0.94rem; }
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-top: 28px;
    }
    .testimonial-card {
      background: var(--surface-bg);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 24px;
    }
    .stars { color: #F59E0B; margin-bottom: 10px; letter-spacing: 2px; }
    .quote { color: var(--body); font-size: 0.96rem; margin-bottom: 16px; }
    .testimonial-card footer strong { display: block; color: var(--heading); }
    .testimonial-card footer span { font-size: 0.85rem; color: var(--muted); }
    .cta-box {
      background: var(--primary);
      color: var(--on-primary);
      border-radius: 24px;
      padding: 48px 32px;
      text-align: center;
    }
    .cta-box h2 { color: var(--on-primary); margin-bottom: 12px; }
    .cta-box p { color: var(--on-primary); opacity: 0.9; max-width: 600px; margin: 0 auto 24px; }
    .cta-box .btn-light {
      background: ${palette.onPrimaryText === "#FFFFFF" ? "#ffffff" : "#0B0F19"};
      color: var(--primary);
      padding: 14px 28px;
      border-radius: 12px;
      text-decoration: none;
      font-weight: 800;
      display: inline-block;
    }
    .guarantee { margin-top: 16px; font-size: 0.85rem; opacity: 0.9; }
    footer.site-footer {
      border-top: 1px solid var(--border);
      padding: 28px 0;
      text-align: center;
      font-size: 0.875rem;
      color: var(--muted);
    }
  </style>
</head>
<body>${promoHtml}
  <header class="site-nav">
    <div class="container nav-inner">
      <div class="brand">${escapeHtml(page.brandName)}</div>
      <div class="nav-links">
        ${aboutNavHtml}
        <a href="#solusi" class="nav-link">Tantangan &amp; Solusi</a>
        <a href="#fitur" class="nav-link">Keunggulan</a>
        <a href="${escapeHtml(ctaHref)}" target="_blank" rel="noopener noreferrer" class="nav-cta">${escapeHtml(ctaLabel)}</a>
      </div>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container">
        <div class="badge">${escapeHtml(page.hero.badge)}</div>
        <h1>${escapeHtml(page.hero.headline)}</h1>
        <p>${escapeHtml(page.hero.subheadline)}</p>
        <div class="hero-actions">
          <a href="${escapeHtml(ctaHref)}" target="_blank" rel="noopener noreferrer" class="btn-primary">${escapeHtml(ctaLabel)}</a>
          <a href="#fitur" class="btn-secondary">${escapeHtml(page.hero.secondaryCta)}</a>
        </div>
        <div class="stats-grid">${statsHtml}
        </div>
      </div>
    </section>${aboutSectionHtml}

    <section id="solusi">
      <div class="container">
        <div class="eyebrow">${escapeHtml(page.challengeSolution.sectionEyebrow)}</div>
        <h2>${escapeHtml(page.challengeSolution.sectionTitle)}</h2>
        <div class="compare-grid">
          <div class="compare-card">
            <h3>${escapeHtml(page.challengeSolution.challengeTitle)}</h3>
            <ul>${challengesHtml}</ul>
          </div>
          <div class="compare-card solution">
            <h3>${escapeHtml(page.challengeSolution.solutionTitle)}</h3>
            <ul>${solutionsHtml}</ul>
          </div>
        </div>
      </div>
    </section>

    <section id="fitur">
      <div class="container">
        <div class="eyebrow">${escapeHtml(page.features.sectionEyebrow)}</div>
        <h2>${escapeHtml(page.features.sectionTitle)}</h2>
        <p class="section-subtitle">${escapeHtml(page.features.sectionSubtitle)}</p>
        <div class="features-grid">${featuresHtml}
        </div>
      </div>
    </section>

    <section id="testimoni">
      <div class="container">
        <div class="eyebrow">Bukti Sosial</div>
        <h2>${escapeHtml(page.testimonials.sectionTitle)}</h2>
        <div class="testimonials-grid">${testimonialsHtml}
        </div>
      </div>
    </section>

    <section id="cta">
      <div class="container">
        <div class="cta-box">
          <h2>${escapeHtml(page.cta.headline)}</h2>
          <p>${escapeHtml(page.cta.subheadline)}</p>
          <a href="${escapeHtml(ctaHref)}" target="_blank" rel="noopener noreferrer" class="btn-light">${escapeHtml(ctaLabel)}</a>
          <div class="guarantee">${escapeHtml(page.cta.guaranteeText)}</div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      &copy; ${new Date().getFullYear()} ${escapeHtml(page.brandName)} • Dibangun dengan AI Landing Page Generator (Multi-Agent System)
    </div>
  </footer>
</body>
</html>
`;
}
