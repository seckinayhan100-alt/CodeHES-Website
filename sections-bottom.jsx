// ─── Lower sections + footer ────────────────────────────────────────────
const { motion: m2 } = window.Motion;
const { ArrowUpRight: AUR, ArrowRight: AR, Plus: PlusI, Sparkles: SpI,
        Music2, Facebook, Twitter, Youtube, Instagram, Github, Linkedin } = window.Icons;

// Manifesto — large editorial type
const Manifesto = () => (
  <section id="manifesto" className="relative max-w-7xl mx-auto px-6 md:px-10 py-28 md:py-44">
    <div className="grid md:grid-cols-12 gap-10 md:gap-16">
      <div className="md:col-span-3">
        <span className="tickerText text-white/45">— Manifesto</span>
        <div className="mt-6 text-[11px] text-white/40 font-mono leading-relaxed">
          Filed at the lab,<br/>
          Istanbul · 14:02 ICT<br/>
          Author: H. Erdem &amp; team
        </div>
      </div>

      <m2.p
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="md:col-span-9 font-display text-3xl md:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-white/85 max-w-[20ch]">
        <em className="italic text-white">Software is the new infrastructure.</em>{" "}
        We don't ship features — we ship leverage. Every line we write is paid back tenfold by the human hours it returns to the business.{" "}
        <span className="text-white/55">For nine years we've been turning meeting agendas into agents, PDFs into pipelines, ideas into App Store listings.</span>
      </m2.p>
    </div>
  </section>
);

// Work / case studies
const Work = () => {
  const cases = [
    {
      tag: "BANKING · 2026",
      title: "Halo — an underwriting copilot for retail credit",
      client: "VakıfBank LAB",
      stat: ["−68%", "median decision time"],
      stat2: ["+ 19%", "approval accuracy"],
      blurb: "A multi-agent system that ingests 14 internal sources, reasons over policy, and pre-fills the underwriter's screen. Live in 4 branches.",
      gradient: "from-amber-500/30 via-orange-700/15 to-transparent",
    },
    {
      tag: "LOGISTICS · 2025",
      title: "Atlas — autonomous dispatch for 1,200 vehicles",
      client: "MERIDIAN Cargo",
      stat: ["18min → 41s", "dispatch turnaround"],
      stat2: ["₺ 24M", "annual savings, year one"],
      blurb: "Replaced eight Excel-bound dispatchers with a Temporal-orchestrated routing engine, optimized hourly against live traffic and SLA windows.",
      gradient: "from-sky-500/25 via-cyan-700/15 to-transparent",
    },
    {
      tag: "RETAIL · 2025",
      title: "Pera — a flagship mobile experience for jewelry",
      client: "Galata Greens",
      stat: ["4.9★", "App Store, 11k reviews"],
      stat2: ["+ 3.1×", "average order value"],
      blurb: "iOS-first storefront with on-device try-on, biometric checkout, and an AI stylist trained on the client's 38-year archive. Launched in 11 weeks.",
      gradient: "from-emerald-500/25 via-teal-700/15 to-transparent",
    },
  ];

  return (
    <section id="work" className="relative max-w-7xl mx-auto px-6 md:px-10 py-28 md:py-40">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <span className="tickerText text-white/45">— Selected work</span>
          <h2 className="font-display text-white text-5xl md:text-7xl leading-[0.95] tracking-tight mt-4 max-w-2xl">
            Field notes from the <em className="italic text-white/80">last 18 months.</em>
          </h2>
        </div>
        <a href="#" className="group inline-flex items-center gap-2 text-white/80 hover:text-white text-sm">
          The full archive
          <AUR size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
        </a>
      </div>

      <div className="space-y-px bg-white/8 liquid-glass rounded-3xl overflow-hidden">
        {cases.map((c, i) => (
          <m2.article
            key={i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.05 }}
            className="relative bg-black/55 hover:bg-black/35 transition-colors p-7 md:p-10 grid md:grid-cols-12 gap-6 md:gap-10 items-start">

            {/* color wash */}
            <div className={`pointer-events-none absolute inset-0 opacity-50 bg-gradient-to-tr ${c.gradient}`}></div>

            <div className="relative md:col-span-1">
              <span className="tickerText text-white/40">{String(i + 1).padStart(2, "0")}</span>
            </div>

            <div className="relative md:col-span-6">
              <span className="tickerText text-white/45">{c.tag}</span>
              <h3 className="font-display text-3xl md:text-[2.6rem] leading-[1.02] tracking-tight text-white mt-3 max-w-[20ch]">
                {c.title}
              </h3>
              <div className="text-xs text-white/55 mt-3 font-mono">— with {c.client}</div>
              <p className="text-[13.5px] text-white/65 leading-relaxed mt-5 max-w-md">{c.blurb}</p>
            </div>

            <div className="relative md:col-span-4 grid grid-cols-2 gap-px bg-white/8 rounded-xl overflow-hidden">
              {[c.stat, c.stat2].map(([big, small], j) => (
                <div key={j} className="bg-black/50 p-4 md:p-5">
                  <div className="font-display text-2xl md:text-4xl text-white leading-tight">{big}</div>
                  <div className="text-[10.5px] text-white/50 mt-2 uppercase tracking-wider">{small}</div>
                </div>
              ))}
            </div>

            <div className="relative md:col-span-1 flex md:justify-end">
              <a href="#" className="w-10 h-10 rounded-full border border-white/12 text-white/80 hover:bg-white hover:text-black transition-colors flex items-center justify-center">
                <AR size={15}/>
              </a>
            </div>
          </m2.article>
        ))}
      </div>
    </section>
  );
};

