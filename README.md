# CodeHes — AI & Automation Studio

CodeHes'in resmi tanıtım sitesi prototipi. Sinematik video arka plan, "liquid glass" UI, hizmet vitrini, case studies ve manifesto bölümleriyle tek-sayfa landing.

## 🚀 Canlı önizleme

GitHub Pages aktifleştirildikten sonra:  
**https://seckinayhan100-alt.github.io/CodeHES-Website/**

GitHub Pages açmak için: Repo **Settings → Pages → Source: Deploy from branch → Branch: `main` / `/ (root)` → Save**. 1–2 dakika içinde yayınlanır.

## 📁 Dosya yapısı

```
.
├── index.html            # 🚀 ÇİFT TIKLA ÇALIŞIR — tüm JS/CSS gömülü, tek dosya
├── styles.css            # (kaynak) global stiller + liquid glass + fontlar
├── app.jsx               # (kaynak) React kök bileşeni + video bg
├── icons.jsx             # (kaynak) lucide-tarzı SVG ikon seti
├── sections-top.jsx      # (kaynak) Nav, Hero, Marquee, Capabilities
├── sections-bottom.jsx   # (kaynak) Manifesto, Work, Process, CTA, Footer
└── tweaks-panel.jsx      # (opsiyonel) tweaks paneli iskeleti
```

> `index.html` self-contained — yerelde çift tıklayarak da, GitHub Pages'tan da çalışır. Düzenleme yapacaksan kaynak `.jsx` / `styles.css` dosyalarını değiştirip yeniden bundle'la.

## 🛠️ Teknolojiler

- **React 18** (UMD via unpkg)
- **Tailwind CSS v4** (browser build)
- **Framer Motion** (sayfa animasyonları)
- **Babel Standalone** (inline JSX dönüşümü)
- Custom fontlar: **Helvetica Regular** (sans) + **Instrument Serif** (display) + **Geist Mono** (mono)

Hiçbir build adımı yok — `index.html` direkt tarayıcıda açılır.

## 💻 Lokal çalıştırma

Sadece `index.html`'i çift tıkla. Tarayıcıda hemen açılır — server gerekmez.

İsteğe bağlı HTTP server:
```bash
python3 -m http.server 8000   # → http://localhost:8000
```

## 🎨 Bölümler

1. **Hero** — Manifesto başlık + canlı metrikler ticker
2. **Marquee** — Müşteri/iş ortağı şeridi
3. **Capabilities** — 6 hizmet alanı (AI Agents, Process Automation, Mobile, Enterprise Platforms, Security, AI Strategy)
4. **Manifesto** — Editorial blok
5. **Selected Work** — 3 case study
6. **Process** — 3 act'lik çalışma metodolojisi
7. **CTA + Liquid Glass Footer**

## 📝 Lisans

© 2026 CodeHes Yazılım A.Ş.
