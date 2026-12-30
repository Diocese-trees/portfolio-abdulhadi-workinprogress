import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { WHEN_DATA } from '../../../data/portfolio-registry.js';
import { getProjectMediaManifest } from '../../../data/media-manifest.js';

function getAllProjects() {
  const ongoing = (WHEN_DATA.currentProjects || []).map((item) => ({ ...item, category: 'Ongoing Brand' }));
  const past = (WHEN_DATA.pastProjects || []).map((item) => ({ ...item, category: 'Completed Card' }));
  const badges = (WHEN_DATA.achievements || []).map((item) => ({ ...item, category: 'Achievement Badge' }));
  return [...ongoing, ...past, ...badges];
}

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = getAllProjects().find((p) => p.id === id);
  if (!project) return { title: 'Project Not Found · DECIPHER' };
  return {
    title: `${project.name} · Case Study · DECIPHER`,
    description: `${project.role} (${project.period}) — ${project.summary || project.category}`,
  };
}

export default async function CaseStudyPage({ params }) {
  const { id } = await params;
  const project = getAllProjects().find((p) => p.id === id);
  if (!project) notFound();

  const manifest = getProjectMediaManifest(project.id);
  const gallery = manifest?.gallery || [];
  const proofLinks = manifest?.proofLinks || [];

  return (
    <div className="page-view">
      <div className="container" style={{ display: 'grid', gap: 24, paddingBlock: 32 }}>
        <div>
          <Link href="/work" className="ctrl-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
            Back to Work
          </Link>
        </div>

        <header className="surface-panel" style={{ padding: 32, display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
            <span className="label">{project.category}</span>
            <span className="mono muted" style={{ fontSize: 12 }}>{project.period}</span>
          </div>
          <h1 style={{ fontFamily: 'var(--dc-font-serif)', fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 500, lineHeight: 1.15 }}>
            {project.name}
          </h1>
          <p className="muted" style={{ fontSize: 16 }}>{project.role}</p>
          {project.summary && (
            <p style={{ maxWidth: '68ch', lineHeight: 1.65, marginTop: 4 }}>{project.summary}</p>
          )}
        </header>

        <section aria-label="Project media and proof gallery" className="surface-panel" style={{ padding: 28, display: 'grid', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <h2 style={{ fontSize: 20, fontWeight: 500 }}>Media &amp; Proof Gallery</h2>
            <span className="mono muted" style={{ fontSize: 12 }}>
              {gallery.length > 0 ? `${gallery.length} item(s)` : 'Awaiting assets'}
            </span>
          </div>

          {gallery.length === 0 ? (
            <p className="muted" style={{ fontSize: 15 }}>
              {manifest?.notes || 'Project media and proof links will be added here from your handwritten content document and .matrix-processed assets.'}
            </p>
          ) : (
            <div className="g2">
              {gallery.map((media, idx) => (
                <figure key={media.src || idx} style={{ display: 'grid', gap: 8 }}>
                  {media.type === 'video' ? (
                    <video src={media.src} poster={media.poster} controls preload="metadata" style={{ width: '100%', borderRadius: 'var(--dc-radius)' }} />
                  ) : (
                    <img src={media.src} alt={media.alt || project.name} loading="lazy" style={{ width: '100%', borderRadius: 'var(--dc-radius)' }} />
                  )}
                  {media.caption && <figcaption className="muted" style={{ fontSize: 13 }}>{media.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}

          {proofLinks.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 12, borderTop: '1px solid var(--dc-border)' }}>
              {proofLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ctrl-btn on"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  {link.label} <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
