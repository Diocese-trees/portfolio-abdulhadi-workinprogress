'use client';

import { useEffect, useRef, useState } from 'react';
import { CONTACT_CONFIG, IDENTITY } from '../data/portfolio-registry.js';
import { isSafeUrl, isValidEmail, stripControl } from '../utils/security.js';

const COOLDOWN_MS = 30000;

export default function ProtocolContact({ preselectedOffer = '', prefilledMessage = '', copy }) {
  const mountedAt = useRef(Date.now());
  const lastSentAt = useRef(0);
  const copyTimerRef = useRef(0);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: preselectedOffer || '',
    message: prefilledMessage || '',
    company: '',
  });
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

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
          setForm({ name: '', email: '', subject: preselectedOffer || '', message: '', company: '' });
          setStatus({ state: 'ok', msg: copy.okSent || 'Message sent. Abdul Hadi will reply soon.' });
          return;
        }
      }
    } catch {
      /* Serverless endpoint unavailable on static host; continue to fallback */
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
      setForm({ name: '', email: '', subject: preselectedOffer || '', message: '', company: '' });
      setStatus({ state: 'ok', msg: copy.okSent || 'Message sent. Abdul Hadi will reply soon.' });
    } catch (err) {
      setStatus({ state: 'err', msg: `${copy.errFailed || 'Could not send.'} (${err.message})` });
    }
  };

  return (
    <div className="g2">
      <div id="how-comms" className="surface-panel card">
        <span className="tag">{copy.howWorkTag}</span>
        <h3>{copy.howWorkTitle}</h3>
        <div className="signal-kv" style={{ marginTop: 6 }}>
          <div><span>{copy.workStyleLabel}</span><b>{IDENTITY.howIWork.style}</b></div>
          <div><span>{copy.messagesLabel}</span><b>{IDENTITY.howIWork.messageRule}</b></div>
          <div><span>{copy.callsLabel}</span><b>{IDENTITY.howIWork.meetingRule}</b></div>
          <div><span>{copy.hoursLabel}</span><b dir="ltr">{IDENTITY.howIWork.bestHoursPKT.join(' / ')}</b></div>
        </div>

        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--dc-border)' }}>
          <p className="label" style={{ marginBottom: 8 }}>{copy.emailLinksLabel}</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <a className="mono" href={`mailto:${IDENTITY.email}`} dir="ltr" style={{ fontSize: 15 }}>
              {IDENTITY.email}
            </a>
            <button type="button" className="ctrl-btn on" onClick={copyEmail}>
              {copied ? copy.copied : copy.copyEmail}
            </button>
          </div>
          <div className="chips" style={{ marginTop: 14 }}>
            {IDENTITY.socials
              .filter((s) => isSafeUrl(s.url))
              .map((s) => (
                <a className="chip" key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" dir="ltr">
                  {s.label}: {s.handle}
                </a>
              ))}
          </div>
        </div>
      </div>

      <div className="surface-panel card">
        <span className="tag">{copy.formTag}</span>
        <h3>{copy.formTitle}</h3>
        <div className="filter-row" style={{ marginTop: 4 }}>
          {copy.subjects.map((opt) => (
            <button
              type="button"
              key={opt}
              className={`filter-btn${form.subject === opt ? ' on' : ''}`}
              onClick={() => setForm((prev) => ({ ...prev, subject: opt }))}
            >
              {opt}
            </button>
          ))}
        </div>
        <form className="form" onSubmit={onSubmit} noValidate>
          <label>
            {copy.nameLabel}
            <input value={form.name} onChange={set('name')} maxLength={100} required autoComplete="name" placeholder={copy.namePlaceholder} />
          </label>
          <label>
            {copy.emailLabel}
            <input type="email" value={form.email} onChange={set('email')} maxLength={200} required autoComplete="email" dir="ltr" placeholder={copy.emailPlaceholder} />
          </label>
          <label>
            {copy.subjectLabel}
            <input value={form.subject} onChange={set('subject')} maxLength={160} placeholder={copy.subjectPlaceholder} />
          </label>
          <label>
            {copy.messageLabel}
            <textarea value={form.message} onChange={set('message')} maxLength={3000} required placeholder={copy.messagePlaceholder} />
          </label>
          <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.company} onChange={set('company')} name="company" />
          <button className="btn btn-signal" type="submit" disabled={status.state === 'sending'} style={{ justifyContent: 'center' }}>
            {status.state === 'sending' ? copy.sendingBtn : copy.sendBtn}
          </button>
          <p className="muted" style={{ fontSize: 12.5 }}>{copy.privacyNote}</p>
          {status.msg && <div className={`form-msg ${status.state}`} role="status">{status.msg}</div>}
        </form>
      </div>
    </div>
  );
}
