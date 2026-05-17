// ─── Tiny lucide-style icon set ─────────────────────────────────────────
const Icon = ({ d, size = 18, stroke = 1.6, fill = "none", children, ...rest }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
       fill={fill} stroke="currentColor" strokeWidth={stroke}
       strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {children || (d && <path d={d} />)}
  </svg>
);

const ArrowUpRight = (p) => <Icon {...p}><path d="M7 17 17 7"/><path d="M8 7h9v9"/></Icon>;
const ArrowRight   = (p) => <Icon {...p}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></Icon>;
const Sparkles     = (p) => <Icon {...p}><path d="M12 3 13.5 8.5 19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"/><path d="M19 17l.6 1.8L21.4 19.4 19.6 20l-.6 1.8-.6-1.8-1.8-.6 1.8-.6z"/><path d="M5 4l.4 1.2L6.6 5.6 5.4 6l-.4 1.2L4.6 6l-1.2-.4 1.2-.4z"/></Icon>;
const Zap          = (p) => <Icon {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></Icon>;
const Cpu          = (p) => <Icon {...p}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/></Icon>;
const Workflow     = (p) => <Icon {...p}><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6a2 2 0 0 1 2 2v7"/><path d="M6 9v6a2 2 0 0 0 2 2h7"/></Icon>;
const Smartphone   = (p) => <Icon {...p}><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/></Icon>;
const Layers       = (p) => <Icon {...p}><path d="M12 2 2 7l10 5 10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/></Icon>;
const Shield       = (p) => <Icon {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></Icon>;
const Plus         = (p) => <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>;

// lucide socials approximations
const Music2     = (p) => <Icon {...p}><circle cx="8" cy="18" r="3"/><path d="M11 18V5l10-2v13"/><circle cx="18" cy="16" r="3"/></Icon>;
const Facebook   = (p) => <Icon {...p}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></Icon>;
const Twitter    = (p) => <Icon {...p}><path d="M22 4s-1 3-3 4c0 5-4 10-11 10-3 0-5-1-6-2 3 0 5-1 6-2-2 0-4-1-5-4 1 0 2 0 3-1-3-1-4-3-4-5 1 0 2 1 3 1-3-3-1-7 1-8 2 3 6 5 10 5 0-1-1-5 3-6 2 0 3 1 3 1z"/></Icon>;
const Youtube    = (p) => <Icon {...p}><path d="M22 8s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C16 4.7 12 4.7 12 4.7s-4 0-7.1.3c-.4.1-1.3.1-2.1.9C2.2 6.5 2 8 2 8S1.7 9.8 1.7 11.6V13c0 1.8.3 3.6.3 3.6s.2 1.5.8 2.1c.8.8 1.8.8 2.3.9 1.6.2 6.9.3 6.9.3s4 0 7.1-.3c.4-.1 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.3-1.8.3-3.6v-1.4c0-1.8-.3-3.6-.3-3.6z"/><path d="m10 15 5-3-5-3z" fill="currentColor"/></Icon>;
const Instagram  = (p) => <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></Icon>;
const Github     = (p) => <Icon {...p}><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.3-.3-4.7-1.1-4.7-5 0-1.1.4-2 1.1-2.7-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.8 1.1a9.7 9.7 0 0 1 5 0c1.9-1.4 2.8-1.1 2.8-1.1.6 1.4.2 2.5.1 2.8.7.7 1.1 1.6 1.1 2.7 0 3.9-2.4 4.7-4.7 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></Icon>;
const Linkedin   = (p) => <Icon {...p}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></Icon>;

window.Icons = { ArrowUpRight, ArrowRight, Sparkles, Zap, Cpu, Workflow, Smartphone, Layers, Shield, Plus, Music2, Facebook, Twitter, Youtube, Instagram, Github, Linkedin };
