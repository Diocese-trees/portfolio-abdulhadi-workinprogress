'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Send,
  MessageCircle,
  Mail,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Copy,
  Check,
  Clock,
  MapPin,
} from 'lucide-react';
import { Instagram } from '../../components/BrandIcons.jsx';
import { withBasePath } from '../../utils/base-path.js';
import { IDENTITY, INSTANT_DM, CONTACT_CONFIG } from '../../data/portfolio-registry.js';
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
          'Direct email key is not configured on this host yet. Use Instant WhatsApp DM or open your email app below.'
      );
    } catch {
      setStatus('fallback');
      setFeedback('Could not reach the server. Use Instant WhatsApp DM or open your email app below.');
    }
  };

  const mailtoFallback = `mailto:${IDENTITY.email}?subject=${encodeURIComponent(
    `[DECIPHER] ${queryType}`
  )}&body=${encodeURIComponent(`From: ${name} (${email})

${message}`)}`;

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '40px' }}>
      <header style={{ display: 'grid', gap: '12px', maxWidth: '68ch' }}>
        <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
          09 // DIRECT COMMS TERMINAL (CODEC)
        </span>
        <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(30px, 4.5vw, 44px)', lineHeight: 1.08 }}>
          Start a Direct Conversation
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>
          Skip slow agency chains. Message me instantly on WhatsApp or Instagram, or send a structured brief through the terminal below.
        </p>
      </header>

      {/* Two-Panel MGS Codec-Style Split */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', alignItems: 'start' }}>
        {/* Left Panel: DECIPHER Tactical Business Card + Instant DMs */}
        <aside
          style={{
            padding: '26px',
            background: 'var(--dc-surface)',
            border: '1px solid var(--dc-border-strong)',
            display: 'grid',
            gap: '20px',
          }}
        >
          <div style={{ display: 'grid', gap: '8px', borderBottom: '1px solid var(--dc-border)', paddingBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Radio size={13} /> FREQ 140.85 // ONLINE
              </span>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-muted)' }}>PKT (UTC+5)</span>
            </div>

            <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '22px' }}>{IDENTITY.fullName}</strong>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>
              {IDENTITY.designation}
            </span>
          </div>

          {/* Instant DM Stack */}
          <div style={{ display: 'grid', gap: '10px' }}>
            <a
              href={INSTANT_DM.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playUiTone('click', isSoundEnabled())}
              style={{
                padding: '13px 16px',
                background: 'var(--dc-accent)',
                color: 'var(--dc-accent-ink)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '13px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <MessageCircle size={16} /> Instant WhatsApp DM
              </span>
              <span style={{ fontSize: '11px' }}>FASTEST</span>
            </a>

            <a
              href={INSTANT_DM.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playUiTone('click', isSoundEnabled())}
              style={{
                padding: '12px 16px',
                border: '1px solid var(--dc-border)',
                color: 'var(--dc-text)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '13px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Instagram size={16} color="var(--dc-accent)" /> Instant Instagram DM ({INSTANT_DM.instagram.handle})
            </a>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '8px' }}>
              <a
                href={INSTANT_DM.email.url}
                style={{
                  padding: '12px 14px',
                  border: '1px solid var(--dc-border)',
                  color: 'var(--dc-muted)',
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '12px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  overflow: 'hidden',
                }}
              >
                <Mail size={15} style={{ flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{IDENTITY.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                style={{
                  padding: '0 12px',
                  border: `1px solid ${copied ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                  color: copied ? 'var(--dc-accent)' : 'var(--dc-text)',
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '11px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Operating Rules & Hours */}
          <div style={{ padding: '14px', background: 'var(--dc-bg)', border: '1px solid var(--dc-border)', display: 'grid', gap: '8px', fontSize: '12px', color: 'var(--dc-muted)' }}>
            <div className="mono" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--dc-text)' }}>
              <Clock size={13} color="var(--dc-accent)" /> {IDENTITY.howIWork.bestHoursPKT.join(' · ')}
            </div>
            <div className="mono" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={13} color="var(--dc-accent)" /> {IDENTITY.location} ({IDENTITY.coordinates})
            </div>
            <p style={{ lineHeight: 1.5 }}>{IDENTITY.howIWork.meetingRule}</p>
          </div>

          <Link href="/connect" className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', textDecoration: 'underline' }}>
            View all social links on /connect →
          </Link>
        </aside>

        {/* Right Panel: Minimal Brief Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            padding: '26px',
            background: 'var(--dc-surface)',
            border: '1px solid var(--dc-border)',
            display: 'grid',
            gap: '16px',
          }}
        >
          {/* Hidden Honeypot for Spam Protection */}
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

          <button
            type="submit"
            disabled={status === 'sending'}
            style={{
              padding: '13px 18px',
              background: 'var(--dc-accent)',
              color: 'var(--dc-accent-ink)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '13px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              opacity: status === 'sending' ? 0.7 : 1,
            }}
          >
            <Send size={15} /> {status === 'sending' ? 'Transmitting...' : 'Transmit Message'}
          </button>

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
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a href={mailtoFallback} className="mono" style={{ color: 'var(--dc-accent)', textDecoration: 'underline', fontSize: '12px' }}>
                  Open pre-filled Email App →
                </a>
                <a href={INSTANT_DM.whatsapp.url} target="_blank" rel="noopener noreferrer" className="mono" style={{ color: 'var(--dc-text)', textDecoration: 'underline', fontSize: '12px' }}>
                  Send via WhatsApp instead →
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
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
