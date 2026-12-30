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
  Cloud,
  BookOpen,
  Music2,
  MoreVertical,
} from 'lucide-react';
import { Instagram, Linkedin, Github } from '../../components/BrandIcons.jsx';
import { withBasePath } from '../../utils/base-path.js';
import { IDENTITY, INSTANT_DM, LIVE_WEBSITES } from '../../data/portfolio-registry.js';
import { PRODUCTION_MEDIA_SLOTS } from '../../data/media-slots.js';
import { playUiTone } from '../../utils/sound.js';

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { id: 'whatsapp', label: 'WhatsApp', url: INSTANT_DM.whatsapp.url, icon: MessageCircle, external: true, status: 'LIVE' },
  { id: 'instagram', label: 'Instagram', url: INSTANT_DM.instagram.url, icon: Instagram, external: true, status: 'LIVE' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/abdulhadi-lakhpatwala/', icon: Linkedin, external: true, status: 'LIVE' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/Diocese-trees/', icon: Github, external: true, status: 'LIVE' },
  { id: 'bluesky', label: 'Bluesky', url: 'https://bsky.app/profile/diocese-trees.bsky.social', icon: Cloud, external: true, status: 'LIVE' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Diocese.Trees/', icon: FacebookIcon, external: true, status: 'LIVE' },
  { id: 'substack', label: 'Substack', url: '', icon: BookOpen, external: false, status: 'SOON' },
  { id: 'tiktok', label: 'TikTok', url: '', icon: Music2, external: false, status: 'PLANNED' },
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
      <div style={{ maxWidth: '480px', marginInline: 'auto', display: 'grid', gap: '28px' }}>
        {/* Clean Centered Linktree-Style Profile Header */}
        <header style={{ textAlign: 'center', display: 'grid', justifyItems: 'center', gap: '10px', paddingTop: '8px' }}>
          <div
            style={{
              width: '92px',
              height: '92px',
              borderRadius: '50%',
              border: '2px solid var(--dc-border-strong)',
              background: 'var(--dc-surface)',
              display: 'grid',
              placeItems: 'center',
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.22)',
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

          <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '22px', lineHeight: 1.2, marginTop: '4px' }}>
            {IDENTITY.fullName}
          </h1>

          <div className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={12} color="var(--dc-accent)" />
            <span>{IDENTITY.location}</span>
            <span>·</span>
            <span style={{ color: 'var(--dc-accent)' }}>Available on Demand</span>
          </div>

          <p style={{ fontSize: '13.5px', color: 'var(--dc-muted)', maxWidth: '44ch', lineHeight: 1.6 }}>
            I&apos;m a marketer by design BUT storyteller by passion. let&apos;s have a quick discovery call before we make any assumptions or guesses about your goals with your brands, product or service
          </p>
        </header>

        {/* Social Media Stack (Clean Linktree Cards with Proper Icons) */}
        <section style={{ display: 'grid', gap: '12px' }}>
          <span className="mono" style={sectionLabelStyle}>SOCIAL MEDIA</span>

          {SOCIAL_LINKS.map((item) => {
            const Icon = item.icon;
            if (!item.url) {
              return (
                <div
                  key={item.id}
                  style={{
                    ...pillCardStyle,
                    opacity: 0.62,
                    cursor: 'default',
                  }}
                >
                  <Icon size={18} color="var(--dc-accent)" />
                  <span style={{ fontWeight: 600, textAlign: 'center' }}>{item.label}</span>
                  <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>{item.status}</span>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.url}
                className="dc-connect-card"
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={() => playUiTone('click', isSoundEnabled())}
                style={pillCardStyle}
              >
                <Icon size={18} color="var(--dc-accent)" />
                <span style={{ fontWeight: 600, textAlign: 'center' }}>{item.label}</span>
                <MoreVertical size={15} color="var(--dc-muted)" />
              </a>
            );
          })}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '8px' }}>
            <a
              href={INSTANT_DM.email.url}
              onClick={() => playUiTone('click', isSoundEnabled())}
              style={{ ...pillCardStyle, gridTemplateColumns: 'auto 1fr auto' }}
            >
              <Mail size={18} color="var(--dc-accent)" />
              <span style={{ fontWeight: 600, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {IDENTITY.email}
              </span>
              <ArrowUpRight size={15} color="var(--dc-muted)" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              style={{
                padding: '0 14px',
                borderRadius: '12px',
                background: 'var(--dc-surface)',
                border: `1.5px solid ${copied ? 'var(--dc-accent)' : 'var(--dc-border-strong)'}`,
                color: copied ? 'var(--dc-accent)' : 'var(--dc-text)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '11px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        </section>

        {/* My Websites */}
        <section style={{ display: 'grid', gap: '12px' }}>
          <span className="mono" style={sectionLabelStyle}>MY WEBSITES</span>

          {LIVE_WEBSITES.map((site) => (
            <a
              key={site.id}
              href={site.url}
              className="dc-connect-card"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playUiTone('click', isSoundEnabled())}
              style={pillCardStyle}
            >
              <Globe size={18} color="var(--dc-accent)" />
              <span style={{ fontWeight: 600, textAlign: 'center' }}>{site.name}</span>
              <ArrowUpRight size={15} color="var(--dc-muted)" />
            </a>
          ))}
        </section>

        {/* Portfolio Shortcuts */}
        <section style={{ display: 'grid', gap: '12px' }}>
          <span className="mono" style={sectionLabelStyle}>PORTFOLIO</span>

          <Link href="/" onClick={() => playUiTone('click', isSoundEnabled())} style={pillCardStyle}>
            <Globe size={18} color="var(--dc-accent)" />
            <span style={{ fontWeight: 600, textAlign: 'center' }}>Full DECIPHER Website</span>
            <ArrowUpRight size={15} color="var(--dc-muted)" />
          </Link>

          <Link href="/framework" onClick={() => playUiTone('click', isSoundEnabled())} style={pillCardStyle}>
            <Sparkles size={18} color="var(--dc-accent)" />
            <span style={{ fontWeight: 600, textAlign: 'center' }}>60-Second Brand Audit</span>
            <ArrowUpRight size={15} color="var(--dc-muted)" />
          </Link>

          <Link href="/proof" onClick={() => playUiTone('click', isSoundEnabled())} style={pillCardStyle}>
            <Play size={18} color="var(--dc-accent)" />
            <span style={{ fontWeight: 600, textAlign: 'center' }}>Short-Form Proof & AI Film</span>
            <ArrowUpRight size={15} color="var(--dc-muted)" />
          </Link>

          <Link href="/pdf" onClick={() => playUiTone('click', isSoundEnabled())} style={pillCardStyle}>
            <FileText size={18} color="var(--dc-accent)" />
            <span style={{ fontWeight: 600, textAlign: 'center' }}>CVs & Resumes</span>
            <ArrowUpRight size={15} color="var(--dc-muted)" />
          </Link>
        </section>
      </div>
    </div>
  );
}

const sectionLabelStyle = {
  fontSize: '11px',
  color: 'var(--dc-muted)',
  letterSpacing: '0.12em',
  textAlign: 'center',
};

const pillCardStyle = {
  display: 'grid',
  gridTemplateColumns: '22px 1fr 22px',
  alignItems: 'center',
  gap: '12px',
  padding: '15px 18px',
  borderRadius: '12px',
  background: 'var(--dc-surface)',
  border: '1.5px solid var(--dc-border-strong)',
  boxShadow: '3px 4px 0 var(--dc-border-strong)',
  color: 'var(--dc-text)',
  fontFamily: 'var(--dc-font-mono)',
  fontSize: '13.5px',
  transition: 'transform 0.14s ease, box-shadow 0.14s ease',
};
