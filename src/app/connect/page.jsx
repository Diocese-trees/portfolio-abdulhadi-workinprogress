'use client';

import Link from 'next/link';
import { ArrowLeft, BookOpen, Briefcase, Camera, Cloud, ExternalLink, Film, Mail, MessageCircle, Phone, Users } from 'lucide-react';
import DecryptedText from '../../components/react-bits/DecryptedText.jsx';
import { IDENTITY } from '../../data/portfolio-registry.js';

const CONNECT_LINKS = [
  { id: 'instagram', label: 'Instagram', sub: '@diocese.trees', href: 'https://www.instagram.com/diocese.trees/', icon: Camera },
  { id: 'linkedin', label: 'LinkedIn', sub: 'linkedin.com/in/abdulhadi-lakhpatwala', href: 'https://www.linkedin.com/in/abdulhadi-lakhpatwala', icon: Briefcase },
  { id: 'bluesky', label: 'Bluesky', sub: 'bsky.app', href: 'https://bsky.app', icon: Cloud },
  { id: 'substack', label: 'Substack', sub: 'Newsletter & essays', href: 'https://substack.com', icon: BookOpen },
  { id: 'facebook', label: 'Facebook', sub: 'facebook.com', href: 'https://facebook.com', icon: Users },
  { id: 'tiktok', label: 'TikTok', sub: 'Planned in future', href: '', icon: Film, planned: true },
  { id: 'whatsapp', label: 'WhatsApp', sub: '+92 320 0283269', href: 'https://wa.me/923200283269', icon: MessageCircle },
  { id: 'call', label: 'Call Direct', sub: '+92 332 9503674', href: 'tel:+923329503674', icon: Phone },
  { id: 'email', label: 'Email', sub: IDENTITY.email, href: `mailto:${IDENTITY.email}`, icon: Mail },
];

export default function ConnectPage() {
  return (
    <div className="page-view">
      <div className="container" style={{ maxWidth: 620, paddingBlock: 48, display: 'grid', gap: 24 }}>
        <div style={{ textAlign: 'center', display: 'grid', gap: 10, justifyItems: 'center' }}>
          <h1 style={{ fontFamily: 'var(--dc-font-serif)', fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 500 }}>
            <DecryptedText text="Connect with me" animateOn="view" sequential speed={28} />
          </h1>
          <p className="muted" style={{ maxWidth: '46ch' }}>
            Abdul Hadi Lakhpatwala (Dani) · Karachi, Pakistan
          </p>
        </div>

        <nav aria-label="Social and contact links" style={{ display: 'grid', gap: 12 }}>
          {CONNECT_LINKS.map((item) => {
            const Icon = item.icon;
            if (item.planned || !item.href) {
              return (
                <div key={item.id} className="connect-link-row" style={{ opacity: 0.7 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
                    <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      <strong style={{ fontWeight: 500, display: 'block' }}>{item.label}</strong>
                      <span className="mono muted" style={{ fontSize: 12 }}>{item.sub}</span>
                    </span>
                  </span>
                </div>
              );
            }
            const isExternal = item.href.startsWith('http');
            return (
              <a
                key={item.id}
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="connect-link-row"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <strong style={{ fontWeight: 500, display: 'block' }}>{item.label}</strong>
                    <span className="mono muted" style={{ fontSize: 12 }}>{item.sub}</span>
                  </span>
                </span>
                <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" style={{ opacity: 0.65 }} />
              </a>
            );
          })}
        </nav>

        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <Link href="/" className="hero-text-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" /> Back to portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
