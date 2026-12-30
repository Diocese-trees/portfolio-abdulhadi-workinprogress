'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  MessageCircle,
  Mail,
  Globe,
  FileText,
  Sparkles,
  Play,
  ArrowUpRight,
  Copy,
  Check,
  MapPin,
} from 'lucide-react';
import { Instagram, Linkedin, Github } from '../../components/BrandIcons.jsx';
import { withBasePath } from '../../utils/base-path.js';
import { IDENTITY, INSTANT_DM, LIVE_WEBSITES } from '../../data/portfolio-registry.js';
import { PRODUCTION_MEDIA_SLOTS } from '../../data/media-slots.js';
import { playUiTone } from '../../utils/sound.js';

const EXTRA_CHANNELS = [
  { label: 'Bluesky', note: '@diocese-trees.bsky.social', status: 'LIVE', url: 'https://bsky.app/profile/diocese-trees.bsky.social' },
  { label: 'Facebook', note: 'Diocese.Trees', status: 'LIVE', url: 'https://www.facebook.com/Diocese.Trees/' },
  { label: 'Substack', note: 'Long-Form Essays', status: 'COMING SOON', url: '' },
  { label: 'TikTok', note: 'Short-Form Hooks', status: 'PLANNED', url: '' },
];

export default function ConnectPage() {
  const [copied, setCopied] = useState(false);
  const avatar = PRODUCTION_MEDIA_SLOTS.connectAvatar;

  const isSoundEnabled = () =>
    typeof window !== 'undefined' && window.localStorage.getItem('dc-sound') === '1';

  const handleCopyEmail = () => {
    playUiTone('ping', isSoundEnabled());
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(IDENTITY.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ background: 'var(--dc-bg)', minHeight: 'calc(100vh - 130px)', padding: '44px 20px 80px' }}>
      <div style={{ maxWidth: '540px', marginInline: 'auto', display: 'grid', gap: '30px' }}>
        {/* Compact Solid Identity Card */}
        <header
          style={{
            padding: '26px 22px',
            background: 'var(--dc-surface)',
            border: '1px solid var(--dc-border-strong)',
            textAlign: 'center',
            display: 'grid',
            justifyItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '88px',
              height: '88px',
              border: '2px solid var(--dc-accent)',
              background: 'var(--dc-bg)',
              display: 'grid',
              placeItems: 'center',
              overflow: 'hidden',
            }}
          >
            {avatar.ready && avatar.src ? (
              <img src={withBasePath(avatar.src)} alt={IDENTITY.fullName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', color: 'var(--dc-accent)' }}>
                AH
              </span>
            )}
          </div>

          <div style={{ display: 'grid', gap: '4px' }}>
            <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '24px', lineHeight: 1.15 }}>
              {IDENTITY.fullName}
            </h1>
            <p className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>
              {IDENTITY.designation}
            </p>
          </div>

          <span
            className="mono"
            style={{
              fontSize: '11px',
              color: 'var(--dc-muted)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <MapPin size={12} color="var(--dc-accent)" /> {IDENTITY.location} · AVAILABLE 2026 - 2027
          </span>

          <p style={{ fontSize: '14px', color: 'var(--dc-muted)', maxWidth: '40ch', lineHeight: 1.55 }}>
            Clear words. Honest work. Reach me directly, run a 60-second brand audit, or inspect my live ventures below.
          </p>
        </header>

        {/* 1. Primary Instant DM Stack */}
        <section style={{ display: 'grid', gap: '10px' }}>
          <span className="mono" style={sectionLabelStyle}>01 // INSTANT DM</span>

          <a
            href={INSTANT_DM.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playUiTone('click', isSoundEnabled())}
            style={{
              padding: '15px 18px',
              background: 'var(--dc-accent)',
              color: 'var(--dc-accent-ink)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '14px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <MessageCircle size={18} /> WhatsApp DM ({INSTANT_DM.whatsapp.number})
            </span>
            <ArrowUpRight size={16} />
          </a>

          <a
            href={INSTANT_DM.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playUiTone('click', isSoundEnabled())}
            style={linkBtnStyle}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <Instagram size={18} color="var(--dc-accent)" /> Instagram DM ({INSTANT_DM.instagram.handle})
            </span>
            <ArrowUpRight size={16} color="var(--dc-muted)" />
          </a>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '8px' }}>
            <a
              href={INSTANT_DM.email.url}
              onClick={() => playUiTone('click', isSoundEnabled())}
              style={linkBtnStyle}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                <Mail size={18} color="var(--dc-accent)" style={{ flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{IDENTITY.email}</span>
              </span>
              <ArrowUpRight size={16} color="var(--dc-muted)" style={{ flexShrink: 0 }} />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              style={{
                padding: '0 14px',
                background: 'var(--dc-surface)',
                border: `1px solid ${copied ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                color: copied ? 'var(--dc-accent)' : 'var(--dc-text)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </section>

        {/* 2. Core Portfolio Shortcuts */}
        <section style={{ display: 'grid', gap: '10px' }}>
          <span className="mono" style={sectionLabelStyle}>02 // PORTFOLIO & TOOLS</span>

          <Link href="/" onClick={() => playUiTone('click', isSoundEnabled())} style={linkBtnStyle}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <Globe size={18} color="var(--dc-accent)" /> Full DECIPHER Website
            </span>
            <ArrowUpRight size={16} color="var(--dc-muted)" />
          </Link>

          <Link href="/framework" onClick={() => playUiTone('click', isSoundEnabled())} style={linkBtnStyle}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <Sparkles size={18} color="var(--dc-accent)" /> Run 60-Second Brand Audit
            </span>
            <ArrowUpRight size={16} color="var(--dc-muted)" />
          </Link>

          <Link href="/proof" onClick={() => playUiTone('click', isSoundEnabled())} style={linkBtnStyle}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <Play size={18} color="var(--dc-accent)" /> Watch Short-Form Proof & AI Film
            </span>
            <ArrowUpRight size={16} color="var(--dc-muted)" />
          </Link>

          <Link href="/pdf" onClick={() => playUiTone('click', isSoundEnabled())} style={linkBtnStyle}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <FileText size={18} color="var(--dc-accent)" /> Read / Download CVs & Resumes
            </span>
            <ArrowUpRight size={16} color="var(--dc-muted)" />
          </Link>
        </section>

        {/* 3. Verified Social Profiles */}
        <section style={{ display: 'grid', gap: '10px' }}>
          <span className="mono" style={sectionLabelStyle}>03 // SOCIAL PROFILES</span>

          <a
            href="https://www.linkedin.com/in/abdulhadi-lakhpatwala/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playUiTone('click', isSoundEnabled())}
            style={linkBtnStyle}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <Linkedin size={18} color="var(--dc-accent)" /> LinkedIn · in/abdulhadi-lakhpatwala
            </span>
            <ArrowUpRight size={16} color="var(--dc-muted)" />
          </a>

          <a
            href="https://github.com/Diocese-trees/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playUiTone('click', isSoundEnabled())}
            style={linkBtnStyle}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <Github size={18} color="var(--dc-accent)" /> GitHub · @Diocese-trees
            </span>
            <ArrowUpRight size={16} color="var(--dc-muted)" />
          </a>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '8px' }}>
            {EXTRA_CHANNELS.map((ch) =>
              ch.url ? (
                <a
                  key={ch.label}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkBtnStyle}
                >
                  <span>{ch.label}</span>
                  <ArrowUpRight size={14} color="var(--dc-muted)" />
                </a>
              ) : (
                <div
                  key={ch.label}
                  style={{
                    padding: '12px 14px',
                    background: 'var(--dc-surface)',
                    border: '1px solid var(--dc-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    opacity: 0.72,
                  }}
                >
                  <div>
                    <div className="mono" style={{ fontSize: '12px', color: 'var(--dc-text)' }}>{ch.label}</div>
                    <div style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>{ch.note}</div>
                  </div>
                  <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>{ch.status}</span>
                </div>
              )
            )}
          </div>
        </section>

        {/* 4. Live Ventures & Ecosystem */}
        <section style={{ display: 'grid', gap: '10px' }}>
          <span className="mono" style={sectionLabelStyle}>04 // LIVE VENTURES</span>
          {LIVE_WEBSITES.map((site) => (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playUiTone('click', isSoundEnabled())}
              style={linkBtnStyle}
            >
              <div>
                <div style={{ fontFamily: 'var(--dc-font-display)', fontSize: '14px', fontWeight: 600 }}>
                  {site.name}
                </div>
                <div className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)', marginTop: '2px' }}>
                  {site.role}
                </div>
              </div>
              <ArrowUpRight size={16} color="var(--dc-accent)" />
            </a>
          ))}
        </section>
      </div>
    </div>
  );
}

const sectionLabelStyle = {
  fontSize: '11px',
  color: 'var(--dc-muted)',
  letterSpacing: '0.1em',
};

const linkBtnStyle = {
  padding: '14px 16px',
  background: 'var(--dc-surface)',
  border: '1px solid var(--dc-border)',
  color: 'var(--dc-text)',
  fontFamily: 'var(--dc-font-mono)',
  fontSize: '13px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
};
