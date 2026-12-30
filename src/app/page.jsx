'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import WebsiteShowcase from '../components/WebsiteShowcase.jsx';
import SocialShowcase from '../components/SocialShowcase.jsx';
import BrandMarquee from '../components/BrandMarquee.jsx';
import CountUpMetric from '../components/CountUpMetric.jsx';
import TypedText from '../components/TypedText.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';
import { PHILOSOPHER_QUOTES } from '../data/philosopher-quotes.js';

export default function HomePage() {
  return (
    <div className="gm-wrap container">
      <section aria-label="Digital business card" className="surface-panel hero-card-stage">
        <div className="hero-depth-grid" aria-hidden="true" />
        <div className="hero-card-inner">
          <p className="mono muted" style={{ fontSize: 13 }}>
            Abdul Hadi Lakhpatwala (Dani) · Karachi, Pakistan
          </p>
          <h1 className="hero-card-title">
            <TypedText text="Marketer by design BUT storyteller by passion" speed={32} />
          </h1>
          <div className="hero-card-sub muted" style={{ maxWidth: '64ch', lineHeight: 1.7, display: 'grid', gap: 10 }}>
            <p>
              I have learned that marketing changes at a rapid pace beyond control. BUT the delivery of an event&apos;s vision and reaching an audience for your products all boils down to a mix of emotion, intention, and a clean framework designed on data.
            </p>
            <p>
              AI may help in many things, but keeping your audience hooked with your voice that is vastly different from how everyone sounds these days: let me tell your story.
            </p>
            <p>
              I&apos;m a marketing strategist devising contingency plans and models which leave the guesswork in the archive.
            </p>
          </div>
          <div className="hero-card-actions">
            <Link href="/proof" className="ctrl-btn on hero-cta-btn">
              View proof <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <Link href="/contact" className="ctrl-btn hero-cta-btn">
              Contact
            </Link>
            <Link href="/pdf" className="hero-text-link">
              Read CV
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Proof metrics" className="g4">
        {IDENTITY.proofMetrics.map((m) => (
          <div className="surface-panel gm-stat" key={m.label}>
            <strong className="mono"><CountUpMetric value={m.value} /></strong>
            <span className="muted">{m.label}</span>
          </div>
        ))}
      </section>

      <SocialShowcase />

      <WebsiteShowcase />

      <BrandMarquee />

      <section aria-label="Philosophical notes" style={{ paddingBlock: 20 }}>
        <div className="g2">
          {PHILOSOPHER_QUOTES.map((q) => (
            <blockquote key={q.id} className="surface-panel card" style={{ gap: 8 }}>
              <p className="muted" style={{ fontSize: 15, lineHeight: 1.6 }}>
                &ldquo;{q.text}&rdquo;
              </p>
              <footer className="mono" style={{ fontSize: 12 }}>{q.author}</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
