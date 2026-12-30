'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  MessageCircle,
  FileText,
  Sparkles,
  Mail,
  Play,
  Globe,
} from 'lucide-react';
import { Instagram, Linkedin, Github } from '../components/BrandIcons.jsx';
import { withBasePath } from '../utils/base-path.js';
import { IDENTITY, INSTANT_DM, LIVE_WEBSITES } from '../data/portfolio-registry.js';
import { HERO_QUESTIONS, CORE_BELIEFS, SEVEN_PILLARS, CORE_SKILLS } from '../data/hero-content.js';
import { PHILOSOPHY_PROFILE } from '../data/philosopher-quotes.js';
import { PRODUCTION_MEDIA_SLOTS } from '../data/media-slots.js';
import HeroAweStage from '../components/HeroAweStage.jsx';
import LogoMarqueeStrips from '../components/LogoMarqueeStrips.jsx';
import SplitText from '../components/SplitText.jsx';

export default function HomePage() {
  const [activeQ, setActiveQ] = useState(0);
  const currentQuestion = HERO_QUESTIONS[activeQ] || HERO_QUESTIONS[0];
  const heroReel = PRODUCTION_MEDIA_SLOTS.heroShowreel;

  return (
    <div className="container" style={{ paddingBlock: '44px 88px', display: 'grid', gap: '64px' }}>
      {/* 1. STANDALONE HERO: Executive Questions + Subtitle */}
      <section
        style={{
          padding: '40px 32px',
          background: 'var(--dc-surface)',
          border: '1px solid var(--dc-border)',
          display: 'grid',
          gap: '22px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
            {IDENTITY.fullName.toUpperCase()} · {IDENTITY.era}
          </span>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>
            {IDENTITY.location}
          </span>
        </div>

        {/* Standalone Question Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }} role="tablist" aria-label="Executive brand questions">
          {HERO_QUESTIONS.map((q, idx) => {
            const selected = idx === activeQ;
            return (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveQ(idx)}
                style={{
                  padding: '6px 12px',
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '11px',
                  border: `1px solid ${selected ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                  background: selected ? 'var(--dc-accent)' : 'var(--dc-bg)',
                  color: selected ? 'var(--dc-accent-ink)' : 'var(--dc-muted)',
                }}
              >
                Q0{idx + 1} · {q.tag}
              </button>
            );
          })}
        </div>

        <h1
          style={{
            fontFamily: 'var(--dc-font-display)',
            fontSize: 'clamp(30px, 4.8vw, 52px)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
            fontWeight: 700,
            maxWidth: '24ch',
          }}
        >
          {currentQuestion.question}
        </h1>

        <p style={{ fontSize: '17px', color: 'var(--dc-muted)', maxWidth: '64ch', lineHeight: 1.65 }}>
          {currentQuestion.response}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '6px' }}>
          <Link
            href={currentQuestion.ctaHref}
            style={{
              padding: '12px 20px',
              background: 'var(--dc-accent)',
              color: 'var(--dc-accent-ink)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '13px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            {currentQuestion.ctaLabel} <ArrowUpRight size={15} />
          </Link>

          <Link
            href="/work"
            style={{
              padding: '12px 18px',
              border: '1px solid var(--dc-border-strong)',
              color: 'var(--dc-text)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '13px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            Brand Cards & Work
          </Link>

          <Link
            href="/pdf"
            style={{
              padding: '12px 16px',
              border: '1px solid var(--dc-border)',
              color: 'var(--dc-muted)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '13px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <FileText size={15} /> CV & Resumes
          </Link>
        </div>
      </section>

      {/* 2. BELOW HERO: Moveable 3D Core + What I Stand On */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '24px',
          alignItems: 'stretch',
        }}
      >
        <HeroAweStage />

        <div
          style={{
            padding: '28px',
            background: 'var(--dc-surface)',
            borderLeft: '3px solid var(--dc-accent)',
            borderTop: '1px solid var(--dc-border)',
            borderRight: '1px solid var(--dc-border)',
            borderBottom: '1px solid var(--dc-border)',
            display: 'grid',
            gap: '16px',
            alignContent: 'center',
          }}
        >
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
            WHAT I STAND ON
          </span>
          <SplitText text="Principles That Guide Every Campaign" style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', lineHeight: 1.15 }} />
          <div style={{ display: 'grid', gap: '12px' }}>
            {CORE_BELIEFS.map((b) => (
              <p key={b.id} style={{ fontSize: '14.5px', color: 'var(--dc-text)', lineHeight: 1.6 }}>
                <span className="mono" style={{ color: 'var(--dc-accent)', marginRight: '8px' }}>{b.code}.</span>
                {b.statement}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TWO ANIMATED LOGO STRIPS (Worked With + Want To Work With) */}
      <LogoMarqueeStrips />

      {/* 4. VERIFIED PROOF METRICS STRIP */}
      <section aria-label="Verified Metrics" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        {IDENTITY.proofMetrics.map((metric) => (
          <div
            key={metric.label}
            style={{
              padding: '22px 24px',
              background: 'var(--dc-surface)',
              border: '1px solid var(--dc-border)',
              display: 'grid',
              gap: '6px',
            }}
          >
            <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '30px', color: 'var(--dc-accent)' }}>
              {metric.value}
            </strong>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>
              {metric.label}
            </span>
          </div>
        ))}
      </section>

      {/* 5. WEBSITES I AM BUILDING (Screenshot Grid) */}
      <section style={{ display: 'grid', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>LIVE ECOSYSTEM</span>
            <SplitText text="Websites I Am Building" style={{ fontFamily: 'var(--dc-font-display)', fontSize: '28px', marginTop: '4px' }} />
          </div>
          <Link href="/work" className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>
            View all brand credit cards & trophies →
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px' }}>
          {LIVE_WEBSITES.map((site, idx) => (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'var(--dc-surface)',
                border: '1px solid var(--dc-border)',
                display: 'grid',
                overflow: 'hidden',
                alignContent: 'space-between',
              }}
            >
              <div
                style={{
                  aspectRatio: '16 / 9',
                  width: '100%',
                  background: 'var(--dc-bg)',
                  borderBottom: '1px solid var(--dc-border)',
                  display: 'grid',
                  placeItems: 'center',
                  overflow: 'hidden',
                }}
              >
                <div style={{ display: 'grid', justifyItems: 'center', gap: '6px', padding: '16px', textAlign: 'center' }}>
                  <Globe size={24} color="var(--dc-accent)" />
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
                    0{idx + 1} · SCREENSHOT SLOT (16:9)
                  </span>
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
                    {site.name}
                  </span>
                </div>
              </div>

              <div style={{ padding: '20px', display: 'grid', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>{site.name}</strong>
                  <ArrowUpRight size={16} color="var(--dc-accent)" />
                </div>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>{site.role}</span>
                <p style={{ fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.55 }}>{site.story}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 6. CORE SKILLS & PHILOSOPHY */}
      <section style={{ padding: '28px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>CAPABILITIES & THOUGHT SCHOOL</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', marginTop: '4px' }}>Core Skills</h2>
          </div>
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
            {PHILOSOPHY_PROFILE.schools.join(' · ')}
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {CORE_SKILLS.map((skill) => (
            <span
              key={skill}
              className="mono"
              style={{
                padding: '8px 12px',
                background: 'var(--dc-bg)',
                border: '1px solid var(--dc-border)',
                fontSize: '12px',
                color: 'var(--dc-text)',
              }}
            >
              {skill}
            </span>
          ))}
        </div>

        <p style={{ fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.6, borderTop: '1px solid var(--dc-border)', paddingTop: '14px' }}>
          Guided primarily by {PHILOSOPHY_PROFILE.primaryGuides.join(', ')}, alongside {PHILOSOPHY_PROFILE.broaderInfluences.join(', ')}.
        </p>
      </section>

      {/* 7. THE 7 CONTENT PILLARS */}
      <section style={{ display: 'grid', gap: '20px' }}>
        <div>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>BRAND ARCHITECTURE</span>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '28px', marginTop: '4px' }}>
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

      {/* 8. INTERACTIVE AUDIT CALLOUT */}
      <section
        style={{
          padding: '28px 32px',
          background: 'var(--dc-surface-2)',
          border: '1px solid var(--dc-border-strong)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
        }}
      >
        <div style={{ display: 'grid', gap: '6px', maxWidth: '62ch' }}>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={14} /> INTERACTIVE POPUP AUDIT
          </span>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '24px' }}>
            Check if your brand stands out in a saturated market or sounds the same.
          </h2>
        </div>
        <Link
          href="/framework"
          style={{
            padding: '12px 20px',
            background: 'var(--dc-accent)',
            color: 'var(--dc-accent-ink)',
            fontFamily: 'var(--dc-font-mono)',
            fontSize: '13px',
            fontWeight: 700,
          }}
        >
          Launch Audit →
        </Link>
      </section>

      {/* 9. CONNECT ACROSS SOCIALS */}
      <section style={{ padding: '28px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>DIRECT CHANNELS</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '24px', marginTop: '4px' }}>
              Connect Across Socials
            </h2>
          </div>
          <Link href="/connect" className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>
            Open Linktree Page →
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
          <a href={INSTANT_DM.whatsapp.url} target="_blank" rel="noopener noreferrer" style={socialCardStyle}>
            <MessageCircle size={16} color="var(--dc-accent)" /> <span>WhatsApp DM</span>
          </a>
          <a href={INSTANT_DM.instagram.url} target="_blank" rel="noopener noreferrer" style={socialCardStyle}>
            <Instagram size={16} color="var(--dc-accent)" /> <span>Instagram</span>
          </a>
          <a href="https://www.linkedin.com/in/abdulhadi-lakhpatwala/" target="_blank" rel="noopener noreferrer" style={socialCardStyle}>
            <Linkedin size={16} color="var(--dc-accent)" /> <span>LinkedIn</span>
          </a>
          <a href="https://github.com/Diocese-trees" target="_blank" rel="noopener noreferrer" style={socialCardStyle}>
            <Github size={16} color="var(--dc-accent)" /> <span>GitHub</span>
          </a>
          <a href={INSTANT_DM.email.url} style={socialCardStyle}>
            <Mail size={16} color="var(--dc-accent)" /> <span>Email</span>
          </a>
        </div>
      </section>

      {/* 10. MY MESSAGE (Clean 16:9 Frame, No Text Overlay) */}
      <section aria-label="My Message" style={{ display: 'grid', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
          <SplitText text="My Message" style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px' }} />
          <Link href="/proof" className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>
            Open Proof Tab →
          </Link>
        </div>

        <div
          style={{
            aspectRatio: '16 / 9',
            width: '100%',
            background: 'var(--dc-bg)',
            border: '1px solid var(--dc-border-strong)',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
          }}
        >
          {heroReel.ready && heroReel.src ? (
            <video
              src={withBasePath(heroReel.src)}
              poster={heroReel.poster ? withBasePath(heroReel.poster) : undefined}
              controls
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ width: '64px', height: '64px', border: '1px solid var(--dc-accent)', display: 'grid', placeItems: 'center' }} aria-label="Video frame ready">
              <Play size={26} color="var(--dc-accent)" />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

const socialCardStyle = {
  padding: '14px 16px',
  background: 'var(--dc-bg)',
  border: '1px solid var(--dc-border)',
  fontFamily: 'var(--dc-font-mono)',
  fontSize: '13px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
};
