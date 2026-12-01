'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Menu, Linkedin, Instagram, Monitor, Code2, LayoutDashboard, Smartphone, ShoppingCart } from 'lucide-react';
import { RentalDemo, HubDemo } from './demos';
import ContactForm from './contact-form';
import { LangProvider, useLang } from './i18n';

const CONTACT_EMAIL = 'buildarycz@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/jakub-knotte';
const INSTAGRAM_URL = 'https://www.instagram.com/buildarycz/';

const WRAP = 'max-w-6xl mx-auto px-6 md:px-10';
const MUTED = 'text-[rgba(234,240,251,0.64)]';
const RULE = 'border-[rgba(255,255,255,0.1)]';

// i18n eyebrows carry old section numbering ("001 / Co stavíme"); show the label only.
const label = s => s.replace(/^\s*\d*\s*\/\s*/, '');

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Same mark as on the social profiles: blue tile, dark B, small corner square.
function LogoMark({ size = 28 }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex items-center justify-center rounded-[28%] bg-[#4DA3FF] font-display font-bold text-[#070B14] shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.62, lineHeight: 1 }}
    >
      B
      <span
        className="absolute rounded-[22%] bg-[#070B14] border-[#4DA3FF]"
        style={{ width: size * 0.3, height: size * 0.3, right: -size * 0.07, bottom: -size * 0.07, borderWidth: Math.max(1.5, size * 0.06) }}
      />
    </span>
  );
}

