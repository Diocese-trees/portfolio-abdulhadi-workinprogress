'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, FileText, Mail, User, Wrench } from 'lucide-react';
import ShowreelStage from '../components/ShowreelStage.jsx';
import WebsiteShowcase from '../components/WebsiteShowcase.jsx';
import CountUpMetric from '../components/CountUpMetric.jsx';
import DecryptedText from '../components/react-bits/DecryptedText.jsx';
import LetterGlitch from '../components/react-bits/LetterGlitch.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';

const QUICK_DESTINATIONS = [
  { href: '/about', tag: 'About me', title: 'Get to know me', desc: 'My story, 3 content pillars, credentials, and image slots', icon: User },
  { href: '/tool', tag: 'Hosted tool', title: '60-second audit tool', desc: 'Score your social and copy clarity with instant action tips', icon: Wrench },
  { href: '/pdf', tag: 'Hosted PDF', title: 'Read CVs and resumes', desc: 'Browse all 6 PDFs inline or download Markdown and PDF', icon: FileText },
  { href: '/contact', tag: 'Contact', title: 'Get in touch', desc: 'Send a message directly or check Karachi availability', icon: Mail },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="gm-wrap container">
      <section aria-label="Digital business card" className="surface-panel hero-card-stage">
        <div className="hero-depth-grid" aria-hidden="true" />
        <div className="hero-card-inner">
          <div className="hero-card-meta">
            <span className="label">Abdul Hadi Lakhpatwala (Dani) · Karachi, Pakistan</span>
            <span className="mono muted" style={{ fontSize: 12 }}>Rebuild, Rethink &amp; Rewire</span>
          </div>
          <h1 className="hero-card-title">
            <DecryptedText text="Marketer by design, storyteller by passion" animateOn="view" sequential speed={24} />
          </h1>
          <p className="hero-card-sub muted">
            Content strategy, short-form video, commercial copywriting, and AI-assisted systems built for real results.
          </p>
          <div className="hero-card-actions">
            <Link href="/work" className="ctrl-btn on hero-cta-btn">
              View work <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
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

      <ShowreelStage onOpenCampaign={() => router.push('/work')} theme="crimson" />

      <section aria-label="Proof Metrics" className="g4">
        {IDENTITY.proofMetrics.map((m) => (
          <div className="surface-panel gm-stat" key={m.label}>
            <strong className="mono"><CountUpMetric value={m.value} /></strong>
            <span className="muted">{m.label}</span>
          </div>
        ))}
      </section>

      <WebsiteShowcase />

      <section aria-label="Portfolio Destinations" style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.12,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <LetterGlitch glitchSpeed={65} smooth outerVignette />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="sec-subhead">
            <span>
              <DecryptedText text="Explore portfolio sections" animateOn="view" sequential speed={30} />
            </span>
            <span className="label">Playbook · Tool · PDF · Contact</span>
          </div>
          <div className="g2">
            {QUICK_DESTINATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="surface-panel card dest-card">
                  <span className="tag"><Icon size={16} strokeWidth={1.5} aria-hidden="true" /> {item.tag}</span>
                  <h2 className="card-h2">{item.title}</h2>
                  <p className="muted card-sub">{item.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
