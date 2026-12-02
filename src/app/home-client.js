'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence, useScroll, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { ArrowUpRight, Mail, ChevronDown, X, Menu, Linkedin, Instagram } from 'lucide-react';
import { ParticleBackground } from './shared';
import { RentalDemo, HubDemo } from './demos';
import ContactForm from './contact-form';
import { LangProvider, useLang } from './i18n';

const coreStack = ['Next.js', 'React', 'PostgreSQL'];

// Contact + social. Swap these in when the real profile URLs arrive.
const CONTACT_EMAIL = 'buildarycz@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/jakub-knotte';
const INSTAGRAM_URL = 'https://www.instagram.com/buildarycz/';

const skillGroups = [
  { label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion'] },
  { label: 'Backend & data', items: ['Node.js', 'PostgreSQL', 'REST API', 'Firebase'] },
  { label: 'Tooling & delivery', items: ['Git', 'Vercel', 'Cloud Deploy', 'PWA'] },
];

const projects = [
  {
    id: '01',
    name: 'Rental Property Manager',
    category: 'Full-Stack Web App',
    description: 'A comprehensive management platform for short-term rental properties. Built for a private client — handles reservations, guest communication, cleaning schedules, invoicing, and reporting across multiple properties.',
    tech: ['Next.js 14', 'PostgreSQL', 'Tailwind CSS', 'PWA', 'REST API'],
    status: 'Live',
    preview: 'rental',
  },
  {
    id: '02',
    name: 'Enterprise Admin Platform',
    category: 'Internal Business Tool',
    description: 'An internal web application built for a technology company. Covers task management, order tracking, team communication, market data dashboards, and role-based access control for multiple user levels.',
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Cloud Deploy'],
    status: 'Live',
    preview: 'hub',
  },
];

const phrases = [
  { prefix: 'Web', suffix: 'developer.' },
  { prefix: 'Web', suffix: 'builder.' },
  { prefix: 'App', suffix: 'builder.' },
  { prefix: 'Web app', suffix: 'developer.' },
];


function Spotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const move = e => {
      const el = ref.current;
      if (!el) return;
      el.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(74,144,217,0.07), transparent 70%)`;
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return <div ref={ref} className="fixed inset-0 z-0 pointer-events-none" />;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#4a90d9] origin-left z-50"
    />
  );
}

function Aurora() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          left: '-10%',
          top: '-15%',
          background: 'radial-gradient(circle, rgba(74,144,217,0.16), transparent 70%)',
        }}
        animate={{ x: ['-5%', '20%', '-5%'], y: ['0%', '12%', '0%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 500,
          height: 500,
          right: '-10%',
          bottom: '-10%',
          background: 'radial-gradient(circle, rgba(74,144,217,0.12), transparent 70%)',
        }}
        animate={{ x: ['5%', '-15%', '5%'], y: ['0%', '-10%', '0%'] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// scroll-craft device: left-to-right clip wipe reveal for headings
function Wipe({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
      animate={inView ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 } : {}}
      transition={{ duration: 0.95, delay, ease: [0.23, 1, 0.32, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, t } = useLang();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#projects', label: t.nav.projects },
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
  ];

  const LangToggle = ({ className = '' }) => (
    <div className={`flex items-center gap-0.5 border border-[rgba(255,255,255,0.14)] rounded-full p-0.5 ${className}`}>
      {[
        { l: 'cs', href: '/', label: 'CZ' },
        { l: 'en', href: '/en', label: 'EN' },
      ].map(({ l, href, label }) => (
        <Link
          key={l}
          href={href}
          hrefLang={l}
          aria-label={l === 'cs' ? 'Čeština' : 'English'}
          className={`px-2.5 py-1 rounded-full text-[11px] tracking-[0.1em] uppercase transition-colors duration-300 ${
            lang === l ? 'bg-[#4a90d9] text-white' : 'text-[rgba(255,255,255,0.5)] hover:text-white'
          }`}
        >
          {label}
        </Link>
      ))}
    </div>
  );

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-40 px-6 md:px-10 py-4 flex justify-between items-center transition-all duration-500 ${
        scrolled || open
          ? 'bg-[rgba(8,8,8,0.85)] backdrop-blur-md border-b border-[rgba(74,144,217,0.12)]'
          : 'bg-[rgba(8,8,8,0.4)] backdrop-blur-sm'
      }`}
    >
      <a href="/" translate="no" className="notranslate flex items-center gap-2.5 md:gap-3 text-base md:text-lg tracking-[0.22em] uppercase text-white font-semibold">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" width={32} height={32} className="w-7 h-7 md:w-8 md:h-8" />
        <span>Build<span className="text-[#4a90d9]">ary</span></span>
      </a>

      {/* Desktop menu */}
      <div className="hidden md:flex items-center gap-7">
        {links.map(link => (
          <a key={link.href} href={link.href} className="nav-link">
            {link.label}
          </a>
        ))}
        <LangToggle />
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-white bg-[#4a90d9] px-4 py-2 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_-4px_rgba(74,144,217,0.7)]"
        >
          {t.nav.contact}
        </a>
      </div>

      {/* Mobile controls */}
      <div className="flex md:hidden items-center gap-3">
        <LangToggle />
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="inline-flex items-center text-[11px] tracking-[0.15em] uppercase text-white bg-[#4a90d9] px-3.5 py-2 rounded-full shadow-[0_0_20px_-4px_rgba(74,144,217,0.7)]"
        >
          {t.nav.contactShort}
        </a>
        <button
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
          className="p-1.5 text-white"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-0 right-0 md:hidden bg-[rgba(8,8,8,0.97)] backdrop-blur-md border-b border-[rgba(74,144,217,0.12)] px-6 py-6 flex flex-col gap-5"
          >
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="nav-link text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex w-fit items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#4a90d9] border border-[rgba(74,144,217,0.5)] px-5 py-2.5 rounded-full"
            >
              {t.nav.startProject}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function HeroMockup() {
  const rx = useMotionValue(8);
  const ry = useMotionValue(-16);
  const srx = useSpring(rx, { stiffness: 70, damping: 18 });
  const sry = useSpring(ry, { stiffness: 70, damping: 18 });

  useEffect(() => {
    const onMove = e => {
      const px = e.clientX / window.innerWidth;
      const py = e.clientY / window.innerHeight;
      ry.set(-16 + (px - 0.5) * 28);
      rx.set(8 - (py - 0.5) * 22);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [rx, ry]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="block w-full max-w-sm mx-auto lg:max-w-none mt-8 lg:mt-0 [perspective:1400px]"
    >
      <motion.div style={{ rotateX: srx, rotateY: sry }} className="[transform-style:preserve-3d]">
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[#0c0c0c] overflow-hidden shadow-[0_40px_90px_-20px_rgba(74,144,217,0.3)]"
        >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[rgba(255,255,255,0.3)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[rgba(255,255,255,0.3)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[rgba(255,255,255,0.3)]" />
          <div className="ml-3 h-4 w-40 rounded-full bg-[rgba(255,255,255,0.05)]" />
        </div>
        <div className="flex">
          <div className="w-24 shrink-0 border-r border-[rgba(255,255,255,0.06)] p-3 space-y-3">
            <div className="h-4 w-14 rounded bg-[rgba(74,144,217,0.4)] mb-4" />
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className="h-2.5 rounded bg-[rgba(255,255,255,0.08)]" style={{ width: `${60 + (i % 3) * 15}%` }} />
            ))}
          </div>
          <div className="flex-1 p-4 space-y-4">
            <div className="flex justify-between items-center">
              <div className="h-3 w-24 rounded bg-[rgba(255,255,255,0.12)]" />
              <div className="h-7 w-20 rounded-md bg-[#4a90d9]" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map(i => (
                <div key={i} className="rounded-lg border border-[rgba(255,255,255,0.06)] p-2.5 space-y-2">
                  <div className="h-2 w-2/3 rounded bg-[rgba(255,255,255,0.08)]" />
                  <div className="h-4 w-1/2 rounded bg-[rgba(74,144,217,0.5)]" />
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-[rgba(255,255,255,0.06)] p-3">
              <div className="flex items-end gap-1.5 h-24">
                {[40, 65, 50, 80, 60, 75, 90, 55, 70].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-[rgba(74,144,217,0.55)]" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Hero() {
  const { t } = useLang();
  const phrases = t.hero.phrases;
  const [phraseIndex, setPhraseIndex] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex(i => (i + 1) % phrases.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={heroRef} className="min-h-screen flex flex-col justify-center px-8 md:px-20 relative overflow-hidden">
      <motion.div
        style={{ y, opacity }}
        className="max-w-6xl mx-auto w-full pt-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
      >
        {/* Left — copy */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-5xl md:text-7xl font-light leading-[1.02] tracking-tight mb-6"
          >
            {t.hero.h1a}<br />
            {t.hero.h1b} <span className="text-shimmer">{t.hero.h1c}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl font-light mb-6 h-[1.4em] flex items-baseline gap-2"
          >
            <span className="text-[rgba(255,255,255,0.45)]">→</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={phraseIndex + '-pre'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="text-[rgba(255,255,255,0.62)]"
              >
                {phrases[phraseIndex].prefix}
              </motion.span>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.span
                key={phraseIndex + '-suf'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="text-[#4a90d9]"
              >
                {phrases[phraseIndex].suffix}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-base md:text-lg text-[rgba(255,255,255,0.62)] max-w-md leading-relaxed font-light"
          >
            {t.hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row gap-6 sm:items-center"
          >
            <motion.a
              href="#contact"
              animate={{
                boxShadow: [
                  '0 0 0 0 rgba(74,144,217,0)',
                  '0 0 30px 4px rgba(74,144,217,0.45)',
                  '0 0 0 0 rgba(74,144,217,0)',
                ],
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center justify-center gap-3 text-xs md:text-sm tracking-[0.2em] uppercase text-white bg-[#4a90d9] px-8 py-4 rounded-full font-medium whitespace-nowrap"
            >
              {t.hero.cta}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
            <div className="flex gap-6 items-center">
              <a
                href="#projects"
                className="text-xs tracking-[0.2em] uppercase text-[rgba(255,255,255,0.6)] hover:text-white transition-colors duration-300"
              >
                {t.hero.viewWork}
              </a>
              <a
                href="#contact"
                className="text-xs tracking-[0.2em] uppercase text-[rgba(255,255,255,0.52)] hover:text-[rgba(255,255,255,0.8)] transition-colors duration-300"
              >
                {t.hero.getInTouch}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right — 3D app mockup */}
        <HeroMockup />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="w-4 h-4 text-[rgba(74,144,217,0.4)] animate-bounce" />
      </motion.div>
    </section>
  );
}

const services = [
  {
    num: '01',
    title: 'Professional websites',
    desc: 'Modern, fast company websites and landing pages — designed and built to make a strong first impression.',
  },
  {
    num: '02',
    title: 'Web applications',
    desc: 'Custom, full-stack web apps built around your exact workflow — fast, secure and ready to scale.',
  },
  {
    num: '03',
    title: 'Dashboards & internal tools',
    desc: 'Admin panels, reporting and team tools that replace messy spreadsheets and manual work.',
  },
  {
    num: '04',
    title: 'Mobile / PWA',
    desc: 'Installable, mobile-first apps that feel native and work great on any device.',
  },
  {
    num: '05',
    title: 'E-commerce & booking',
    desc: 'Online stores, reservations and payments wired up end-to-end and ready to sell.',
  },
];

function Services() {
  const { t } = useLang();
  const [active, setActive] = useState(null);

  return (
    <section id="services" className="py-32 px-8 md:px-20 relative bg-[rgba(255,255,255,0.02)] border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <span className="text-xs tracking-[0.3em] uppercase text-[rgba(255,255,255,0.45)] block mb-16">
            {t.services.eyebrow}
          </span>
        </FadeIn>
        <Wipe delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-light mb-16">
            {t.services.h2a}<br />
            <span className="text-[rgba(255,255,255,0.3)]">{t.services.h2b}</span>
          </h2>
        </Wipe>

        <div className="space-y-0">
          {t.services.items.map((s, i) => (
            <FadeIn key={s.num} delay={i * 0.07}>
              <motion.div
                className="border-t border-[rgba(255,255,255,0.07)] cursor-pointer group overflow-hidden"
                onClick={() => setActive(active === i ? null : i)}
              >
                <div className="flex items-center justify-between py-6 md:py-8">
                  <div className="flex items-baseline gap-6 md:gap-10">
                    <span className="text-xs tracking-[0.25em] text-[rgba(74,144,217,0.45)] w-6 shrink-0">{s.num}</span>
                    <motion.h3
                      className="text-2xl md:text-4xl font-light text-[rgba(255,255,255,0.68)] group-hover:text-white transition-colors duration-300"
                    >
                      {s.title}
                    </motion.h3>
                  </div>
                  <motion.span
                    animate={{ rotate: active === i ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-[rgba(74,144,217,0.6)] text-2xl font-light ml-4 shrink-0"
                  >
                    +
                  </motion.span>
                </div>

                <AnimatePresence>
                  {active === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      <p className="text-[rgba(255,255,255,0.55)] font-light leading-relaxed pb-8 pl-12 md:pl-16 max-w-2xl">
                        {s.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </FadeIn>
          ))}
          <div className="border-t border-[rgba(255,255,255,0.07)]" />
        </div>
      </div>
    </section>
  );
}

function About() {
  const { t } = useLang();
  return (
    <section id="about" className="py-32 px-8 md:px-20 bg-[rgba(255,255,255,0.02)] border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <span className="text-xs tracking-[0.3em] uppercase text-[rgba(255,255,255,0.45)] block mb-16">
            {t.about.eyebrow}
          </span>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-20">
          <FadeIn delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-light leading-tight">
              {t.about.h2a}<br />
              <span className="text-[rgba(255,255,255,0.3)]">{t.about.h2b}</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="space-y-6 text-[rgba(255,255,255,0.66)] font-light leading-relaxed">
              {t.about.p.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function TiltCard({ p, onOpen }) {
  const { t } = useLang();
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });

  const handleMove = e => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 8);
    rx.set((0.5 - py) * 8);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={() => onOpen(p)}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      className="project-card p-8 md:p-10 w-full text-left cursor-pointer"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-xs tracking-[0.2em] text-[rgba(74,144,217,0.6)] uppercase block mb-2">
            {p.id} — {p.category}
          </span>
          <h3 className="text-2xl md:text-3xl font-light">{p.name}</h3>
        </div>
        <span className="text-xs tracking-[0.15em] uppercase text-[rgba(255,255,255,0.4)] border border-[rgba(255,255,255,0.06)] px-3 py-1 mt-1">
          {p.status}
        </span>
      </div>
      <p className="text-[rgba(255,255,255,0.6)] font-light leading-relaxed mb-8 max-w-2xl">
        {p.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {p.tech.map(t => (
          <span key={t} className="skill-pill">{t}</span>
        ))}
      </div>
      <span className="group/btn inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-white bg-[#4a90d9] px-6 py-3 rounded-full font-medium shadow-[0_0_25px_-4px_rgba(74,144,217,0.6)]">
        {t.projects.openDemo}
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </motion.button>
  );
}

function Projects() {
  const { t } = useLang();
  const [active, setActive] = useState(null);

  return (
    <section id="projects" className="py-32 px-8 md:px-20 bg-[rgba(255,255,255,0.02)] border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28 self-start">
          <FadeIn>
            <span className="text-xs tracking-[0.3em] uppercase text-[rgba(255,255,255,0.45)] block mb-8">
              {t.projects.eyebrow}
            </span>
          </FadeIn>
          <Wipe delay={0.1}>
            <p className="text-sm md:text-base tracking-[0.2em] uppercase text-[#4a90d9] mb-4">
              {t.projects.tagline}
            </p>
            <h2 className="text-4xl md:text-5xl font-light">
              {t.projects.h2a}<br />
              <span className="text-[rgba(255,255,255,0.3)]">{t.projects.h2b}</span>
            </h2>
          </Wipe>
        </div>
        <div className="space-y-6">
          {t.projects.items.map((p, i) => (
            <FadeIn key={p.id} delay={i * 0.15}>
              <TiltCard p={p} onOpen={setActive} />
            </FadeIn>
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[rgba(0,0,0,0.8)] backdrop-blur-sm"
          >
            <motion.div
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-full max-w-4xl max-h-[90vh] overflow-auto bg-[#0a0a0a] border border-[rgba(255,255,255,0.1)] rounded-xl p-5 md:p-8"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-xs tracking-[0.2em] text-[rgba(74,144,217,0.6)] uppercase block mb-1">
                    {active.id} — {active.category}
                  </span>
                  <h3 className="text-2xl font-light">{active.name}</h3>
                </div>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="p-2 text-[rgba(255,255,255,0.62)] hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {active.preview === 'hub' ? <HubDemo /> : <RentalDemo />}

              <p className="text-xs text-[rgba(255,255,255,0.5)] font-light mt-5 text-center">
                {t.projects.demoCaption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" className="py-32 px-8 md:px-20 border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <span className="text-xs tracking-[0.3em] uppercase text-[rgba(255,255,255,0.45)] block mb-16">
            {t.skills.eyebrow}
          </span>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-20 mb-16">
          <FadeIn delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-light leading-tight">
              {t.skills.h2a}<br />
              <span className="text-[rgba(255,255,255,0.3)]">{t.skills.h2b}</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[rgba(255,255,255,0.6)] font-light leading-relaxed">
              {t.skills.intro}
            </p>
          </FadeIn>
        </div>

        {/* Core stack highlight */}
        <FadeIn delay={0.25}>
          <div className="project-card p-6 md:p-8 mb-12 flex flex-col sm:flex-row sm:items-center gap-5">
            <span className="text-xs tracking-[0.25em] uppercase text-[#4a90d9] shrink-0">
              {t.skills.core}
            </span>
            <div className="flex flex-wrap gap-3">
              {coreStack.map(t => (
                <span
                  key={t}
                  className="px-5 py-2.5 rounded-full border border-[#4a90d9] bg-[rgba(74,144,217,0.12)] text-white text-sm tracking-wide"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Grouped skills */}
        <div className="space-y-10">
          {t.skills.groups.map((g, gi) => (
            <FadeIn key={g.label} delay={0.1 + gi * 0.08}>
              <div className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-8 items-start">
                <span className="text-xs tracking-[0.2em] uppercase text-[rgba(255,255,255,0.45)] pt-1">
                  {g.label}
                </span>
                <div className="flex flex-wrap gap-3">
                  {g.items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      className="skill-pill cursor-default"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.08, y: -2 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04, duration: 0.4 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}


const testimonials = [
  {
    quote: "Jakub delivered exactly what we needed — fast, clean, and without any back-and-forth. The app has been running without issues since day one.",
    name: "Private client",
    role: "Property management",
  },
  {
    quote: "We needed an internal tool that our whole team could use. Buildary built it in weeks, and it replaced three separate spreadsheets we were struggling with.",
    name: "Private client",
    role: "Technology company",
  },
  {
    quote: "Great communication throughout the project. They understood what we wanted and turned it into something better than we imagined.",
    name: "Private client",
    role: "E-commerce",
  },
];

const steps = [
  {
    num: '01',
    title: 'Tell us what you need',
    desc: 'Fill in the project brief — what you want to build, what features matter, and how to reach you. No tech knowledge needed.',
  },
  {
    num: '02',
    title: 'We agree on a plan',
    desc: "We'll come back with a clear plan and timeline. You decide if you want to move forward — no commitment at this stage.",
  },
  {
    num: '03',
    title: 'We build and launch',
    desc: "We build your product, keep you updated along the way, and deploy it when it's ready. You get something real that works.",
  },
];

const plans = [
  {
    name: 'Website',
    price: 'From €189',
    desc: 'Professional company website or landing page.',
    features: ['Clean, modern design', 'Mobile responsive', 'Contact form', 'SEO ready', 'Fast delivery'],
    cta: 'Get started',
    highlight: false,
    demo: null,
  },
  {
    name: 'Web App',
    price: 'From €499',
    desc: 'Custom full-stack web application built around your workflow.',
    features: ['Reservations & calendar', 'Invoicing & reporting', 'Multi-property support', 'PWA — works offline', 'Deployed & hosted'],
    cta: 'Start your project',
    highlight: true,
    demo: 'rental',
  },
  {
    name: 'Internal Tool',
    price: 'From €699',
    desc: 'Dashboard or internal system for your team.',
    features: ['Role-based access', 'Task & order management', 'Market data dashboards', 'Team communication', 'Real-time updates'],
    cta: 'Get started',
    highlight: false,
    demo: 'hub',
  },
];

function Testimonials() {
  const { t } = useLang();
  return (
    <section id="testimonials" className="py-32 px-8 md:px-20 border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <span className="text-xs tracking-[0.3em] uppercase text-[rgba(255,255,255,0.45)] block mb-16">
            {t.testimonials.eyebrow}
          </span>
        </FadeIn>
        <Wipe delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-light mb-20">
            {t.testimonials.h2a}<br />
            <span className="text-[rgba(255,255,255,0.3)]">{t.testimonials.h2b}</span>
          </h2>
        </Wipe>
        <div className="grid md:grid-cols-3 gap-6">
          {t.testimonials.items.map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="project-card p-8 h-full flex flex-col gap-5">
                <div className="text-2xl font-light text-white leading-snug">{item.stat}</div>
                <p className="text-[rgba(255,255,255,0.6)] font-light leading-relaxed text-sm flex-1">
                  {item.desc}
                </p>
                <div className="text-xs tracking-[0.1em] uppercase text-[rgba(74,144,217,0.7)]">{item.tag}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const { t } = useLang();
  return (
    <section id="process" className="py-32 px-8 md:px-20 border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <span className="text-xs tracking-[0.3em] uppercase text-[rgba(255,255,255,0.45)] block mb-16">
            {t.process.eyebrow}
          </span>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-light mb-20">
            {t.process.h2a}<br />
            <span className="text-[rgba(255,255,255,0.3)]">{t.process.h2b}</span>
          </h2>
        </FadeIn>
        <div className="space-y-0">
          {t.process.steps.map((s, i) => (
            <FadeIn key={s.num} delay={i * 0.1}>
              <div className="grid md:grid-cols-[80px_1fr] gap-6 md:gap-12 py-10 border-t border-[rgba(255,255,255,0.07)] group">
                <span className="text-4xl font-light text-[rgba(74,144,217,0.25)] group-hover:text-[rgba(74,144,217,0.5)] transition-colors duration-500">
                  {s.num}
                </span>
                <div>
                  <h3 className="text-xl md:text-2xl font-light mb-3">{s.title}</h3>
                  <p className="text-[rgba(255,255,255,0.55)] font-light leading-relaxed max-w-xl">{s.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
          <div className="border-t border-[rgba(255,255,255,0.07)]" />
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [activeDemo, setActiveDemo] = useState(null);
  return (
    <section id="pricing" className="py-32 px-8 md:px-20 border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <span className="text-xs tracking-[0.3em] uppercase text-[rgba(255,255,255,0.45)] block mb-16">
            / Pricing
          </span>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-light mb-4">
            Transparent<br />
            <span className="text-[rgba(255,255,255,0.3)]">pricing.</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.5)] font-light mb-20 max-w-lg">
            Every project is different — these are starting points. Final price depends on complexity and scope.
          </p>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-4">
          {plans.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.1}>
              <div className={`project-card p-8 h-full flex flex-col relative ${p.highlight ? 'border-[rgba(74,144,217,0.4)]' : ''}`}>
                {p.highlight && (
                  <span className="absolute -top-px left-8 text-[10px] tracking-[0.25em] uppercase text-[#4a90d9] bg-[#080808] px-3 py-1">
                    Most popular
                  </span>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-light mb-1">{p.name}</h3>
                  <p className="text-[rgba(255,255,255,0.45)] text-sm font-light">{p.desc}</p>
                </div>
                <div className="text-3xl font-light text-white mb-8">{p.price}</div>
                <ul className="space-y-3 mb-10 flex-1">
                  {p.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm text-[rgba(255,255,255,0.55)] font-light">
                      <span className="text-[#4a90d9] mt-0.5 shrink-0">→</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3">
                  <a
                    href="#contact"
                    className={`inline-flex items-center justify-center gap-2 text-xs tracking-[0.2em] uppercase px-6 py-3 transition-all duration-300 ${
                      p.highlight
                        ? 'bg-[#4a90d9] text-white rounded-full hover:scale-105 shadow-[0_0_25px_-4px_rgba(74,144,217,0.6)]'
                        : 'border border-[rgba(255,255,255,0.12)] text-[rgba(255,255,255,0.6)] hover:border-[rgba(255,255,255,0.3)] hover:text-white'
                    }`}
                  >
                    {p.cta}
                  </a>
                  {p.demo && (
                    <button
                      onClick={() => setActiveDemo(p.demo)}
                      className="inline-flex items-center justify-center gap-2 text-xs tracking-[0.2em] uppercase text-[rgba(74,144,217,0.7)] hover:text-[#4a90d9] transition-colors duration-300"
                    >
                      See demo →
                    </button>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.3}>
          <p className="text-xs text-[rgba(255,255,255,0.3)] font-light mt-8 text-center">
            Not sure which fits? <a href="#contact" className="text-[#4a90d9] hover:underline">Describe your project</a> and we'll recommend the right approach.
          </p>
        </FadeIn>
      </div>

      <AnimatePresence>
        {activeDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDemo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[rgba(0,0,0,0.8)] backdrop-blur-sm"
          >
            <motion.div
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-full max-w-4xl max-h-[90vh] overflow-auto bg-[#0a0a0a] border border-[rgba(255,255,255,0.1)] rounded-xl p-5 md:p-8"
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-light">
                  {activeDemo === 'hub' ? 'Enterprise Admin Platform' : 'Rental Property Manager'}
                </h3>
                <button
                  onClick={() => setActiveDemo(null)}
                  className="p-2 text-[rgba(255,255,255,0.62)] hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {activeDemo === 'hub' ? <HubDemo /> : <RentalDemo />}
              <p className="text-xs text-[rgba(255,255,255,0.5)] font-light mt-5 text-center">
                Interactive demo — sample data only; real client data is kept private.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="py-32 px-8 md:px-20 border-t border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.02)]">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <span className="text-xs tracking-[0.3em] uppercase text-[rgba(255,255,255,0.45)] block mb-16">
            {t.contact.eyebrow}
          </span>
        </FadeIn>
        <Wipe delay={0.1}>
          <h2 className="text-5xl md:text-7xl font-light leading-tight mb-6">
            {t.contact.h2a}<br />
            <span className="text-shimmer">{t.contact.h2b}</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.6)] font-light leading-relaxed max-w-xl mb-12">
            {t.contact.sub}
          </p>
        </Wipe>
        <FadeIn delay={0.2}>
          <ContactForm />
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="py-10 px-8 md:px-20 border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <span translate="no" className="notranslate text-xs tracking-[0.3em] uppercase text-[rgba(255,255,255,0.4)] block mb-1.5">
            Buildary
          </span>
          <span className="text-xs text-[rgba(255,255,255,0.35)]">
            {t.footer.operator}: Jakub Knotte ·{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white transition-colors">
              {CONTACT_EMAIL}
            </a>
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs text-[rgba(255,255,255,0.35)]">
          <div className="flex items-center gap-3">
            <a
              href={LINKEDIN_URL}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={INSTAGRAM_URL}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
          <a href="/privacy" className="hover:text-white transition-colors">
            {t.footer.privacy}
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
      <Aurora />
      <Spotlight />
      <ParticleBackground />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <ScrollProgress />
        <Navbar />
        <Hero />
        <Services />
        <Process />
        <Projects />
        <Testimonials />
        <About />
        <Skills />
        <Contact />
        <Footer />
      </motion.div>
    </LangProvider>
  );
}
