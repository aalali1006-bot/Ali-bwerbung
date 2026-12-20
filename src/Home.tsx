/**
 * ALI ALALI – 3D Bewerbungspage
 * Design: Dark Matter / Immersive Scrollytelling
 *
 * ARCHITEKTUR: React rendert nur ein leeres <div id="app-root">.
 * Ein Vanilla-JS-Modul (buildApp) baut den gesamten DOM auf und
 * steuert alle Animationen. Kein React-State, kein Re-Render,
 * keine zerstörten GSAP-Refs.
 *
 * TRANSITION-PRINZIP:
 * 1. Alle Panels liegen position:fixed übereinander
 * 2. Panels 1-5 starten mit display:none
 * 3. goTo(n): inPanel → display:block, Texte opacity:0, dann GSAP-Timeline
 * 4. onComplete: outPanel → display:none
 * Kein Flash möglich: Panel ist unsichtbar bis GSAP es einblendet.
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";

const PROFILE_IMAGE = "https://avatars.githubusercontent.com/u/233315214?s=512&v=4";

// ─── PANEL DATA ──────────────────────────────────────────────────────────────
const PANELS = [
  {
    id: "hero",
    label: "01 / HERO",
    bg: "radial-gradient(circle at 72% 20%, rgba(0,229,255,0.26), transparent 34%), linear-gradient(135deg, #03171d 0%, #05080d 56%, #11142c 100%)",
    accent: "#00e5ff",
    nav: "Hero",
  },
  {
    id: "profil",
    label: "02 / PROFIL",
    bg: "radial-gradient(circle at 20% 82%, rgba(124,58,237,0.24), transparent 36%), linear-gradient(135deg, #10051e 0%, #07080e 54%, #111625 100%)",
    accent: "#7c3aed",
    nav: "Profil",
  },
  {
    id: "erfahrung",
    label: "03 / ERFAHRUNG",
    bg: "linear-gradient(rgba(245,158,11,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.08) 1px, transparent 1px), linear-gradient(135deg, #171005 0%, #07080d 60%, #16100a 100%)",
    accent: "#f59e0b",
    nav: "Erfahrung",
  },
  {
    id: "skills",
    label: "04 / SKILLS",
    bg: "radial-gradient(circle at 70% 50%, rgba(16,185,129,0.22), transparent 38%), linear-gradient(135deg, #04150f 0%, #07080d 54%, #07151a 100%)",
    accent: "#10b981",
    nav: "Skills",
  },
  {
    id: "projekte",
    label: "05 / PROJEKTE",
    bg: "radial-gradient(circle at 50% 0%, rgba(244,63,94,0.22), transparent 34%), linear-gradient(135deg, #18070c 0%, #07080d 54%, #170910 100%)",
    accent: "#f43f5e",
    nav: "Projekte",
  },
  {
    id: "kontakt",
    label: "06 / KONTAKT",
    bg: "radial-gradient(circle at 25% 25%, rgba(249,115,22,0.22), transparent 34%), linear-gradient(135deg, #1c0d05 0%, #07080d 57%, #170b09 100%)",
    accent: "#f97316",
    nav: "Kontakt",
  },
];

// ─── PANEL HTML CONTENT ──────────────────────────────────────────────────────
function getPanelContent(idx: number): string {
  switch (idx) {
    case 0:
      return `
        <div class="panel-inner hero-layout">
          <div class="hero-text">
            <div class="hero-badge">● VERFÜGBAR FÜR NEUE HERAUSFORDERUNGEN</div>
            <h1 class="hero-name">ALI<br>ALALI</h1>
            <p class="hero-sub">Ein junger Bewerber mit Drive und Lust,<br>neue Wege zu gehen.</p>
            <div class="hero-langs">
              <span class="lang-badge">Arabisch <em>Muttersprache</em></span>
              <span class="lang-badge">Deutsch <em>C1</em></span>
              <span class="lang-badge">Englisch <em>C1</em></span>
            </div>
            <div class="hero-btns">
              <a href="mailto:a.alali1006@gmail.com?subject=Kontaktanfrage%20über%20dein%20Portfolio" class="btn-primary">✉ Kontakt aufnehmen</a>
              <button class="btn-ghost" id="btn-scroll-down">Meine Welt ↓</button>
            </div>
          </div>
          <div class="hero-photo-wrap">
            <div class="hero-photo-ring">
              <img src="${PROFILE_IMAGE}" alt="Ali Alali" class="hero-photo"/>
            </div>
            <div class="hero-card card-location">📍 Cham, Bayern</div>
            <div class="hero-card card-status">🚀 Offen für Jobs</div>
          </div>
        </div>
        <div class="scroll-hint">SCROLL</div>`;

    case 1:
      return `
        <div class="panel-inner centered-layout">
          <div class="section-eyebrow">WER ICH BIN</div>
          <h2 class="section-title">Profil</h2>
          <p class="section-body">
            Hey, ich bin Ali. Ein junger Bewerber mit Drive und Lust, neue Wege zu gehen.
            Was mich ausmacht: Ich packe Dinge direkt an, lerne schnell und arbeite gerne im Team.
            Technik und neue Ideen faszinieren mich – deshalb will ich mich in einem starken
            Unternehmen einbringen, mich weiterentwickeln und zeigen, was ich draufhabe.
          </p>
          <div class="trait-grid">
            <div class="trait-card">💡 Lernbereitschaft</div>
            <div class="trait-card">🤝 Teamfähigkeit</div>
            <div class="trait-card">⚡ Eigeninitiative</div>
            <div class="trait-card">🎯 Zielstrebigkeit</div>
            <div class="trait-card">🔧 Technologieaffinität</div>
            <div class="trait-card">🌍 Mehrsprachig</div>
          </div>
        </div>`;

    case 2:
      return `
        <div class="panel-inner">
          <div class="section-eyebrow">MEIN WEG</div>
          <h2 class="section-title">Erfahrung</h2>
          <div class="timeline">
            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-content">
                <div class="tl-date">Jan 2026 – heute</div>
                <div class="tl-company">Bergbauer Kanzlei</div>
                <div class="tl-role">Buchhaltung & Kanzleiorganisation</div>
                <p class="tl-desc">Belegerfassung, Mandantenunterlagen, Steuer- und Rechnungswesen</p>
              </div>
            </div>
            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-content">
                <div class="tl-date">Aug – Sep 2025</div>
                <div class="tl-company">Fielmann – Cham</div>
                <div class="tl-role">Optik & Kundenservice</div>
                <p class="tl-desc">Brillenservice, Reparatur, Gläserschleifen, Kundenzufriedenheit</p>
              </div>
            </div>
            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-content">
                <div class="tl-date">Okt 2024 – Jan 2025</div>
                <div class="tl-company">Deichmann – Cham</div>
                <div class="tl-role">Verkauf & Lager</div>
                <p class="tl-desc">Verkauf, Lagerorganisation, Kasse, Kundenberatung</p>
              </div>
            </div>
            <div class="tl-item">
              <div class="tl-dot"></div>
              <div class="tl-content">
                <div class="tl-date">Jul – Sep 2024</div>
                <div class="tl-company">Betten Duscher – Roding</div>
                <div class="tl-role">Büro & Administration</div>
                <p class="tl-desc">Kalender, E-Mails, Telefon, Dokumentenmanagement</p>
              </div>
            </div>
          </div>
        </div>`;

    case 3:
      return `
        <div class="panel-inner centered-layout">
          <div class="section-eyebrow">WAS ICH KANN</div>
          <h2 class="section-title">Skills</h2>
          <div class="skills-grid">
            <div class="skill-group">
              <div class="skill-group-title">Hard Skills</div>
              <div class="skill-bar-wrap"><span>Microsoft Word</span><div class="skill-bar"><div class="skill-fill" style="--w:85%"></div></div></div>
              <div class="skill-bar-wrap"><span>Microsoft Excel</span><div class="skill-bar"><div class="skill-fill" style="--w:80%"></div></div></div>
              <div class="skill-bar-wrap"><span>Microsoft PowerPoint</span><div class="skill-bar"><div class="skill-fill" style="--w:85%"></div></div></div>
              <div class="skill-bar-wrap"><span>Microsoft Outlook</span><div class="skill-bar"><div class="skill-fill" style="--w:80%"></div></div></div>
            </div>
            <div class="skill-group">
              <div class="skill-group-title">Soft Skills</div>
              <div class="soft-skills">
                <span class="soft-badge">Loyalität</span>
                <span class="soft-badge">Flexibilität</span>
                <span class="soft-badge">Hilfsbereitschaft</span>
                <span class="soft-badge">Zielstrebigkeit</span>
                <span class="soft-badge">Lernbereitschaft</span>
                <span class="soft-badge">Verantwortungsbewusstsein</span>
              </div>
              <div class="skill-group-title" style="margin-top:1.5rem">Ausbildung</div>
              <div class="edu-list">
                <div class="edu-item">📚 BSZ FOS/BOS Cham (2023–2024)</div>
                <div class="edu-item">🏫 Johann-Brunner-Mittelschule (2021–2023)</div>
                <div class="edu-item">✦ Data Science and AI · WBS Coding School (07/2025–08/2026)</div>
              </div>
              <div class="skill-group-title" style="margin-top:1.25rem">Weiterbildungen & Zertifikate</div>
              <div class="cert-categories">
                <div class="cert-category-label">AI & Cybersecurity</div>
                <div class="cert-list">
                  <div class="cert-item"><strong>Claude Certified Architect – Foundations</strong><span>Anthropic · 2026</span></div>
                  <div class="cert-item"><strong>AI Agents for Cybersecurity</strong><span>LinkedIn Learning · 2026</span></div>
                  <div class="cert-item"><strong>Artificial Intelligence Foundations: Neural Networks</strong><span>LinkedIn Learning · 2026</span></div>
                </div>
                <div class="cert-category-label">Data Science & AI</div>
                <div class="cert-list">
                  <div class="cert-item"><strong>Career Essentials in Data Analysis</strong><span>Microsoft & LinkedIn · 2026</span></div>
                  <div class="cert-item"><strong>Career Essentials in Generative AI</strong><span>Microsoft & LinkedIn · 2026</span></div>
                </div>
                <div class="cert-category-label">Webentwicklung</div>
                <div class="cert-list">
                  <div class="cert-item"><strong>Become a Full-Stack Web Developer</strong><span>LinkedIn Learning · 2026</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>`;

    case 4:
      return `
        <div class="panel-inner centered-layout">
          <div class="section-eyebrow">WAS ICH GEBAUT UND VERÖFFENTLICHT HABE</div>
          <h2 class="section-title">GitHub-Projekte</h2>
          <div class="project-grid">
            <div class="project-card">
              <div class="project-icon">☁</div>
              <div class="project-title">Secure Azure Workload Lab</div>
              <div class="project-year">PUBLIC · AZURE SECURITY</div>
              <p class="project-desc">Ein dokumentiertes Azure-Lab mit Terraform, Least-Privilege-RBAC, Key-Vault-Härtung, Log Analytics, KQL-Detections, Incident Response und automatisierten GitHub-Actions-Checks.</p>
              <div class="project-tags"><span>Terraform</span><span>Azure</span><span>RBAC</span><span>KQL</span></div>
              <a class="project-link" href="https://github.com/aalali1006-bot/azure-cloud-security-portfolio" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
            </div>
            <div class="project-card">
              <div class="project-icon">▣</div>
              <div class="project-title">TaxSecure Portal</div>
              <div class="project-year">PUBLIC · SECURE CLIENT PORTAL</div>
              <p class="project-desc">Ein sicherheitsorientiertes Portal-Konzept für Steuerkanzleien mit rollenbasiertem Zugriff, geschützten Dokumenten-Workflows, Audit-Nachweisen und datensparsamen Teams-Übergaben.</p>
              <div class="project-tags"><span>TypeScript</span><span>RBAC</span><span>Audit</span><span>Security</span></div>
              <a class="project-link" href="https://github.com/aalali1006-bot/taxsecure-portal" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
            </div>
            <div class="project-card">
              <div class="project-icon">⌘</div>
              <div class="project-title">Alali.dev</div>
              <div class="project-year">WEB · APP · SECURITY</div>
              <p class="project-desc">Mein öffentliches Web- und App-Portfolio — mit digitalen Projekten, E-Commerce-Erfahrung und dem Anspruch, Technik verständlich, sauber und sicher umzusetzen.</p>
              <div class="project-tags"><span>React</span><span>TypeScript</span><span>E-Commerce</span></div>
              <a class="project-link" href="https://alali-dev.business/portfolio" target="_blank" rel="noopener noreferrer">Portfolio ansehen ↗</a>
            </div>
          </div>
          <a class="github-profile-link" href="https://github.com/aalali1006-bot" target="_blank" rel="noopener noreferrer">Alle öffentlichen Repositories auf GitHub ↗</a>
        </div>`;

    case 5:
      return `
        <div class="panel-inner centered-layout">
          <div class="section-eyebrow">LASS UNS REDEN</div>
          <h2 class="section-title">Bereit für den nächsten Schritt?</h2>
          <p class="section-body">Ich bin offen für neue Herausforderungen und freue mich über jede Nachricht. Lass uns gemeinsam etwas bewegen.</p>
          <div class="contact-btns">
            <a href="mailto:a.alali1006@gmail.com?subject=Kontaktanfrage%20über%20dein%20Portfolio" class="btn-primary">✉ E-Mail schreiben</a>
          </div>
          <div class="contact-info-grid">
            <div class="contact-info-item">✉ a.alali1006@gmail.com</div>
            <div class="contact-info-item">📍 Bayern, Deutschland</div>
          </div>
        </div>`;

    default:
      return "";
  }
}

// ─── TRANSITION CONFIGS ──────────────────────────────────────────────────────
// Each transition defines how the OUT panel leaves and IN panel enters
const TRANSITIONS = [
  // 0→1: Zoom portal – scale up and out, scale in from tiny
  {
    out: { scale: 1.8, opacity: 0, filter: "blur(20px)" },
    in:  { from: { scale: 0.05, opacity: 0, filter: "blur(30px)" }, ease: "power3.out" },
  },
  // 1→2: Flip left – rotate Y out, rotate Y in
  {
    out: { rotationY: -90, opacity: 0, transformOrigin: "right center" },
    in:  { from: { rotationY: 90, opacity: 0, transformOrigin: "left center" }, ease: "power2.out" },
  },
  // 2→3: Slide up warp – slide up with skew
  {
    out: { y: "-100%", skewY: 5, opacity: 0 },
    in:  { from: { y: "100%", skewY: -5, opacity: 0 }, ease: "expo.out" },
  },
  // 3→4: Diagonal slash – slide diagonal
  {
    out: { x: "-60%", y: "-60%", scale: 0.3, opacity: 0, rotation: -15 },
    in:  { from: { x: "60%", y: "60%", scale: 0.3, opacity: 0, rotation: 15 }, ease: "power4.out" },
  },
  // 4→5: Scale dissolve – scale down and fade, scale up and fade in
  {
    out: { scale: 0.1, opacity: 0, filter: "blur(40px)" },
    in:  { from: { scale: 3, opacity: 0, filter: "blur(40px)" }, ease: "power3.out" },
  },
];

// ─── MAIN APP BUILDER ────────────────────────────────────────────────────────
function buildApp(root: HTMLElement) {
  // Preload the public profile image first. Panel artwork is CSS-only so it also works on Netlify.
  const imageUrls = [
    PROFILE_IMAGE,
  ];

  // ── Build DOM ──────────────────────────────────────────────────────────────
  root.innerHTML = `
    <style>
      /* ── Reset & Base ── */
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { overflow: hidden; width: 100%; height: 100%; background: #000; }

      /* ── Loader ── */
      #loader {
        position: fixed; inset: 0; z-index: 9999;
        background: #000;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center;
        gap: 2rem;
      }
      #loader-name {
        font-family: 'Space Grotesk', sans-serif;
        font-size: clamp(2rem, 6vw, 5rem);
        font-weight: 800;
        letter-spacing: 0.3em;
        color: #fff;
        text-transform: uppercase;
      }
      #loader-name span { color: #00e5ff; }
      #loader-bar-wrap {
        width: 200px; height: 2px;
        background: rgba(255,255,255,0.1);
        border-radius: 2px;
        overflow: hidden;
      }
      #loader-bar {
        height: 100%;
        background: linear-gradient(90deg, #00e5ff, #7c3aed);
        width: 0%;
        transition: width 0.3s ease;
      }
      #loader-pct {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.75rem;
        letter-spacing: 0.2em;
        color: rgba(255,255,255,0.4);
      }

      /* ── Navigation ── */
      #nav {
        position: fixed; top: 0; left: 0; right: 0;
        z-index: 100;
        padding: 1.25rem 2.5rem;
        display: flex; align-items: center; justify-content: space-between;
        background: linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%);
        backdrop-filter: blur(0px);
        transition: backdrop-filter 0.3s;
      }
      #nav-logo {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 1.1rem; font-weight: 700;
        color: #fff; letter-spacing: 0.05em;
        display: flex; align-items: center; gap: 0.6rem;
      }
      #nav-logo .logo-dot {
        width: 32px; height: 32px;
        background: linear-gradient(135deg, #00e5ff, #7c3aed);
        border-radius: 8px;
        display: flex; align-items: center; justify-content: center;
        font-size: 0.9rem; font-weight: 800;
      }
      #nav-links {
        display: flex; gap: 2rem;
        list-style: none;
      }
      #nav-links li a {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem; font-weight: 500;
        color: rgba(255,255,255,0.6);
        text-decoration: none;
        letter-spacing: 0.05em;
        transition: color 0.2s;
        cursor: pointer;
      }
      #nav-links li a:hover,
      #nav-links li a.active { color: #fff; }
      #nav-cta {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem; font-weight: 600;
        color: #000;
        background: #00e5ff;
        border: none; border-radius: 100px;
        padding: 0.5rem 1.25rem;
        cursor: pointer;
        transition: transform 0.15s, box-shadow 0.15s;
        text-decoration: none;
      }
      #nav-cta:hover { transform: scale(1.05); box-shadow: 0 0 20px rgba(0,229,255,0.4); }

      /* ── Dot Nav ── */
      #dot-nav {
        position: fixed; right: 1.5rem; top: 50%;
        transform: translateY(-50%);
        z-index: 100;
        display: flex; flex-direction: column; gap: 0.75rem;
      }
      .dot-nav-item {
        width: 8px; height: 8px;
        border-radius: 50%;
        background: rgba(255,255,255,0.25);
        cursor: pointer;
        transition: all 0.3s;
      }
      .dot-nav-item.active {
        background: #00e5ff;
        box-shadow: 0 0 10px #00e5ff;
        transform: scale(1.5);
      }

      /* ── Panels ── */
      .panel {
        position: fixed; inset: 0;
        overflow: hidden;
        will-change: transform, opacity;
      }
      .panel-bg {
        position: absolute; inset: -5%;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        transform: scale(1.1);
      }
      .panel-overlay {
        position: absolute; inset: 0;
        background: linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 100%);
      }
      .panel-label {
        position: absolute; bottom: 1.5rem; left: 2rem;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.7rem; font-weight: 600;
        letter-spacing: 0.25em;
        color: rgba(255,255,255,0.35);
        text-transform: uppercase;
      }

      /* ── Panel Inner ── */
      .panel-inner {
        position: relative; z-index: 2;
        height: 100%; width: 100%;
        padding: 6rem 2.5rem 4rem;
        display: flex; flex-direction: column;
        justify-content: center;
      }
      .centered-layout {
        align-items: center;
        text-align: center;
        max-width: 900px;
        margin: 0 auto;
        width: 100%;
      }

      /* ── Typography ── */
      .section-eyebrow {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.7rem; font-weight: 600;
        letter-spacing: 0.3em;
        color: var(--accent, #00e5ff);
        margin-bottom: 1rem;
        opacity: 0;
        transform: translateY(20px);
      }
      .section-title {
        font-family: 'Space Grotesk', sans-serif;
        font-size: clamp(2.5rem, 6vw, 5rem);
        font-weight: 800;
        color: #fff;
        line-height: 1;
        margin-bottom: 1.5rem;
        opacity: 0;
        transform: translateY(30px);
      }
      .section-body {
        font-family: 'DM Sans', sans-serif;
        font-size: clamp(0.95rem, 2vw, 1.1rem);
        color: rgba(255,255,255,0.7);
        line-height: 1.7;
        max-width: 600px;
        margin-bottom: 2.5rem;
        opacity: 0;
        transform: translateY(20px);
      }
      .centered-layout .section-body { margin-left: auto; margin-right: auto; }

      /* ── Hero Layout ── */
      .hero-layout {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 2rem;
        max-width: 1200px;
        margin: 0 auto;
        width: 100%;
        padding-top: 5rem;
      }
      .hero-text { flex: 1; max-width: 560px; }
      .hero-badge {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.7rem; font-weight: 600;
        letter-spacing: 0.2em;
        color: #00e5ff;
        margin-bottom: 1.5rem;
        opacity: 0;
        transform: translateY(20px);
      }
      .hero-name {
        font-family: 'Space Grotesk', sans-serif;
        font-size: clamp(4rem, 10vw, 8rem);
        font-weight: 900;
        color: #fff;
        line-height: 0.9;
        margin-bottom: 1.5rem;
        opacity: 0;
        transform: translateY(40px);
        letter-spacing: -0.02em;
      }
      .hero-sub {
        font-family: 'DM Sans', sans-serif;
        font-size: clamp(1rem, 2vw, 1.2rem);
        color: rgba(255,255,255,0.65);
        line-height: 1.6;
        margin-bottom: 2rem;
        opacity: 0;
        transform: translateY(20px);
      }
      .hero-langs {
        display: flex; flex-wrap: wrap; gap: 0.5rem;
        margin-bottom: 2rem;
        opacity: 0;
        transform: translateY(20px);
      }
      .lang-badge {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.8rem;
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 100px;
        padding: 0.3rem 0.9rem;
        color: rgba(255,255,255,0.7);
      }
      .lang-badge em { color: #00e5ff; font-style: normal; margin-left: 0.3rem; }
      .hero-btns {
        display: flex; flex-wrap: wrap; gap: 1rem;
        opacity: 0;
        transform: translateY(20px);
      }
      .hero-photo-wrap {
        position: relative;
        flex-shrink: 0;
        opacity: 0;
        transform: translateX(40px);
      }
      .hero-photo-ring {
        width: clamp(260px, 35vw, 420px);
        height: clamp(260px, 35vw, 420px);
        border-radius: 50%;
        overflow: hidden;
        border: 2px solid rgba(0,229,255,0.3);
        box-shadow: 0 0 60px rgba(0,229,255,0.15), 0 0 120px rgba(124,58,237,0.1);
      }
      .hero-photo { width: 100%; height: 100%; object-fit: cover; }
      .hero-card {
        position: absolute;
        background: rgba(255,255,255,0.07);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 12px;
        padding: 0.6rem 1rem;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.8rem;
        color: rgba(255,255,255,0.8);
        white-space: nowrap;
      }
      .card-location { top: 10%; right: -10%; }
      .card-status { bottom: 15%; left: -15%; }
      .scroll-hint {
        position: absolute; bottom: 2rem; left: 50%;
        transform: translateX(-50%);
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.65rem; letter-spacing: 0.3em;
        color: rgba(255,255,255,0.3);
        display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
        opacity: 0;
      }
      .scroll-hint::after {
        content: '';
        width: 1px; height: 40px;
        background: linear-gradient(to bottom, rgba(255,255,255,0.3), transparent);
        animation: scrollLine 2s ease-in-out infinite;
      }
      @keyframes scrollLine {
        0%, 100% { transform: scaleY(1); opacity: 0.3; }
        50% { transform: scaleY(0.5); opacity: 0.8; }
      }

      /* ── Buttons ── */
      .btn-primary {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.9rem; font-weight: 600;
        color: #000;
        background: #00e5ff;
        border: none; border-radius: 100px;
        padding: 0.75rem 1.75rem;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex; align-items: center; gap: 0.4rem;
        transition: transform 0.15s, box-shadow 0.15s;
      }
      .btn-primary:hover { transform: scale(1.05); box-shadow: 0 0 25px rgba(0,229,255,0.5); }
      .btn-ghost {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.9rem; font-weight: 500;
        color: rgba(255,255,255,0.8);
        background: transparent;
        border: 1px solid rgba(255,255,255,0.25);
        border-radius: 100px;
        padding: 0.75rem 1.75rem;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex; align-items: center; gap: 0.4rem;
        transition: border-color 0.2s, color 0.2s;
      }
      .btn-ghost:hover { border-color: rgba(255,255,255,0.6); color: #fff; }

      /* ── Trait Grid ── */
      .trait-grid {
        display: grid; grid-template-columns: repeat(3, 1fr);
        gap: 0.75rem; margin-top: 0.5rem;
        opacity: 0; transform: translateY(20px);
      }
      .trait-card {
        background: rgba(255,255,255,0.05);
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 12px;
        padding: 0.75rem 1rem;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem;
        color: rgba(255,255,255,0.75);
        text-align: center;
        transition: background 0.2s, border-color 0.2s;
      }
      .trait-card:hover { background: rgba(255,255,255,0.1); border-color: rgba(0,229,255,0.3); }

      /* ── Timeline ── */
      .timeline {
        display: flex; flex-direction: column; gap: 1.5rem;
        max-width: 700px;
        opacity: 0; transform: translateY(30px);
      }
      .tl-item {
        display: flex; gap: 1.5rem; align-items: flex-start;
      }
      .tl-dot {
        width: 12px; height: 12px; border-radius: 50%;
        background: var(--accent, #f59e0b);
        box-shadow: 0 0 12px var(--accent, #f59e0b);
        flex-shrink: 0; margin-top: 0.35rem;
      }
      .tl-date {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.7rem; font-weight: 600;
        letter-spacing: 0.1em;
        color: var(--accent, #f59e0b);
        margin-bottom: 0.2rem;
      }
      .tl-company {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 1.1rem; font-weight: 700;
        color: #fff;
      }
      .tl-role {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem;
        color: rgba(255,255,255,0.5);
        margin-bottom: 0.3rem;
      }
      .tl-desc {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem;
        color: rgba(255,255,255,0.6);
        line-height: 1.5;
      }

      /* ── Skills ── */
      .skills-grid {
        display: grid; grid-template-columns: 1fr 1fr;
        gap: 3rem; width: 100%; max-width: 800px;
        opacity: 0; transform: translateY(30px);
      }
      .skill-group-title {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.7rem; font-weight: 700;
        letter-spacing: 0.2em;
        color: var(--accent, #10b981);
        margin-bottom: 1rem;
        text-transform: uppercase;
      }
      .skill-bar-wrap {
        display: flex; flex-direction: column; gap: 0.3rem;
        margin-bottom: 0.75rem;
      }
      .skill-bar-wrap span {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem;
        color: rgba(255,255,255,0.7);
        text-align: left;
      }
      .skill-bar {
        height: 4px; background: rgba(255,255,255,0.1);
        border-radius: 4px; overflow: hidden;
      }
      .skill-fill {
        height: 100%;
        width: var(--w, 0%);
        background: linear-gradient(90deg, var(--accent, #10b981), rgba(255,255,255,0.5));
        border-radius: 4px;
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 1s ease 0.5s;
      }
      .panel.active .skill-fill { transform: scaleX(1); }
      .soft-skills {
        display: flex; flex-wrap: wrap; gap: 0.5rem;
        text-align: left;
      }
      .soft-badge {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.78rem;
        border: 1px solid rgba(255,255,255,0.15);
        border-radius: 100px;
        padding: 0.25rem 0.75rem;
        color: rgba(255,255,255,0.65);
      }
      .edu-list { display: flex; flex-direction: column; gap: 0.5rem; text-align: left; }
      .edu-item {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem;
        color: rgba(255,255,255,0.6);
      }
      .cert-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.45rem;
        text-align: left;
      }
      .cert-categories { display: flex; flex-direction: column; gap: 0.35rem; }
      .cert-category-label {
        margin-top: 0.15rem;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.54rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: rgba(16,185,129,0.92);
        text-transform: uppercase;
      }
      .cert-item {
        padding: 0.5rem 0.6rem;
        border: 1px solid rgba(16,185,129,0.22);
        background: rgba(16,185,129,0.055);
        border-radius: 8px;
        min-width: 0;
      }
      .cert-item strong {
        display: block;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.62rem;
        line-height: 1.28;
        color: rgba(255,255,255,0.86);
      }
      .cert-item span {
        display: block;
        margin-top: 0.25rem;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.56rem;
        letter-spacing: 0.04em;
        color: rgba(16,185,129,0.9);
      }

      /* ── Projects ── */
      .project-grid {
        display: grid; grid-template-columns: repeat(3, 1fr);
        gap: 1.25rem; width: 100%; max-width: 900px;
        opacity: 0; transform: translateY(30px);
      }
      .project-card {
        background: rgba(255,255,255,0.04);
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 16px;
        padding: 1.5rem;
        text-align: left;
        transition: background 0.2s, border-color 0.2s, transform 0.2s;
      }
      .project-card:hover {
        background: rgba(255,255,255,0.08);
        border-color: rgba(244,63,94,0.3);
        transform: translateY(-4px);
      }
      .project-icon { font-size: 2rem; margin-bottom: 0.75rem; }
      .project-title {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 1rem; font-weight: 700;
        color: #fff; margin-bottom: 0.25rem;
      }
      .project-year {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.7rem; font-weight: 600;
        letter-spacing: 0.1em;
        color: var(--accent, #f43f5e);
        margin-bottom: 0.75rem;
      }
      .project-desc {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.82rem;
        color: rgba(255,255,255,0.55);
        line-height: 1.5;
        margin-bottom: 1rem;
      }
      .project-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
      .project-tags span {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.7rem;
        background: rgba(255,255,255,0.07);
        border-radius: 100px;
        padding: 0.2rem 0.6rem;
        color: rgba(255,255,255,0.5);
      }
      .project-link {
        display: inline-flex;
        margin-top: 1rem;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: #00e5ff;
        text-decoration: none;
        transition: opacity 0.2s, transform 0.2s;
      }
      .project-link:hover { opacity: 0.75; transform: translateX(3px); }
      .github-profile-link {
        display: inline-flex;
        margin-top: 1.5rem;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        color: rgba(255,255,255,0.78);
        text-decoration: none;
        border: 1px solid rgba(255,255,255,0.18);
        border-radius: 999px;
        padding: 0.55rem 1rem;
        transition: background 0.2s, border-color 0.2s, color 0.2s;
      }
      .github-profile-link:hover {
        background: rgba(0,229,255,0.1);
        border-color: rgba(0,229,255,0.5);
        color: #00e5ff;
      }

      /* ── Contact ── */
      .contact-btns {
        display: flex; gap: 1rem; justify-content: center;
        margin-bottom: 2.5rem;
        opacity: 0; transform: translateY(20px);
      }
      .contact-info-grid {
        display: flex; flex-wrap: wrap; gap: 1.5rem;
        justify-content: center;
        opacity: 0; transform: translateY(20px);
      }
      .contact-info-item {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.9rem;
        color: rgba(255,255,255,0.55);
      }

      /* ── Transition Flash Overlay ── */
      #flash-overlay {
        position: fixed; inset: 0; z-index: 200;
        background: #000;
        opacity: 0;
        pointer-events: none;
      }

      @media (max-width: 768px) {
        .hero-layout { flex-direction: column; padding-top: 6rem; }
        .hero-photo-wrap { order: -1; }
        .hero-photo-ring { width: 200px; height: 200px; }
        .card-location, .card-status { display: none; }
        .trait-grid { grid-template-columns: repeat(2, 1fr); }
        .project-grid { grid-template-columns: 1fr; }
        .skills-grid { grid-template-columns: 1fr; }
        .cert-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .cert-item { padding: 0.4rem 0.5rem; }
        .cert-item strong { font-size: 0.58rem; }
        #nav-links { display: none; }
      }
    </style>

    <!-- Loader -->
    <div id="loader">
      <div id="loader-name">ALI <span>ALALI</span></div>
      <div id="loader-bar-wrap"><div id="loader-bar"></div></div>
      <div id="loader-pct">LOADING 0%</div>
    </div>

    <!-- Flash overlay for transitions -->
    <div id="flash-overlay"></div>

    <!-- Navigation -->
    <nav id="nav">
      <div id="nav-logo">
        <div class="logo-dot">A</div>
        Ali Alali
      </div>
      <ul id="nav-links">
        ${PANELS.map((p, i) => `<li><a data-goto="${i}" class="${i === 0 ? "active" : ""}">${p.nav}</a></li>`).join("")}
      </ul>
      <a href="mailto:a.alali1006@gmail.com?subject=Kontaktanfrage%20über%20dein%20Portfolio" id="nav-cta">Kontakt ↗</a>
    </nav>

    <!-- Dot Navigation -->
    <div id="dot-nav">
      ${PANELS.map((_, i) => `<div class="dot-nav-item ${i === 0 ? "active" : ""}" data-goto="${i}"></div>`).join("")}
    </div>

    <!-- Panels -->
    ${PANELS.map((p, i) => `
      <div class="panel" id="panel-${i}" data-index="${i}" style="display:${i === 0 ? "block" : "none"}; --accent:${p.accent}">
        <div class="panel-bg" style="background:${p.bg}"></div>
        <div class="panel-overlay"></div>
        ${getPanelContent(i)}
        <div class="panel-label">${p.label}</div>
      </div>
    `).join("")}
  `;

  // ── References ─────────────────────────────────────────────────────────────
  const panels = PANELS.map((_, i) => document.getElementById(`panel-${i}`)!);
  const dots = Array.from(document.querySelectorAll<HTMLElement>(".dot-nav-item"));
  const navLinks = Array.from(document.querySelectorAll<HTMLElement>("#nav-links a[data-goto]"));
  const loader = document.getElementById("loader")!;
  const loaderBar = document.getElementById("loader-bar")!;
  const loaderPct = document.getElementById("loader-pct")!;
  const flashOverlay = document.getElementById("flash-overlay")!;

  let current = 0;
  let animating = false;

  // ── Animate panel content in ───────────────────────────────────────────────
  function animateIn(panel: HTMLElement, accent: string) {
    const tl = gsap.timeline();
    const eyebrow = panel.querySelector<HTMLElement>(".section-eyebrow");
    const title = panel.querySelector<HTMLElement>(".section-title, .hero-name");
    const sub = panel.querySelector<HTMLElement>(".section-body, .hero-sub");
    const badge = panel.querySelector<HTMLElement>(".hero-badge");
    const langs = panel.querySelector<HTMLElement>(".hero-langs");
    const btns = panel.querySelector<HTMLElement>(".hero-btns, .contact-btns");
    const photo = panel.querySelector<HTMLElement>(".hero-photo-wrap");
    const scroll = panel.querySelector<HTMLElement>(".scroll-hint");
    const grid = panel.querySelector<HTMLElement>(".trait-grid, .timeline, .skills-grid, .project-grid, .contact-info-grid");

    const ease = "power3.out";
    const dur = 0.7;

    if (badge) tl.to(badge, { opacity: 1, y: 0, duration: dur, ease }, 0);
    if (eyebrow) tl.to(eyebrow, { opacity: 1, y: 0, duration: dur, ease }, 0.05);
    if (title) tl.to(title, { opacity: 1, y: 0, duration: dur + 0.1, ease }, 0.1);
    if (sub) tl.to(sub, { opacity: 1, y: 0, duration: dur, ease }, 0.2);
    if (langs) tl.to(langs, { opacity: 1, y: 0, duration: dur, ease }, 0.3);
    if (btns) tl.to(btns, { opacity: 1, y: 0, duration: dur, ease }, 0.35);
    if (photo) tl.to(photo, { opacity: 1, x: 0, duration: dur + 0.2, ease }, 0.15);
    if (scroll) tl.to(scroll, { opacity: 1, duration: 1, ease: "power2.out" }, 0.8);
    if (grid) tl.to(grid, { opacity: 1, y: 0, duration: dur, ease }, 0.3);

    return tl;
  }

  // ── Reset panel content to initial hidden state ────────────────────────────
  function resetPanel(panel: HTMLElement) {
    const els = panel.querySelectorAll<HTMLElement>(
      ".section-eyebrow, .section-title, .hero-name, .section-body, .hero-sub, " +
      ".hero-badge, .hero-langs, .hero-btns, .hero-photo-wrap, .scroll-hint, " +
      ".trait-grid, .timeline, .skills-grid, .project-grid, .contact-btns, .contact-info-grid"
    );
    gsap.set(Array.from(els), { opacity: 0, y: 20, x: 0 });
    // Special cases
    const title = panel.querySelector<HTMLElement>(".section-title, .hero-name");
    if (title) gsap.set(title, { y: 30 });
    const photo = panel.querySelector<HTMLElement>(".hero-photo-wrap");
    if (photo) gsap.set(photo, { opacity: 0, x: 40, y: 0 });
  }

  // ── Go to panel ────────────────────────────────────────────────────────────
  function goTo(next: number) {
    if (animating || next === current || next < 0 || next >= PANELS.length) return;
    animating = true;

    const outPanel = panels[current];
    const inPanel = panels[next];
    const dir = next > current ? 1 : -1;
    const tIdx = dir > 0 ? current : next;
    const trans = TRANSITIONS[Math.min(tIdx, TRANSITIONS.length - 1)];

    // 1. Reset inPanel content to hidden BEFORE showing it
    resetPanel(inPanel);

    // 2. Show inPanel behind outPanel
    gsap.set(inPanel, { display: "block", zIndex: 1 });
    gsap.set(outPanel, { zIndex: 2 });

    // 3. Set inPanel starting transform
    const inFrom = { ...trans.in.from, opacity: 0 };
    if (dir < 0) {
      // Reverse: invert the "in" starting state
      if ("scale" in inFrom) (inFrom as any).scale = 1 / ((inFrom as any).scale || 1) * 0.5 + 0.5;
      if ("y" in inFrom) (inFrom as any).y = String(inFrom.y).replace("-", "") === String(inFrom.y) ? `-${inFrom.y}` : String(inFrom.y).replace("-", "");
      if ("x" in inFrom) (inFrom as any).x = String(inFrom.x).replace("-", "") === String(inFrom.x) ? `-${inFrom.x}` : String(inFrom.x).replace("-", "");
      if ("rotationY" in inFrom) (inFrom as any).rotationY = -(inFrom as any).rotationY;
      if ("skewY" in inFrom) (inFrom as any).skewY = -(inFrom as any).skewY;
      if ("rotation" in inFrom) (inFrom as any).rotation = -(inFrom as any).rotation;
    }
    gsap.set(inPanel, inFrom);

    // 4. Build master timeline
    const master = gsap.timeline({
      onComplete: () => {
        // Hide outPanel
        gsap.set(outPanel, { display: "none", zIndex: 1 });
        // Mark active
        inPanel.classList.add("active");
        outPanel.classList.remove("active");
        current = next;
        animating = false;
        updateNav(next);
      },
    });

    const outTo: any = { ...trans.out, opacity: 0, duration: 0.55, ease: "power2.in" };
    if (dir < 0) {
      // Reverse out direction
      if ("y" in outTo && typeof outTo.y === "string") outTo.y = outTo.y.startsWith("-") ? outTo.y.slice(1) : `-${outTo.y}`;
      if ("x" in outTo && typeof outTo.x === "string") outTo.x = outTo.x.startsWith("-") ? outTo.x.slice(1) : `-${outTo.x}`;
      if ("rotationY" in outTo) outTo.rotationY = -outTo.rotationY;
      if ("skewY" in outTo) outTo.skewY = -outTo.skewY;
      if ("rotation" in outTo) outTo.rotation = -outTo.rotation;
    }

    // Build the animateIn sub-timeline
    const contentTl = animateIn(inPanel, PANELS[next].accent);

    master
      .to(outPanel, outTo, 0)
      .to(inPanel, {
        scale: 1, opacity: 1, x: 0, y: 0, rotation: 0, rotationY: 0,
        skewY: 0, filter: "blur(0px)",
        duration: 0.65,
        ease: trans.in.ease,
      }, 0.1)
      // Content animates in WHILE panel is sliding in (at t=0.25s)
      .add(contentTl, 0.25);

    return master;
  }

  // ── Update nav state ───────────────────────────────────────────────────────
  function updateNav(idx: number) {
    dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    navLinks.forEach((a, i) => a.classList.toggle("active", i === idx));
  }

  // ── Event listeners ────────────────────────────────────────────────────────
  // Wheel
  let wheelLock = false;
  window.addEventListener("wheel", (e) => {
    if (wheelLock || animating) return;
    wheelLock = true;
    setTimeout(() => { wheelLock = false; }, 800);
    goTo(e.deltaY > 0 ? current + 1 : current - 1);
  }, { passive: true });

  // Touch
  let touchStartY = 0;
  window.addEventListener("touchstart", (e) => { touchStartY = e.touches[0].clientY; }, { passive: true });
  window.addEventListener("touchend", (e) => {
    if (animating) return;
    const diff = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  // Keyboard
  window.addEventListener("keydown", (e) => {
    if (animating) return;
    if (e.key === "ArrowDown" || e.key === "PageDown") goTo(current + 1);
    if (e.key === "ArrowUp" || e.key === "PageUp") goTo(current - 1);
  });

  // Dot nav & nav links
  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", () => {
      const idx = parseInt((el as HTMLElement).dataset.goto || "0");
      goTo(idx);
    });
  });

  // Scroll down button in hero
  document.getElementById("btn-scroll-down")?.addEventListener("click", () => goTo(1));

  // ── Preload images & start ─────────────────────────────────────────────────
  let loaded = 0;
  const total = imageUrls.length;

  function onImageLoad() {
    loaded++;
    const pct = Math.round((loaded / total) * 100);
    loaderBar.style.width = `${pct}%`;
    loaderPct.textContent = `LOADING ${pct}%`;
    if (loaded >= total) startExperience();
  }

  imageUrls.forEach((url) => {
    const img = new Image();
    img.onload = onImageLoad;
    img.onerror = onImageLoad; // count errors too
    img.src = url;
  });

  function startExperience() {
    // Reset panel 0 content first
    resetPanel(panels[0]);
    panels[0].classList.add("active");

    // Hide loader
    gsap.to(loader, {
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      onComplete: () => {
        loader.style.display = "none";
        // Animate panel 0 content in
        animateIn(panels[0], PANELS[0].accent);
      },
    });
  }

  // Expose goTo for debugging
  (window as any).__goTo = goTo;
}

// ─── REACT COMPONENT ─────────────────────────────────────────────────────────
export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const built = useRef(false);

  useEffect(() => {
    if (built.current || !rootRef.current) return;
    built.current = true;
    buildApp(rootRef.current);
  }, []);

  return <div ref={rootRef} style={{ width: "100%", height: "100vh" }} />;
}
