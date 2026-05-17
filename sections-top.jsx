// ─── Reusable bits ──────────────────────────────────────────────────────
const { motion, AnimatePresence } = window.Motion;
const { ArrowUpRight, ArrowRight, Sparkles, Zap, Cpu, Workflow, Smartphone, Layers, Shield, Plus } = window.Icons;

// Top navigation bar
const Nav = () => (
  <motion.nav
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, ease: "easeOut" }}
    className="fixed top-4 inset-x-0 z-50 px-4 md:px-8">
    <div className="max-w-7xl mx-auto liquid-glass rounded-full px-5 md:px-7 py-3 flex items-center justify-between">
      <a href="#" className="flex items-center gap-2.5 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256" fill="currentColor">
          <path d="M 4.688 136 C 68.373 136 120 187.627 120 251.312 C 120 252.883 119.967 254.445 119.905 256 L 0 256 L 0 136.096 C 1.555 136.034 3.117 136 4.688 136 Z M 251.312 136 C 252.883 136 254.445 136.034 256 136.096 L 256 256 L 136.095 256 C 136.032 254.438 136.001 252.875 136 251.312 C 136 187.627 187.627 136 251.312 136 Z M 119.905 0 C 119.967 1.555 120 3.117 120 4.688 C 120 68.373 68.373 120 4.687 120 C 3.117 120 1.555 119.967 0 119.905 L 0 0 Z M 256 119.905 C 254.445 119.967 252.883 120 251.312 120 C 187.627 120 136 68.373 136 4.687 C 136 3.117 136.033 1.555 136.095 0 L 256 0 Z" />
        </svg>
        <span className="text-base md:text-lg font-medium tracking-tight">CODEHES</span>
        <span className="hidden md:inline-block text-[10px] text-white/40 font-mono ml-1 uppercase tracking-[0.2em]">AI · Automation Lab</span>
      </a>

      <div className="hidden md:flex items-center gap-7 text-[13px] text-white/75">
        <a href="#capabilities" className="hover:text-white transition-colors">Capabilities</a>
        <a href="#manifesto" className="hover:text-white transition-colors">Manifesto</a>
        <a href="#work" className="hover:text-white transition-colors">Work</a>
        <a href="#process" className="hover:text-white transition-colors">Process</a>
      </div>

      <a href="#contact" className="group flex items-center gap-1.5 text-[12px] md:text-[13px] text-white bg-white/8 hover:bg-white/14 transition-colors rounded-full px-3.5 md:px-4 py-1.5 border border-white/10">
        Talk to us
        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  </motion.nav>
);

// Hero
const Hero = () => (
  <section className="relative w-full pt-44 md:pt-56 pb-24 md:pb-36 px-6 md:px-10 max-w-7xl mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="inline-flex items-center gap-2 liquid-glass rounded-full pl-1 pr-3.5 py-1 text-[11px] tracking-[0.18em] uppercase text-white/80 font-mono mb-10">
      <span className="bg-white/10 rounded-full px-2 py-0.5 text-white/90">v.2026</span>
      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full pulse-dot"></span>
      Now onboarding Q3 partners
    </motion.div>

    <motion.h1
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.35, ease: "easeOut" }}
      className="font-display text-white text-[14vw] sm:text-[12vw] md:text-[9.6vw] leading-[0.92] tracking-[-0.025em] max-w-[14ch]">
      We engineer<br/>
      <em className="italic text-white/85">intelligence</em><br/>
      <span className="text-gradient">into the enterprise.</span>
    </motion.h1>

    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.7 }}
      className="mt-12 md:mt-16 grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-20 items-end">
      <p className="text-white/75 text-base md:text-lg leading-relaxed max-w-xl">
        CodeHes is a software atelier building enterprise-grade
        <span className="text-white"> AI agents</span>, end-to-end
        <span className="text-white"> automation pipelines</span> and
        <span className="text-white"> production mobile apps</span> for teams that move at the speed of thought.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <a href="#contact" className="group inline-flex items-center gap-2 bg-white text-black rounded-full px-5 py-3 text-sm font-medium lift">
          Start an engagement
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5"/>
        </a>
        <a href="#work" className="group inline-flex items-center gap-2 liquid-glass text-white rounded-full px-5 py-3 text-sm">
          See the field notes
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
        </a>
      </div>
    </motion.div>

    {/* Status ticker */}
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ delay: 1.1, duration: 0.6 }}
      className="mt-24 md:mt-36 grid grid-cols-2 md:grid-cols-4 gap-px liquid-glass rounded-2xl overflow-hidden">
      {[
        ["Active agents", "184", "deployed across 12 sectors"],
        ["Tasks automated / mo", "2.4M", "median latency 318 ms"],
        ["Engineering throughput", "+ 41%", "measured across 9 clients"],
        ["Uptime, last 365d", "99.992%", "SOC 2 Type II"],
      ].map(([label, value, sub], i) => (
        <div key={i} className="bg-black/30 p-5 md:p-7">
          <div className="tickerText text-white/50">{label}</div>
          <div className="font-display text-3xl md:text-5xl mt-3 text-white">{value}</div>
          <div className="text-[11px] text-white/45 mt-2">{sub}</div>
        </div>
      ))}
    </motion.div>
  </section>
);

