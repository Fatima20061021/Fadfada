import { useState } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0a0a0f;
    color: #e8e4d9;
    font-family: 'Space Mono', monospace;
  }

  :root {
    --hacker: #00ff9d;
    --hipster: #ff6b6b;
    --gold: #f5c842;
    --dim: #2a2a3a;
    --text: #e8e4d9;
    --muted: #6b6b8a;
  }

  .root {
    min-height: 100vh;
    background: #0a0a0f;
    padding: 0 0 80px 0;
  }

  /* HERO */
  .hero {
    position: relative;
    overflow: hidden;
    padding: 60px 24px 48px;
    text-align: center;
    border-bottom: 1px solid #1a1a2e;
  }

  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 20% 50%, rgba(0,255,157,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 60% 50% at 80% 50%, rgba(255,107,107,0.07) 0%, transparent 70%);
    pointer-events: none;
  }

  .hero-eyebrow {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.3em;
    color: var(--muted);
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  .hero-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(42px, 8vw, 80px);
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.02em;
    margin-bottom: 20px;
  }

  .hero-title .green { color: var(--hacker); }
  .hero-title .red { color: var(--hipster); }

  .hero-sub {
    font-size: 12px;
    color: var(--muted);
    max-width: 480px;
    margin: 0 auto 32px;
    line-height: 1.8;
    letter-spacing: 0.05em;
  }

  .legend {
    display: flex;
    justify-content: center;
    gap: 32px;
    flex-wrap: wrap;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    letter-spacing: 0.15em;
    color: var(--muted);
  }

  .legend-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
  }

  /* TABS */
  .tabs {
    display: flex;
    justify-content: center;
    gap: 4px;
    padding: 32px 24px 0;
    flex-wrap: wrap;
  }

  .tab {
    background: none;
    border: 1px solid var(--dim);
    color: var(--muted);
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    padding: 8px 18px;
    cursor: pointer;
    transition: all 0.2s;
    border-radius: 2px;
  }

  .tab:hover { border-color: var(--muted); color: var(--text); }
  .tab.active-hacker { border-color: var(--hacker); color: var(--hacker); background: rgba(0,255,157,0.05); }
  .tab.active-hipster { border-color: var(--hipster); color: var(--hipster); background: rgba(255,107,107,0.05); }
  .tab.active-shared { border-color: var(--gold); color: var(--gold); background: rgba(245,200,66,0.05); }

  /* PHASE CONTAINER */
  .phases {
    max-width: 960px;
    margin: 0 auto;
    padding: 40px 24px 0;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  /* PHASE CARD */
  .phase {
    border: 1px solid var(--dim);
    border-radius: 4px;
    overflow: hidden;
    transition: border-color 0.2s;
  }

  .phase:hover { border-color: #3a3a5a; }

  .phase-header {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 20px 24px;
    cursor: pointer;
    background: #0e0e1a;
    user-select: none;
  }

  .phase-header:hover { background: #12121f; }

  .phase-num {
    font-family: 'Syne', sans-serif;
    font-size: 36px;
    font-weight: 800;
    line-height: 1;
    opacity: 0.15;
    min-width: 48px;
  }

  .phase-meta { flex: 1; }

  .phase-label {
    font-size: 10px;
    letter-spacing: 0.25em;
    color: var(--muted);
    margin-bottom: 4px;
  }

  .phase-title {
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }

  .phase-duration {
    font-size: 10px;
    letter-spacing: 0.15em;
    color: var(--muted);
    margin-top: 4px;
  }

  .phase-goal-badge {
    display: none;
  }

  @media(min-width: 600px) {
    .phase-goal-badge {
      display: block;
      font-size: 10px;
      letter-spacing: 0.12em;
      padding: 5px 12px;
      border-radius: 2px;
      border: 1px solid currentColor;
      opacity: 0.7;
      max-width: 180px;
      text-align: center;
      line-height: 1.5;
    }
  }

  .phase-chevron {
    font-size: 12px;
    color: var(--muted);
    transition: transform 0.2s;
    margin-left: 8px;
  }

  .phase-chevron.open { transform: rotate(90deg); }

  .phase-body {
    border-top: 1px solid var(--dim);
    padding: 24px;
    display: none;
  }

  .phase-body.open { display: block; }

  /* TRACKS */
  .tracks {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
  }

  @media(min-width: 700px) {
    .tracks { grid-template-columns: 1fr 1fr; }
    .tracks.single { grid-template-columns: 1fr; }
  }

  .track { }

  .track-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 10px;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    margin-bottom: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--dim);
  }

  .track-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }

  .skill-list { display: flex; flex-direction: column; gap: 8px; }

  .skill-item {
    display: flex;
    gap: 10px;
    align-items: flex-start;
  }

  .skill-tag {
    font-size: 9px;
    letter-spacing: 0.15em;
    padding: 2px 7px;
    border-radius: 2px;
    flex-shrink: 0;
    margin-top: 2px;
    font-weight: 700;
  }

  .tag-hacker { background: rgba(0,255,157,0.12); color: var(--hacker); }
  .tag-hipster { background: rgba(255,107,107,0.12); color: var(--hipster); }
  .tag-shared { background: rgba(245,200,66,0.12); color: var(--gold); }
  .tag-core { background: rgba(139,139,200,0.12); color: #8b8bc8; }

  .skill-text { font-size: 12px; color: #c8c4b8; line-height: 1.5; }
  .skill-name { color: var(--text); font-weight: 700; }

  /* MILESTONE */
  .milestone {
    margin-top: 20px;
    padding: 16px 20px;
    border-radius: 3px;
    border-left: 3px solid var(--gold);
    background: rgba(245,200,66,0.04);
  }

  .milestone-label {
    font-size: 9px;
    letter-spacing: 0.3em;
    color: var(--gold);
    margin-bottom: 6px;
    text-transform: uppercase;
  }

  .milestone-text { font-size: 12px; color: #c8c4b8; line-height: 1.6; }

  /* FILTER NOTICE */
  .filter-bar {
    max-width: 960px;
    margin: 0 auto;
    padding: 16px 24px 0;
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 0.1em;
  }
`;

const phases = [
  {
    num: "01",
    label: "Phase 01 — Foundation",
    title: "Build the Base",
    duration: "Months 1–2",
    goal: "You can both build something real",
    tracks: [
      {
        role: "hacker",
        label: "The Hacker",
        skills: [
          { tag: "core", name: "HTML & CSS Mastery", desc: "Semantic HTML5, CSS Grid/Flexbox, responsive design without frameworks." },
          { tag: "core", name: "JavaScript ES6+", desc: "DOM, async/await, fetch API. Write clean, readable JS — no jQuery." },
          { tag: "hacker", name: "Git & GitHub", desc: "Branching, PRs, conventional commits. This is your professional backbone." },
          { tag: "hacker", name: "Terminal Comfort", desc: "Navigate, manage files, run scripts — the command line is your home." },
          { tag: "hacker", name: "VS Code + Extensions", desc: "ESLint, Prettier, GitLens. Set up a workflow that makes you fast." },
        ]
      },
      {
        role: "hipster",
        label: "The Hipster",
        skills: [
          { tag: "core", name: "Figma Fundamentals", desc: "Components, auto-layout, design tokens. Build reusable systems, not one-offs." },
          { tag: "hipster", name: "Typography & Color Theory", desc: "Type scales, font pairing, contrast ratios, WCAG accessibility basics." },
          { tag: "hipster", name: "UI Fundamentals", desc: "Spacing systems (4/8pt grid), visual hierarchy, gestalt principles." },
          { tag: "hipster", name: "Inspiration Discipline", desc: "Daily study of Dribbble, Awwwards, Behance. Reverse-engineer what makes great design great." },
          { tag: "shared", name: "Client Psychology 101", desc: "What does a local business owner actually fear? What do they want to feel? Learn to speak their language." },
        ]
      }
    ],
    milestone: "Milestone: Both of you build the same landing page — him in Figma, you in HTML/CSS. Compare. Iterate. This is your first collaboration loop."
  },
  {
    num: "02",
    label: "Phase 02 — The Craft",
    title: "Level Up the Stack",
    duration: "Months 3–5",
    goal: "You build fast, secure & beautiful sites",
    tracks: [
      {
        role: "hacker",
        label: "The Hacker",
        skills: [
          { tag: "hacker", name: "React (or Next.js)", desc: "Components, hooks, state management. Next.js for SEO-critical Algerian business sites." },
          { tag: "hacker", name: "Performance Engineering", desc: "Lighthouse scores, image optimization (WebP/AVIF), lazy loading, Core Web Vitals." },
          { tag: "hacker", name: "Basic Backend (Node.js)", desc: "Contact forms, APIs, simple data — enough to go full-stack on small projects." },
          { tag: "hacker", name: "Web Security Fundamentals", desc: "HTTPS everywhere, OWASP Top 10, XSS/CSRF/SQL injection prevention. This is your competitive edge." },
          { tag: "hacker", name: "Hosting & Deployment", desc: "Vercel, Netlify, VPS basics. Understand DNS, domains, SSL certs — the whole delivery chain." },
        ]
      },
      {
        role: "hipster",
        label: "The Hipster",
        skills: [
          { tag: "hipster", name: "UI Component Systems", desc: "Build a shared Figma component library for Fadfada. Every project pulls from this system." },
          { tag: "hipster", name: "UX Research Basics", desc: "User flows, wireframing, simple usability testing. Design for Algerian users, not Silicon Valley." },
          { tag: "hipster", name: "Motion & Microinteractions", desc: "Figma Smart Animate, prototyping interactions. Make clients feel the difference." },
          { tag: "hipster", name: "Mobile-First Mindset", desc: "Algeria is mobile-heavy. Design mobile experiences that feel native, not squeezed." },
          { tag: "shared", name: "Branding Basics", desc: "Logo principles, brand identity systems. Offer this as an add-on service from day one." },
        ]
      }
    ],
    milestone: "Milestone: Build your first real project for a friend or family business. No money, full quality. Document everything — this is Portfolio Entry #1."
  },
  {
    num: "03",
    label: "Phase 03 — The Edge",
    title: "Develop Your Superpower",
    duration: "Months 6–8",
    goal: "You have skills no local competitor has",
    tracks: [
      {
        role: "hacker",
        label: "The Hacker",
        skills: [
          { tag: "hacker", name: "Security Auditing", desc: "Learn to scan sites and produce a simple 'Security Report.' This becomes a sales weapon — audit a prospect for free, then sell the fix." },
          { tag: "hacker", name: "SEO Engineering", desc: "Technical SEO: structured data, sitemaps, meta, page speed. Make businesses findable in Oran, Algiers, everywhere." },
          { tag: "hacker", name: "CMS Integration", desc: "Sanity, Strapi, or WordPress (headless). Clients need to update content — give them power without breaking the design." },
          { tag: "hacker", name: "Analytics & Monitoring", desc: "GA4, Hotjar, uptime monitoring. Deliver a monthly report showing the site is alive and improving." },
        ]
      },
      {
        role: "hipster",
        label: "The Hipster",
        skills: [
          { tag: "hipster", name: "Advanced Figma Workflows", desc: "Variables, advanced prototyping, developer handoff. Zero interpretation errors when you pass designs to code." },
          { tag: "hipster", name: "Conversion-Focused Design", desc: "CTA placement, trust signals, social proof. Design that doesn't just look good — it sells." },
          { tag: "hipster", name: "Arabic & Bilingual Design", desc: "RTL layouts, Arabic typography, bilingual UX. This is a massive local advantage no international agency can match." },
          { tag: "hipster", name: "Photography Art Direction", desc: "How to direct a client's photo shoot, source stock that doesn't look fake, edit for web." },
        ]
      }
    ],
    milestone: "Milestone: Complete 2–3 paid projects. Build a case study for each: before/after screenshots, metrics, testimonial. Your portfolio starts telling a story."
  },
  {
    num: "04",
    label: "Phase 04 — The Agency",
    title: "Build Fadfada",
    duration: "Months 9–12",
    goal: "You operate as a real business",
    tracks: [
      {
        role: "hacker",
        label: "The Hacker",
        skills: [
          { tag: "hacker", name: "The Flagship Portfolio Site", desc: "Build fadfada.dz (or .com). This is your magnum opus — every technique you know goes here." },
          { tag: "hacker", name: "Maintenance Packages", desc: "Set up automated backups, security scanning, uptime alerts. Sell monthly retainers — recurring revenue is agency survival." },
          { tag: "hacker", name: "Process & Documentation", desc: "Standardize how you onboard clients, gather assets, deploy. A process makes you scalable." },
          { tag: "shared", name: "Pricing & Proposals", desc: "Learn value-based pricing. Stop thinking 'how long will this take' — think 'what is this worth to their business.'" },
        ]
      },
      {
        role: "hipster",
        label: "The Hipster",
        skills: [
          { tag: "hipster", name: "Fadfada Brand Identity", desc: "Design the agency brand: logo, color system, typography, tone of voice. You eat your own cooking." },
          { tag: "hipster", name: "Case Study Design", desc: "Turn every project into a beautifully designed case study PDF and web page. This closes clients." },
          { tag: "hipster", name: "Pitch Decks", desc: "Design a killer agency presentation. Walk into a business and leave them with something they keep." },
          { tag: "shared", name: "Local Networking", desc: "Attend Chamber of Commerce events, startup meetups, university events in Oran/Algiers. Clients come from trust, not ads." },
        ]
      }
    ],
    milestone: "Milestone: Launch Fadfada publicly. Have 5 case studies live. Make your first official paid pitch to a business you don't know personally."
  },
  {
    num: "05",
    label: "Phase 05 — Scale",
    title: "Dominate the Market",
    duration: "Year 2+",
    goal: "You are the go-to agency in Algeria",
    tracks: [
      {
        role: "hacker",
        label: "The Hacker",
        skills: [
          { tag: "hacker", name: "E-commerce Expertise", desc: "Shopify or WooCommerce for Algerian merchants. Integrate local payment solutions (BaridiMob, CIB)." },
          { tag: "hacker", name: "Web App Development", desc: "Booking systems, portals, dashboards. Move up the value chain — apps charge 5–10x what sites do." },
          { tag: "hacker", name: "Team Technical Lead", desc: "Learn to review others' code, set standards, onboard junior devs as you grow." },
        ]
      },
      {
        role: "hipster",
        label: "The Hipster",
        skills: [
          { tag: "hipster", name: "Brand Strategy", desc: "Go beyond visual design — offer positioning, messaging, and market differentiation for clients." },
          { tag: "hipster", name: "Video & Motion Graphics", desc: "Social media content, explainer videos. The highest-engagement content type in the Algerian market." },
          { tag: "shared", name: "Thought Leadership", desc: "Write articles, post on LinkedIn, speak at events. Become the faces of modern web in Algeria. Visibility = inbound clients." },
          { tag: "shared", name: "Agency Operations", desc: "Contracts, invoicing, project management tools. Run Fadfada like a company, not a side hustle." },
        ]
      }
    ],
    milestone: "The dream: You're booked 2 months ahead. Businesses in Oran know the name Fadfada. You've proven that Algeria deserves — and will pay for — world-class digital work."
  },
];

const tagColors = { hacker: "tag-hacker", hipster: "tag-hipster", shared: "tag-shared", core: "tag-core" };
const tagLabels = { hacker: "DEV", hipster: "DESIGN", shared: "BOTH", core: "CORE" };

export default function App() {
  const [openPhases, setOpenPhases] = useState({ 0: true });
  const [filter, setFilter] = useState("all");

  const togglePhase = (i) => setOpenPhases(p => ({ ...p, [i]: !p[i] }));

  const filterTabs = [
    { id: "all", label: "Full Roadmap" },
    { id: "hacker", label: "The Hacker" },
    { id: "hipster", label: "The Hipster" },
    { id: "shared", label: "Together" },
  ];

  const filterClass = (id) => {
    if (id === filter) {
      if (id === "hacker") return "tab active-hacker";
      if (id === "hipster") return "tab active-hipster";
      if (id === "shared") return "tab active-shared";
      return "tab active-hacker";
    }
    return "tab";
  };

  const filteredTracks = (tracks) => {
    if (filter === "all") return tracks;
    if (filter === "hacker") return tracks.filter(t => t.role === "hacker");
    if (filter === "hipster") return tracks.filter(t => t.role === "hipster");
    if (filter === "shared") {
      return tracks.map(t => ({
        ...t,
        skills: t.skills.filter(s => s.tag === "shared" || s.tag === "core")
      })).filter(t => t.skills.length > 0);
    }
    return tracks;
  };

  const phaseColor = (phase) => {
    const colors = ["#00ff9d", "#ff6b6b", "#a78bfa", "#f5c842", "#38bdf8"];
    return colors[parseInt(phase.num) - 1] || "#00ff9d";
  };

  return (
    <>
      <style>{style}</style>
      <div className="root">
        {/* HERO */}
        <div className="hero">
          <div className="hero-eyebrow">Fadfada Agency · Oran, Algeria</div>
          <h1 className="hero-title">
            <span className="green">HACK</span> THE<br />
            <span className="red">UGLY</span> WEB
          </h1>
          <p className="hero-sub">
            A 12-month roadmap for two builders on a mission.<br />
            One writes bulletproof code. One designs unforgettable experiences.<br />
            Together, they kill the ugly Algerian web.
          </p>
          <div className="legend">
            <div className="legend-item"><div className="legend-dot" style={{background:"#00ff9d"}} /> The Hacker</div>
            <div className="legend-item"><div className="legend-dot" style={{background:"#ff6b6b"}} /> The Hipster</div>
            <div className="legend-item"><div className="legend-dot" style={{background:"#f5c842"}} /> Both</div>
            <div className="legend-item"><div className="legend-dot" style={{background:"#8b8bc8"}} /> Core (Everyone)</div>
          </div>
        </div>

        {/* TABS */}
        <div className="tabs">
          {filterTabs.map(t => (
            <button key={t.id} className={filterClass(t.id)} onClick={() => setFilter(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {filter !== "all" && (
          <div className="filter-bar">
            Showing: {filterTabs.find(t=>t.id===filter)?.label} skills only
          </div>
        )}

        {/* PHASES */}
        <div className="phases">
          {phases.map((phase, i) => {
            const color = phaseColor(phase);
            const tracks = filteredTracks(phase.tracks);
            const isOpen = !!openPhases[i];
            return (
              <div className="phase" key={i} style={isOpen ? {borderColor: color + "40"} : {}}>
                <div className="phase-header" onClick={() => togglePhase(i)}>
                  <div className="phase-num" style={{color}}>{phase.num}</div>
                  <div className="phase-meta">
                    <div className="phase-label">{phase.label}</div>
                    <div className="phase-title">{phase.title}</div>
                    <div className="phase-duration">{phase.duration}</div>
                  </div>
                  <div className="phase-goal-badge" style={{color}}>
                    {phase.goal}
                  </div>
                  <div className={`phase-chevron ${isOpen ? "open" : ""}`}>▶</div>
                </div>

                <div className={`phase-body ${isOpen ? "open" : ""}`}>
                  <div className={`tracks ${tracks.length === 1 ? "single" : ""}`}>
                    {tracks.map((track, j) => (
                      <div className="track" key={j}>
                        <div className="track-header">
                          <div className="track-dot" style={{
                            background: track.role === "hacker" ? "#00ff9d" : track.role === "hipster" ? "#ff6b6b" : "#f5c842"
                          }} />
                          <span style={{
                            color: track.role === "hacker" ? "#00ff9d" : track.role === "hipster" ? "#ff6b6b" : "#f5c842"
                          }}>{track.label}</span>
                        </div>
                        <div className="skill-list">
                          {track.skills.map((skill, k) => (
                            <div className="skill-item" key={k}>
                              <div className={`skill-tag ${tagColors[skill.tag]}`}>{tagLabels[skill.tag]}</div>
                              <div className="skill-text">
                                <span className="skill-name">{skill.name} — </span>
                                {skill.desc}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {(filter === "all" || filter === "shared") && (
                    <div className="milestone">
                      <div className="milestone-label">✦ Milestone</div>
                      <div className="milestone-text">{phase.milestone}</div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
