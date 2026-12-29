'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Globe, Image as ImageIcon } from 'lucide-react';
import { LIVE_WEBSITES } from '../data/portfolio-registry.js';
import { isSafeUrl } from '../utils/security.js';

export default function WebsiteShowcase() {
  return (
    <section className="site-showcase-wrap" aria-label="Live Websites and Direct Links">
      <div className="sec-subhead">
        <span>My Other Websites (Direct Links &amp; Previews)</span>
        <span className="label">{LIVE_WEBSITES.length} LIVE SITES</span>
      </div>

      <div className="g2">
        {LIVE_WEBSITES.map((site, idx) => {
          const hasThumb = Boolean(site.thumbnail) && isSafeUrl(site.thumbnail);
          return (
            <motion.article
              key={site.id}
              className="surface-panel card site-thumb-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.06, duration: 0.28 }}
            >
              <div
                className="site-thumb-frame"
                data-image-slot={site.slotId}
                data-expected-path={site.expectedThumbPath}
                data-slot-status={hasThumb ? 'filled' : 'empty'}
              >
                {hasThumb ? (
                  <img src={site.thumbnail} alt={`${site.name} website preview`} loading="lazy" />
                ) : (
                  <div className="site-thumb-fallback">
                    {site.logo && isSafeUrl(site.logo) && (
                      <img src={site.logo} alt={`${site.name} logo`} className="site-thumb-logo" />
                    )}
                    <span className="mono site-thumb-slot-tag">
                      <ImageIcon size={12} aria-hidden="true" /> THUMBNAIL SLOT: {site.expectedThumbPath}
                    </span>
                  </div>
                )}
              </div>

              <div className="site-card-body">
                <div className="site-card-head">
                  <span className="tag">{site.role}</span>
                  <span className="mono muted card-sub" dir="ltr">
                    <Globe size={12} aria-hidden="true" /> {site.domainLabel}
                  </span>
                </div>
                <h3 className="card-h2">{site.name}</h3>
                <p className="muted card-sub">{site.story}</p>
                {isSafeUrl(site.url) && (
                  <div className="btn-row row-gap-sm">
                    <a
                      className="btn btn-primary"
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={14} aria-hidden="true" /> Visit Website
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
