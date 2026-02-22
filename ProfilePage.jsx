import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────
   ALL STYLES — injected once, scoped by prefix
───────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');

.ska-root *, .ska-root *::before, .ska-root *::after { box-sizing: border-box; margin: 0; padding: 0; }
.ska-root {
  --bg: #060810; --bg2: #0b0f1e;
  --surface: rgba(255,255,255,0.04); --surface2: rgba(255,255,255,0.07);
  --border: rgba(255,255,255,0.08); --border2: rgba(99,179,237,0.25);
  --blue: #63b3ed; --blue-b: #90cdf4; --indigo: #7c3aed;
  --purple: #a78bfa; --cyan: #22d3ee; --green: #34d399;
  --text: #f0f4ff; --text2: #94a3b8; --text3: #64748b;
  --grad: linear-gradient(135deg,#63b3ed 0%,#a78bfa 50%,#22d3ee 100%);
  font-family:'Inter',system-ui,sans-serif;
  background:var(--bg); color:var(--text);
  overflow-x:hidden; line-height:1.6;
  scroll-behavior:smooth;
}

/* NAV */
.ska-nav {
  position:fixed; top:0; left:0; right:0; z-index:100;
  padding:16px 40px; display:flex; align-items:center; justify-content:space-between;
  background:rgba(6,8,16,0.7); backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border); transition:background .3s;
}
.ska-nav.scrolled { background:rgba(6,8,16,0.92); }
.ska-brand {
  font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:18px;
  background:var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent;
}
.ska-nav-links { display:flex; gap:32px; }
.ska-nav-links a {
  color:var(--text2); text-decoration:none; font-size:14px; font-weight:500;
  transition:color .2s; position:relative;
}
.ska-nav-links a::after {
  content:''; position:absolute; bottom:-2px; left:0; right:100%;
  height:1px; background:var(--blue); transition:right .3s;
}
.ska-nav-links a:hover { color:var(--blue-b); }
.ska-nav-links a:hover::after { right:0; }
.ska-nav-links a.active { color:var(--blue-b); }
.ska-nav-cta {
  background:var(--grad); border:none; border-radius:8px;
  color:#fff; font-size:14px; font-weight:600; padding:10px 22px;
  cursor:pointer; text-decoration:none; transition:opacity .2s,transform .2s;
}
.ska-nav-cta:hover { opacity:.9; transform:translateY(-1px); }

/* CANVAS */
.ska-canvas { position:fixed; inset:0; z-index:0; pointer-events:none; }

/* PAGE */
.ska-page { position:relative; z-index:1; }
.ska-section { padding:100px 0; }
.ska-container { max-width:1160px; margin:0 auto; padding:0 32px; }

