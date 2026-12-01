'use client';
import { useState, useRef } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import emailjs from '@emailjs/browser';
import { db } from './firebase';
import { useLang } from './i18n';

const EMAILJS_SERVICE_ID = 'service_d916iek';
const EMAILJS_TEMPLATE_ID = 'template_fjtsc0s';
const EMAILJS_PUBLIC_KEY = 'rUytQhCFYQc6WeuFy';

export default function ContactForm() {
  const { t } = useLang();
  const tf = t.contactForm;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [source, setSource] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [botField, setBotField] = useState('');
  const mountedAt = useRef(Date.now());

  const ready = name.trim() && email.trim() && message.trim();

  const inputClass =
    'w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg focus:border-[#4DA3FF] outline-none px-4 py-3 text-sm text-white placeholder:text-[rgba(255,255,255,0.35)] transition-colors duration-300 font-light';

  const handleSubmit = async e => {
    e.preventDefault();
    if (!ready || status === 'sending') return;

    // Anti-spam
    if (botField || Date.now() - mountedAt.current < 2500) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      await addDoc(collection(db, 'requests'), {
        type: 'Contact message',
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        source: source || null,
        message: message.trim(),
        features: [],
        wantsCall: false,
        status: 'new',
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.error('Failed to save message:', err);
      setStatus('error');
      return;
    }

    setStatus('sent');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          type: `Contact — ${name.trim()}`,
          features: message.trim() + (source ? `\n\nZdroj / Source: ${source}` : ''),
          reply_email: email.trim(),
          phone: phone.trim() || '—',
          wants_call: 'No',
          time: new Date().toLocaleString('en-GB'),
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
    } catch (err) {
      console.error('Email notification failed:', err);
    }
  };

  if (status === 'sent') {
    return (
      <div className="flex items-center gap-3 text-[#4DA3FF]">
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[rgba(77,163,255,0.15)] border border-[rgba(77,163,255,0.4)]">
          <Check className="w-4 h-4" />
        </span>
        <span className="text-base font-light text-white">
          {tf.success}
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-3">
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={botField}
        onChange={e => setBotField(e.target.value)}
        className="absolute -left-[9999px] top-0 w-px h-px opacity-0"
      />
      <div className="grid sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder={tf.name}
          className={inputClass}
        />
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder={tf.email}
          className={inputClass}
        />
      </div>
      <input
        type="tel"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        placeholder={tf.phone}
        autoComplete="tel"
        className={inputClass}
      />
      <select
        value={source}
        onChange={e => setSource(e.target.value)}
        aria-label={tf.source}
        className={`${inputClass} appearance-none cursor-pointer bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22rgba(255,255,255,0.4)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10 ${
          source ? 'text-white' : 'text-[rgba(255,255,255,0.35)]'
        }`}
      >
        <option value="" className="bg-[#111] text-[rgba(255,255,255,0.5)]">
          {tf.source}
        </option>
        {tf.sourceOptions.map(o => (
          <option key={o} value={o} className="bg-[#111] text-white">
            {o}
          </option>
        ))}
      </select>
      <textarea
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder={tf.message}
        rows={4}
        className={`${inputClass} resize-none`}
      />
      <button
        type="submit"
        disabled={!ready || status === 'sending'}
        className={`inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase px-8 py-3.5 rounded-full font-medium transition-all duration-300 ${
          ready && status !== 'sending'
            ? 'text-[#06101F] bg-[#4DA3FF] hover:scale-[1.03] shadow-[0_0_25px_-4px_rgba(77,163,255,0.6)]'
            : 'text-[rgba(255,255,255,0.4)] bg-[rgba(255,255,255,0.06)] cursor-not-allowed'
        }`}
      >
        {status === 'sending' ? tf.sending : tf.send}
        <ArrowUpRight className="w-4 h-4" />
      </button>
      <p className="text-xs text-[rgba(255,255,255,0.5)] font-light">
        {tf.consent}{' '}
        <a href="/privacy" className="text-[#4DA3FF] hover:underline">
          {t.footer.privacy}
        </a>
      </p>
      {status === 'error' && (
        <p className="text-xs text-[#e0796b] font-light">
          {tf.error}
        </p>
      )}
    </form>
  );
}