function Button({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-lg bg-[#4DA3FF] px-6 py-3.5 text-[0.95rem] font-semibold text-[#06101F] transition-colors duration-200 hover:bg-[#6BB4FF]"
    >
      {children}
    </a>
  );
}

function TextLink({ href, onClick, children }) {
  const cls =
    'group inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-white underline decoration-[rgba(255,255,255,0.3)] underline-offset-[6px] transition-colors hover:decoration-[#4DA3FF]';
  const inner = (
    <>
      {children}
      <ArrowUpRight className="w-4 h-4 text-[#4DA3FF]" />
    </>
  );
  return onClick ? (
    <button onClick={onClick} className={cls}>{inner}</button>
  ) : (
    <a href={href} className={cls}>{inner}</a>
  );
}

// Heading on top, content below; alternating tone gives each section a clear edge.
function Section({ id, title, intro, tone = 'base', children }) {
  return (
    <section id={id} className={`py-20 md:py-28 ${tone === 'panel' ? 'bg-[#0B1322]' : ''}`}>
      <div className={WRAP}>
        <Reveal>
          <h2 className="font-display font-medium tracking-[-0.02em] leading-[1.08] text-[2rem] sm:text-4xl md:text-5xl text-white max-w-3xl">
            {title}
          </h2>
          {intro && <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${MUTED}`}>{intro}</p>}
        </Reveal>
        <div className="mt-12 md:mt-14 min-w-0">{children}</div>
      </div>
    </section>
  );
}

// The demos are laid out for ~620px; in a narrower column render at that width and scale down.
function FitDemo({ children, natural = 620 }) {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const scaled = w >= 440 && w < natural;
  return (
    <div ref={ref} className="w-full min-w-0 overflow-hidden">
      <div style={scaled ? { width: natural, zoom: w / natural } : undefined}>{children}</div>
    </div>
  );
}

/* ───────────────────────── navbar ───────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#services', label: t.nav.services },
    { href: '#projects', label: t.nav.projects },
    { href: '#about', label: t.nav.about },
  ];

  const LangToggle = () => (
    <div className="flex items-center gap-2 text-sm">
      <Link href="/" hrefLang="cs" aria-label="Čeština" className={lang === 'cs' ? 'text-white' : `${MUTED} hover:text-white`}>CZ</Link>
      <span className="text-[rgba(255,255,255,0.25)]">/</span>
      <Link href="/en" hrefLang="en" aria-label="English" className={lang === 'en' ? 'text-white' : `${MUTED} hover:text-white`}>EN</Link>
    </div>
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 border-b transition-colors duration-200 ${
        scrolled || open ? `bg-[#070B14] ${RULE}` : 'border-transparent'
      }`}
    >
      <div className={`${WRAP} h-[68px] flex items-center justify-between`}>
        <a href={lang === 'en' ? '/en' : '/'} translate="no" className="notranslate flex items-center gap-2.5">
          <LogoMark />
          <span className="font-display font-semibold tracking-[0.12em] text-white text-[0.95rem]">BUILDARY</span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.map(l => (
            <a key={l.href} href={l.href} className={`text-sm ${MUTED} hover:text-white transition-colors`}>{l.label}</a>
          ))}
          <LangToggle />
          <a href="#contact" className="rounded-lg bg-[#4DA3FF] px-4 py-2 text-sm font-semibold text-[#06101F] transition-colors hover:bg-[#6BB4FF]">
            {t.nav.contact}
          </a>
        </nav>

        <div className="flex md:hidden items-center gap-5">
          <LangToggle />
          <button onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open} className="p-2 -mr-2 text-white">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className={`md:hidden border-t ${RULE} px-6 pt-2 pb-6 flex flex-col`}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className={`py-4 text-lg font-display text-white border-b ${RULE}`}>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-6 rounded-lg bg-[#4DA3FF] px-6 py-3.5 text-center font-semibold text-[#06101F]">
            {t.hero.cta}
          </a>
        </nav>
      )}
    </header>
  );
}

/* ───────────────────────── hero ───────────────────────── */

function Hero() {
  const { t } = useLang();
  const h = t.hero;
  const apps = t.projects.items;
  const [app, setApp] = useState(apps[0].preview);
  return (
    <section className="pt-[68px]">
      <div className={`${WRAP} pt-16 md:pt-24 pb-20 md:pb-28`}>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
          <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.02] text-[2.6rem] sm:text-6xl lg:text-[5.25rem] text-white max-w-[15ch]">
            {h.h1a} {h.h1b} <span className="text-[#4DA3FF]">{h.h1c}</span>
          </h1>
          <p className={`mt-7 max-w-xl text-lg md:text-xl leading-relaxed ${MUTED}`}>{h.sub}</p>
          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <Button href="#contact">{h.cta}</Button>
            <TextLink href="#projects">{h.viewWork}</TextLink>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="mt-16 md:mt-20 min-w-0"
        >
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 mb-4">
            <div role="tablist" className={`flex gap-7 border-b ${RULE}`}>
              {apps.map(a => (
                <button
                  key={a.preview}
                  role="tab"
                  aria-selected={app === a.preview}
                  onClick={() => setApp(a.preview)}
                  className={`-mb-px pb-3 text-[0.95rem] font-medium border-b-2 transition-colors ${
                    app === a.preview ? 'text-white border-[#4DA3FF]' : `${MUTED} border-transparent hover:text-white`
                  }`}
                >
                  {a.name}
                </button>
              ))}
            </div>
            <p className={`text-sm ${MUTED}`}>{h.demoHint}</p>
          </div>
          <FitDemo>{app === 'hub' ? <HubDemo /> : <RentalDemo />}</FitDemo>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── services ───────────────────────── */

const SERVICE_ICONS = [Monitor, Code2, LayoutDashboard, Smartphone, ShoppingCart];

function Services() {
  const { t } = useLang();
  const s = t.services;
  const other = t.build.types[t.build.types.length - 1];
  return (
    <Section id="services" tone="panel" title={`${s.h2a} ${s.h2b}`}>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
        {s.items.map((it, i) => {
          const Icon = SERVICE_ICONS[i] || Code2;
          return (
            <li key={it.num}>
              <Reveal delay={i * 0.04}>
                <Icon className="w-6 h-6 text-[#4DA3FF] mb-5" strokeWidth={1.75} />
                <h3 className="font-display text-xl font-medium text-white mb-2.5">{it.title}</h3>
                <p className={`leading-relaxed ${MUTED}`}>{it.desc}</p>
              </Reveal>
            </li>
          );
        })}
        <li>
          <Reveal delay={0.2}>
            <div className={`h-full border-l-2 border-[#4DA3FF] pl-6`}>
              <h3 className="font-display text-xl font-medium text-white mb-2.5">{other.label}?</h3>
              <p className={`leading-relaxed ${MUTED} mb-4`}>{other.desc}.</p>
              <TextLink href="#contact">{t.hero.cta}</TextLink>
            </div>
          </Reveal>
        </li>
      </ul>
    </Section>
  );
}

/* ───────────────────────── projects ───────────────────────── */

function Projects() {
  const { t } = useLang();
  const p = t.projects;
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = e => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <Section id="projects" title={`${p.h2a} ${p.h2b}`}>
      <div className="grid lg:grid-cols-2 gap-6">
        {p.items.map((it, i) => (
          <Reveal key={it.id} delay={i * 0.06}>
            <article className={`flex h-full flex-col rounded-xl border ${RULE} bg-[#0B1322] p-7 md:p-9`}>
              <div className="text-sm text-[#4DA3FF] mb-3">{it.category}</div>
              <h3 className="font-display text-2xl md:text-[1.9rem] font-medium tracking-tight text-white mb-4">{it.name}</h3>
              <p className={`leading-relaxed ${MUTED}`}>{it.description}</p>
              <p className="mt-5 mb-8 text-sm text-[rgba(234,240,251,0.45)]">{it.tech.join(' · ')}</p>
              <button
                onClick={() => setActive(it)}
                className="mt-auto inline-flex items-center justify-center gap-2 self-start rounded-lg border border-[rgba(255,255,255,0.25)] px-5 py-3 text-[0.95rem] font-semibold text-white transition-colors hover:border-[#4DA3FF] hover:text-[#4DA3FF]"
              >
                {p.openDemo}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid sm:grid-cols-3 gap-x-10 gap-y-10">
        {t.testimonials.items.map((r, i) => (
          <Reveal key={r.stat} delay={i * 0.05}>
            <div className="border-t-2 border-[#4DA3FF] pt-5">
              <div className="font-display text-xl md:text-2xl font-medium text-white mb-2.5">{r.stat}</div>
              <p className={`leading-relaxed ${MUTED}`}>{r.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-8 bg-[rgba(3,6,12,0.85)]"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={active.name}
              onClick={e => e.stopPropagation()}
              className={`w-full max-w-4xl max-h-[92vh] overflow-auto rounded-xl border ${RULE} bg-[#070B14] p-4 md:p-7`}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="text-sm text-[#4DA3FF] mb-1">{active.category}</div>
                  <h3 className="font-display text-2xl font-medium text-white">{active.name}</h3>
                </div>
                <button onClick={() => setActive(null)} aria-label="Close" className={`p-2 ${MUTED} hover:text-white`}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              {active.preview === 'hub' ? <HubDemo /> : <RentalDemo />}
              <p className={`mt-4 text-sm ${MUTED}`}>{p.demoCaption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ───────────────────────── process ───────────────────────── */

function Process() {
  const { t } = useLang();
  const pr = t.process;
  return (
    <Section id="process" tone="panel" title={`${pr.h2a} ${pr.h2b}`}>
      <ol className="grid md:grid-cols-3 gap-x-12 gap-y-12">
        {pr.steps.map((s, i) => (
          <li key={s.num}>
            <Reveal delay={i * 0.06}>
              <div className="font-display text-6xl md:text-7xl font-medium leading-none text-[#4DA3FF] mb-6">{i + 1}</div>
              <h3 className="font-display text-xl md:text-2xl font-medium text-white mb-3">{s.title}</h3>
              <p className={`leading-relaxed ${MUTED}`}>{s.desc}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ───────────────────────── about ───────────────────────── */

function About() {
  const { t } = useLang();
  const a = t.about;
  const tech = [...new Set(t.skills.groups.flatMap(g => g.items))];
  return (
    <section id="about" className="py-20 md:py-28">
      <div className={WRAP}>
        <Reveal>
          <div className="text-sm text-[#4DA3FF] mb-6">{label(a.eyebrow)}</div>
          <p className="font-display font-medium tracking-[-0.02em] leading-[1.2] text-2xl sm:text-3xl md:text-[2.5rem] text-white max-w-4xl">{a.p[0]}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className={`mt-12 grid md:grid-cols-2 gap-x-12 gap-y-6 leading-relaxed ${MUTED}`}>
            {a.p.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className={`mt-12 pt-7 border-t ${RULE} grid md:grid-cols-[10rem_1fr] gap-x-12 gap-y-2`}>
            <div className="text-sm text-white">{label(t.skills.eyebrow)}</div>
            <p className={`leading-relaxed ${MUTED}`}>{tech.join(' · ')}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── contact ───────────────────────── */

function Contact() {
  const { t } = useLang();
  const c = t.contact;
  return (
    <section id="contact" className="pb-20 md:pb-28">
      <div className={WRAP}>
        <Reveal>
          <div className="rounded-2xl bg-[#0E1830] border border-[rgba(77,163,255,0.35)] p-7 sm:p-10 lg:p-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-x-14 gap-y-10">
            <div>
              <h2 className="font-display font-medium tracking-[-0.02em] leading-[1.08] text-[2rem] sm:text-4xl md:text-5xl text-white">
                {c.h2a} {c.h2b}
              </h2>
              <p className={`mt-5 max-w-md text-lg leading-relaxed ${MUTED}`}>{c.sub}</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-8 inline-block text-white underline decoration-[rgba(255,255,255,0.3)] underline-offset-[6px] hover:decoration-[#4DA3FF]"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── footer ───────────────────────── */

function Footer() {
  const { t } = useLang();
  return (
    <footer className={`border-t ${RULE} py-10`}>
      <div className={`${WRAP} flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm ${MUTED}`}>
        <div className="flex items-center gap-3">
          <LogoMark size={24} />
          <span>
            <span translate="no" className="notranslate text-white">Buildary</span> · {t.footer.operator}: Jakub Knotte
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white transition-colors">{CONTACT_EMAIL}</a>
          <a href="/privacy" className="hover:text-white transition-colors">{t.footer.privacy}</a>
          <a href={LINKEDIN_URL} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            <Linkedin className="w-[18px] h-[18px]" />
          </a>
          <a href={INSTAGRAM_URL} aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            <Instagram className="w-[18px] h-[18px]" />
          </a>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}

export function HomeClient({ lang = 'cs' }) {
  return (
    <LangProvider lang={lang}>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  );
}