/* HERO */
.ska-hero {
  min-height:100vh; display:flex; flex-direction:column;
  align-items:center; justify-content:center;
  text-align:center; padding:120px 24px 80px; position:relative;
}
.ska-badge {
  display:inline-flex; align-items:center; gap:8px;
  background:rgba(99,179,237,0.1); border:1px solid rgba(99,179,237,0.25);
  border-radius:100px; padding:6px 16px; margin-bottom:32px;
  font-size:13px; font-weight:500; color:var(--blue);
  animation:skaFD .8s ease both;
}
.ska-badge-dot {
  width:6px; height:6px; border-radius:50%; background:var(--green);
  animation:skaPulse 2s infinite;
}
.ska-hero-name {
  font-family:'Space Grotesk',sans-serif;
  font-size:clamp(40px,7vw,80px); font-weight:800; line-height:1.1;
  letter-spacing:-2px;
  background:linear-gradient(135deg,#ffffff 0%,#63b3ed 40%,#a78bfa 70%,#22d3ee 100%);
  -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  animation:skaFD .8s .1s ease both; margin-bottom:16px;
}
.ska-hero-title {
  font-size:clamp(16px,2.5vw,22px); color:var(--text2);
  font-weight:400; letter-spacing:.5px; animation:skaFD .8s .2s ease both; margin-bottom:24px;
}
.ska-hero-title span { color:var(--blue-b); font-weight:600; }
.ska-hero-tagline {
  font-size:clamp(28px,4.5vw,52px); font-family:'Space Grotesk',sans-serif;
  font-weight:700; line-height:1.25; color:#fff;
  max-width:820px; animation:skaFD .8s .3s ease both; margin-bottom:40px;
}
.ska-hero-tagline em {
  font-style:normal; background:var(--grad);
  -webkit-background-clip:text; -webkit-text-fill-color:transparent;
}
.ska-hero-btns {
  display:flex; gap:16px; flex-wrap:wrap; justify-content:center;
  animation:skaFD .8s .4s ease both; margin-bottom:72px;
}
.ska-btn-primary {
  background:var(--grad); border:none; border-radius:12px;
  color:#fff; font-size:16px; font-weight:600; padding:16px 32px;
  cursor:pointer; text-decoration:none;
  box-shadow:0 4px 24px rgba(99,179,237,.3);
  transition:transform .2s,box-shadow .2s; display:inline-block;
}
.ska-btn-primary:hover { transform:translateY(-3px); box-shadow:0 8px 40px rgba(99,179,237,.45); }
.ska-btn-outline {
  background:transparent; border:1px solid var(--border2);
  border-radius:12px; color:var(--blue-b); font-size:16px; font-weight:600;
  padding:16px 32px; cursor:pointer; text-decoration:none; display:inline-block;
  transition:background .2s,transform .2s,border-color .2s;
}
.ska-btn-outline:hover { background:rgba(99,179,237,.08); border-color:var(--blue); transform:translateY(-3px); }

/* IMPACT STRIP */
.ska-strip {
  display:grid; grid-template-columns:repeat(4,1fr); gap:1px;
  background:var(--border); border:1px solid var(--border);
  border-radius:20px; overflow:hidden;
  max-width:900px; width:100%; margin:0 auto;
  animation:skaFU .8s .5s ease both;
}
.ska-strip-card { background:var(--bg2); padding:32px 24px; text-align:center; transition:background .3s; }
.ska-strip-card:hover { background:rgba(99,179,237,.07); }
.ska-strip-num {
  font-family:'Space Grotesk',sans-serif;
  font-size:clamp(28px,4vw,44px); font-weight:800; line-height:1;
  background:var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent;
}
.ska-strip-label { font-size:13px; color:var(--text2); margin-top:8px; font-weight:500; }

/* SCROLL IND */
.ska-scroll { position:absolute; bottom:32px; left:50%; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; gap:8px; color:var(--text3); font-size:12px; font-weight:500; animation:skaFU 1s 1s ease both; }
.ska-scroll-mouse { width:22px; height:34px; border:2px solid var(--border2); border-radius:11px; position:relative; }
.ska-scroll-dot { width:4px; height:6px; background:var(--blue); border-radius:2px; position:absolute; top:6px; left:50%; transform:translateX(-50%); animation:skaScrollB 2s infinite; }

/* SECTION HEADER */
.ska-section-hd { text-align:center; margin-bottom:64px; }
.ska-eyebrow { display:inline-block; font-size:12px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--blue); margin-bottom:16px; }
.ska-section-title { font-family:'Space Grotesk',sans-serif; font-size:clamp(28px,4vw,44px); font-weight:700; color:#fff; line-height:1.2; letter-spacing:-1px; }
.ska-section-title em { font-style:normal; background:var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
.ska-section-sub { font-size:17px; color:var(--text2); margin-top:12px; max-width:600px; margin-left:auto; margin-right:auto; }

/* COMP GRID */
.ska-comp-bg { background:linear-gradient(180deg,var(--bg) 0%,var(--bg2) 100%); }
.ska-comp-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
.ska-comp-card {
  background:var(--surface); border:1px solid var(--border);
  border-radius:16px; padding:28px;
  transition:all .35s; cursor:default; position:relative; overflow:hidden;
  opacity:0; transform:translateY(24px);
}
.ska-comp-card.vis { opacity:1; transform:translateY(0); }
.ska-comp-card::before { content:''; position:absolute; inset:0; background:var(--grad); opacity:0; transition:opacity .35s; border-radius:16px; }
.ska-comp-card:hover { border-color:transparent; transform:translateY(-4px)!important; box-shadow:0 16px 48px rgba(99,179,237,.15); }
.ska-comp-card:hover::before { opacity:.06; }
.ska-comp-card:hover .ska-comp-icon { transform:scale(1.15); }
.ska-comp-icon { font-size:32px; margin-bottom:16px; transition:transform .35s; display:inline-block; }
.ska-comp-tag { display:inline-block; font-size:11px; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:var(--blue); margin-bottom:8px; }
.ska-comp-title { font-size:15px; font-weight:700; color:var(--text); margin-bottom:8px; }
.ska-comp-desc { font-size:13px; color:var(--text2); line-height:1.6; }

/* TIMELINE */
.ska-tl-bg { background:var(--bg2); }
.ska-tl { position:relative; padding-left:40px; }
.ska-tl::before { content:''; position:absolute; left:12px; top:0; bottom:0; width:2px; background:linear-gradient(to bottom,var(--blue) 0%,var(--purple) 50%,var(--cyan) 100%); }
.ska-tl-item { position:relative; margin-bottom:48px; opacity:0; transform:translateX(-20px); transition:all .6s ease; }
.ska-tl-item.vis { opacity:1; transform:translateX(0); }
.ska-tl-dot { position:absolute; left:-32px; top:4px; width:14px; height:14px; border-radius:50%; background:var(--bg2); border:2px solid var(--blue); transition:all .3s; }
.ska-tl-item:hover .ska-tl-dot { background:var(--blue); box-shadow:0 0 12px rgba(99,179,237,.6); }
.ska-tl-meta { display:flex; align-items:center; gap:12px; margin-bottom:12px; flex-wrap:wrap; }
.ska-tl-role { font-family:'Space Grotesk',sans-serif; font-size:20px; font-weight:700; color:#fff; }
.ska-tl-co { font-size:13px; font-weight:600; color:var(--blue); background:rgba(99,179,237,.1); border:1px solid rgba(99,179,237,.2); border-radius:6px; padding:3px 10px; }
.ska-tl-period { font-size:13px; color:var(--text3); margin-left:auto; }
.ska-tl-body { background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:24px; transition:border-color .3s; }
.ska-tl-item:hover .ska-tl-body { border-color:var(--border2); }
.ska-chips { display:flex; flex-wrap:wrap; gap:10px; margin-bottom:16px; }
.ska-chip { background:rgba(99,179,237,.08); border:1px solid rgba(99,179,237,.15); border-radius:100px; padding:4px 12px; font-size:12px; font-weight:600; color:var(--blue-b); }
.ska-chip.g { background:rgba(52,211,153,.08); border-color:rgba(52,211,153,.2); color:var(--green); }
.ska-chip.p { background:rgba(167,139,250,.08); border-color:rgba(167,139,250,.2); color:var(--purple); }
.ska-bullets { list-style:none; padding:0; }
.ska-bullets li { padding:6px 0 6px 20px; font-size:14px; color:var(--text2); position:relative; border-bottom:1px solid rgba(255,255,255,.04); }
.ska-bullets li:last-child { border-bottom:none; }
.ska-bullets li::before { content:'›'; position:absolute; left:0; color:var(--blue); font-size:18px; line-height:1.4; }
.ska-expand { background:none; border:none; color:var(--blue); font-size:13px; font-weight:600; cursor:pointer; padding:0; margin-top:12px; display:inline-flex; align-items:center; gap:6px; transition:color .2s; }
.ska-expand:hover { color:var(--blue-b); }
.ska-extra { overflow:hidden; max-height:0; transition:max-height .4s ease; }
.ska-extra.open { max-height:800px; }

/* IMPACT */
.ska-impact-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
.ska-impact-card {
  background:var(--surface); border:1px solid var(--border);
  border-radius:20px; padding:36px; position:relative; overflow:hidden;
  transition:all .35s; opacity:0; transform:translateY(30px);
}
.ska-impact-card.vis { opacity:1; transform:translateY(0); }
.ska-impact-card:hover { border-color:var(--border2); transform:translateY(-6px)!important; box-shadow:0 0 40px rgba(99,179,237,.15); }
.ska-impact-num { font-family:'Space Grotesk',sans-serif; font-size:52px; font-weight:800; line-height:1; background:var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent; margin-bottom:8px; }
.ska-impact-label { font-size:15px; font-weight:600; color:#fff; margin-bottom:8px; }
.ska-impact-desc { font-size:13px; color:var(--text2); }
.ska-impact-icon { position:absolute; top:24px; right:24px; font-size:36px; opacity:.15; }

/* TECH */
.ska-tech-bg { background:var(--bg2); }
.ska-tech-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:32px; }
.ska-tech-group-title { font-size:12px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--text3); margin-bottom:16px; }
.ska-tech-tags { display:flex; flex-wrap:wrap; gap:10px; }
.ska-tag { background:var(--surface2); border:1px solid var(--border); border-radius:8px; padding:8px 14px; font-size:13px; font-weight:600; color:var(--text2); transition:all .25s; cursor:default; }
.ska-tag:hover { color:var(--blue-b); border-color:var(--border2); background:rgba(99,179,237,.06); transform:translateY(-2px); }
.ska-tag.f { color:var(--blue); border-color:rgba(99,179,237,.3); background:rgba(99,179,237,.07); }

/* PHILOSOPHY */
.ska-quote-wrap { max-width:840px; margin:0 auto; text-align:center; }
.ska-quote-mark { font-size:120px; line-height:.8; background:var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent; opacity:.3; font-family:Georgia,serif; display:block; margin-bottom:16px; }
.ska-quote-text { font-family:'Space Grotesk',sans-serif; font-size:clamp(20px,3vw,30px); font-weight:600; line-height:1.5; color:#fff; }
.ska-quote-text em { font-style:normal; background:var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
.ska-pillars { display:grid; grid-template-columns:repeat(2,1fr); gap:20px; margin-top:64px; }

/* BUILDER */
.ska-builder-bg { background:var(--bg2); }
.ska-levels-track { margin:48px 0 56px; position:relative; padding-top:28px; }
.ska-levels-bar-bg { height:3px; background:var(--border); border-radius:2px; position:absolute; top:8px; left:10%; right:10%; }
.ska-levels-bar-fill { height:3px; border-radius:2px; background:var(--grad); position:absolute; top:8px; left:10%; width:0; transition:width 1.6s cubic-bezier(.4,0,.2,1); }
.ska-levels-bar-fill.anim { width:58%; }
.ska-levels-nodes { display:flex; justify-content:space-between; position:relative; z-index:1; }
.ska-level-node { display:flex; flex-direction:column; align-items:center; gap:14px; flex:1; }
.ska-lv-dot { width:18px; height:18px; border-radius:50%; background:var(--bg2); border:2px solid var(--border); transition:all .3s; }
.ska-level-node.active .ska-lv-dot { background:var(--blue); border-color:var(--blue); box-shadow:0 0 14px rgba(99,179,237,.55); }
.ska-level-node.highlight .ska-lv-dot { background:linear-gradient(135deg,#a78bfa,#63b3ed); border-color:var(--purple); box-shadow:0 0 18px rgba(167,139,250,.5); }
.ska-level-node.dim .ska-lv-dot { opacity:.35; }
.ska-lv-info { text-align:center; }
.ska-lv-num { font-family:'Space Grotesk',sans-serif; font-size:11px; font-weight:700; letter-spacing:1px; color:var(--text3); margin-bottom:3px; }
.ska-lv-name { font-size:12px; font-weight:600; color:var(--text2); margin-bottom:6px; }
.ska-lv-badge { font-size:10px; font-weight:700; letter-spacing:.5px; text-transform:uppercase; padding:3px 9px; border-radius:100px; display:inline-block; }
.ska-lv-badge.team { background:rgba(99,179,237,.12); color:var(--blue); border:1px solid rgba(99,179,237,.3); }
.ska-lv-badge.me { background:rgba(167,139,250,.12); color:var(--purple); border:1px solid rgba(167,139,250,.3); }
.ska-lv-badge.horizon { background:rgba(100,116,139,.08); color:var(--text3); border:1px solid rgba(100,116,139,.15); }
.ska-builder-cards { display:grid; grid-template-columns:repeat(2,1fr); gap:24px; }
.ska-builder-card { background:var(--surface); border:1px solid var(--border); border-radius:16px; padding:32px; transition:all .3s; }
.ska-builder-card:hover { border-color:var(--border2); transform:translateY(-3px); }
.ska-builder-card-title { font-size:16px; font-weight:700; color:#fff; margin-bottom:20px; display:flex; align-items:center; gap:10px; }
.ska-builder-item { display:flex; align-items:flex-start; gap:12px; padding:10px 0; border-bottom:1px solid rgba(255,255,255,.04); font-size:14px; color:var(--text2); line-height:1.5; }
.ska-builder-item:last-child { border-bottom:none; }
.ska-builder-item-ic { font-size:16px; flex-shrink:0; margin-top:1px; }
.ska-builder-item b { color:var(--text); font-weight:600; }
.ska-pillar { text-align:center; padding:32px 24px; background:var(--surface); border:1px solid var(--border); border-radius:16px; transition:all .3s; opacity:0; transform:translateY(20px); }
.ska-pillar.vis { opacity:1; transform:translateY(0); }
.ska-pillar:hover { border-color:var(--border2); transform:translateY(-4px)!important; }
.ska-pillar-icon { font-size:40px; margin-bottom:16px; }
.ska-pillar-title { font-size:17px; font-weight:700; color:#fff; margin-bottom:8px; }
.ska-pillar-desc { font-size:14px; color:var(--text2); }

/* CTA */
.ska-cta-wrap { padding:120px 32px; text-align:center; position:relative; overflow:hidden; }
.ska-cta-glow { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:600px; height:400px; background:radial-gradient(ellipse,rgba(99,179,237,.12) 0%,transparent 70%); pointer-events:none; }
.ska-cta-card { max-width:700px; margin:0 auto; position:relative; background:linear-gradient(135deg,rgba(99,179,237,.08),rgba(124,58,237,.08)); border:1px solid rgba(99,179,237,.2); border-radius:28px; padding:72px 56px; }
.ska-cta-title { font-family:'Space Grotesk',sans-serif; font-size:clamp(28px,4vw,44px); font-weight:800; line-height:1.2; margin-bottom:20px; }
.ska-cta-sub { font-size:17px; color:var(--text2); margin-bottom:40px; }
.ska-cta-btns { display:flex; gap:16px; justify-content:center; flex-wrap:wrap; }

/* FOOTER */
.ska-footer { padding:32px; text-align:center; border-top:1px solid var(--border); font-size:13px; color:var(--text3); }
.ska-footer a { color:var(--blue); text-decoration:none; }

/* CURSOR GLOW */
.ska-cursor { position:fixed; pointer-events:none; z-index:9999; width:300px; height:300px; border-radius:50%; background:radial-gradient(circle,rgba(99,179,237,.07) 0%,transparent 70%); transform:translate(-50%,-50%); transition:left .05s,top .05s; }

/* REVEAL */
.ska-reveal { opacity:0; transform:translateY(30px); transition:all .7s ease; }
.ska-reveal.vis { opacity:1; transform:translateY(0); }

/* ANIMATIONS */
@keyframes skaFD { from{opacity:0;transform:translateY(-20px)} to{opacity:1;transform:translateY(0)} }
@keyframes skaFU { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
@keyframes skaPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.4)} }
@keyframes skaScrollB { 0%,100%{top:6px;opacity:1} 80%{top:16px;opacity:0} }

/* RESPONSIVE */
@media(max-width:768px){
  .ska-nav{padding:14px 20px}
  .ska-nav-links{display:none}
  .ska-comp-grid,.ska-impact-grid,.ska-tech-grid,.ska-pillars,.ska-builder-cards{grid-template-columns:1fr}
  .ska-strip{grid-template-columns:repeat(2,1fr)}
  .ska-tl{padding-left:24px}
  .ska-cta-card{padding:40px 24px}
  .ska-tl-period{margin-left:0;width:100%}
  .ska-lv-name{display:none}
}
`;

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const COMPETENCIES = [
  { tag: "Leadership", icon: "🌐", title: "Global Engineering Leadership", desc: "Built and led multi-continent orgs; 60+ engineers (SEMs + architects) delivering enterprise AI/ML platforms at scale across US and India." },
  { tag: "Strategy",   icon: "🏢", title: "Enterprise Strategy",           desc: "Translate OKRs/KPIs into funded roadmaps; align portfolio bets with digital transformation priorities and VP/SVP stakeholders." },
  { tag: "Transformation", icon: "🚀", title: "Transformational Leadership",  desc: "Partner with senior leadership on multi-year plans; drive cross-functional change. Expert in combining transformational and democratic leadership." },
  { tag: "People",     icon: "💡", title: "Growth Leadership",              desc: "Create high-trust, high-performance culture; 99% engagement; mentorship, recognition, and succession programs that scale." },
  { tag: "Delivery",   icon: "⚙️", title: "Operational Excellence",         desc: "Establish governance, cadences, and delivery rigor; improve predictability, quality, and time-to-value across complex programs." },
  { tag: "Engineering",icon: "🔬", title: "Engineering Excellence",          desc: "KPI-driven, cloud-native platforms across personalization, recommendation, content, and search powering millions of touchpoints." },
  { tag: "Risk",       icon: "🚨", title: "Crisis Leadership",               desc: "Resolve high-severity incidents and org conflicts quickly; de-risked peak season with a six-week transformation plan mitigating multi-million-dollar risks." },
  { tag: "Architecture",icon: "🔧",title: "Technology Depth",                desc: "Hands-on with architecture; coach senior engineers/architects to align strategy with execution. Youngest Technology Architect at Accenture in 6 years." },
  { tag: "AI-Native", icon: "✨", title: "AI-Native Engineering Leader",     desc: "Personally operating at L3–L4 of AI-assisted development using Claude Code & Windsurf — shipping internal tools my team actually uses, and driving the org's journey from L2 upward." },
];

const CAREER = [
  {
    role: "Director – Software Engineering", company: "Lowe's India · Digital Org", period: "2022 – Present",
    chips: [
      { label: "$400M+ Revenue YoY" }, { label: "60+ Engineers", v: "g" },
      { label: "GenAI · Agentic AI", v: "p" }, { label: "25% Digital Sales" }, { label: "$3.3M+ Cost Savings", v: "g" },
    ],
    bullets: [
      "Scaled org from inception to 3 senior managers, 5 architects, and 60+ engineers across Personalization, Recommendation, CMS & Digital Home platforms with Search.",
      "Led digital transformation driving $400M incremental revenue YoY while achieving $2.5M contract savings, $700K Vertex AI cost reductions, and $100K GCP compute savings.",
      "Built low-code/no-code platform enabling launches in hours instead of weeks, dramatically accelerating speed-to-market.",
    ],
    extra: [
      "Partnered with VPs and SVPs to shape enterprise-wide infrastructure strategy, embedding a culture of cost discipline and operational excellence.",
      "Achieved 99% engagement scores and top performance in leadership excellence, engineering KPIs, and operating effectiveness.",
      "De-risked peak season readiness by delivering a six-week transformation plan with defined resourcing, milestones, and execution path.",
      "Built personalization/recommendation through a multi-phase strategy: rules → statistics → offline/online models → real-time systems → GenAI/Agentic AI.",
    ],
  },
  {
    role: "Sr. Engineering Manager", company: "Lowe's India · Digital Org", period: "2021 – 2022",
    chips: [{ label: "Dual-Shore Strategy" }, { label: "0 → 30+ Engineers", v: "g" }, { label: "AI-Powered Personalization", v: "p" }],
    bullets: [
      "Spearheaded dual-shore engineering strategy: led a U.S. team of 10+ while scaling India org to 30+ engineers within a year.",
      "Directed end-to-end ownership of enterprise personalization platforms integrating software, data engineering, and data science to improve conversion and engagement.",
      "Laid foundation for Recommendation & MyHome platforms by establishing engineering standards, governance, and cross-functional collaboration models.",
    ],
  },
  {
    role: "Specialist Master", company: "Deloitte · Digital Org", period: "2015 – 2021",
    chips: [{ label: "Fortune 100 Client" }, { label: "30+ Engineers", v: "g" }, { label: "Content & Search", v: "p" }],
    bullets: [
      "Designed and launched a global content discovery & search platform for a Fortune 100 tech major, transforming user engagement across multiple markets.",
      "Led enterprise-scale transformation programs, modernizing legacy platforms with cloud-native architectures and agile delivery models.",
      "Recognized as a culture builder and leadership multiplier, scaling mentorship, recognition, and succession-planning programs globally.",
    ],
  },
  {
    role: "Technology Architect · Team Lead", company: "Accenture (Allstate)", period: "2007 – 2015",
    chips: [{ label: "Youngest TA in 6 years" }, { label: "Enterprise Architecture", v: "g" }],
    bullets: [
      "Earned Technology Architect distinction in just 6 years — among the youngest recipients — establishing credibility as an enterprise architecture authority.",
      "Contributed as assistant trainer, mentoring new hires in Java/JSP/Servlets and fostering a knowledge-sharing culture from early career.",
    ],
  },
];

const IMPACT = [
  { num: "$400M+", label: "Incremental Revenue YoY", desc: "Directly influencing 25% of Lowe's digital sales through personalization, recommendation, and platform modernization programs.", icon: "💰" },
  { num: "$3.3M+", label: "Cost Savings Delivered",   desc: "$2.5M contract savings + $700K Vertex AI cost reductions + $100K GCP compute savings through platform optimization.", icon: "💸" },
  { num: "60+",    label: "Engineers Scaled Globally", desc: "Built from inception to 3 SEMs, 5 architects, and 60+ engineers across US and India delivering enterprise AI/ML platforms.", icon: "👥" },
  { num: "99%",    label: "Team Engagement Score",     desc: "Sustained industry-leading engagement through high-trust culture, mentorship programs, and transparent leadership.", icon: "📊" },
  { num: "Hours",  label: "Launch Time (was Weeks)",    desc: "Low-code/no-code platform that compressed launch cycles from weeks to hours, unlocking rapid experimentation at scale.", icon: "⚡" },
  { num: "Top",    label: "Leadership & Eng KPIs",      desc: "Consistently rated 'Exceeds Expectations.' Recognized as Brand Ambassador and trusted advisor to VPs & SVPs.", icon: "🏆" },
];

const TECH = [
  { group: "AI / ML & Agents",        tags: [{ label: "Personalization", f: true }, { label: "Recommendation Systems", f: true }, { label: "GenAI", f: true }, { label: "Agentic AI", f: true }, { label: "Vertex AI" }, { label: "ML Platforms" }] },
  { group: "Cloud & Infrastructure",   tags: [{ label: "GCP", f: true }, { label: "BigQuery" }, { label: "Kubernetes" }, { label: "Cloud-Native" }, { label: "Microservices" }, { label: "Event-Driven" }] },
  { group: "Data & Streaming",         tags: [{ label: "Apache Kafka", f: true }, { label: "Apache Beam", f: true }, { label: "Cassandra" }, { label: "Elasticsearch" }, { label: "MongoDB" }, { label: "Redis" }] },
  { group: "Languages & Frameworks",   tags: [{ label: "Java", f: true }, { label: "Spring Boot", f: true }, { label: "Python" }, { label: "React" }, { label: "Node.js" }] },
  { group: "Content & Search",         tags: [{ label: "Content Platforms", f: true }, { label: "Search Architecture" }, { label: "Adobe Experience" }, { label: "Drupal" }, { label: "CMS Platforms" }] },
  { group: "Leadership & Delivery",    tags: [{ label: "OKRs / KPIs", f: true }, { label: "Agile at Scale", f: true }, { label: "Program Management" }, { label: "Platform Strategy" }, { label: "Cost Optimization" }] },
];

const LEVELS = [
  { num: "L1", name: "Task Automation",   state: "base" },
  { num: "L2", name: "Co-pilot Mode",     state: "active",    badge: "Team Today",  badgeType: "team" },
  { num: "L3", name: "Human-in-Loop",     state: "highlight", badge: "I Operate",   badgeType: "me" },
  { num: "L4", name: "Autonomous Specs",  state: "highlight", badge: "I Operate",   badgeType: "me" },
  { num: "L5", name: "Dark Factory",      state: "dim",       badge: "Horizon",     badgeType: "horizon" },
];

const STRIP = [
  { target: 400, prefix: "$", suffix: "M+", label: "Incremental Revenue Driven" },
  { target: 60,  prefix: "",  suffix: "+",  label: "Engineers Led Globally" },
  { target: 99,  prefix: "",  suffix: "%",  label: "Team Engagement Score" },
  { target: 19,  prefix: "",  suffix: " Yrs", label: "Technology Experience" },
];

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */
function useReveal(ref, opts = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add("vis"); }, { threshold: 0.12, ...opts });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
}

function useStaggerReveal(containerRef, selector) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const items = el.querySelectorAll(selector);
    const obs = new IntersectionObserver(e => {
      e.forEach(entry => {
        if (entry.isIntersecting) {
          const i = Array.from(items).indexOf(entry.target);
          setTimeout(() => entry.target.classList.add("vis"), i * 80);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);
}

/* ─────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────── */
function CareerItem({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useReveal(ref);
  return (
    <div className="ska-tl-item" ref={ref}>
      <div className="ska-tl-dot" />
      <div className="ska-tl-meta">
        <div className="ska-tl-role">{item.role}</div>
        <div className="ska-tl-co">{item.company}</div>
        <div className="ska-tl-period">{item.period}</div>
      </div>
      <div className="ska-tl-body">
        <div className="ska-chips">
          {item.chips.map((c, i) => <span key={i} className={`ska-chip${c.v ? " " + c.v : ""}`}>{c.label}</span>)}
        </div>
        <ul className="ska-bullets">
          {item.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
        {item.extra && (
          <>
            <button className="ska-expand" onClick={() => setOpen(!open)}>
              <span>{open ? "Show less" : "Show more"}</span>
              <span>{open ? "↑" : "↓"}</span>
            </button>
            <div className={`ska-extra${open ? " open" : ""}`}>
              <ul className="ska-bullets" style={{ marginTop: 12 }}>
                {item.extra.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Counter({ item }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const fired = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !fired.current) {
        fired.current = true;
        const dur = 2000, step = 16, steps = dur / step;
        let cur = 0;
        const inc = item.target / steps;
        const t = setInterval(() => {
          cur += inc;
          if (cur >= item.target) { cur = item.target; clearInterval(t); }
          setVal(Math.round(cur));
        }, step);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [item.target]);

  return (
    <div className="ska-strip-card" ref={ref}>
      <div className="ska-strip-num">{item.prefix}{val}{item.suffix}</div>
      <div className="ska-strip-label">{item.label}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function ProfilePage() {
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const navRef = useRef(null);
  const compGridRef = useRef(null);
  const impactGridRef = useRef(null);
  const pillarRef = useRef(null);

  // Refs for reveal sections
  const heroRevealRef = useRef(null);
  const compHdRef = useRef(null);
  const careerHdRef = useRef(null);
  const impactHdRef = useRef(null);
  const techHdRef = useRef(null);
  const builderHdRef = useRef(null);
  const builderLevelRef = useRef(null);
  const philHdRef = useRef(null);
  const quoteRef = useRef(null);
  const ctaRef = useRef(null);

  useReveal(compHdRef); useReveal(careerHdRef); useReveal(impactHdRef);
  useReveal(techHdRef); useReveal(builderHdRef); useReveal(philHdRef); useReveal(quoteRef); useReveal(ctaRef);

  // Animate the level bar fill when it scrolls into view
  useEffect(() => {
    const el = builderLevelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add("vis");
        el.querySelector(".ska-levels-bar-fill")?.classList.add("anim");
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useStaggerReveal(compGridRef, ".ska-comp-card");
  useStaggerReveal(impactGridRef, ".ska-impact-card");
  useStaggerReveal(pillarRef, ".ska-pillar");

  // Reveal tech groups
  const techGridRef = useRef(null);
  useStaggerReveal(techGridRef, ".ska-reveal");

  // Active nav
  const [activeSection, setActiveSection] = useState("");

  /* ── Canvas particles ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let W, H, particles = [];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    class P {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W; this.y = Math.random() * H;
        this.r = Math.random() * 1.2 + 0.3;
        this.alpha = Math.random() * 0.4 + 0.1;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.color = Math.random() > 0.5 ? "99,179,237" : "167,139,250";
      }
      draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(${this.color},${this.alpha})`; ctx.fill(); }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
      }
    }
    for (let i = 0; i < 120; i++) particles.push(new P());

    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update(); particles[i].draw();
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99,179,237,${0.04 * (1 - d / 100)})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  /* ── Cursor glow ── */
  useEffect(() => {
    const move = e => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  /* ── Scroll: nav + active section ── */
  useEffect(() => {
    const onScroll = () => {
      if (navRef.current) navRef.current.classList.toggle("scrolled", window.scrollY > 60);
      const ids = ["competencies", "career", "impact", "tech", "builder", "philosophy"];
      let cur = "";
      ids.forEach(id => {
        const el = document.getElementById("ska-" + id);
        if (el && window.scrollY >= el.offsetTop - 130) cur = id;
      });
      setActiveSection(cur);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navTo = id => e => {
    e.preventDefault();
    document.getElementById("ska-" + id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="ska-root">
      {/* inject styles once */}
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* cursor */}
      <div className="ska-cursor" ref={cursorRef} />

      {/* canvas */}
      <canvas className="ska-canvas" ref={canvasRef} />

      {/* NAV */}
      <nav className="ska-nav" ref={navRef}>
        <div className="ska-brand">SKA</div>
        <div className="ska-nav-links">
          {["competencies", "career", "impact", "tech", "builder", "philosophy"].map(id => (
            <a key={id} href={"#ska-" + id} onClick={navTo(id)}
              className={activeSection === id ? "active" : ""}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
        <a href="mailto:skaggarwal1984@gmail.com" className="ska-nav-cta">Get in Touch</a>
      </nav>

      <div className="ska-page">

        {/* ── HERO ── */}
        <section className="ska-hero">
          <div className="ska-badge"><span className="ska-badge-dot" /> Open to Opportunities · AI-Native Engineering Leader</div>
          <h1 className="ska-hero-name">Sandeep Kumar Aggarwal</h1>
          <p className="ska-hero-title"><span>Engineering Director</span> · Bengaluru, India · 19 Years in Technology</p>
          <p className="ska-hero-tagline">
            Deep engineer. <em>Hands-on director.</em> Building enterprise-scale platforms—and the teams that <em>ship them with AI</em>.
          </p>
          <div className="ska-hero-btns">
            <a href="mailto:skaggarwal1984@gmail.com" className="ska-btn-primary">✉ Email Me</a>
            <a href="https://linkedin.com/in/sandeep-kumar-aggarwal-ba022555" target="_blank" rel="noreferrer" className="ska-btn-outline">LinkedIn Profile ↗</a>
          </div>
          <div className="ska-strip">
            {STRIP.map((s, i) => <Counter key={i} item={s} />)}
          </div>
          <div className="ska-scroll">
            <div className="ska-scroll-mouse"><div className="ska-scroll-dot" /></div>
            <span>scroll</span>
          </div>
        </section>

        {/* ── COMPETENCIES ── */}
        <section className="ska-section ska-comp-bg" id="ska-competencies">
          <div className="ska-container">
            <div className="ska-section-hd ska-reveal" ref={compHdRef}>
              <div className="ska-eyebrow">Core Competencies</div>
              <h2 className="ska-section-title">What <em>senior leaders</em> count on</h2>
              <p className="ska-section-sub">Nine domains where I consistently deliver — at scale, under pressure, across geographies.</p>
            </div>
            <div className="ska-comp-grid" ref={compGridRef}>
              {COMPETENCIES.map((c, i) => (
                <div key={i} className="ska-comp-card">
                  <span className="ska-comp-tag">{c.tag}</span>
                  <div className="ska-comp-icon">{c.icon}</div>
                  <div className="ska-comp-title">{c.title}</div>
                  <div className="ska-comp-desc">{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CAREER ── */}
        <section className="ska-section ska-tl-bg" id="ska-career">
          <div className="ska-container">
            <div className="ska-section-hd ska-reveal" ref={careerHdRef}>
              <div className="ska-eyebrow">Career Journey</div>
              <h2 className="ska-section-title">19 years. <em>Consistent impact.</em></h2>
              <p className="ska-section-sub">From engineer to director — a trajectory built on outcomes, not titles.</p>
            </div>
            <div className="ska-tl">
              {CAREER.map((item, i) => <CareerItem key={i} item={item} />)}
            </div>
          </div>
        </section>

        {/* ── IMPACT ── */}
        <section className="ska-section" id="ska-impact">
          <div className="ska-container">
            <div className="ska-section-hd ska-reveal" ref={impactHdRef}>
              <div className="ska-eyebrow">Measurable Impact</div>
              <h2 className="ska-section-title">Numbers that <em>speak for themselves</em></h2>
              <p className="ska-section-sub">Every metric tied to a real business outcome, delivered in partnership with engineering, product, and data teams.</p>
            </div>
            <div className="ska-impact-grid" ref={impactGridRef}>
              {IMPACT.map((item, i) => (
                <div key={i} className="ska-impact-card">
                  <div className="ska-impact-icon">{item.icon}</div>
                  <div className="ska-impact-num">{item.num}</div>
                  <div className="ska-impact-label">{item.label}</div>
                  <div className="ska-impact-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TECH ── */}
        <section className="ska-section ska-tech-bg" id="ska-tech">
          <div className="ska-container">
            <div className="ska-section-hd ska-reveal" ref={techHdRef}>
              <div className="ska-eyebrow">Technical Foundation</div>
              <h2 className="ska-section-title">Strategic tech depth + <em>hands-on roots</em></h2>
              <p className="ska-section-sub">Broad enough to set architectural direction. Deep enough to earn engineer trust.</p>
            </div>
            <div className="ska-tech-grid" ref={techGridRef}>
              {TECH.map((g, i) => (
                <div key={i} className="ska-reveal">
                  <div className="ska-tech-group-title">{g.group}</div>
                  <div className="ska-tech-tags">
                    {g.tags.map((t, j) => <span key={j} className={`ska-tag${t.f ? " f" : ""}`}>{t.label}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BUILDER ── */}
        <section className="ska-section ska-builder-bg" id="ska-builder">
          <div className="ska-container">
            <div className="ska-section-hd ska-reveal" ref={builderHdRef}>
              <div className="ska-eyebrow">Still Building</div>
              <h2 className="ska-section-title">The engineer <em>never left.</em></h2>
              <p className="ska-section-sub">19 years of deep engineering doesn't disappear with a Director title. AI tools make staying hands-on not just possible — but a leadership multiplier.</p>
            </div>

            {/* Level tracker */}
            <div className="ska-levels-track ska-reveal" ref={builderLevelRef}>
              <div className="ska-levels-bar-bg" />
              <div className="ska-levels-bar-fill" />
              <div className="ska-levels-nodes">
                {LEVELS.map((l, i) => (
                  <div key={i} className={`ska-level-node ${l.state}`}>
                    <div className="ska-lv-dot" />
                    <div className="ska-lv-info">
                      <div className="ska-lv-num">{l.num}</div>
                      <div className="ska-lv-name">{l.name}</div>
                      {l.badge && <div className={`ska-lv-badge ${l.badgeType}`}>{l.badge}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cards */}
            <div className="ska-builder-cards">
              <div className="ska-builder-card ska-reveal">
                <div className="ska-builder-card-title"><span>⚒️</span> How I Stay Hands-On</div>
                <div className="ska-builder-item"><span className="ska-builder-item-ic">🤖</span><span><b>Claude Code</b> — agentic AI development; idea to shipped product with zero friction</span></div>
                <div className="ska-builder-item"><span className="ska-builder-item-ic">🏄</span><span><b>Windsurf</b> — co-pilot flow state for leadership & team management tooling</span></div>
                <div className="ska-builder-item"><span className="ska-builder-item-ic">🛠️</span><span><b>Personal projects</b> — full-stack, shipped, used in real workflows; not tutorials</span></div>
                <div className="ska-builder-item"><span className="ska-builder-item-ic">📐</span><span><b>AI engineering fundamentals</b> — actively studying the principles behind the tools, not just the tools</span></div>
              </div>
              <div className="ska-builder-card ska-reveal">
                <div className="ska-builder-card-title"><span>🧭</span> What I'm Driving for My Team</div>
                <div className="ska-builder-item"><span className="ska-builder-item-ic">📈</span><span>Moving the team <b>from L2 → L3</b> — from co-pilot mode to human-in-loop ownership of full features</span></div>
                <div className="ska-builder-item"><span className="ska-builder-item-ic">🏗️</span><span>Built <b>internal management tools with Windsurf</b> that my team actually uses day-to-day — dogfooding what I preach</span></div>
                <div className="ska-builder-item"><span className="ska-builder-item-ic">🎯</span><span>Setting the org's <b>AI tooling strategy</b> — target level, adoption path, and engineering standards for AI-assisted development</span></div>
                <div className="ska-builder-item"><span className="ska-builder-item-ic">🔬</span><span>Earning <b>engineer trust through technical credibility</b> — staying close enough to the craft to know what's real vs. hype</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PHILOSOPHY ── */}
        <section className="ska-section" id="ska-philosophy">
          <div className="ska-container">
            <div className="ska-section-hd ska-reveal" ref={philHdRef}>
              <div className="ska-eyebrow">Leadership Philosophy</div>
              <h2 className="ska-section-title">How I <em>lead and build</em></h2>
            </div>
            <div className="ska-quote-wrap ska-reveal" ref={quoteRef}>
              <span className="ska-quote-mark">"</span>
              <p className="ska-quote-text">
                The best technology outcomes come from <em>empowered people</em>—where trust is high, purpose is clear, and every engineer knows their work <em>matters at scale</em>.
              </p>
            </div>
            <div className="ska-pillars" ref={pillarRef}>
              <div className="ska-pillar">
                <div className="ska-pillar-icon">🎯</div>
                <div className="ska-pillar-title">Outcome-Obsessed</div>
                <div className="ska-pillar-desc">Every roadmap decision and team investment traces directly to measurable business outcomes — revenue, cost, customer experience.</div>
              </div>
              <div className="ska-pillar">
                <div className="ska-pillar-icon">🌱</div>
                <div className="ska-pillar-title">People-First, Always</div>
                <div className="ska-pillar-desc">99% engagement doesn't happen by accident. I invest in mentorship, succession, and creating space for people to do the best work of their careers.</div>
              </div>
              <div className="ska-pillar">
                <div className="ska-pillar-icon">🔭</div>
                <div className="ska-pillar-title">Multi-Year Vision</div>
                <div className="ska-pillar-desc">I partner with SVPs to shape 3–5 year platform strategy while keeping quarterly delivery rigorous and predictable — balancing now and next.</div>
              </div>
              <div className="ska-pillar">
                <div className="ska-pillar-icon">⚡</div>
                <div className="ska-pillar-title">Practitioner, Always</div>
                <div className="ska-pillar-desc">I never stopped building. Personal projects, internal tools, AI-native workflows — staying hands-on keeps my strategy grounded and my team's respect earned.</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="ska-cta-wrap">
          <div className="ska-cta-glow" />
          <div className="ska-cta-card ska-reveal" ref={ctaRef}>
            <h2 className="ska-cta-title">
              Let's build something{" "}
              <em style={{ fontStyle: "normal", background: "var(--grad)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>exceptional</em>{" "}together.
            </h2>
            <p className="ska-cta-sub">I'm exploring strategic engineering leadership opportunities where I can scale high-performing teams and drive enterprise-level impact.</p>
            <div className="ska-cta-btns">
              <a href="mailto:skaggarwal1984@gmail.com" className="ska-btn-primary">✉ Email Me Directly</a>
              <a href="https://linkedin.com/in/sandeep-kumar-aggarwal-ba022555" target="_blank" rel="noreferrer" className="ska-btn-outline">Connect on LinkedIn ↗</a>
            </div>
          </div>
        </section>

        <footer className="ska-footer">
          <p>© 2025 Sandeep Kumar Aggarwal · <a href="http://learnsharelead.com">learnsharelead.com</a></p>
        </footer>

      </div>
    </div>
  );
}
