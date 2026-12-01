'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, ArrowRight, X, Menu, Linkedin, Instagram, MousePointerClick } from 'lucide-react';
import { RentalDemo, HubDemo } from './demos';
import ContactForm from './contact-form';
import { LangProvider, useLang } from './i18n';

const CONTACT_EMAIL = 'buildarycz@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/jakub-knotte';
const INSTAGRAM_URL = 'https://www.instagram.com/buildarycz/';

const ACCENT = '#4DA3FF';
const WRAP = 'max-w-6xl mx-auto px-6 md:px-10';

// i18n eyebrows carry old section numbering ("001 / Co stavíme"); show the label only.
const label = s => s.replace(/^\s*\d*\s*\/\s*/, '');

/* ───────────────────────── building blocks ───────────────────────── */

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 text-[0.72rem] font-medium tracking-[0.22em] uppercase text-[#4DA3FF] mb-5">
      <span className="h-px w-8 bg-[#4DA3FF]" />
      {children}
    </div>
  );
}

function Heading({ a, b, className = '' }) {
  return (
    <h2 className={`font-display font-medium tracking-tight leading-[1.08] text-3xl sm:text-4xl md:text-5xl text-white ${className}`}>
      {a} <span className="text-[#4DA3FF]">{b}</span>
    </h2>
  );
}