// Process / approach
const Process = () => {
  const steps = [
    ["01", "Diagnose", "Two weeks. We sit beside your team, instrument the workflow, and benchmark what 'good' looks like."],
    ["02", "Pilot",    "Six to ten weeks. One narrow surface, fully shipped. KPIs locked, evals live, ROI proven in production."],
    ["03", "Scale",    "Quarter by quarter. We harden, expand surfaces, and hand the controls back to your team — fully documented."],
  ];
  return (
    <section id="process" className="relative max-w-7xl mx-auto px-6 md:px-10 py-28 md:py-40">
      <div className="grid md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-4">
          <span className="tickerText text-white/45">— How we operate</span>
          <h2 className="font-display text-white text-5xl md:text-6xl leading-[0.95] tracking-tight mt-4 max-w-[10ch]">
            Three <em className="italic">acts.</em> No theatre.
          </h2>
          <p className="text-white/55 mt-7 text-sm leading-relaxed max-w-sm">
            Senior engineers in the room, week one. Documented hand-off, last week. No offshore staging, no demo-ware, no slide-decks billed as deliverables.
          </p>
        </div>

        <div className="md:col-span-8 grid md:grid-cols-3 gap-px bg-white/8 liquid-glass rounded-3xl overflow-hidden">
          {steps.map(([n, t, b]) => (
            <div key={n} className="bg-black/55 p-7 md:p-8 min-h-[280px] flex flex-col">
              <div className="font-display text-5xl text-white/85">{n}</div>
              <div className="text-white font-medium text-lg mt-6">{t}</div>
              <p className="text-[13px] text-white/60 leading-relaxed mt-3">{b}</p>
              <div className="divider mt-auto"></div>
              <span className="tickerText text-white/35 mt-3">act.{n}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA before footer
const CTA = () => (
  <section id="contact" className="relative max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-40 text-center">
    <m2.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center gap-8">
      <span className="tickerText text-white/45">— Let's build</span>
      <h2 className="font-display text-[13vw] md:text-[8.5vw] leading-[0.92] tracking-tight text-white max-w-[16ch]">
        Tell us what your team{" "}
        <em className="italic text-white/75">shouldn't have to do</em>{" "}
        anymore.
      </h2>
      <p className="text-white/55 max-w-lg text-base leading-relaxed">
        A 30-minute call. No NDA gymnastics, no junior account managers. You'll speak to the engineer who would lead your project.
      </p>
      <div className="flex flex-wrap gap-3 justify-center mt-2">
        <a href="mailto:hello@codehes.dev" className="group inline-flex items-center gap-2 bg-white text-black rounded-full px-6 py-3.5 text-sm font-medium lift">
          hello@codehes.dev
          <AR size={16} className="transition-transform group-hover:translate-x-0.5"/>
        </a>
        <a href="#" className="group inline-flex items-center gap-2 liquid-glass text-white rounded-full px-6 py-3.5 text-sm">
          Book a 30-min diagnostic
          <AUR size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
        </a>
      </div>
    </m2.div>
  </section>
);

// ─── Liquid Glass Footer ────────────────────────────────────────────────
const Footer = () => {
  const cols = [
    { h: "Capabilities", links: ["AI Agents & Copilots", "Process Automation", "Mobile Applications", "Enterprise Platforms", "AI Product Strategy"] },
    { h: "The Lab",      links: ["Origin Story", "The Collective", "Newsroom & Field Notes", "Open Roles"] },
    { h: "Concierge",    links: ["Start an Engagement", "Privacy & KVKK", "Master Services Agreement", "Report a Concern"] },
  ];
  return (
    <m2.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
      className="liquid-glass w-full max-w-7xl mx-auto rounded-3xl p-6 md:p-10 text-white/70 mt-20 md:mt-40 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
              <path d="M 4.688 136 C 68.373 136 120 187.627 120 251.312 C 120 252.883 119.967 254.445 119.905 256 L 0 256 L 0 136.096 C 1.555 136.034 3.117 136 4.688 136 Z M 251.312 136 C 252.883 136 254.445 136.034 256 136.096 L 256 256 L 136.095 256 C 136.032 254.438 136.001 252.875 136 251.312 C 136 187.627 187.627 136 251.312 136 Z M 119.905 0 C 119.967 1.555 120 3.117 120 4.688 C 120 68.373 68.373 120 4.687 120 C 3.117 120 1.555 119.967 0 119.905 L 0 0 Z M 256 119.905 C 254.445 119.967 252.883 120 251.312 120 C 187.627 120 136 68.373 136 4.687 C 136 3.117 136.033 1.555 136.095 0 L 256 0 Z" />
            </svg>
            <span className="text-xl font-medium tracking-tight">CODEHES</span>
          </div>
          <p className="text-sm leading-relaxed max-w-sm mt-5">
            CodeHes is an AI &amp; automation studio building enterprise-grade software — agents, pipelines and mobile apps — for teams who want production, not prototypes.
          </p>
          <div className="mt-7 flex items-center gap-3 text-[10.5px] tracking-widest uppercase text-white/45">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full pulse-dot"></span>
            Studio status — accepting Q3 partners
          </div>

          <div className="mt-10 flex items-center gap-3">
            <input type="email" placeholder="your @ work email"
                   className="bg-white/[0.04] border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-white/30 transition-colors w-full max-w-[260px]"/>
            <button className="bg-white text-black rounded-full px-4 py-2.5 text-sm font-medium lift inline-flex items-center gap-1.5">
              Subscribe<AR size={14}/>
            </button>
          </div>
        </div>

        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10">
          {cols.map((c, i) => (
            <div key={i}>
              <div className="text-sm uppercase tracking-wider text-white font-medium mb-4">{c.h}</div>
              <ul className="text-xs space-y-2">
                {c.links.map((l) => (
                  <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* HUGE wordmark */}
      <div className="relative w-full overflow-hidden mb-10 select-none">
        <div className="font-display text-white/[0.08] text-[clamp(80px,18vw,260px)] leading-[0.85] tracking-[-0.04em] whitespace-nowrap">
          CodeHes/Lab
        </div>
        <div className="absolute right-2 bottom-3 text-[10px] text-white/35 font-mono uppercase tracking-widest">
          est. 2019 · Istanbul · Berlin
        </div>
      </div>

      <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
        <p className="text-[10px] uppercase tracking-widest opacity-50">
          © 2026 CodeHes Yazılım A.Ş. · Curated by the studio
        </p>

        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-widest opacity-50">Join the Journey:</span>
          {[Github, Linkedin, Twitter, Youtube, Instagram].map((I, i) => (
            <a key={i} href="#" className="opacity-70 hover:opacity-100 hover:text-white transition-colors">
              <I size={16}/>
            </a>
          ))}
        </div>
      </div>
    </m2.footer>
  );
};

window.SiteParts2 = { Manifesto, Work, Process, CTA, Footer };
