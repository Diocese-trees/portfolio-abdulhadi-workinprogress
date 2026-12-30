import Link from 'next/link';
import {
  MessageCircle,
  FileText,
  Clock,
  MapPin,
  ArrowUpRight,
  Compass,
} from 'lucide-react';
import { Instagram } from '../../components/BrandIcons.jsx';
import { withBasePath } from '../../utils/base-path.js';
import { IDENTITY, WHO_DATA, INSTANT_DM } from '../../data/portfolio-registry.js';
import { SEVEN_PILLARS, CORE_BELIEFS, CORE_SKILLS } from '../../data/hero-content.js';
import { PHILOSOPHY_PROFILE, PHILOSOPHER_QUOTES } from '../../data/philosopher-quotes.js';
import { PRODUCTION_MEDIA_SLOTS } from '../../data/media-slots.js';

export default function AboutPage() {
  const photos = PRODUCTION_MEDIA_SLOTS.aboutPhotos;
  const featuredQuote = PHILOSOPHER_QUOTES[0];

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '64px' }}>
      {/* 1. Editorial Header & Story */}
      <header style={{ display: 'grid', gap: '18px', maxWidth: '74ch' }}>
        <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
          06 // ABOUT {IDENTITY.fullName.toUpperCase()} ({IDENTITY.alias.toUpperCase()})
        </span>
        <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(30px, 4.5vw, 46px)', lineHeight: 1.08 }}>
          Clear writing first. Systems second. Zero fake hype.
        </h1>
        <div style={{ display: 'grid', gap: '14px', fontSize: '16px', color: 'var(--dc-muted)', lineHeight: 1.7 }}>
          {WHO_DATA.bioLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {/* Operating Thesis Strip */}
        <div
          style={{
            padding: '18px 20px',
            background: 'var(--dc-surface)',
            borderLeft: '3px solid var(--dc-accent)',
            borderTop: '1px solid var(--dc-border)',
            borderRight: '1px solid var(--dc-border)',
            borderBottom: '1px solid var(--dc-border)',
            display: 'grid',
            gap: '8px',
          }}
        >
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
            OPERATING PRINCIPLES
          </span>
          {CORE_BELIEFS.map((b) => (
            <p key={b.id} style={{ fontSize: '14px', color: 'var(--dc-text)', lineHeight: 1.55 }}>
              <span className="mono" style={{ color: 'var(--dc-accent)', marginRight: '8px' }}>{b.code}.</span>
              {b.statement}
            </p>
          ))}
        </div>
      </header>

      {/* 2. Three Curated 16:9 Editorial Photo Slots (Ready for Shot Content) */}
      <section style={{ display: 'grid', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>
            FIELD & STUDIO FRAMES (16:9)
          </span>
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
            PUBLIC/ASSETS/MEDIA/ABOUT/
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {photos.map((slot, idx) => (
            <figure
              key={slot.id}
              style={{
                background: 'var(--dc-surface)',
                border: '1px solid var(--dc-border)',
                overflow: 'hidden',
                display: 'grid',
              }}
            >
              <div style={{ aspectRatio: '16 / 9', background: 'var(--dc-bg)', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
                {slot.ready && slot.src ? (
                  <img src={withBasePath(slot.src)} alt={slot.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ padding: '18px', textAlign: 'center', display: 'grid', gap: '6px' }}>
                    <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
                      FRAME 0{idx + 1} · 16:9 SLOT READY
                    </span>
                    <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
                      {slot.expectedPath}
                    </span>
                  </div>
                )}
              </div>
              <figcaption
                className="mono"
                style={{
                  padding: '12px 14px',
                  fontSize: '12px',
                  color: 'var(--dc-text)',
                  borderTop: '1px solid var(--dc-border)',
                }}
              >
                {slot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 3. The 7 Content Pillars */}
      <section style={{ display: 'grid', gap: '18px' }}>
        <div>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>BRAND ARCHITECTURE</span>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', marginTop: '4px' }}>
            7 Content Pillars
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
          {SEVEN_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              style={{
                padding: '20px',
                background: 'var(--dc-surface)',
                border: '1px solid var(--dc-border)',
                display: 'grid',
                gap: '8px',
                alignContent: 'start',
              }}
            >
              <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>{pillar.code}</span>
              <h3 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>{pillar.title}</h3>
              <p style={{ fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.55 }}>{pillar.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Philosophy & Thought Schools */}
      <section
        style={{
          padding: '28px',
          background: 'var(--dc-surface)',
          border: '1px solid var(--dc-border-strong)',
          display: 'grid',
          gap: '20px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Compass size={14} /> MENTAL MODELS & SCHOOLS
            </span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '24px', marginTop: '4px' }}>
              {PHILOSOPHY_PROFILE.schools.join(' · ')}
            </h2>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '18px', background: 'var(--dc-bg)', border: '1px solid var(--dc-border)', display: 'grid', gap: '10px' }}>
            <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>PRIMARY GUIDES</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {PHILOSOPHY_PROFILE.primaryGuides.map((name) => (
                <span key={name} className="mono" style={{ padding: '6px 10px', border: '1px solid var(--dc-border)', fontSize: '12px', color: 'var(--dc-text)' }}>
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div style={{ padding: '18px', background: 'var(--dc-bg)', border: '1px solid var(--dc-border)', display: 'grid', gap: '10px' }}>
            <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>BROADER INFLUENCES</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {PHILOSOPHY_PROFILE.broaderInfluences.map((name) => (
                <span key={name} className="mono" style={{ padding: '6px 10px', border: '1px solid var(--dc-border)', fontSize: '12px', color: 'var(--dc-muted)' }}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {featuredQuote && (
          <blockquote style={{ padding: '14px 16px', background: 'var(--dc-bg)', borderLeft: '2px solid var(--dc-accent)', fontSize: '14px', color: 'var(--dc-text)', lineHeight: 1.6 }}>
            "{featuredQuote.text}"
            <footer className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)', marginTop: '6px' }}>
              {featuredQuote.author} · {featuredQuote.school}
            </footer>
          </blockquote>
        )}
      </section>

      {/* 5. Verified Credentials, Core Skills & How I Work */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px' }}>
        <div style={{ padding: '24px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '16px', alignContent: 'start' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px' }}>Verified Credentials</h2>
          <ul style={{ paddingLeft: '18px', display: 'grid', gap: '8px', fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.55 }}>
            {WHO_DATA.credentials.map((cred) => (
              <li key={cred}>{cred}</li>
            ))}
          </ul>

          <div style={{ borderTop: '1px solid var(--dc-border)', paddingTop: '14px', display: 'grid', gap: '10px' }}>
            <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>CORE SKILLS</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {CORE_SKILLS.map((skill) => (
                <span key={skill} className="mono" style={{ padding: '5px 9px', background: 'var(--dc-bg)', border: '1px solid var(--dc-border)', fontSize: '11px', color: 'var(--dc-text)' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: '24px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '14px', alignContent: 'start' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px' }}>How I Work</h2>
          <p style={{ fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--dc-text)' }}>Setup:</strong> {IDENTITY.howIWork.style}
          </p>
          <p style={{ fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--dc-text)' }}>Messages:</strong> {IDENTITY.howIWork.messageRule}
          </p>
          <p style={{ fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--dc-text)' }}>Calls:</strong> {IDENTITY.howIWork.meetingRule}
          </p>

          <div style={{ padding: '14px', background: 'var(--dc-bg)', border: '1px solid var(--dc-border)', display: 'grid', gap: '6px' }}>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={13} /> {IDENTITY.howIWork.bestHoursPKT.join(' · ')}
            </span>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={13} color="var(--dc-accent)" /> {IDENTITY.location}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', paddingTop: '6px' }}>
            <a
              href={INSTANT_DM.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '10px 14px',
                background: 'var(--dc-accent)',
                color: 'var(--dc-accent-ink)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '12px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <MessageCircle size={14} /> WhatsApp DM
            </a>
            <a
              href={INSTANT_DM.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '10px 14px',
                border: '1px solid var(--dc-border)',
                color: 'var(--dc-text)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Instagram size={14} /> Instagram DM
            </a>
            <Link
              href="/pdf"
              style={{
                padding: '10px 14px',
                border: '1px solid var(--dc-border)',
                color: 'var(--dc-muted)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <FileText size={14} /> Read CVs <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
