import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, MessageCircle } from 'lucide-react';
import { WHEN_DATA, INSTANT_DM } from '../../../data/portfolio-registry.js';
import { buildProjectPreviewSlot } from '../../../data/media-slots.js';
import { withBasePath } from '../../../utils/base-path.js';

const ALL_WORK = [...WHEN_DATA.currentProjects, ...WHEN_DATA.pastProjects];

export function generateStaticParams() {
  return ALL_WORK.map((item) => ({ id: item.id }));
}

export default async function WorkCaseStudyPage({ params }) {
  const { id } = await params;
  const project = ALL_WORK.find((p) => p.id === id);
  if (!project) notFound();

  const mediaSlot = buildProjectPreviewSlot(project);

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '40px', maxWidth: '920px' }}>
      <Link href="/work" className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
        <ArrowLeft size={14} /> Back to Work
      </Link>

      <header style={{ display: 'grid', gap: '14px', borderBottom: '1px solid var(--dc-border)', paddingBottom: '28px' }}>
        <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>
          CASE STUDY // {project.role.toUpperCase()} · {project.period}
        </span>
        <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(30px, 4.5vw, 46px)', lineHeight: 1.08 }}>
          {project.name}
        </h1>
        {project.tagline && (
          <p className="mono" style={{ fontSize: '14px', color: 'var(--dc-accent)' }}>"{project.tagline}"</p>
        )}
        <p style={{ fontSize: '17px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>{project.summary}</p>
      </header>

      <div style={{ aspectRatio: '16 / 9', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
        {mediaSlot.src ? (
          <img src={withBasePath(mediaSlot.src)} alt={project.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ padding: '24px', textAlign: 'center', display: 'grid', gap: '8px' }}>
            <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>16:9 CASE STUDY VISUAL SLOT READY</span>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>{mediaSlot.expectedPath}</span>
          </div>
        )}
      </div>

      {project.details?.length > 0 && (
        <section style={{ padding: '24px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '12px' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px' }}>What Was Executed</h2>
          <ul style={{ paddingLeft: '18px', display: 'grid', gap: '8px', fontSize: '15px', color: 'var(--dc-text)' }}>
            {project.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </section>
      )}

      {project.palette?.length > 0 && (
        <section style={{ padding: '24px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '14px' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px' }}>Brand Palette & Rules</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {project.palette.map((s) => (
              <div key={s.hex} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 12px', border: '1px solid var(--dc-border)', background: 'var(--dc-bg)' }}>
                <span style={{ width: '16px', height: '16px', background: s.hex, border: '1px solid rgba(255,255,255,0.25)' }} />
                <span className="mono" style={{ fontSize: '12px' }}>{s.name} · {s.hex}</span>
              </div>
            ))}
          </div>
          {project.brandRules && (
            <p style={{ fontSize: '14px', color: 'var(--dc-muted)' }}>{project.brandRules}</p>
          )}
        </section>
      )}

      <footer style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', paddingTop: '12px' }}>
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '12px 18px',
              background: 'var(--dc-accent)',
              color: 'var(--dc-accent-ink)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '13px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            Visit Live Project <ArrowUpRight size={15} />
          </a>
        ) : <span />}

        <a
          href={INSTANT_DM.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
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
          <MessageCircle size={15} /> Discuss Similar Work
        </a>
      </footer>
    </div>
  );
}
