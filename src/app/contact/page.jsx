'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Send,
  Mail,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  QrCode,
  ArrowUpRight,
} from 'lucide-react';
import { withBasePath } from '../../utils/base-path.js';
import { IDENTITY, INSTANT_DM, CONTACT_CONFIG } from '../../data/portfolio-registry.js';
import DecipherLogo from '../../components/DecipherLogo.jsx';
import { playUiTone } from '../../utils/sound.js';

const QUERY_TYPES = [
  'Content Strategy & Copywriting',
  'Short-Form Video & Reels',
  '48-Hour Free Social Audit',
  'Founder Personal Branding',
  'Event & Community Marketing',
  'Full-Time / Contract Role',
  'Other Inquiry',
];

const CONNECT_URL = 'https://abdul-hadi-lakhpatwala.vercel.app/connect';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [queryType, setQueryType] = useState(QUERY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState(''); // Honeypot field
  const [status, setStatus] = useState('idle'); // idle | sending | sent | fallback
  const [feedback, setFeedback] = useState('');
  const [receiptId, setReceiptId] = useState('');
  const [copied, setCopied] = useState(false);

  const isSoundEnabled = () =>
    typeof window !== 'undefined' && window.localStorage.getItem('dc-sound') === '1';

  const copyEmail = () => {
    playUiTone('ping', isSoundEnabled());
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(IDENTITY.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    playUiTone('click', isSoundEnabled());
    setStatus('sending');
    setFeedback('');
    setReceiptId('');

    const payload = { name, email, subject: queryType, message, company };

    try {
      const res = await fetch(withBasePath('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data?.ok) {
        playUiTone('ping', isSoundEnabled());
        setStatus('sent');
        setReceiptId(data.receiptId || '');
        setFeedback('Transmission confirmed. I will reply within 24 hours.');
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      if (CONTACT_CONFIG.web3formsAccessKey) {
        const w3 = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: CONTACT_CONFIG.web3formsAccessKey,
            name,
            email,
            subject: `[DECIPHER] ${queryType}`,
            message,
          }),
        });
        const w3Data = await w3.json().catch(() => ({}));
        if (w3.ok && w3Data?.success === true) {
          playUiTone('ping', isSoundEnabled());
          setStatus('sent');
          setFeedback('Transmission confirmed via Web3Forms.');
          setName('');
          setEmail('');
          setMessage('');
          return;
        }
      }

      setStatus('fallback');
      setFeedback(
        data?.error ||
          'Direct email key is not configured on this host yet. Use the email button below.'
      );
    } catch {
      setStatus('fallback');
      setFeedback('Could not reach the server. Use the email button below.');
    }
  };

  const mailtoFallback = `mailto:${IDENTITY.email}?subject=${encodeURIComponent(
    `[DECIPHER] ${queryType}`
  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '40px', maxWidth: '820px' }}>
      <header style={{ display: 'grid', gap: '12px' }}>
        <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
          09 · CONTACT
        </span>
        <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(30px, 4.5vw, 44px)', lineHeight: 1.08 }}>
          Send a Message
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>
          Use the form below or email me directly.
        </p>
      </header>

      {/* 1. Minimal Contact Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          padding: '28px',
          background: 'var(--dc-surface)',
          border: '1px solid var(--dc-border)',
          display: 'grid',
          gap: '16px',
        }}
      >
        <input
          type="text"
          name="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
        />

        <label style={labelStyle}>
          <span className="mono" style={{ fontSize: '12px' }}>WHO YOU ARE</span>
          <input
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name, role, or company"
            style={inputStyle}
          />
        </label>

        <label style={labelStyle}>
          <span className="mono" style={{ fontSize: '12px' }}>YOUR EMAIL</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            style={inputStyle}
          />
        </label>

        <label style={labelStyle}>
          <span className="mono" style={{ fontSize: '12px' }}>QUERY TYPE</span>
          <select value={queryType} onChange={(e) => setQueryType(e.target.value)} style={inputStyle}>
            {QUERY_TYPES.map((q) => (
              <option key={q} value={q}>{q}</option>
            ))}
          </select>
        </label>

        <label style={labelStyle}>
          <span className="mono" style={{ fontSize: '12px' }}>MESSAGE</span>
          <textarea
            required
            minLength={8}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your link, goal, or deadline..."
            style={{ ...inputStyle, resize: 'vertical' }}
          />
        </label>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <button
            type="submit"
            disabled={status === 'sending'}
            style={{
              padding: '13px 20px',
              background: 'var(--dc-accent)',
              color: 'var(--dc-accent-ink)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '13px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              opacity: status === 'sending' ? 0.7 : 1,
            }}
          >
            <Send size={15} /> {status === 'sending' ? 'Transmitting...' : 'Transmit Message'}
          </button>

          <a
            href={INSTANT_DM.email.url}
            style={{
              padding: '12px 16px',
              border: '1px solid var(--dc-border)',
              color: 'var(--dc-text)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Mail size={14} color="var(--dc-accent)" /> {IDENTITY.email}
          </a>

          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copy email address"
            style={{
              padding: '12px 14px',
              border: `1px solid ${copied ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
              color: copied ? 'var(--dc-accent)' : 'var(--dc-text)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        {status === 'sent' && (
          <div style={{ padding: '14px', border: '1px solid var(--dc-accent)', color: 'var(--dc-accent)', fontSize: '13px', display: 'grid', gap: '4px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <CheckCircle2 size={16} /> <span>{feedback}</span>
            </div>
            {receiptId && <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>RECEIPT: {receiptId}</span>}
          </div>
        )}

        {status === 'fallback' && (
          <div style={{ padding: '14px', border: '1px solid var(--dc-red)', color: 'var(--dc-text)', fontSize: '13px', display: 'grid', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', color: 'var(--dc-red)' }}>
              <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px' }} /> <span>{feedback}</span>
            </div>
            <a href={mailtoFallback} className="mono" style={{ color: 'var(--dc-accent)', textDecoration: 'underline', fontSize: '12px' }}>
              Open pre-filled Email App →
            </a>
          </div>
        )}
      </form>

      {/* 2. Metallic Chrome Business Card with QR Code to /connect */}
      <section aria-label="Digital Business Card" style={{ display: 'grid', gap: '14px', justifyItems: 'start' }}>
        <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
          BUSINESS CARD
        </span>

        <div
          style={{
            position: 'relative',
            width: 'min(500px, 100%)',
            minHeight: '268px',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1.5px solid rgba(255, 255, 255, 0.72)',
            background: 'linear-gradient(135deg, #F8FAFC 0%, #CBD5E1 28%, #FFFFFF 48%, #94A3B8 72%, #E2E8F0 100%)',
            color: '#0F172A',
            padding: '24px 26px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
            boxShadow: '0 22px 48px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
          }}
        >
          <div style={{ display: 'grid', gap: '14px', minWidth: '210px', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', filter: 'invert(1) brightness(0.15)' }}>
              <DecipherLogo compact />
            </div>

            <div style={{ display: 'grid', gap: '4px' }}>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px', letterSpacing: '0.03em', color: '#0B0F14' }}>
                {IDENTITY.fullName}
              </strong>
              <span className="mono" style={{ fontSize: '12px', color: '#1E293B', fontWeight: 700 }}>
                {IDENTITY.designation}
              </span>
              <span className="mono" style={{ fontSize: '12px', color: '#334155' }}>
                {IDENTITY.email}
              </span>
            </div>

            <Link
              href="/connect"
              className="mono"
              style={{
                fontSize: '11.5px',
                color: '#0F172A',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                width: 'fit-content',
                fontWeight: 700,
                textDecoration: 'underline',
              }}
            >
              Open Connect Page <ArrowUpRight size={13} />
            </Link>
          </div>

          <a
            href={CONNECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Scan or click QR code to open Connect page"
            style={{
              background: '#FFFFFF',
              color: '#0B0F14',
              padding: '10px',
              borderRadius: '10px',
              border: '1px solid rgba(15, 23, 42, 0.16)',
              display: 'grid',
              justifyItems: 'center',
              gap: '5px',
              flexShrink: 0,
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.14)',
            }}
          >
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=116x116&margin=0&data=${encodeURIComponent(CONNECT_URL)}`}
              alt="QR code linking to DECIPHER Connect page"
              width={116}
              height={116}
              style={{ display: 'block', borderRadius: '4px' }}
            />
            <span className="mono" style={{ fontSize: '9.5px', letterSpacing: '0.08em', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <QrCode size={10} /> SCAN TO CONNECT
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}

const labelStyle = { display: 'grid', gap: '6px', color: 'var(--dc-muted)' };
const inputStyle = {
  width: '100%',
  padding: '11px 12px',
  background: 'var(--dc-bg)',
  border: '1px solid var(--dc-border)',
  color: 'var(--dc-text)',
  fontFamily: 'var(--dc-font-sans)',
  fontSize: '15px',
};
