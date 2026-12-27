import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart,
  BrainCircuit,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  FileType,
  FlaskConical,
  GitBranch,
  Github,
  Globe,
  GraduationCap,
  Layout,
  LineChart,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Moon,
  Presentation,
  RefreshCw,
  Search,
  Sun,
  Terminal,
  TrendingUp,
  Workflow,
  X,
} from 'lucide-react';
import { LANGS, assistant, contact, experiences, projects, skillCategories, translations } from './data';

// --- Couleurs ---
// Le bleu est l'accent de l'interface ; les autres teintes ne servent qu'aux pastilles
// des projets et aux icônes des compétences. Classes écrites en entier pour Tailwind.
const TONES = {
  bleu: { dot: 'bg-bleu', ink: 'text-bleu-ink', soft: 'bg-bleu/10' },
  rouge: { dot: 'bg-rouge', ink: 'text-rouge-ink', soft: 'bg-rouge/10' },
  jaune: { dot: 'bg-jaune', ink: 'text-jaune-ink', soft: 'bg-jaune/15' },
  vert: { dot: 'bg-vert', ink: 'text-vert-ink', soft: 'bg-vert/10' },
  violet: { dot: 'bg-violet', ink: 'text-violet-ink', soft: 'bg-violet/10' },
  turquoise: { dot: 'bg-turquoise', ink: 'text-turquoise-ink', soft: 'bg-turquoise/10' },
  orange: { dot: 'bg-orange', ink: 'text-orange-ink', soft: 'bg-orange/10' },
};

// --- Icônes personnalisées (reprises du portfolio d'origine) ---

const RIcon = ({ size = 18, className = '' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor" aria-hidden="true">
    <path d="M4.5,4.5v15h3.75V15h2.25l3.75,4.5h4.5l-4.5-5.25c1.5-0.75,2.25-2.25,2.25-3.75c0-1.5-0.75-3-2.25-3.75 c-0.75-0.375-1.5-0.75-2.25-0.75H4.5z M8.25,7.125h2.25c0.75,0,1.5,0.375,1.5,1.125c0,0.75-0.75,1.125-1.5,1.125H8.25V7.125z" />
  </svg>
);

const PowerBiIcon = ({ size = 18, className = '' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor" aria-hidden="true">
    <path d="M6 14h4v7H6zm5-5h4v12h-4zm5-6h4v18h-4z" />
  </svg>
);

const ExcelIcon = ({ size = 18, className = '' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor" aria-hidden="true">
    <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
  </svg>
);

const SapIcon = ({ size = 18, className = '' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor" aria-hidden="true">
    <text x="50%" y="50%" dy="1" dominantBaseline="middle" textAnchor="middle" fontSize="10" fontWeight="800" letterSpacing="-0.5">SAP</text>
  </svg>
);

const SKILL_ICONS = {
  code: Code2,
  r: RIcon,
  database: Database,
  terminal: Terminal,
  file: FileType,
  layout: Layout,
  monitor: Monitor,
  powerbi: PowerBiIcon,
  linechart: LineChart,
  excel: ExcelIcon,
  sap: SapIcon,
  git: GitBranch,
  workflow: Workflow,
  brain: BrainCircuit,
  barchart: BarChart,
  trend: TrendingUp,
  flask: FlaskConical,
  search: Search,
  globe: Globe,
  presentation: Presentation,
  agile: RefreshCw,
};

const FACT_ICONS = { school: GraduationCap, work: Briefcase, place: MapPin };
const NAV_ORDER = ['projects', 'experience', 'skills', 'contact'];
const SPY_IDS = ['top', ...NAV_ORDER];

// --- Utilitaires ---

const tr = (value, lang) => (value && typeof value === 'object' ? value[lang] ?? value.fr : value);

const storage = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* stockage indisponible : on ignore */ }
  },
};

// Routage par ancre : "#/projet/<slug>" ouvre une fiche projet, "#<id>" vise une section.
const PROJECT_PREFIX = '#/projet/';
const projectHref = (p) => PROJECT_PREFIX + p.slug;

const parseHash = () => {
  let hash = window.location.hash || '';
  try { hash = decodeURIComponent(hash); } catch { /* ancre mal formée */ }
  if (hash.startsWith(PROJECT_PREFIX)) {
    const slug = hash.slice(PROJECT_PREFIX.length);
    return { project: projects.find((p) => p.slug === slug) ?? null, section: null };
  }
  return { project: null, section: hash.length > 1 ? hash.slice(1) : null };
};

// Section visible à l'écran, pour la signaler dans le menu.
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) return undefined;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    SPY_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive('contact');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [enabled]);
  return enabled ? active : 'projects';
}

// Parallaxe : chaque élément [data-parallax="vitesse"] glisse verticalement selon la position
// de son conteneur dans l'écran (vitesse négative = plus lent que la page, effet de profondeur).
// [data-scale] ajoute un zoom pour que l'image ne laisse pas de bord vide en bougeant.
function useParallax(viewKey) {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      document.querySelectorAll('[data-parallax]').forEach((el) => {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) return;
        const progress = Math.max(-0.65, Math.min(0.65, (box.top + box.height / 2 - vh / 2) / vh));
        const shift = (progress * Number(el.dataset.parallax || 0)).toFixed(1);
        const scale = el.dataset.scale ? ` scale(${el.dataset.scale})` : '';
        el.style.transform = `translate3d(0, ${shift}px, 0)${scale}`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [viewKey]);
}

// Apparition douce des blocs [.reveal] quand ils entrent dans l'écran.
// Transition de vue native quand le navigateur la propose (sinon, changement direct).
const withViewTransition = (update, kind) => {
  if (!document.startViewTransition) { update(); return; }
  const root = document.documentElement;
  if (kind) root.classList.add(kind);
  const vt = document.startViewTransition(() => flushSync(update));
  vt.ready.catch(() => {}); // transition interrompue par une autre : rien à signaler
  vt.finished.finally(() => { if (kind) root.classList.remove(kind); });
};

// Défilement « glissé » vers une ancre : courbe douce (lente au départ, freinage long),
// durée selon la distance. Un geste du visiteur (molette, toucher, clavier) l'interrompt.
let glideFrame = 0;
const glideTo = (targetY) => {
  cancelAnimationFrame(glideFrame);
  const startY = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const endY = Math.max(0, Math.min(targetY, max));
  const dist = endY - startY;
  if (Math.abs(dist) < 2) return;
  const duration = Math.min(1500, Math.max(800, 550 + Math.abs(dist) * 0.4));
  const ease = (t) => (t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2); // quintique in-out
  const start = performance.now();
  const stop = () => {
    cancelAnimationFrame(glideFrame);
    ['wheel', 'touchstart', 'keydown'].forEach((ev) => window.removeEventListener(ev, stop));
  };
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo({ top: startY + dist * ease(t), behavior: 'instant' });
    if (t < 1) glideFrame = requestAnimationFrame(step);
    else stop();
  };
  glideFrame = requestAnimationFrame(step);
};

function useReveal(viewKey) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-visible)');
    // Cascade : les éléments voisins apparaissent l'un après l'autre (au plus 4 crans).
    els.forEach((el) => {
      const i = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
      el.style.setProperty('--d', `${Math.min(Math.max(i, 0), 4) * 90}ms`);
    });
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [viewKey]);
}

