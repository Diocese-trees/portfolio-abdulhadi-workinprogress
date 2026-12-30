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
} from 'lucide-react';
import { Instagram, Linkedin, Github } from '../components/BrandIcons.jsx';
import { withBasePath } from '../utils/base-path.js';
import { IDENTITY, INSTANT_DM, WHEN_DATA, LIVE_WEBSITES } from '../data/portfolio-registry.js';
import { HERO_QUESTIONS, CORE_BELIEFS, SEVEN_PILLARS, CORE_SKILLS } from '../data/hero-content.js';
import { PHILOSOPHY_PROFILE } from '../data/philosopher-quotes.js';
import { PRODUCTION_MEDIA_SLOTS } from '../data/media-slots.js';
import HeroAweStage from '../components/HeroAweStage.jsx';
import LogoMarqueeStrips from '../components/LogoMarqueeStrips.jsx';
import SplitProjectCard from '../components/SplitProjectCard.jsx';
import AchievementGrid from '../components/AchievementGrid.jsx';

export default function HomePage() {
  const [activeQ, setActiveQ] = useState(0);
  const currentQuestion = HERO_QUESTIONS[activeQ] || HERO_QUESTIONS[0];
  const featuredCards = WHEN_DATA.currentProjects.slice(0, 4);
  const topAchievements = WHEN_DATA.achievements.slice(0, 4);
  const heroReel = PRODUCTION_MEDIA_SLOTS.heroShowreel;

  return (
    <div className="container" style={{ paddingBlock: '44px 88px', display: 'grid', gap: '72px' }}>
      {/* 1. HERO: Hook-Based Executive Questions + Beliefs Directly Below + 3D Core / Psychology Word Art */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '32px',
          alignItems: 'stretch',
          padding: '32px',
          background: 'var(--dc-surface)',
          border: '1px solid var(--dc-border)',
        }}
      >
        <div style={{ display: 'grid', gap: '20px', alignContent: 'space-between' }}>
          <div style={{ display: 'grid', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
                {IDENTITY.fullName.toUpperCase()} · {IDENTITY.era}
              </span>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>
                {IDENTITY.location}
              </span>
            </div>

            {/* Hook-Based Executive Question Tabs */}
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
                      padding: '5px 10px',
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
                fontSize: 'clamp(28px, 4.2vw, 44px)',
                lineHeight: 1.12,
                letterSpacing: '-0.01em',
                fontWeight: 700,
              }}
            >
              {currentQuestion.question}
            </h1>

            <p style={{ fontSize: '16px', color: 'var(--dc-muted)', maxWidth: '58ch', lineHeight: 1.65 }}>
              {currentQuestion.response}
            </p>

            {/* Core Beliefs Placed Directly Below the Hook Questions */}
            <div
              style={{
                padding: '16px 18px',
                background: 'var(--dc-bg)',
                borderLeft: '3px solid var(--dc-accent)',
                borderTop: '1px solid var(--dc-border)',
                borderRight: '1px solid var(--dc-border)',
                borderBottom: '1px solid var(--dc-border)',
                display: 'grid',
                gap: '8px',
              }}
            >
              <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
                WHAT I STAND ON
              </span>
              {CORE_BELIEFS.map((b) => (
                <p key={b.id} style={{ fontSize: '13.5px', color: 'var(--dc-text)', lineHeight: 1.5 }}>
                  <span className="mono" style={{ color: 'var(--dc-accent)', marginRight: '8px' }}>{b.code}.</span>
                  {b.statement}
                </p>
              ))}
            </div>
          </div>

          {/* Primary Action Row + Instant DM Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '4px' }}>
            <Link
              href={currentQuestion.ctaHref}
              style={{
                padding: '12px 18px',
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

            <a
              href={INSTANT_DM.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '12px 16px',
                border: '1px solid var(--dc-border-strong)',
                color: 'var(--dc-text)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '13px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <MessageCircle size={15} /> WhatsApp DM
            </a>

            <a
              href={INSTANT_DM.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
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
              <Instagram size={15} /> Instagram DM
            </a>

            <Link
              href="/pdf"
              style={{
                padding: '12px 14px',
                border: '1px solid var(--dc-border)',
                color: 'var(--dc-muted)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '13px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <FileText size={15} /> CV
            </Link>
          </div>
        </div>

        {/* Right Side: 3D Core (Playbooks/Founder/CMO/Marketing/Copywriting) + 2D Psychology Word Art */}
        <HeroAweStage />
      </section>

      {/* 2. TWO ANIMATED LOGO STRIPS (Worked With + Want To Work With) */}
      <LogoMarqueeStrips />

      {/* 3. VERIFIED PROOF METRICS STRIP */}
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

      {/* 4. CORE SKILLS & PHILOSOPHY */}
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

      {/* 5. THE 7 CONTENT PILLARS */}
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

      {/* 6. FEATURED BRAND CREDIT CARDS (LOCKED FEATURE) */}
      <section style={{ display: 'grid', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>ACTIVE VENTURES & BRANDS</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '28px', marginTop: '4px' }}>
              Featured Brand Credit Cards
            </h2>
          </div>
          <Link href="/work" className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>
            View all 9 brands & case studies →
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {featuredCards.map((project) => (
            <SplitProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* 7. INTERACTIVE AUDIT CALLOUT */}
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

      {/* 8. ACHIEVEMENTS & TROPHIES PREVIEW (LOCKED FEATURE) */}
      <section style={{ display: 'grid', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>TRACK RECORD</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '28px', marginTop: '4px' }}>
              Achievements & Trophies
            </h2>
          </div>
          <Link href="/work#achievements" className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>
            View all 10 trophies →
          </Link>
        </div>
        <AchievementGrid items={topAchievements} />
      </section>

      {/* 9. OTHER LIVE WEBSITES */}
      <section style={{ display: 'grid', gap: '20px' }}>
        <div>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>LIVE ECOSYSTEM</span>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '28px', marginTop: '4px' }}>
            My Other Websites
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {LIVE_WEBSITES.map((site) => (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '22px',
                background: 'var(--dc-surface)',
                border: '1px solid var(--dc-border)',
                display: 'grid',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>{site.name}</strong>
                <ArrowUpRight size={16} color="var(--dc-accent)" />
              </div>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>{site.role}</span>
              <p style={{ fontSize: '14px', color: 'var(--dc-muted)' }}>{site.story}</p>
            </a>
          ))}
        </div>
      </section>

      {/* 10. CONNECT ACROSS SOCIALS */}
      <section style={{ padding: '28px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>DIRECT CHANNELS</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '24px', marginTop: '4px' }}>
              Connect Across Socials
            </h2>
          </div>
          <Link href="/connect" className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>
            Open Linktree Page (/connect) →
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

      {/* 11. BOTTOM SHOWREEL STAGE (Placed Right Before Footer) */}
      <section
        aria-label="Featured Showreel"
        style={{
          padding: '28px',
          background: 'var(--dc-surface)',
          border: '1px solid var(--dc-border-strong)',
          display: 'grid',
          gap: '18px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>2026 - 2027 SHOWREEL</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', marginTop: '4px' }}>
              Watch the Work in Motion
            </h2>
          </div>
          <Link href="/proof" className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>
            Open Full Proof Player (/proof) →
          </Link>
        </div>

        <div
          style={{
            aspectRatio: '16 / 9',
            width: '100%',
            background: 'var(--dc-bg)',
            border: '1px solid var(--dc-border)',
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
            <div style={{ padding: '28px', textAlign: 'center', display: 'grid', justifyItems: 'center', gap: '12px', maxWidth: '46ch' }}>
              <div style={{ width: '54px', height: '54px', border: '1px solid var(--dc-accent)', display: 'grid', placeItems: 'center' }}>
                <Play size={22} color="var(--dc-accent)" />
              </div>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>
                Showreel Drop-In Stage Ready (16:9)
              </strong>
              <p style={{ fontSize: '14px', color: 'var(--dc-muted)' }}>
                Export your produced reel to <code>public/assets/media/hero/hero-showreel-2027.mp4</code> and poster to <code>public/assets/media/hero/hero-showreel-poster.webp</code>, then flip <code>ready: true</code> in <code>src/data/media-slots.js</code>.
              </p>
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