// Marquee strip
const Marquee = () => {
  const items = [
    "Lloyds Pharma Group", "Aydın Holding", "Boğaziçi Robotik", "VakıfBank LAB",
    "MERIDIAN Cargo", "Yapı Kredi Teknoloji", "Trendyol Go", "Galata Greens",
    "Anatolia Energy", "Northwind Logistics", "Pera Studios", "Atlas Re-Insurance",
  ];
  return (
    <section className="relative py-12 md:py-16 border-y border-white/8 bg-black/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-8 flex items-center justify-between">
        <span className="tickerText text-white/45">trusted by operators in 14 countries</span>
        <span className="tickerText text-white/30 hidden md:inline">— since 2019 — CodeHes/Lab</span>
      </div>
      <div className="marquee-track flex gap-14 items-center whitespace-nowrap text-white/60">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-14 text-2xl md:text-3xl font-display tracking-tight">
            {t}
            <span className="w-1.5 h-1.5 rounded-full bg-white/25 inline-block"></span>
          </span>
        ))}
      </div>
    </section>
  );
};

// Capabilities grid
const Capabilities = () => {
  const items = [
    { icon: Cpu,        kicker: "01 / Intelligence",  title: "AI Agents & Copilots",
      body: "Custom LLM agents wired into your operating data — fine-tuned, evaluated, and shipped with the guardrails your auditors actually want to see.",
      tags: ["RAG pipelines", "Eval harnesses", "MCP servers"] },
    { icon: Workflow,   kicker: "02 / Motion",        title: "Process Automation",
      body: "From back-office workflows to multi-system orchestration — we replace the spreadsheets between your teams with deterministic, observable pipelines.",
      tags: ["Temporal", "n8n / Airflow", "Event-driven"] },
    { icon: Smartphone, kicker: "03 / Surface",       title: "Mobile Applications",
      body: "iOS & Android products engineered for scale: from your founder's prototype to App Store launches at 1M+ MAU. SwiftUI · Jetpack · React Native.",
      tags: ["SwiftUI", "Kotlin Compose", "Offline-first"] },
    { icon: Layers,     kicker: "04 / Platform",      title: "Enterprise Platforms",
      body: "Greenfield platforms and legacy modernization. Multi-tenant SaaS, internal tooling, data products — built on TypeScript, Go and Rust where it matters.",
      tags: ["Multi-tenant", "Edge-native", "K8s · Terraform"] },
    { icon: Shield,     kicker: "05 / Trust",         title: "Security & Compliance",
      body: "SOC 2, KVKK and ISO 27001 readiness baked in — not bolted on. Threat modeling, red-teaming and continuous compliance from week one.",
      tags: ["SOC 2", "KVKK", "Pen-testing"] },
    { icon: Sparkles,   kicker: "06 / Strategy",      title: "AI Product Strategy",
      body: "Workshops, opportunity maps and 90-day pilots. We help leadership pick the right bets — and then ship them, instead of leaving you with a slide deck.",
      tags: ["Discovery sprints", "Pilot scoping", "ROI modeling"] },
  ];
  return (
    <section id="capabilities" className="relative max-w-7xl mx-auto px-6 md:px-10 py-28 md:py-44">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <span className="tickerText text-white/45">— Capabilities</span>
          <h2 className="font-display text-white text-5xl md:text-7xl leading-[0.95] tracking-tight mt-4 max-w-3xl">
            A studio-sized team with <em className="italic text-white/80">enterprise-sized</em> ambition.
          </h2>
        </div>
        <p className="text-white/55 max-w-sm text-sm leading-relaxed">
          Six disciplines, one engineering org. We staff every engagement with senior practitioners — no pyramid, no resume-padding juniors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/8 liquid-glass rounded-3xl overflow-hidden">
        {items.map(({ icon: I, kicker, title, body, tags }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="bg-black/55 p-7 md:p-9 flex flex-col gap-5 min-h-[320px] lift hover:bg-black/35">
            <div className="flex items-center justify-between">
              <span className="tickerText text-white/45">{kicker}</span>
              <I size={20} className="text-white/85" />
            </div>
            <h3 className="font-display text-3xl md:text-[2.1rem] leading-tight text-white tracking-tight max-w-[14ch]">{title}</h3>
            <p className="text-[13.5px] text-white/65 leading-relaxed">{body}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
              {tags.map(t => (
                <span key={t} className="text-[10.5px] uppercase tracking-wider font-mono text-white/65 border border-white/12 rounded-full px-2.5 py-1">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

window.SiteParts = { Nav, Hero, Marquee, Capabilities };
