'use client';

import { BookOpen, Briefcase, Camera, Cloud, ExternalLink, Film, Users } from 'lucide-react';

const SOCIALS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@diocese.trees',
    href: 'https://www.instagram.com/diocese.trees/',
    icon: Camera,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: '/in/abdulhadi-lakhpatwala',
    href: 'https://www.linkedin.com/in/abdulhadi-lakhpatwala',
    icon: Briefcase,
  },
  {
    id: 'bluesky',
    label: 'Bluesky',
    handle: 'Profile link pending',
    href: 'https://bsky.app',
    icon: Cloud,
  },
  {
    id: 'substack',
    label: 'Substack',
    handle: 'Newsletter & articles',
    href: 'https://substack.com',
    icon: BookOpen,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Community & page',
    href: 'https://facebook.com',
    icon: Users,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: 'Planned for future',
    href: '',
    icon: Film,
    planned: true,
  },
];

export default function SocialShowcase() {
  return (
    <section aria-label="My social medias" style={{ display: 'grid', gap: 16 }}>
      <div className="sec-subhead">
        <span>My social medias</span>
      </div>
      <div className="g3">
        {SOCIALS.map((s) => {
          const Icon = s.icon;
          const cardContent = (
            <>
              <div className="media-frame-image">
                <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
                  <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  <span>{s.label}</span>
                  <span style={{ opacity: 0.7, fontSize: 11 }}>
                    {s.planned ? 'Planned in future' : '16:9 preview slot'}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div>
                  <strong style={{ fontWeight: 500, display: 'block' }}>{s.label}</strong>
                  <span className="mono muted" style={{ fontSize: 11 }}>{s.handle}</span>
                </div>
                {!s.planned && <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />}
              </div>
            </>
          );

          if (s.planned || !s.href) {
            return (
              <div
                key={s.id}
                className="surface-panel audience-pill"
                style={{ gap: 12, opacity: 0.75 }}
              >
                {cardContent}
              </div>
            );
          }

          return (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-panel audience-pill"
              style={{ gap: 12 }}
            >
              {cardContent}
            </a>
          );
        })}
      </div>
    </section>
  );
}
