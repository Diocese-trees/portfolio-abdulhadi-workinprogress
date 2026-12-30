'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Briefcase, FileText, Sparkles } from 'lucide-react';
import ShowreelStage from '../components/ShowreelStage.jsx';
import WebsiteShowcase from '../components/WebsiteShowcase.jsx';
import CountUpMetric from '../components/CountUpMetric.jsx';
import DecryptedText from '../components/react-bits/DecryptedText.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';

const AUDIENCE_PATHS = [
  { href: '/work?tab=proof', label: 'For clients & founders', title: 'View proof of work', icon: Briefcase },
  { href: '/about', label: 'For audience & creators', title: 'Story & content pillars', icon: Sparkles },
  { href: '/pdf', label: 'For HR & recruiters', title: 'Read CVs & resumes', icon: FileText },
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

      <section aria-label="Proof metrics" className="g4">
        {IDENTITY.proofMetrics.map((m) => (
          <div className="surface-panel gm-stat" key={m.label}>
            <strong className="mono"><CountUpMetric value={m.value} /></strong>
            <span className="muted">{m.label}</span>
          </div>
        ))}
      </section>

      <section aria-label="Choose your path" className="audience-strip">
        {AUDIENCE_PATHS.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="surface-panel audience-pill">
              <span className="mono muted" style={{ fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
                {item.label}
              </span>
              <strong style={{ fontWeight: 500 }}>{item.title}</strong>
            </Link>
          );
        })}
      </section>

      <ShowreelStage onOpenCampaign={() => router.push('/work')} theme="crimson" />

      <WebsiteShowcase />
    </div>
  );
}