// Trame de points : chaque point peut s'illuminer un instant puis s'éteindre.
function TwinkleDots() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const GAP = 22;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, cols = 0, rows = 0, frame = 0, visible = true, last = 0;
    let lit = new Map(); // index -> { start, dur }

    const colors = () => {
      const css = getComputedStyle(document.documentElement);
      const dark = document.documentElement.classList.contains('dark');
      return {
        base: `rgb(${css.getPropertyValue('--ink').trim().replace(/ /g, ',')}, ${dark ? 0.14 : 0.1})`,
        glow: dark ? '170, 180, 255' : css.getPropertyValue('--bleu').trim().replace(/ /g, ','),
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP); rows = Math.ceil(h / GAP);
    };

    const draw = (now) => {
      const c = colors();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = c.base;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        ctx.beginPath(); ctx.arc(x * GAP + GAP / 2, y * GAP + GAP / 2, 1.1, 0, Math.PI * 2); ctx.fill();
      }
      lit.forEach((d, i) => {
        const p = (now - d.start) / d.dur;
        if (p >= 1) { lit.delete(i); return; }
        const a = Math.sin(p * Math.PI); // monte puis redescend
        const x = (i % cols) * GAP + GAP / 2, y = Math.floor(i / cols) * GAP + GAP / 2;
        const halo = ctx.createRadialGradient(x, y, 0, x, y, 9);
        halo.addColorStop(0, `rgba(${c.glow}, ${0.45 * a})`);
        halo.addColorStop(1, `rgba(${c.glow}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(${c.glow}, ${a})`;
        ctx.beginPath(); ctx.arc(x, y, 1.1 + a * 1.1, 0, Math.PI * 2); ctx.fill();
      });
    };

    const tick = (now) => {
      frame = 0;
      if (!visible) return;
      if (now - last > (reduce ? 220 : 70)) {
        last = now;
        const total = cols * rows;
        for (let k = 0; k < 3 && lit.size < total / 12; k++) {
          lit.set(Math.floor(Math.random() * total), { start: now, dur: 1600 + Math.random() * 1800 });
        }
      }
      draw(now);
      frame = requestAnimationFrame(tick);
    };

    resize();
    draw(performance.now());
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(canvas);
    const mo = new MutationObserver(() => draw(performance.now()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    // Le scintillement reste actif même si le système réduit les animations : les points
    // ne se déplacent pas, ils s'allument doucement (plus lentement dans ce cas).
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(frame); ro.disconnect(); mo.disconnect(); io.disconnect(); lit = new Map(); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="block h-full w-full" />;
}

// Bulle de la frise ; celle d'une étape en cours émet une onde.
function Bubble({ current, className = '' }) {
  return (
    <span aria-hidden="true" className={`grid h-4 w-4 place-items-center ${className}`}>
      {current && <span className="absolute h-4 w-4 rounded-full bg-bleu motion-safe:animate-bubble" />}
      <span
        className={`relative h-4 w-4 rounded-full border-2 transition-transform duration-300 group-hover:scale-125 ${current ? 'border-bleu bg-bleu' : 'border-ink/25 bg-paper group-hover:border-bleu'}`}
      />
    </span>
  );
}

// --- En-tête ---

function Header({ t, lang, onLang, dark, onToggleTheme, active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const close = () => setOpen(false);
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', close);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', close);
    };
  }, [open]);

  return (
    <header className={`sticky top-0 z-40 border-b bg-paper/90 backdrop-blur transition-colors ${scrolled || open ? 'border-line' : 'border-transparent'}`}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="group flex items-center gap-2.5 font-display text-[17px] font-bold tracking-tight">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-bleu text-[13px] font-bold text-white shadow-md shadow-bleu/30 transition-transform group-hover:rotate-6">
            ME
          </span>
          Matéo Esteban<span className="text-bleu-ink">.</span>
        </a>

        <nav aria-label={t.ui.nav} className="hidden items-center gap-7 md:flex">
          {NAV_ORDER.map((id) => {
            const on = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={on ? 'true' : undefined}
                className={`relative py-2 text-sm font-semibold transition-colors ${on ? 'text-ink' : 'text-muted hover:text-ink'}`}
              >
                {t.nav[id]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-bleu transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <label className="relative">
            <span className="sr-only">{t.ui.language}</span>
            <select
              value={lang}
              onChange={(e) => onLang(e.target.value)}
              className="cursor-pointer appearance-none rounded-lg bg-transparent py-2 pl-2.5 pr-7 text-sm font-semibold text-muted transition-colors hover:bg-soft hover:text-ink"
            >
              {LANGS.map((l) => <option key={l} value={l}>{l.toUpperCase()}</option>)}
            </select>
            <ChevronDown size={14} aria-hidden="true" className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-muted" />
          </label>
          <button type="button" onClick={onToggleTheme} aria-label={t.ui.theme} className="icon-btn">
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.ui.close : t.ui.menu}
            className="icon-btn md:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={t.ui.nav} className="wrap grid border-t border-line pb-3 pt-2 md:hidden">
          {NAV_ORDER.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-line py-3 font-semibold last:border-b-0">
              {t.nav[id]}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

// --- Accueil ---

function Hero({ t }) {
  return (
    <section id="top" className="relative scroll-mt-16 overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-16 h-[780px]">
        <div data-parallax="-140" className="bg-dots-mask h-full w-full">
          <TwinkleDots />
        </div>
      </div>
      <div className="wrap relative pb-16 pt-10 md:pb-24 md:pt-20">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-20">
        <div className="order-2 md:order-1">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-bleu/10 px-3.5 py-1.5 text-sm font-semibold text-bleu-ink">
            <span aria-hidden="true" className="relative grid h-2 w-2 place-items-center">
              <span className="absolute h-2 w-2 rounded-full bg-vert motion-safe:animate-bubble" />
              <span className="relative h-2 w-2 rounded-full bg-vert" />
            </span>
            {t.hero.status}
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-[5.5rem]">
            Matéo Esteban<span className="text-bleu-ink">.</span>
          </h1>
          <p className="mt-4 flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-bleu-ink sm:text-3xl">
            <span aria-hidden="true" className="h-1 w-10 rounded-full bg-bleu" />
            {t.hero.role}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.hero.lead}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary group">
              {t.hero.ctaProjects} <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn btn-secondary">{t.hero.ctaContact}</a>
            <span className="ml-1 flex items-center gap-1">
              <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn"><Linkedin size={19} /></a>
              <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn"><Github size={19} /></a>
            </span>
          </div>
        </div>


        <div className="order-1 md:order-2">
          <div data-parallax="-60" className="w-fit">
            <div className="relative motion-safe:animate-float">
              <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] bg-bleu md:translate-x-5 md:translate-y-5" />
              <img
                src="images/portrait/portrait.jpg"
                alt={t.hero.portraitAlt}
                width="800"
                height="871"
                className="relative w-36 rounded-[1.75rem] border border-line object-cover shadow-xl sm:w-44 md:w-72 lg:w-80"
              />
            </div>
          </div>
        </div>
      </div>

      <dl className="mt-14 grid overflow-hidden rounded-2xl border border-line bg-surface/70 shadow-sm backdrop-blur sm:grid-cols-3 md:mt-24">
        {t.facts.map((f, i) => {
          const Icon = FACT_ICONS[f.icon];
          return (
            <div key={f.label} className={`flex gap-4 p-6 ${i > 0 ? 'border-t border-line sm:border-l sm:border-t-0' : ''}`}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-bleu/10 text-bleu-ink">
                <Icon size={19} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-0.5 font-display font-semibold">{f.value}</dd>
                <dd className="text-sm text-muted">{f.sub}</dd>
              </div>
            </div>
          );
        })}
      </dl>
      </div>
    </section>
  );
}

function Section({ id, title, intro, soft = false, children }) {
  const n = String(NAV_ORDER.indexOf(id) + 1).padStart(2, '0');
  return (
    <section id={id} className={`relative scroll-mt-16 border-t border-line ${soft ? 'bg-soft' : ''}`}>
      <div className="wrap py-20 md:py-28">
        <header className="reveal mb-12 md:mb-14">
          <span className="eyebrow"><span className="text-muted">{n}</span><span aria-hidden="true" className="h-px w-8 bg-bleu/50" />{title}</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] md:text-5xl">{title}</h2>
          {intro && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

// Visuel d'un projet, présenté de façon homogène sur un fond doux de la couleur du projet :
// - « window » : capture d'écran dans une fenêtre (barre à trois points), qui dépasse en bas ;
// - « frame »  : image encadrée, entière ;
// - « logo »   : logo ou illustration centré sur une carte blanche ;
// - « quality », « scraping », « budget », « clusters » : visuels animés qui racontent le projet.
// Visuel animé du stage au Crédit Agricole : des lignes de données sont contrôlées une à une
// (balayage, puis badge « cohérent » ou « anomalie »). L'animation démarre quand la carte
// entre à l'écran et rejoue tant qu'elle reste visible.
const QUALITY_ROWS = [true, true, false, true, true, false];

// Lance l'animation d'un visuel quand il est à l'écran (et l'arrête quand il en sort).
function usePlayWhenVisible() {
  const ref = useRef(null);
  const [play, setPlay] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window));
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setPlay(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, play];
}

const PANEL = 'absolute inset-[8%] flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl shadow-black/10 transition-transform duration-500 group-hover:-translate-y-1.5 dark:bg-[#141a22]';
const PANEL_HEAD = 'flex items-center gap-2 border-b border-black/5 px-3 py-2 dark:border-white/10';
const PANEL_TITLE = 'text-[11px] font-bold text-[#0f1115] dark:text-white/90';
const SKEL = 'h-1.5 rounded-full bg-black/10 dark:bg-white/15';

function QualityCover({ project }) {
  const [ref, play] = usePlayWhenVisible();
  return (
    <div ref={ref} className={`quality absolute inset-[8%] flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl shadow-black/10 transition-transform duration-500 group-hover:-translate-y-1.5 dark:bg-[#141a22] ${play ? 'is-playing' : ''}`}>
      <div className="flex items-center gap-2 border-b border-black/5 px-3 py-2 dark:border-white/10">
        <img src={project.cover} alt="" className="h-5 w-auto rounded-sm bg-white p-0.5" />
        <span className="text-[11px] font-bold text-[#0f1115] dark:text-white/90">Contrôles de cohérence</span>
        <span className="quality-count ml-auto rounded-full bg-orange/15 px-2 py-0.5 text-[10px] font-bold text-orange-ink">2 anomalies</span>
      </div>
      <div className="relative flex-1 px-3 py-2">
        <span aria-hidden="true" className="quality-scan" />
        {QUALITY_ROWS.map((ok, i) => (
          <div key={i} className="quality-row" style={{ '--i': i }}>
            <span className="h-1.5 w-[22%] rounded-full bg-black/10 dark:bg-white/15" />
            <span className="h-1.5 w-[30%] rounded-full bg-black/10 dark:bg-white/15" />
            <span className="h-1.5 w-[14%] rounded-full bg-black/10 dark:bg-white/15" />
            <span className={`quality-badge ${ok ? 'bg-vert/15 text-vert-ink' : 'bg-orange/15 text-orange-ink'}`}>
              {ok ? '✓ cohérent' : '⚠ anomalie'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Web scraping : des données (nom, prix, catégorie) quittent une page produit et voyagent
// jusqu'à une table MySQL, où une nouvelle ligne apparaît. La carte est complète à l'arrêt :
// l'animation n'ajoute que le mouvement.
const SCRAPED_FIELDS = ['nom', 'prix', 'catégorie'];

function ScrapingCover() {
  const [ref, play] = usePlayWhenVisible();
  return (
    <div ref={ref} className={`scrape ${PANEL} ${play ? 'is-playing' : ''}`}>
      <div className={PANEL_HEAD}>
        <span className={PANEL_TITLE}>Collecte → base de données</span>
        <span className="ml-auto rounded-full bg-violet/15 px-2 py-0.5 text-[10px] font-bold text-violet">Python · Selenium</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-row items-center gap-[3%] p-[4%]">
      <div className="flex h-full w-[34%] shrink-0 flex-col overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
        <div className="flex items-center gap-1 border-b border-black/5 bg-black/[0.03] px-1.5 py-1 dark:border-white/10 dark:bg-white/5">
          <span className="truncate rounded bg-black/5 px-1 text-[8px] font-semibold text-muted dark:bg-white/10">boulanger.com</span>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-1.5 p-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="scrape-tile" style={{ '--i': i }}>
              <span className="block h-[52%] rounded-[3px] bg-black/10 dark:bg-white/10" />
              <span className={`${SKEL} mt-1 block w-[80%]`} />
              <span className="mt-1 block h-1.5 w-[45%] rounded-full bg-violet/40" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative h-full flex-1">
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 border-t border-dashed border-violet/40" />
        {SCRAPED_FIELDS.map((field, i) => (
          <span key={field} className="scrape-packet" style={{ '--i': i }}>{field}</span>
        ))}
      </div>

      <div className="flex h-full w-[30%] shrink-0 flex-col items-center justify-center gap-1.5">
        <svg aria-hidden="true" viewBox="0 0 40 46" className="scrape-db h-[34%] w-auto text-violet">
          <ellipse cx="20" cy="8" rx="16" ry="6" fill="currentColor" opacity="0.9" />
          <path d="M4 8v30c0 3.3 7.2 6 16 6s16-2.7 16-6V8c0 3.3-7.2 6-16 6S4 11.3 4 8z" fill="currentColor" opacity="0.55" />
          <path d="M4 18c0 3.3 7.2 6 16 6s16-2.7 16-6M4 28c0 3.3 7.2 6 16 6s16-2.7 16-6" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.9" />
        </svg>
        <span className="text-[9px] font-bold text-[#0f1115] dark:text-white/90">MySQL</span>
        <div className="w-full rounded-md border border-black/10 p-1 dark:border-white/10">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`flex gap-1 py-[3px] ${i === 2 ? 'scrape-newrow' : ''}`}>
              <span className={`${SKEL} w-[45%]`} />
              <span className={`${SKEL} w-[20%]`} />
              <span className={`${SKEL} w-[25%]`} />
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}

// Reporting budgétaire : barres mensuelles qui montent, anneau qui se remplit,
// prévision tracée en pointillés.
const BUDGET_BARS = [52, 70, 46, 82, 64, 58];

function BudgetCover() {
  const [ref, play] = usePlayWhenVisible();
  return (
    <div ref={ref} className={`budget ${PANEL} ${play ? 'is-playing' : ''}`}>
      <div className={PANEL_HEAD}>
        <span className={PANEL_TITLE}>Dépenses mensuelles</span>
        <span className="ml-auto flex gap-1 text-[9px] font-semibold text-muted">
          {['Dépenses', 'Revenus', 'Prévisions'].map((tab, i) => (
            <span key={tab} className="budget-tab" style={{ '--i': i }}>{tab}</span>
          ))}
        </span>
      </div>
      <div className="relative flex flex-1 items-end gap-3 px-3 pb-3 pt-2">
        <div className="relative flex h-full flex-1 items-end gap-[6%]">
          {BUDGET_BARS.map((h, i) => (
            <span key={i} className="budget-bar" style={{ '--h': `${h}%`, '--i': i }} />
          ))}
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            <path className="budget-forecast" d="M2 52 L20 34 L38 50 L56 22 L74 38 L92 30" pathLength="100" />
          </svg>
        </div>
        <div className="w-[26%] shrink-0 self-center">
          <svg aria-hidden="true" viewBox="0 0 36 36" className="block h-auto w-full">
            <circle cx="18" cy="18" r="14" fill="none" strokeWidth="5" className="stroke-black/10 dark:stroke-white/10" />
            <circle cx="18" cy="18" r="14" fill="none" strokeWidth="5" pathLength="100" className="budget-donut" transform="rotate(-90 18 18)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

// Générateur de playlists : des morceaux en nuage de points se regroupent en trois
// grappes colorées (ACP puis K-means), puis les playlists apparaissent.
// Positions pseudo-aléatoires mais fixes (générateur congruentiel), pour un rendu stable.
const CLUSTER_POINTS = (() => {
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const centers = [[22, 24], [74, 22], [50, 50]];
  return Array.from({ length: 18 }, (_, i) => {
    const group = i % 3;
    return {
      group,
      x0: 6 + rand() * 86,
      y0: 6 + rand() * 58,
      x1: centers[group][0] + (rand() - 0.5) * 18,
      y1: centers[group][1] + (rand() - 0.5) * 16,
    };
  });
})();
const CLUSTER_TONES = ['bg-vert', 'bg-bleu', 'bg-orange'];
const PLAYLISTS = ['Années 80 · énergique', 'Années 2000 · joyeuse', 'Années 2010 · calme'];

function ClusterCover() {
  const [ref, play] = usePlayWhenVisible();
  return (
    <div ref={ref} className={`clusters ${PANEL} ${play ? 'is-playing' : ''}`}>
      <div className={PANEL_HEAD}>
        <span className={PANEL_TITLE}>ACP + K-means</span>
        <span className="cluster-k ml-auto rounded-full bg-vert/15 px-2 py-0.5 text-[10px] font-bold text-vert-ink">k = 3</span>
      </div>
      <div className="relative flex-1">
        {CLUSTER_POINTS.map((p, i) => (
          <span
            key={i}
            className={`cluster-dot ${CLUSTER_TONES[p.group]}`}
            style={{ '--x0': `${p.x0}%`, '--y0': `${p.y0}%`, '--x1': `${p.x1}%`, '--y1': `${p.y1}%`, '--i': i }}
          />
        ))}
        <div className="absolute inset-x-2 bottom-2 flex flex-wrap justify-center gap-1">
          {PLAYLISTS.map((name, i) => (
            <span key={name} className={`cluster-pill ${['bg-vert/15 text-vert-ink', 'bg-bleu/15 text-bleu-ink', 'bg-orange/15 text-orange-ink'][i]}`} style={{ '--i': i }}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Deep Cut : une question, puis trois titres proposés par l'IA, chacun vérifié dans Spotify.
const DEEPCUT_TRACKS = [['78%', '52%'], ['64%', '40%'], ['72%', '46%']];

function DeepCutCover() {
  const [ref, play] = usePlayWhenVisible();
  return (
    <div ref={ref} className={`${PANEL} ${play ? 'is-playing' : ''}`}>
      <div className={PANEL_HEAD}>
        <span className="h-2 w-2 rounded-full bg-violet" />
        <span className={PANEL_TITLE}>Deep Cut</span>
        <span className="ml-auto rounded-full bg-violet/15 px-2 py-0.5 text-[10px] font-bold text-violet">IA · Spotify</span>
      </div>
      <div className="flex flex-1 flex-col gap-[6%] p-[5%]">
        <span className="cv-pop ml-auto rounded-2xl rounded-tr-sm bg-violet px-2.5 py-1 text-[10px] font-semibold text-white" style={{ '--i': 0 }}>Des deep cuts de Radiohead ?</span>
        {DEEPCUT_TRACKS.map(([a, b], i) => (
          <div key={i} className="cv-pop flex items-center gap-2 rounded-lg border border-black/5 p-1.5 dark:border-white/10" style={{ '--i': i + 1 }}>
            <span className="grid h-6 w-6 shrink-0 place-items-end justify-center gap-px rounded bg-gradient-to-br from-violet/60 to-bleu/50 p-1">
              {i === 0 && <span className="flex h-full items-end gap-px">{[0, 1, 2].map((k) => <span key={k} className="cv-eq w-[3px] rounded-sm bg-white" style={{ '--i': k }} />)}</span>}
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <span className={SKEL} style={{ width: a }} />
              <span className="h-1.5 rounded-full bg-black/5 dark:bg-white/10" style={{ width: b }} />
            </span>
            <span className="cv-badge rounded-full bg-vert/15 px-1.5 py-0.5 text-[9px] font-bold text-vert-ink" style={{ '--i': i + 1 }}>✓ vérifié</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Jarvis : l'orbe écoute (onde sonore), puis appelle ses outils.
function JarvisCover() {
  const [ref, play] = usePlayWhenVisible();
  return (
    <div ref={ref} className={`${PANEL} !bg-[#030a12] ${play ? 'is-playing' : ''}`}>
      <div className="flex flex-1 flex-col items-center justify-center gap-[5%] p-[5%]">
        <span className="scale-125"><JarvisOrb busy={false} /></span>
        <span className="text-[9px] font-bold tracking-[0.4em] text-[#46e3ff]">JARVIS</span>
        <span className="flex h-5 items-center gap-[3px]">
          {Array.from({ length: 14 }, (_, i) => <span key={i} className="cv-wave w-[3px] rounded-full bg-[#46e3ff]/80" style={{ '--i': i, height: `${25 + ((i * 37) % 70)}%` }} />)}
        </span>
        <span className="text-[10px] italic text-white/70">« Résume mes mails du jour »</span>
        <span className="flex gap-1.5">
          {['mails', 'météo', 'agenda'].map((tool, i) => (
            <span key={tool} className="cv-badge rounded-full border border-[#46e3ff]/40 px-2 py-0.5 text-[9px] font-bold text-[#8cecff]" style={{ '--i': i + 1 }}>✓ {tool}</span>
          ))}
        </span>
      </div>
    </div>
  );
}

// Criminalité : cercle des corrélations de l'ACP, les variables se tracent depuis le centre.
const CRIME_VARS = [['Violents', 40, 12], ['Biens', 82, 22], ['Pauvreté', 70, 56], ['Revenu', 18, 50]];
const CRIME_STATES = [[30, 30], [58, 26], [66, 44], [44, 48], [36, 40], [54, 36], [62, 30], [40, 26]];

function CrimeCover() {
  const [ref, play] = usePlayWhenVisible();
  return (
    <div ref={ref} className={`${PANEL} ${play ? 'is-playing' : ''}`}>
      <div className={PANEL_HEAD}>
        <span className={PANEL_TITLE}>ACP · 50 États</span>
        <span className="ml-auto rounded-full bg-rouge/15 px-2 py-0.5 text-[10px] font-bold text-rouge-ink">2019</span>
      </div>
      <svg viewBox="0 0 100 68" className="flex-1 text-rouge" aria-hidden="true">
        <circle cx="50" cy="34" r="28" fill="none" stroke="currentColor" strokeOpacity=".25" strokeDasharray="2 2" />
        <line x1="14" y1="34" x2="86" y2="34" stroke="currentColor" strokeOpacity=".2" />
        <line x1="50" y1="4" x2="50" y2="64" stroke="currentColor" strokeOpacity=".2" />
        {CRIME_STATES.map(([x, y], i) => <circle key={i} className="cv-dot" cx={x} cy={y} r="1.4" fill="currentColor" fillOpacity=".35" style={{ '--i': i }} />)}
        {CRIME_VARS.map(([label, x, y], i) => (
          <g key={label}>
            <line className="cv-draw" x1="50" y1="34" x2={x} y2={y} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" pathLength="100" style={{ '--i': i }} />
            <circle cx={x} cy={y} r="1.6" fill="currentColor" />
            <text className="cv-label" x={x + (x < 50 ? -2 : 2)} y={y - 2.5} textAnchor={x < 50 ? 'end' : 'start'} fontSize="5" fontWeight="700" fill="currentColor" style={{ '--i': i }}>{label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// EPSM : tableau de bord filtrable ; chaque filtre activé redessine les barres.
const EPSM_FILTERS = ['Sexe', 'Unité', 'Âge'];
const EPSM_BARS = [[60, 35, 75], [45, 70, 40], [80, 50, 55], [35, 60, 85], [65, 40, 50], [50, 75, 35]];

function EpsmCover() {
  const [ref, play] = usePlayWhenVisible();
  return (
    <div ref={ref} className={`${PANEL} ${play ? 'is-playing' : ''}`}>
      <div className={PANEL_HEAD}>
        <span className={PANEL_TITLE}>Hospitalisations</span>
        <span className="ml-auto flex gap-1">
          {EPSM_FILTERS.map((f, i) => <span key={f} className="cv-tab rounded-full border border-black/10 px-1.5 py-0.5 text-[9px] font-bold text-muted dark:border-white/15" style={{ '--i': i }}>{f}</span>)}
        </span>
      </div>
      <div className="flex flex-1 items-end gap-[5%] px-[7%] pb-[6%] pt-[8%]">
        {EPSM_BARS.map(([a, b, c], i) => (
          <span key={i} className="cv-bar flex-1 rounded-t-[4px] bg-turquoise/80" style={{ '--h0': `${a}%`, '--h1': `${b}%`, '--h2': `${c}%`, '--i': i }} />
        ))}
      </div>
    </div>
  );
}

function ProjectCover({ project, className = '' }) {
  const c = TONES[project.tone];
  const style = project.coverStyle ?? 'frame';
  return (
    <div className={`relative overflow-hidden ${c.soft} ${className}`}>
      <span aria-hidden="true" className="absolute right-3 top-3 z-10 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-white text-night opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <ArrowUpRight size={17} />
      </span>
      <div data-parallax="-14" className="absolute inset-0 will-change-transform">
        {style === 'window' && (
          <div className="absolute inset-x-[9%] bottom-[-6%] top-[12%] overflow-hidden rounded-t-xl border border-black/10 bg-white shadow-xl shadow-black/10 transition-transform duration-500 group-hover:-translate-y-1.5">
            <div aria-hidden="true" className="flex h-5 items-center gap-1 border-b border-black/5 bg-[#f1f2f5] px-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-black/15" /><span className="h-1.5 w-1.5 rounded-full bg-black/15" /><span className="h-1.5 w-1.5 rounded-full bg-black/15" />
            </div>
            <img src={project.cover} alt="" loading="lazy" className="h-[calc(100%-1.25rem)] w-full object-cover object-top" />
          </div>
        )}
        {style === 'frame' && (
          <div className="absolute inset-[9%] overflow-hidden rounded-xl border border-black/10 shadow-xl shadow-black/10 transition-transform duration-500 group-hover:-translate-y-1.5">
            <img src={project.cover} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
        )}
        {style === 'quality' && <QualityCover project={project} />}
        {style === 'scraping' && <ScrapingCover />}
        {style === 'budget' && <BudgetCover />}
        {style === 'clusters' && <ClusterCover />}
        {style === 'deepcut' && <DeepCutCover />}
        {style === 'jarvis' && <JarvisCover />}
        {style === 'crime' && <CrimeCover />}
        {style === 'epsm' && <EpsmCover />}
        {style === 'logo' && (
          <div className="absolute inset-[13%] rounded-xl border border-black/5 bg-white p-[5%] shadow-lg shadow-black/5 transition-transform duration-500 group-hover:-translate-y-1.5">
            <img src={project.cover} alt="" loading="lazy" className="h-full w-full object-contain" />
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, t, lang }) {
  const c = TONES[project.tone];
  return (
    <a href={projectHref(project)} className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1">
      <ProjectCover project={project} className="aspect-[16/10] border-b border-line" />
      <div className="flex flex-1 flex-col p-6">
        <span className={`inline-flex items-center gap-2 text-sm font-semibold ${c.ink}`}>
          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${c.dot}`} />
          {tr(project.cat, lang)}
        </span>
        <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight">{tr(project.title, lang)}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{tr(project.desc, lang)}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => <li key={tr(tag, 'fr')} className="chip">{tr(tag, lang)}</li>)}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-bleu-ink">
          {t.projects.cta}
          <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}

// Projet mis en avant : grande carte horizontale, avec sa pastille.
function FeaturedProject({ project, t, lang }) {
  const c = TONES[project.tone];
  return (
    <article className="card group mb-8 grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
      <a href={projectHref(project)} aria-hidden="true" tabIndex={-1} className="block">
        <ProjectCover project={project} className="aspect-[16/10] h-full border-b border-line lg:aspect-auto lg:min-h-[360px] lg:border-b-0 lg:border-r" />
      </a>
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-violet px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            <span aria-hidden="true" className="relative grid h-1.5 w-1.5 place-items-center">
              <span className="absolute h-1.5 w-1.5 rounded-full bg-white motion-safe:animate-bubble" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            {t.projects.featured}
          </span>
          <span className={`text-sm font-semibold ${c.ink}`}>{tr(project.cat, lang)}</span>
        </div>
        <h3 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
          <a href={projectHref(project)} className="decoration-2 underline-offset-4 hover:underline">{tr(project.title, lang)}</a>
        </h3>
        <p className="mt-3 text-[16px] leading-relaxed text-muted">{tr(project.desc, lang)}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => <li key={tr(tag, 'fr')} className="chip">{tr(tag, lang)}</li>)}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          <a href={projectHref(project)} className="btn btn-primary">
            {t.projects.cta} <ArrowRight size={17} aria-hidden="true" />
          </a>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <Github size={17} aria-hidden="true" /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects({ t, lang }) {
  const [showAll, setShowAll] = useState(false);
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const visible = others.filter((p) => showAll || !p.hidden);
  const hiddenCount = others.filter((p) => p.hidden).length;
  return (
    <Section id="projects" title={t.projects.title} intro={t.projects.intro} soft>
      {featured && (
        <div className="reveal">
          <FeaturedProject project={featured} t={t} lang={lang} />
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <div key={p.slug} className={`reveal ${p.hidden ? 'is-visible' : ''}`} style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
            <ProjectCard project={p} t={t} lang={lang} />
          </div>
        ))}
        {hiddenCount > 0 && !showAll && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            aria-expanded="false"
            className="group grid min-h-[220px] place-items-center rounded-2xl border-2 border-dashed border-line p-6 text-center text-muted transition-colors hover:border-bleu/50 hover:text-ink"
          >
            <span>
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-surface text-bleu-ink shadow-sm transition-transform group-hover:scale-110">
                <ChevronDown size={22} aria-hidden="true" />
              </span>
              <span className="mt-3 block font-display text-lg font-semibold">{t.projects.showMore}</span>
              <span className="mt-0.5 block text-sm">+{hiddenCount}</span>
            </span>
          </button>
        )}
      </div>
      {hiddenCount > 0 && showAll && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setShowAll(false)} aria-expanded="true" className="btn btn-secondary">
            {t.projects.showLess} <ChevronDown size={16} aria-hidden="true" className="rotate-180" />
          </button>
        </div>
      )}
    </Section>
  );
}

function Timeline({ items, t, lang }) {
  return (
    <ol>
      {items.map((exp, i) => {
        const project = exp.project && projects.find((p) => p.slug === exp.project);
        const isLast = i === items.length - 1;
        return (
          <li key={exp.org} className="reveal group relative pb-10 pl-9 last:pb-0">
            {!isLast && <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-6 w-0.5 bg-line" />}
            <Bubble current={exp.current} className="absolute left-0 top-1" />
            <p className={`text-sm font-semibold ${exp.current ? 'text-bleu-ink' : 'text-muted'}`}>{tr(exp.period, lang)}</p>
            <h4 className="mt-1 font-display text-xl font-bold tracking-tight">{exp.org}</h4>
            <p className="font-medium text-muted">{tr(exp.role, lang)}</p>
            <p className="mt-2.5 max-w-prose leading-relaxed">{tr(exp.desc, lang)}</p>
            {project && (
              <a href={projectHref(project)} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-bleu-ink hover:underline">
                {t.experience.viewDetail} <ArrowRight size={15} aria-hidden="true" />
              </a>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function Experience({ t, lang }) {
  const columns = [
    { key: 'work', Icon: Briefcase, label: t.experience.work, items: experiences.work },
    { key: 'school', Icon: GraduationCap, label: t.experience.school, items: experiences.school },
  ];
  return (
    <Section id="experience" title={t.experience.title} intro={t.experience.intro}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {columns.map((col) => {
          const { Icon } = col;
          return (
            <div key={col.key}>
              <h3 className="mb-8 flex items-center gap-3 border-b border-line pb-4 font-display text-lg font-bold">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-bleu/10 text-bleu-ink">
                  <Icon size={18} aria-hidden="true" />
                </span>
                {col.label}
              </h3>
              <Timeline items={col.items} t={t} lang={lang} />
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function SkillRow({ item, tone, lang }) {
  const Icon = SKILL_ICONS[item.icon];
  return (
    <li className="group/skill -mx-2 flex cursor-default items-center gap-3 rounded-xl px-2 py-1 transition-all duration-300 hover:translate-x-1 hover:bg-soft">
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${tone.soft} ${tone.ink} transition-all duration-300 group-hover/skill:-rotate-6 group-hover/skill:scale-110 group-hover/skill:shadow-md`}>
        <Icon size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/skill:scale-110" />
      </span>
      <span className="text-[15px] font-medium transition-colors duration-300 group-hover/skill:text-ink">{tr(item.name, lang)}</span>
    </li>
  );
}

function SkillCard({ cat, t, lang }) {
  const [open, setOpen] = useState(false);
  const tone = TONES[cat.tone];
  const extra = cat.extra ?? [];
  return (
    <div className="card reveal flex flex-col overflow-hidden p-6">
      <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${tone.dot}`} />
      <h3 className={`font-display text-lg font-bold ${tone.ink}`}>{tr(cat.title, lang)}</h3>
      <ul className="mt-5 space-y-3">
        {cat.items.map((item) => <SkillRow key={tr(item.name, 'fr')} item={item} tone={tone} lang={lang} />)}
      </ul>
      {extra.length > 0 && (
        <>
          <div id={`skills-${cat.id}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <div className="overflow-hidden">
              <ul className="space-y-3 pt-3" inert={!open ? true : undefined}>
                {extra.map((item) => <SkillRow key={tr(item.name, 'fr')} item={item} tone={tone} lang={lang} />)}
              </ul>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={`skills-${cat.id}`}
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-semibold text-muted transition-colors hover:text-ink"
          >
            {open ? t.skills.showLess : `${t.skills.showMore} (${extra.length})`}
            <ChevronDown size={16} aria-hidden="true" className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
          </button>
        </>
      )}
    </div>
  );
}

function Skills({ t, lang }) {
  return (
    <Section id="skills" title={t.skills.title} intro={t.skills.intro} soft>
      <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((cat) => <SkillCard key={cat.id} cat={cat} t={t} lang={lang} />)}
      </div>
    </Section>
  );
}

function Contact({ t }) {
  const rows = [
    { key: 'email', Icon: Mail, label: t.contact.email, value: contact.email, href: contact.emailHref },
    { key: 'linkedin', Icon: Linkedin, label: 'LinkedIn', value: 'Matéo Esteban', href: contact.linkedin },
    { key: 'github', Icon: Github, label: 'GitHub', value: 'Mat-Est', href: contact.github },
  ];
  return (
    <section id="contact" className="scroll-mt-16 border-t border-line">
      <div className="wrap py-20 md:py-28">
        <div className="reveal relative overflow-hidden rounded-3xl bg-bleu px-6 py-14 text-white shadow-2xl sm:px-12 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[40px] border-white/5" />
            <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full border-[32px] border-white/5" />
          </div>
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
                04<span aria-hidden="true" className="h-px w-8 bg-white/40" />{t.contact.title}
              </span>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] md:text-6xl">
                {t.contact.title}<span className="text-white/50">.</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">{t.contact.text}</p>
              <a href={contact.emailHref} target="_blank" rel="noreferrer" className="btn mt-8 bg-white text-bleu shadow-lg hover:-translate-y-0.5">
                <Mail size={17} aria-hidden="true" /> {contact.email}
              </a>
            </div>
            <div className="grid gap-3">
              {rows.map((row) => {
                const { Icon } = row;
                return (
                  <a
                    key={row.key}
                    href={row.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-bleu">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-white/60">{row.label}</span>
                      <span className="block font-semibold [overflow-wrap:anywhere]">{row.value}</span>
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Fiche projet ---

function Gallery({ images, title, t }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const count = images.length;
  const go = useCallback((step) => setIndex((i) => (i + step + count) % count), [count]);

  useEffect(() => {
    if (!zoomed) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomed(false);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [zoomed, go]);

  if (count === 0) return null;
  const caption = t.detail.imageOf(index + 1, count);

  return (
    <div className="mt-10">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-soft shadow-xl shadow-black/5">
        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label={`${t.detail.enlarge} — ${caption}`}
          className="flex aspect-[16/9] w-full cursor-zoom-in items-center justify-center p-3 sm:p-6"
        >
          <img src={images[index]} alt={`${title} — ${caption}`} className="max-h-full max-w-full rounded-md object-contain" />
        </button>
        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={t.detail.prevImage} className="gallery-arrow left-3">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.detail.nextImage} className="gallery-arrow right-3">
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3 flex items-center justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto p-1">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t.detail.imageOf(i + 1, count)}
                aria-current={i === index}
                className={`h-12 w-20 shrink-0 overflow-hidden rounded-md border border-line transition ${i === index ? 'ring-2 ring-bleu ring-offset-2 ring-offset-paper' : 'opacity-60 hover:opacity-100'}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover object-top" />
              </button>
            ))}
          </div>
          <p className="shrink-0 text-sm font-medium text-muted">{index + 1} / {count}</p>
        </div>
      )}

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-10"
          onClick={() => setZoomed(false)}
        >
          <img src={images[index]} alt={`${title} — ${caption}`} className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button
            type="button"
            autoFocus
            onClick={() => setZoomed(false)}
            className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:bg-white/20"
          >
            <X size={16} aria-hidden="true" /> {t.ui.close}
          </button>
          {count > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label={t.detail.prevImage} className="lightbox-arrow left-4">
                <ChevronLeft size={22} />
              </button>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label={t.detail.nextImage} className="lightbox-arrow right-4">
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function ProjectDetail({ project, t, lang }) {
  const c = TONES[project.tone];
  const i = projects.indexOf(project);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const d = project.details[lang] ?? project.details.fr;
  const title = tr(project.title, lang);
  const steps = [
    [t.detail.context, d.contexte],
    [t.detail.methodology, d.methodologie],
    [t.detail.results, d.resultats],
  ];

  return (
    <article className="wrap pb-20 pt-8 md:pt-12">
      <a href="#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
        <ArrowLeft size={16} aria-hidden="true" /> {t.detail.back}
      </a>

      <header className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <span className={`inline-flex items-center gap-2 text-sm font-semibold ${c.ink}`}>
            <span aria-hidden="true" className={`h-2 w-2 rounded-full ${c.dot}`} />
            {tr(project.cat, lang)}
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-6xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{tr(project.desc, lang)}</p>
        </div>
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="btn btn-primary justify-self-start">
            {project.linkType === 'code' && <Github size={17} aria-hidden="true" />}
            {project.linkType === 'code' ? t.detail.openCode : t.detail.openApp} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        )}
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-medium text-muted">{t.detail.tools}</span>
        {project.tags.map((tag) => <span key={tr(tag, 'fr')} className="chip">{tr(tag, lang)}</span>)}
      </div>

      <Gallery key={project.slug} images={project.images} title={title} t={t} />

      <ol className="mt-14 space-y-10 md:mt-16">
        {steps.map(([label, text], n) => (
          <li key={label} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 gap-y-3 md:grid-cols-[40px_200px_minmax(0,1fr)] md:gap-x-6">
            {n < steps.length - 1 && (
              <span aria-hidden="true" className="absolute -bottom-10 left-[19px] top-11 w-0.5 bg-line" />
            )}
            <span className="relative grid h-10 w-10 place-items-center rounded-full bg-bleu font-display font-bold text-white shadow-md shadow-bleu/30">{n + 1}</span>
            <h2 className="self-center font-display text-xl font-bold tracking-tight md:self-start md:pt-1.5 md:text-2xl">{label}</h2>
            <p className="col-start-2 max-w-prose whitespace-pre-line text-[17px] leading-[1.75] md:col-start-3 md:row-start-1">{text}</p>
          </li>
        ))}
      </ol>

      <nav className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        {[[prev, t.detail.prev], [next, t.detail.next]].map(([p, label], k) => (
          <a
            key={label}
            href={projectHref(p)}
            className={`card group flex flex-col p-5 hover:-translate-y-0.5 ${k === 1 ? 'sm:items-end sm:text-right' : ''}`}
          >
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted">
              {k === 0 && <ArrowLeft size={15} aria-hidden="true" />} {label} {k === 1 && <ArrowRight size={15} aria-hidden="true" />}
            </span>
            <span className="mt-2 inline-flex items-center gap-2.5 font-bold">
              <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${TONES[p.tone].dot}`} />
              {tr(p.title, lang)}
            </span>
          </a>
        ))}
      </nav>
    </article>
  );
}

// --- Application ---

// Assistant du portfolio : une petite orbe façon Jarvis, en bas à droite. Les réponses sont
// préparées à l'avance (pas d'IA en ligne) : choisir une question ouvre le projet concerné,
// puis la réponse s'écrit dans le panneau.
const prefersReducedMotion = () =>
  false; // animations toujours jouées, même si le système demande de les réduire

function JarvisOrb({ size = 'lg', busy = false }) {
  return (
    <span aria-hidden="true" className={`jorb ${size === 'sm' ? 'jorb-sm' : ''} ${busy ? 'jorb-busy' : ''}`}>
      <span className="jorb-dots" />
      <span className="jorb-ring" />
      <span className="jorb-core" />
    </span>
  );
}

function Assistant({ lang }) {
  const ui = tr(assistant.ui, lang);
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState(null); // id de la question posée ; null = menu des questions
  const [phase, setPhase] = useState('idle'); // idle → thinking → typing → done
  const [shown, setShown] = useState(0); // caractères de la réponse affichés
  const listRef = useRef(null);
  const closeRef = useRef(null);
  const backRef = useRef(null);

  const item = assistant.faq.find((f) => f.id === asked);
  const answer = item ? tr(item.a, lang) : '';
  const busy = phase === 'thinking' || phase === 'typing'; // l'orbe passe au jaune

  // Échap ferme le panneau ; le focus va sur le bouton de fermeture à l'ouverture.
  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // « Réflexion » (trois points) le temps que la page du projet arrive, puis la réponse
  // s'écrit lettre par lettre.
  useEffect(() => {
    if (phase === 'thinking') {
      const id = window.setTimeout(() => setPhase('typing'), 900);
      return () => window.clearTimeout(id);
    }
    if (phase === 'typing') {
      const id = window.setInterval(() => {
        setShown((n) => {
          const next = Math.min(n + 3, answer.length);
          if (next >= answer.length) setPhase('done');
          return next;
        });
      }, 18);
      return () => window.clearInterval(id);
    }
    if (phase === 'done') backRef.current?.focus({ preventScroll: true });
    return undefined;
  }, [phase, answer.length]);

  // Garde le bas de la conversation visible pendant l'écriture.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = asked ? el.scrollHeight : 0;
  }, [shown, phase, asked]);

  const ask = (f) => {
    const target = PROJECT_PREFIX + f.project;
    if (window.location.hash !== target) window.location.assign(target);
    setAsked(f.id);
    if (prefersReducedMotion()) {
      setShown(tr(f.a, lang).length);
      setPhase('done');
    } else {
      setShown(0);
      setPhase('thinking');
    }
  };

  const backToMenu = () => {
    setAsked(null);
    setPhase('idle');
    setShown(0);
  };

  const text = phase === 'done' ? answer : answer.slice(0, shown);

  return (
    <div className="assistant fixed bottom-4 right-4 z-[45] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <section
          role="dialog"
          aria-label={`Jarvis — ${ui.subtitle}`}
          className="assistant-panel flex max-h-[min(70vh,520px)] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/20"
        >
          <header className="flex items-center gap-3 border-b border-line px-4 py-3">
            <JarvisOrb size="sm" busy={busy} />
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-bold tracking-[0.2em] text-ink">JARVIS</p>
              <p className="text-xs text-muted">{ui.subtitle}</p>
            </div>
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label={ui.close} className="rounded-lg p-1.5 text-muted transition-colors hover:bg-soft hover:text-ink">
              <X className="h-4 w-4" />
            </button>
          </header>

          {item ? (
            <>
              <div key={`answer-${item.id}`} ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm leading-relaxed" aria-live="polite">
                <p className="assistant-msg ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-bleu px-3 py-2 text-white">{tr(item.q, lang)}</p>
                {phase === 'thinking' ? (
                  <p className="assistant-msg inline-flex gap-1 rounded-2xl rounded-tl-sm bg-soft px-3 py-3" aria-label="…">
                    <span className="assistant-dot" /><span className="assistant-dot" /><span className="assistant-dot" />
                  </p>
                ) : (
                  <p className="assistant-msg max-w-[90%] rounded-2xl rounded-tl-sm bg-soft px-3 py-2 text-ink">
                    {text}
                    {phase === 'typing' && <span aria-hidden="true" className="assistant-caret" />}
                  </p>
                )}
              </div>
              <div className="border-t border-line px-4 py-3">
                <button
                  ref={backRef}
                  type="button"
                  onClick={backToMenu}
                  disabled={busy}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-bleu-ink hover:text-bleu-ink disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {ui.back}
                </button>
              </div>
            </>
          ) : (
            <div key="menu" ref={listRef} className="assistant-view flex-1 overflow-y-auto px-4 py-4 text-sm leading-relaxed">
              <p className="max-w-[90%] rounded-2xl rounded-tl-sm bg-soft px-3 py-2 text-ink">{ui.hello}</p>
              <p className="mb-2 mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted">{ui.suggestions}</p>
              <ul className="space-y-2">
                {assistant.faq.map((f) => (
                  <li key={f.id}>
                    <button type="button" onClick={() => ask(f)} className="group flex w-full items-center gap-2 rounded-xl border border-line px-3 py-2 text-left text-xs font-medium text-ink transition-colors hover:border-bleu-ink hover:text-bleu-ink">
                      <span className="flex-1">{tr(f.q, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-bleu-ink" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? ui.close : ui.open}
        aria-expanded={open}
        className="assistant-launcher rounded-full transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bleu-ink"
      >
        <JarvisOrb busy={busy} />
      </button>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => {
    const saved = storage.get('lang');
    return LANGS.includes(saved) ? saved : 'fr';
  });
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [route, setRoute] = useState(parseHash);
  const t = translations[lang];
  const project = route.project;
  const active = useActiveSection(!project);
  useParallax(project ? project.slug : 'home');
  useReveal(`${project ? project.slug : 'home'}-${lang}`);

  useEffect(() => {
    const onHash = () => withViewTransition(() => setRoute(parseHash()));
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);

    // Liens vers une section (#projects, #top…) : défilement sans laisser l'ancre dans l'URL.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (href.startsWith('#/')) return; // fiche projet : routage normal
      e.preventDefault();
      const id = href.slice(1);
      const clean = window.location.pathname + window.location.search;
      if (parseHash().project) {
        window.history.pushState(null, '', clean);
        withViewTransition(() => setRoute({ project: null, section: id }));
        return;
      }
      window.history.replaceState(null, '', clean);
      if (id === 'top' || !id) glideTo(0);
      else {
        const el = document.getElementById(id);
        if (el) glideTo(el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0));
      }
    };
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
      document.removeEventListener('click', onClick);
    };
  }, []);

  // Positionnement après un changement de vue (fiche projet <-> accueil).
  const previousProject = useRef(project);
  const firstRender = useRef(true);
  useEffect(() => {
    const was = previousProject.current;
    const first = firstRender.current;
    previousProject.current = route.project;
    firstRender.current = false;

    if (route.project) {
      if (route.project !== was || first) window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (first || was) {
      const target = document.getElementById(route.section ?? (was ? 'projects' : ''));
      if (target) target.scrollIntoView({ behavior: 'instant' });
      else if (was) window.scrollTo({ top: 0, behavior: 'instant' });
      // Une ancre de section saisie dans l'URL est retirée une fois la page positionnée.
      if (route.section) window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, [route]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = project ? `${tr(project.title, lang)} — Matéo Esteban` : t.meta.title;
  }, [lang, project, t]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const changeLang = (l) => {
    setLang(l);
    storage.set('lang', l);
  };

  const toggleTheme = () => {
    const next = !dark;
    withViewTransition(() => {
      setDark(next);
      document.documentElement.classList.toggle('dark', next);
    }, 'vt-theme');
    storage.set('theme', next ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen">
      <Header t={t} lang={lang} onLang={changeLang} dark={dark} onToggleTheme={toggleTheme} active={active} />
      <main key={project ? project.slug : 'home'} className="page-enter">
        {project ? (
          <ProjectDetail project={project} t={t} lang={lang} />
        ) : (
          <>
            <Hero t={t} />
            <Projects t={t} lang={lang} />
            <Experience t={t} lang={lang} />
            <Skills t={t} lang={lang} />
            <Contact t={t} />
          </>
        )}
      </main>
      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-1 py-8 text-sm text-muted sm:flex-row sm:justify-between">
          <p className="font-display font-semibold text-ink">© {new Date().getFullYear()} Matéo Esteban<span className="text-bleu-ink">.</span></p>
          <p>{t.footer}</p>
        </div>
      </footer>
      <Assistant lang={lang} />
    </div>
  );
}
