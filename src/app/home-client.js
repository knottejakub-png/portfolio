'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Menu, Linkedin, Instagram } from 'lucide-react';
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

// Every section shares one layout: a heading column and a content column.
function Section({ id, title, children }) {
  return (
    <section id={id} className={`border-t ${RULE} py-20 md:py-28`}>
      <div className={`${WRAP} grid lg:grid-cols-[0.75fr_1.6fr] gap-x-16 gap-y-10`}>
        <Reveal>
          <h2 className="font-display font-medium tracking-tight leading-[1.1] text-3xl md:text-[2.5rem] text-white lg:sticky lg:top-28">
            {title}
          </h2>
        </Reveal>
        <div className="min-w-0">{children}</div>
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
  return (
    <section className="pt-[68px]">
      <div className={`${WRAP} pt-16 md:pt-28 pb-16 md:pb-24`}>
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
          className="mt-16 md:mt-24 min-w-0"
        >
          <FitDemo>
            <RentalDemo />
          </FitDemo>
          <p className={`mt-4 text-sm ${MUTED}`}>{h.demoHint}</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── services ───────────────────────── */

function Services() {
  const { t } = useLang();
  const s = t.services;
  const other = t.build.types[t.build.types.length - 1];
  return (
    <Section id="services" title={label(s.eyebrow)}>
      <ul>
        {s.items.map((it, i) => (
          <Reveal key={it.num} delay={i * 0.04}>
            <li className={`grid sm:grid-cols-[0.85fr_1.15fr] gap-x-10 gap-y-2 py-7 border-b ${RULE} ${i === 0 ? `border-t` : ''}`}>
              <h3 className="font-display text-xl md:text-2xl font-medium text-white">{it.title}</h3>
              <p className={`leading-relaxed ${MUTED}`}>{it.desc}</p>
            </li>
          </Reveal>
        ))}
      </ul>
      <Reveal>
        <p className={`mt-8 ${MUTED}`}>
          {other.label}? <TextLink href="#contact">{other.desc}</TextLink>
        </p>
      </Reveal>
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
      {p.items.map((it, i) => (
        <Reveal key={it.id} delay={i * 0.05}>
          <article className={`py-9 border-b ${RULE} ${i === 0 ? 'border-t' : ''}`}>
            <div className={`text-sm ${MUTED} mb-3`}>{it.category}</div>
            <h3 className="font-display text-2xl md:text-[2rem] font-medium tracking-tight text-white mb-4">{it.name}</h3>
            <p className={`max-w-2xl leading-relaxed ${MUTED}`}>{it.description}</p>
            <p className="mt-4 text-sm text-[rgba(234,240,251,0.45)]">{it.tech.join(' · ')}</p>
            <div className="mt-6">
              <TextLink onClick={() => setActive(it)}>{p.openDemo}</TextLink>
            </div>
          </article>
        </Reveal>
      ))}

      <div className="mt-14 grid sm:grid-cols-3 gap-x-10 gap-y-8">
        {t.testimonials.items.map((r, i) => (
          <Reveal key={r.stat} delay={i * 0.05}>
            <div className="font-display text-lg font-medium text-white mb-2">{r.stat}</div>
            <p className={`text-sm leading-relaxed ${MUTED}`}>{r.desc}</p>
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
                  <div className={`text-sm ${MUTED} mb-1`}>{active.category}</div>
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
    <Section id="process" title={`${pr.h2a} ${pr.h2b}`}>
      <ol>
        {pr.steps.map((s, i) => (
          <Reveal key={s.num} delay={i * 0.04}>
            <li className={`grid grid-cols-[2.5rem_1fr] sm:grid-cols-[3.5rem_0.8fr_1.2fr] gap-x-6 gap-y-2 py-7 border-b ${RULE} ${i === 0 ? 'border-t' : ''}`}>
              <span className="font-display text-xl md:text-2xl text-[#4DA3FF]">{i + 1}</span>
              <h3 className="font-display text-xl md:text-2xl font-medium text-white">{s.title}</h3>
              <p className={`col-start-2 sm:col-start-3 leading-relaxed ${MUTED}`}>{s.desc}</p>
            </li>
          </Reveal>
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
    <Section id="about" title={`${a.h2a} ${a.h2b}`}>
      <Reveal>
        <div className="max-w-2xl space-y-5">
          {a.p.map((para, i) => (
            <p key={i} className={i === 0 ? 'text-xl md:text-2xl leading-snug text-white' : `leading-relaxed ${MUTED}`}>{para}</p>
          ))}
        </div>
        <div className={`mt-10 pt-7 border-t ${RULE}`}>
          <div className="text-sm text-white mb-2">{label(t.skills.eyebrow)}</div>
          <p className={`max-w-2xl leading-relaxed ${MUTED}`}>{tech.join(' · ')}</p>
        </div>
      </Reveal>
    </Section>
  );
}

/* ───────────────────────── contact ───────────────────────── */

function Contact() {
  const { t } = useLang();
  const c = t.contact;
  return (
    <Section id="contact" title={`${c.h2a} ${c.h2b}`}>
      <Reveal>
        <p className={`max-w-xl text-lg leading-relaxed ${MUTED} mb-10`}>{c.sub}</p>
        <div className="max-w-xl">
          <ContactForm />
        </div>
        <p className={`mt-10 ${MUTED}`}>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline decoration-[rgba(255,255,255,0.3)] underline-offset-[6px] hover:decoration-[#4DA3FF]">
            {CONTACT_EMAIL}
          </a>
        </p>
      </Reveal>
    </Section>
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
