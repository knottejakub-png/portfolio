'use client';
import { createContext, useContext, useEffect } from 'react';

const en = {
  nav: { projects: 'Projects', about: 'About', skills: 'Skills', build: 'Build', contact: 'Contact us', contactShort: 'Contact', startProject: 'Start your project' },
  hero: {
    eyebrow: 'Buildary — Digital product studio',
    h1a: 'Websites & apps',
    h1b: 'built for',
    h1c: 'your business.',
    promise: 'Price and deadline upfront · see progress as we go · support after launch',
    phrases: [
      { prefix: 'Web', suffix: 'developer.' },
      { prefix: 'Web', suffix: 'builder.' },
      { prefix: 'App', suffix: 'builder.' },
      { prefix: 'Web app', suffix: 'developer.' },
    ],
    sub: 'Websites, online stores, booking systems, internal tools and mobile apps. We design, build and launch it for you. You know the price before we start.',
    cta: 'Free consultation',
    viewWork: 'View Work',
    getInTouch: 'Get in touch →',
  },
  services: {
    eyebrow: 'What we build',
    h2a: 'From your idea to',
    h2b: 'launched product.',
    items: [
      { num: '01', title: 'Professional websites', desc: 'Modern, fast company websites and landing pages — designed and built to make a strong first impression.' },
      { num: '02', title: 'Web applications', desc: 'Custom, full-stack web apps built around your exact workflow — fast, secure and ready to scale.' },
      { num: '03', title: 'Dashboards & internal tools', desc: 'Admin panels, reporting and team tools that replace messy spreadsheets and manual work.' },
      { num: '04', title: 'Mobile / PWA', desc: 'Installable, mobile-first apps that feel native and work great on any device.' },
      { num: '05', title: 'E-commerce & booking', desc: 'Online stores, reservations and payments wired up end-to-end and ready to sell.' },
    ],
  },
  projects: {
    eyebrow: 'Projects',
    tagline: 'Building things that work',
    h2a: 'Selected',
    h2b: 'work.',
    openDemo: 'View the demo',
    demoCaption: 'Interactive demo — click around to explore. Sample data only; real client data is kept private.',
    items: [
      { id: '01', name: 'Rental Property Manager', category: 'Full-Stack Web App', status: 'Live', preview: 'rental', tech: ['Next.js 14', 'PostgreSQL', 'Tailwind CSS', 'PWA', 'REST API'], description: 'A comprehensive management platform for short-term rental properties. Built for a private client — handles reservations, guest communication, cleaning schedules, invoicing, and reporting across multiple properties.' },
      { id: '02', name: 'Enterprise Admin Platform', category: 'Internal Business Tool', status: 'Live', preview: 'hub', tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Cloud Deploy'], description: 'An internal web application built for a technology company. Covers task management, order tracking, team communication, market data dashboards, and role-based access control for multiple user levels.' },
    ],
  },
  process: {
    eyebrow: 'How it works',
    h2a: 'Simple',
    h2b: 'process.',
    faqTitle: 'Common questions',
    faq: [
      { q: 'How much will it cost?', a: "Every project is different, so we tell you the price at the free consultation or right after it, once we know what you need. No surprises on the invoice." },
      { q: 'How long does it take?', a: 'It depends on the scope. You get the launch date in the plan before any work starts.' },
      { q: 'Do I need to understand the tech?', a: "No. Just describe how you work today and what slows you down. We handle the design, development and launch." },
      { q: 'What if I want to change something during the work?', a: "We talk it through and tell you how it affects the price and deadline before we start on it." },
      { q: 'Will you look after it after launch?', a: "Yes. We show you how to use it, fix anything that comes up, and agree on further development." },
    ],
    priceQ: 'How much will it cost?',
    priceA: "Every project is different, so we don't guess. After a free consultation we send you a fixed price and a deadline. No surprises on the invoice.",
    steps: [
      { num: '01', title: 'Tell us what you need', desc: 'Fill in the project brief — what you want to build, what features matter, and how to reach you. No tech knowledge needed.' },
      { num: '02', title: 'Price and deadline upfront', desc: "We send you a plan: what we'll build, for how much and by when. The price is in writing and it holds. You decide whether to go ahead, with no commitment at this stage." },
      { num: '03', title: 'We build and launch', desc: "We build your product, keep you updated along the way, and deploy it when it's ready. You get something real that works." },
    ],
  },
  testimonials: {
    eyebrow: '/ Results',
    h2a: 'Real projects,',
    h2b: 'real results.',
    items: [
      { stat: 'All-in-one platform', desc: 'Reservations, guest communication, cleaning schedules, invoicing and reporting — unified in a single platform.', tag: 'Rental management' },
      { stat: 'Spreadsheets → one tool', desc: 'Task management, order tracking and dashboards replaced several manual spreadsheets for the whole team.', tag: 'Internal business tool' },
      { stat: 'Concept → live', desc: 'Designed, built and deployed end-to-end — with ongoing updates and support after launch.', tag: 'Full-stack delivery' },
    ],
  },
  about: {
    eyebrow: 'About us',
    h2a: 'Who we',
    h2b: 'are.',
    p: [
      'Buildary is a software studio from the Czech Republic. We design and build websites, web and mobile applications for businesses that want software which actually works.',
      'We handle the whole product end-to-end — from database and API design to a polished interface and deployment. Our work is built around the modern Next.js and React ecosystem.',
      "Whether it's a professional website, a custom web app, an internal tool or an online store, we turn the idea into a reliable product your team and customers use every day.",
    ],
  },
  skills: {
    eyebrow: 'Skills',
    h2a: 'Tech we',
    h2b: 'work with.',
    intro: 'Our stack is built around the modern JavaScript ecosystem — proven, battle-tested tools that let us ship fast and build products that scale. Next.js and React are at the core of everything we make.',
    core: 'Core stack',
    groups: [
      { label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion'] },
      { label: 'Backend & data', items: ['Node.js', 'PostgreSQL', 'REST API', 'Firebase'] },
      { label: 'Tooling & delivery', items: ['Git', 'Vercel', 'Cloud Deploy', 'PWA'] },
    ],
  },
  contact: {
    eyebrow: 'Contact us',
    h2a: "Let's work",
    h2b: 'together.',
    sub: "Tell us what you'd like to build and we'll get back to you with a plan. No commitment — just a starting point.",
  },
  footer: { privacy: 'Privacy policy', operator: 'Operated by' },
  contactForm: {
    name: 'Your name',
    email: 'Your email',
    phone: 'Phone (optional)',
    source: 'How did you hear about us? (optional)',
    sourceOptions: ['Google', 'Referral', 'LinkedIn', 'Instagram / TikTok', 'Facebook', 'Other'],
    message: "Tell us what you'd like to build…",
    send: 'Send request',
    sending: 'Sending…',
    success: "Thanks! Your message is on its way — we'll get back to you soon.",
    error: 'Something went wrong. Please try again.',
    consent: 'By sending, you agree we can use your details to get back to you about your request.',
  },
  build: {
    back: 'Back',
    eyebrow: 'Start your project',
    h1a: "Let's build",
    h1b: 'your app.',
    intro: "Pick what you need and we'll send you back a tailored plan. No commitment — just a starting point.",
    step1: '01 — What are you building?',
    types: [
      { id: 'website', label: 'Business Website', desc: 'A site for your company' },
      { id: 'web', label: 'Web App', desc: 'A custom web application' },
      { id: 'ecommerce', label: 'E-commerce', desc: 'Online store & payments' },
      { id: 'internal', label: 'Internal Tool', desc: 'Dashboard for your team' },
      { id: 'pwa', label: 'Mobile / PWA', desc: 'Installable, mobile-first' },
      { id: 'other', label: 'Something else', desc: 'Tell us what you need' },
    ],
    otherPlaceholder: "Describe what you'd like to build…",
    step2: '02 — Which features do you need?',
    features: ['User accounts & login', 'Payments / subscriptions', 'Admin dashboard', 'Notifications', 'Multi-language', 'Analytics & reporting', 'API integration', 'File uploads', 'Booking / reservations', 'Real-time updates'],
    addPlaceholder: 'Add something else…',
    add: 'Add',
    step3: '03 — How can we reach you?',
    emailPlaceholder: 'Your email',
    phonePlaceholder: 'Your phone (optional)',
    callTitle: "Let's configure it together",
    callDesc: "Prefer a call? We'll reach out and plan it step by step.",
    summary: 'Your configuration',
    typeField: 'Type',
    featuresField: 'Features',
    contactField: 'Contact',
    prefersCall: ' · prefers a call',
    sent: "Request sent — we'll get back to you soon. Thanks!",
    send: 'Send my request',
    sending: 'Sending…',
    needInfo: "Pick what you're building and leave an email or phone so we can get back to you.",
    error: 'Something went wrong sending your request. Please try again.',
    consent: 'By sending, you agree we can use your details to get back to you about your request.',
  },
};

const cs = {
  nav: { projects: 'Projekty', about: 'O nás', skills: 'Technologie', build: 'Sestavit', contact: 'Napište nám', contactShort: 'Kontakt', startProject: 'Začít projekt' },
  hero: {
    eyebrow: 'Buildary — Digitální produktové studio',
    h1a: 'Weby a aplikace',
    h1b: 'na míru pro',
    h1c: 'firmy a podnikatele.',
    promise: 'Cena a termín předem · průběžně vidíte postup · podpora po spuštění',
    phrases: [
      { prefix: 'Tvoříme', suffix: 'weby.' },
      { prefix: 'Tvoříme', suffix: 'aplikace.' },
      { prefix: 'Tvoříme', suffix: 'e-shopy.' },
      { prefix: 'Tvoříme', suffix: 'nástroje.' },
    ],
    sub: 'Weby, e-shopy, rezervační systémy, interní systémy i aplikace do mobilu. Navrhneme, postavíme a spustíme to za vás. Cenu znáte dřív, než začneme.',
    cta: 'Nezávazná konzultace',
    viewWork: 'Naše práce',
    getInTouch: 'Napsat nám →',
  },
  services: {
    eyebrow: 'Co stavíme',
    h2a: 'Z vašeho nápadu',
    h2b: 'hotový produkt.',
    items: [
      { num: '01', title: 'Profesionální weby', desc: 'Moderní a rychlé firemní weby a landing pages — navržené a postavené tak, aby udělaly skvělý první dojem.' },
      { num: '02', title: 'Webové aplikace', desc: 'Full-stack webové aplikace na míru, postavené přesně kolem vašeho procesu — rychlé, bezpečné a připravené růst.' },
      { num: '03', title: 'Dashboardy & interní nástroje', desc: 'Administrace, reporty a týmové nástroje, které nahradí nepřehledné tabulky a ruční práci.' },
      { num: '04', title: 'Mobil / PWA', desc: 'Instalovatelné, mobile-first aplikace, které působí nativně a fungují skvěle na jakémkoli zařízení.' },
      { num: '05', title: 'E-commerce & rezervace', desc: 'Online obchody, rezervace a platby propojené od A do Z a připravené prodávat.' },
    ],
  },
  projects: {
    eyebrow: 'Projekty',
    tagline: 'Děláme věci, co fungují',
    h2a: 'Vybraná',
    h2b: 'práce.',
    openDemo: 'Prohlédnout ukázku',
    demoCaption: 'Interaktivní demo — klidně si ho proklikejte. Jen ukázková data; reálná klientská data zůstávají soukromá.',
    items: [
      { id: '01', name: 'Správa pronájmů', category: 'Full-Stack webová aplikace', status: 'Běží', preview: 'rental', tech: ['Next.js 14', 'PostgreSQL', 'Tailwind CSS', 'PWA', 'REST API'], description: 'Komplexní platforma pro správu krátkodobých pronájmů. Vytvořeno pro soukromého klienta — řeší rezervace, komunikaci s hosty, úklidové harmonogramy, fakturaci a reporting napříč více nemovitostmi.' },
      { id: '02', name: 'Firemní admin platforma', category: 'Interní firemní nástroj', status: 'Běží', preview: 'hub', tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Cloud Deploy'], description: 'Interní webová aplikace pro technologickou firmu. Pokrývá správu úkolů, sledování objednávek, týmovou komunikaci, dashboardy s tržními daty a řízení přístupů podle rolí pro více úrovní uživatelů.' },
    ],
  },
  process: {
    eyebrow: 'Jak to funguje',
    h2a: 'Jednoduchý',
    h2b: 'proces.',
    faqTitle: 'Časté otázky',
    faq: [
      { q: 'Kolik to bude stát?', a: 'Každý projekt je jiný, proto vám cenu řekneme na nezávazné konzultaci nebo hned po ní, až víme, co přesně potřebujete. Žádné překvapení na faktuře.' },
      { q: 'Jak dlouho to trvá?', a: 'Záleží na rozsahu. Termín spuštění dostanete v plánu ještě před začátkem práce.' },
      { q: 'Musím rozumět technice?', a: 'Ne. Stačí popsat, jak dnes pracujete a co vás zdržuje. Návrh, vývoj i spuštění zařídíme my.' },
      { q: 'Co když budu chtít během práce něco změnit?', a: 'Změnu probereme a dopad na cenu a termín vám řekneme dřív, než na ní začneme pracovat.' },
      { q: 'Postaráte se o web i po spuštění?', a: 'Ano. Zaučíme vás, opravíme, co by se objevilo, a domluvíme se na dalším rozvoji.' },
    ],
    priceQ: 'Kolik to bude stát?',
    priceA: 'Každý projekt je jiný, proto cenu neříkáme od oka. Po nezávazné konzultaci vám pošleme pevnou cenu a termín. Žádné překvapení na faktuře.',
    steps: [
      { num: '01', title: 'Řeknete nám, co potřebujete', desc: 'Vyplníte zadání projektu — co chcete postavit, na jakých funkcích záleží a jak vás kontaktovat. Žádné technické znalosti netřeba.' },
      { num: '02', title: 'Cena a termín předem', desc: 'Pošleme vám plán: co postavíme, za kolik a do kdy. Cenu dostanete písemně a pak platí. Vy se rozhodnete, jestli do toho jdeme, v této fázi bez závazků.' },
      { num: '03', title: 'Postavíme a spustíme', desc: 'Postavíme váš produkt, průběžně vás informujeme a nasadíme ho, jakmile je hotový. Dostanete něco reálného, co funguje.' },
    ],
  },
  testimonials: {
    eyebrow: '/ Výsledky',
    h2a: 'Reálné projekty,',
    h2b: 'reálné výsledky.',
    items: [
      { stat: 'Vše na jednom místě', desc: 'Rezervace, komunikace s hosty, úklidové harmonogramy, fakturace i reporting — sjednocené v jedné platformě.', tag: 'Správa pronájmů' },
      { stat: 'Tabulky → jeden nástroj', desc: 'Správa úkolů, sledování objednávek a dashboardy nahradily několik ručních tabulek pro celý tým.', tag: 'Interní firemní nástroj' },
      { stat: 'Od nápadu po spuštění', desc: 'Navrženo, postaveno a nasazeno od A do Z — s průběžnými aktualizacemi a podporou po spuštění.', tag: 'Full-stack dodávka' },
    ],
  },
  about: {
    eyebrow: 'O nás',
    h2a: 'Kdo',
    h2b: 'jsme.',
    p: [
      'Buildary je softwarové studio z České republiky. Navrhujeme a stavíme weby, webové a mobilní aplikace pro firmy, které chtějí software, který opravdu funguje.',
      'Postaráme se o celý produkt od začátku do konce — od návrhu databáze a API po vyladěné rozhraní a nasazení. Pracujeme s moderním ekosystémem Next.js a React.',
      'Ať jde o profesionální web, webovou aplikaci na míru, interní nástroj nebo e-shop, proměníme nápad ve spolehlivý produkt, který váš tým i zákazníci používají každý den.',
    ],
  },
  skills: {
    eyebrow: 'Technologie',
    h2a: 'S čím',
    h2b: 'pracujeme.',
    intro: 'Náš stack stojí na moderním JavaScript ekosystému — ověřené, prověřené nástroje, které nám umožňují dodávat rychle a stavět produkty, které škálují. Next.js a React jsou jádrem všeho, co děláme.',
    core: 'Hlavní stack',
    groups: [
      { label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion'] },
      { label: 'Backend & data', items: ['Node.js', 'PostgreSQL', 'REST API', 'Firebase'] },
      { label: 'Nástroje & nasazení', items: ['Git', 'Vercel', 'Cloud Deploy', 'PWA'] },
    ],
  },
  contact: {
    eyebrow: 'Kontakt',
    h2a: 'Pojďme do toho',
    h2b: 'spolu.',
    sub: 'Napište nám, co byste chtěli postavit, a ozveme se vám s plánem. Žádný závazek — jen první krok.',
  },
  footer: { privacy: 'Zásady ochrany osobních údajů', operator: 'Provozovatel' },
  contactForm: {
    name: 'Vaše jméno',
    email: 'Váš e-mail',
    phone: 'Telefon (nepovinné)',
    source: 'Jak jste se o nás dozvěděli? (nepovinné)',
    sourceOptions: ['Google', 'Doporučení', 'LinkedIn', 'Instagram / TikTok', 'Facebook', 'Jiné'],
    message: 'Napište, co byste chtěli postavit…',
    send: 'Odeslat poptávku',
    sending: 'Odesílám…',
    success: 'Díky! Vaše zpráva je na cestě — brzy se vám ozveme.',
    error: 'Něco se pokazilo. Zkuste to prosím znovu.',
    consent: 'Odesláním souhlasíte, že vaše údaje můžeme použít, abychom se vám ozvali ohledně vaší poptávky.',
  },
  build: {
    back: 'Zpět',
    eyebrow: 'Začít projekt',
    h1a: 'Pojďme postavit',
    h1b: 'vaši aplikaci.',
    intro: 'Vyberte, co potřebujete, a ozveme se vám s plánem na míru. Žádný závazek — jen první krok.',
    step1: '01 — Co stavíte?',
    types: [
      { id: 'website', label: 'Firemní web', desc: 'Web pro vaši firmu' },
      { id: 'web', label: 'Webová aplikace', desc: 'Webová aplikace na míru' },
      { id: 'ecommerce', label: 'E-shop', desc: 'Online obchod & platby' },
      { id: 'internal', label: 'Interní nástroj', desc: 'Dashboard pro váš tým' },
      { id: 'pwa', label: 'Mobil / PWA', desc: 'Instalovatelná, mobile-first' },
      { id: 'other', label: 'Něco jiného', desc: 'Řekněte nám, co potřebujete' },
    ],
    otherPlaceholder: 'Popište, co byste chtěli postavit…',
    step2: '02 — Jaké funkce potřebujete?',
    features: ['Uživatelské účty & přihlášení', 'Platby / předplatné', 'Admin dashboard', 'Notifikace', 'Vícejazyčnost', 'Analytika & reporty', 'Napojení na API', 'Nahrávání souborů', 'Rezervace', 'Real-time aktualizace'],
    addPlaceholder: 'Přidat něco dalšího…',
    add: 'Přidat',
    step3: '03 — Jak vás kontaktovat?',
    emailPlaceholder: 'Váš e-mail',
    phonePlaceholder: 'Váš telefon (nepovinné)',
    callTitle: 'Nakonfigurujeme to spolu',
    callDesc: 'Radši telefonicky? Ozveme se a naplánujeme to krok za krokem.',
    summary: 'Vaše konfigurace',
    typeField: 'Typ',
    featuresField: 'Funkce',
    contactField: 'Kontakt',
    prefersCall: ' · preferuje hovor',
    sent: 'Poptávka odeslána — brzy se vám ozveme. Díky!',
    send: 'Odeslat poptávku',
    sending: 'Odesílám…',
    needInfo: 'Vyberte, co stavíte, a nechte e-mail nebo telefon, ať se vám můžeme ozvat.',
    error: 'Při odesílání se něco pokazilo. Zkuste to prosím znovu.',
    consent: 'Odesláním souhlasíte, že vaše údaje můžeme použít, abychom se vám ozvali ohledně vaší poptávky.',
  },
};

const translations = { en, cs };
const LangContext = createContext({ lang: 'cs', t: cs });

// Language is fixed per route: Czech on "/", English on "/en". The server
// renders the correct language so Google can index both versions, and the
// navbar toggle switches language by navigating between the two URLs instead
// of flipping client-side state that search engines never see.
export function LangProvider({ children, lang = 'cs' }) {
  useEffect(() => {
    try {
      document.documentElement.lang = lang;
    } catch {}
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