// The same mark as on the social profiles: blue tile, dark B, small corner square.
function LogoMark({ size = 30 }) {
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

function PrimaryButton({ href, children, className = '' }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#4DA3FF] px-7 py-3.5 text-sm font-semibold text-[#06101F] shadow-[0_8px_30px_-8px_rgba(77,163,255,0.7)] transition-transform duration-300 hover:-translate-y-0.5 ${className}`}
    >
      {children}
      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

// The demos are laid out for ~620px. In a narrower desktop column render them at
// that width and scale the whole thing down, so nothing inside overlaps or clips.
// On phones they use their own stacked layout instead.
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

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  return <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[2px] bg-[#4DA3FF] origin-left z-50" />;
}

/* ───────────────────────── navbar ───────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    <div className="flex items-center gap-0.5 rounded-full border border-[rgba(148,180,230,0.2)] p-0.5">
      {[
        { l: 'cs', href: '/', text: 'CZ' },
        { l: 'en', href: '/en', text: 'EN' },
      ].map(({ l, href, text }) => (
        <Link
          key={l}
          href={href}
          hrefLang={l}
          aria-label={l === 'cs' ? 'Čeština' : 'English'}
          className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wider transition-colors ${
            lang === l ? 'bg-[#4DA3FF] text-[#06101F]' : 'text-[rgba(234,240,251,0.6)] hover:text-white'
          }`}
        >
          {text}
        </Link>
      ))}
    </div>
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || open ? 'bg-[rgba(7,11,20,0.88)] backdrop-blur-md border-b border-[rgba(148,180,230,0.1)]' : 'border-b border-transparent'
      }`}
    >
      <div className={`${WRAP} h-[68px] flex items-center justify-between`}>
        <a href={lang === 'en' ? '/en' : '/'} translate="no" className="notranslate flex items-center gap-2.5">
          <LogoMark size={28} />
          <span className="font-display font-semibold tracking-[0.14em] text-white text-[0.95rem]">
            BUILD<span className="text-[#4DA3FF]">ARY</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm text-[rgba(234,240,251,0.72)] hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
          <LangToggle />
          <a
            href="#contact"
            className="rounded-full bg-[#4DA3FF] px-5 py-2 text-sm font-semibold text-[#06101F] transition-transform duration-300 hover:-translate-y-0.5"
          >
            {t.nav.contact}
          </a>
        </nav>

        <div className="flex md:hidden items-center gap-3">
          <LangToggle />
          <button onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open} className="p-2 -mr-2 text-white">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-[rgba(148,180,230,0.1)]"
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-lg font-display text-white border-b border-[rgba(148,180,230,0.08)]"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-[#4DA3FF] px-6 py-3.5 text-center text-sm font-semibold text-[#06101F]"
              >
                {t.hero.cta}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ───────────────────────── hero ───────────────────────── */

function Hero() {
  const { t } = useLang();
  const h = t.hero;
  return (
    <section className="relative overflow-hidden pt-[68px]">
      {/* same deep-navy wash as the social posts */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(900px 520px at 78% 8%, rgba(46,104,190,0.34), transparent 65%), radial-gradient(700px 480px at 0% 0%, rgba(30,64,128,0.28), transparent 60%), linear-gradient(180deg, #0B1426 0%, #070B14 78%)',
        }}
      />
      <div className={`${WRAP} relative grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-14 items-center py-16 md:py-24 lg:min-h-[calc(100vh-68px)]`}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="min-w-0">
          <h1 className="font-display font-medium tracking-tight leading-[1.04] text-[2.4rem] sm:text-6xl lg:text-[3.5rem] xl:text-[4rem] text-white">
            {h.h1a} {h.h1b} <span className="text-[#4DA3FF]">{h.h1c}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[rgba(234,240,251,0.78)]">{h.sub}</p>

          <ul className="mt-7 flex flex-wrap gap-2">
            {h.tags.map(tag => (
              <li
                key={tag}
                className="rounded-lg border border-[rgba(77,163,255,0.45)] bg-[rgba(77,163,255,0.06)] px-3 py-1.5 text-[0.82rem] text-[rgba(234,240,251,0.9)]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <PrimaryButton href="#contact">{h.cta}</PrimaryButton>
            <a href="#projects" className="group inline-flex items-center justify-center gap-2 text-sm font-medium text-[rgba(234,240,251,0.82)] hover:text-white transition-colors">
              {h.viewWork}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          <div aria-hidden="true" className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(closest-side,rgba(77,163,255,0.22),transparent)] blur-2xl" />
          <div className="relative rounded-2xl border border-[rgba(77,163,255,0.4)] bg-[#0A1020] p-2.5 sm:p-3 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]">
            <div className="flex items-center justify-between gap-3 px-1.5 pb-2.5">
              <span className="inline-flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#4DA3FF]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4DA3FF] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4DA3FF]" />
                </span>
                {h.demoLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[rgba(234,240,251,0.6)]">
                <MousePointerClick className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{h.demoHint}</span>
              </span>
            </div>
            <FitDemo>
              <RentalDemo />
            </FitDemo>
          </div>
          <p className="sm:hidden mt-3 text-xs text-center text-[rgba(234,240,251,0.6)]">{h.demoHint}</p>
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
    <section id="services" className="py-20 md:py-28">
      <div className={WRAP}>
        <Reveal>
          <Eyebrow>{label(s.eyebrow)}</Eyebrow>
          <Heading a={s.h2a} b={s.h2b} />
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {s.items.map((it, i) => (
            <Reveal key={it.num} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-[rgba(148,180,230,0.12)] bg-[#0B1120] p-6 md:p-7 transition-colors duration-300 hover:border-[rgba(77,163,255,0.5)]">
                <div className="font-display text-sm text-[#4DA3FF] mb-5">{it.num}</div>
                <h3 className="font-display text-xl font-medium text-white mb-2.5">{it.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-[rgba(234,240,251,0.7)]">{it.desc}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <a
              href="#contact"
              className="group flex h-full flex-col justify-between rounded-2xl border border-[rgba(77,163,255,0.45)] bg-[linear-gradient(160deg,rgba(77,163,255,0.16),rgba(77,163,255,0.03))] p-6 md:p-7"
            >
              <div>
                <h3 className="font-display text-xl font-medium text-white mb-2.5">{other.label}?</h3>
                <p className="text-[0.95rem] leading-relaxed text-[rgba(234,240,251,0.78)]">{other.desc}.</p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#4DA3FF]">
                {t.hero.cta}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── projects + results ───────────────────────── */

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
    <section id="projects" className="py-20 md:py-28 bg-[#0A0F1C] border-y border-[rgba(148,180,230,0.08)]">
      <div className={WRAP}>
        <Reveal>
          <Eyebrow>{label(p.eyebrow)}</Eyebrow>
          <Heading a={p.h2a} b={p.h2b} />
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-2 gap-5">
          {p.items.map((it, i) => (
            <Reveal key={it.id} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-[rgba(148,180,230,0.14)] bg-[#0D1424] p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span className="text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#4DA3FF]">{it.category}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(148,180,230,0.18)] px-2.5 py-1 text-[0.7rem] text-[rgba(234,240,251,0.75)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                    {it.status}
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-[1.7rem] font-medium text-white mb-3">{it.name}</h3>
                <p className="text-[0.97rem] leading-relaxed text-[rgba(234,240,251,0.72)] mb-6">{it.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {it.tech.map(x => (
                    <span key={x} className="skill-pill">{x}</span>
                  ))}
                </div>
                <button
                  onClick={() => setActive(it)}
                  className="group mt-auto inline-flex items-center justify-center gap-2 self-start rounded-full border border-[rgba(77,163,255,0.6)] px-6 py-3 text-sm font-semibold text-[#4DA3FF] transition-colors duration-300 hover:bg-[#4DA3FF] hover:text-[#06101F]"
                >
                  {p.openDemo}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-x-10 gap-y-8">
          {t.testimonials.items.map((r, i) => (
            <Reveal key={r.stat} delay={i * 0.06}>
              <div className="border-t border-[rgba(77,163,255,0.45)] pt-5">
                <div className="font-display text-xl font-medium text-white mb-2">{r.stat}</div>
                <p className="text-sm leading-relaxed text-[rgba(234,240,251,0.7)]">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-8 bg-[rgba(3,6,12,0.82)] backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.name}
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 16 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-4xl max-h-[92vh] overflow-auto rounded-2xl border border-[rgba(77,163,255,0.35)] bg-[#0A1020] p-4 md:p-7"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="block text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#4DA3FF] mb-1">{active.category}</span>
                  <h3 className="font-display text-2xl font-medium text-white">{active.name}</h3>
                </div>
                <button onClick={() => setActive(null)} aria-label="Close" className="p-2 text-[rgba(234,240,251,0.7)] hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              {active.preview === 'hub' ? <HubDemo /> : <RentalDemo />}
              <p className="mt-4 text-center text-xs text-[rgba(234,240,251,0.6)]">{p.demoCaption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────────────────────── process ───────────────────────── */

function Process() {
  const { t } = useLang();
  const pr = t.process;
  return (
    <section id="process" className="py-20 md:py-28">
      <div className={WRAP}>
        <Reveal>
          <Eyebrow>{label(pr.eyebrow)}</Eyebrow>
          <Heading a={pr.h2a} b={pr.h2b} />
        </Reveal>
        <ol className="mt-12 grid md:grid-cols-3 gap-4">
          {pr.steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.08}>
              <li className="relative h-full rounded-2xl border border-[rgba(148,180,230,0.12)] bg-[#0B1120] p-6 md:p-7">
                <div className="flex items-center gap-4 mb-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4DA3FF] font-display text-sm font-bold text-[#06101F]">{s.num}</span>
                  {i < pr.steps.length - 1 && <span aria-hidden="true" className="hidden md:block h-px flex-1 bg-[linear-gradient(90deg,rgba(77,163,255,0.6),transparent)]" />}
                </div>
                <h3 className="font-display text-xl font-medium text-white mb-2.5">{s.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-[rgba(234,240,251,0.7)]">{s.desc}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── about + tech ───────────────────────── */

function About() {
  const { t } = useLang();
  const a = t.about;
  const tech = [...new Set(t.skills.groups.flatMap(g => g.items))];
  return (
    <section id="about" className="py-20 md:py-28 bg-[#0A0F1C] border-y border-[rgba(148,180,230,0.08)]">
      <div className={`${WRAP} grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16`}>
        <Reveal>
          <Eyebrow>{label(a.eyebrow)}</Eyebrow>
          <Heading a={a.h2a} b={a.h2b} />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-5 text-[1.02rem] leading-relaxed text-[rgba(234,240,251,0.78)]">
            {a.p.map((para, i) => (
              <p key={i} className={i === 0 ? 'text-lg text-white' : ''}>{para}</p>
            ))}
          </div>
          <div className="mt-9 border-t border-[rgba(148,180,230,0.12)] pt-7">
            <div className="text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[rgba(234,240,251,0.55)] mb-4">
              {label(t.skills.eyebrow)}
            </div>
            <div className="flex flex-wrap gap-2">
              {tech.map(x => (
                <span key={x} className="skill-pill">{x}</span>
              ))}
            </div>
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
    <section id="contact" className="py-20 md:py-28">
      <div className={WRAP}>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[rgba(77,163,255,0.45)] bg-[#0B1426] p-6 sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(700px 380px at 0% 0%, rgba(46,104,190,0.32), transparent 65%)' }}
            />
            <div className="relative grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14">
              <div>
                <Eyebrow>{label(c.eyebrow)}</Eyebrow>
                <Heading a={c.h2a} b={c.h2b} />
                <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-[rgba(234,240,251,0.78)]">{c.sub}</p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="mt-8 inline-block font-display text-lg text-white underline decoration-[rgba(77,163,255,0.6)] underline-offset-4 hover:decoration-[#4DA3FF]">
                  {CONTACT_EMAIL}
                </a>
              </div>
              <ContactForm />
            </div>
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
    <footer className="border-t border-[rgba(148,180,230,0.1)] py-10">
      <div className={`${WRAP} flex flex-col md:flex-row md:items-center justify-between gap-6`}>
        <div className="flex items-center gap-3">
          <LogoMark size={26} />
          <div className="text-sm text-[rgba(234,240,251,0.65)]">
            <span translate="no" className="notranslate font-display font-semibold tracking-[0.14em] text-white">BUILDARY</span>
            <span className="mx-2">·</span>
            {t.footer.operator}: Jakub Knotte
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[rgba(234,240,251,0.65)]">
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white transition-colors">{CONTACT_EMAIL}</a>
          <a href="/privacy" className="hover:text-white transition-colors">{t.footer.privacy}</a>
          <div className="flex items-center gap-4">
            <a href={LINKEDIN_URL} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <Linkedin className="w-[18px] h-[18px]" />
            </a>
            <a href={INSTAGRAM_URL} aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <Instagram className="w-[18px] h-[18px]" />
            </a>
          </div>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}

export function HomeClient({ lang = 'cs' }) {
  return (
    <LangProvider lang={lang}>
      <ScrollProgress />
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
