'use client';

import { useRef, useState } from 'react';
import { CONTACT_CONFIG, IDENTITY } from '../data/portfolio-registry.js';
import { isSafeUrl, isValidEmail, stripControl } from '../utils/security.js';

const COOLDOWN_MS = 30000;

const QUERY_OPTIONS = [
  'Brand & Content Strategy',
  'Short-Form Video & Reels',
  'Founder Personal Branding',
  'Full-Time / Contract Role',
  'Event Activation / Speaking',
  'General Inquiry',
];

export default function ProtocolContact({ preselectedOffer = '', prefilledMessage = '', copy = {} }) {
  const mountedAt = useRef(Date.now());
  const lastSentAt = useRef(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: preselectedOffer || QUERY_OPTIONS[0],
    message: prefilledMessage || '',
    company: '',
  });
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  const set = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.company) return;
    if (Date.now() - mountedAt.current < 1200) return;
    if (Date.now() - lastSentAt.current < COOLDOWN_MS) {
      setStatus({ state: 'err', msg: copy.errCooldown || 'Please wait 30 seconds before sending another message.' });
      return;
    }

    const cleanName = stripControl(form.name).slice(0, 100);
    const cleanEmail = stripControl(form.email).slice(0, 200);
    const cleanSubject = stripControl(form.subject).slice(0, 160);
    const cleanMessage = form.message.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, 3000);

    if (!cleanName || !cleanMessage) {
      setStatus({ state: 'err', msg: copy.errRequired || 'Please add your name and message first.' });
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setStatus({ state: 'err', msg: copy.errEmail || 'Please enter a valid email address.' });
      return;
    }

    setStatus({ state: 'sending', msg: '' });
    try {
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          company: form.company,
        }),
      });
      if (apiRes.ok) {
        const data = await apiRes.json().catch(() => ({}));
        if (data?.ok) {
          lastSentAt.current = Date.now();
          setForm({ name: '', email: '', subject: QUERY_OPTIONS[0], message: '', company: '' });
          setStatus({ state: 'ok', msg: copy.okSent || 'Message sent. Abdul Hadi will reply soon.' });
          return;
        }
      }
    } catch {
      /* Serverless endpoint unavailable; fall through to provider/mailto */
    }

    const hasWeb3 = CONTACT_CONFIG.provider === 'web3forms' && Boolean(CONTACT_CONFIG.web3formsAccessKey);
    const hasFormspree =
      CONTACT_CONFIG.provider === 'formspree' &&
      Boolean(CONTACT_CONFIG.formspreeEndpoint) &&
      isSafeUrl(CONTACT_CONFIG.formspreeEndpoint);

    if (!hasWeb3 && !hasFormspree) {
      lastSentAt.current = Date.now();
      const sub = encodeURIComponent(cleanSubject || `Message from ${cleanName}`);
      const body = encodeURIComponent(`From: ${cleanName} (${cleanEmail})\n\n${cleanMessage}`);
      window.location.href = `mailto:${IDENTITY.email}?subject=${sub}&body=${body}`;
      setStatus({
        state: 'ok',
        msg: copy.okMailto || 'Opening your email app with your message filled in.',
      });
      return;
    }

    try {
      const url = hasWeb3 ? 'https://api.web3forms.com/submit' : CONTACT_CONFIG.formspreeEndpoint;
      const payload = hasWeb3
        ? {
            access_key: CONTACT_CONFIG.web3formsAccessKey,
            name: cleanName,
            email: cleanEmail,
            subject: cleanSubject,
            message: cleanMessage,
          }
        : { name: cleanName, email: cleanEmail, subject: cleanSubject, message: cleanMessage };
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (hasWeb3) {
        const resData = await res.json().catch(() => ({}));
        if (resData?.success !== true) {
          throw new Error(resData?.message || 'Provider rejected submission');
        }
      }
      lastSentAt.current = Date.now();
      setForm({ name: '', email: '', subject: QUERY_OPTIONS[0], message: '', company: '' });
      setStatus({ state: 'ok', msg: copy.okSent || 'Message sent. Abdul Hadi will reply soon.' });
    } catch (err) {
      setStatus({ state: 'err', msg: `${copy.errFailed || 'Could not send.'} (${err.message})` });
    }
  };

  return (
    <form className="surface-panel card" style={{ padding: 28, display: 'grid', gap: 16 }} onSubmit={onSubmit} noValidate>
      <div className="field-hp" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" tabIndex={-1} autoComplete="off" value={form.company} onChange={set('company')} />
      </div>

      <div className="g2">
        <div className="field">
          <label htmlFor="contact-name">Who you are</label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="Your name"
            value={form.name}
            onChange={set('name')}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-email">Your email</label>
          <input
            id="contact-email"
            type="email"
            required
            dir="ltr"
            placeholder="you@company.com"
            value={form.email}
            onChange={set('email')}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="contact-query">Your query</label>
        <select id="contact-query" value={form.subject} onChange={set('subject')}>
          {QUERY_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="contact-message">Your message</label>
        <textarea
          id="contact-message"
          rows={4}
          required
          placeholder="Tell me briefly what you need"
          value={form.message}
          onChange={set('message')}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <button type="submit" className="btn btn-primary" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending...' : 'Send message'}
        </button>
        {status.msg && (
          <p className={`status-msg ${status.state === 'ok' ? 'ok' : 'err'}`} role="status">
            {status.msg}
          </p>
        )}
      </div>
    </form>
  );
}
