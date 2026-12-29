'use client';

import { useEffect, useState } from 'react';
import { IDENTITY } from '../data/portfolio-registry.js';

const KARACHI_FMT = (() => {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  } catch {
    return null;
  }
})();

function getKarachiTime() {
  if (!KARACHI_FMT) return 'PKT LIVE';
  return KARACHI_FMT.format(new Date());
}

export default function CrtKarachiMap({ copy }) {
  const [time, setTime] = useState(getKarachiTime);

  useEffect(() => {
    const t = setInterval(() => {
      if (!document.hidden) setTime(getKarachiTime());
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="crt-monitor surface-panel" aria-label={copy?.mapTitle || 'Karachi Live Map'}>
      <div className="crt-bezel-top">
        <span className="mono">{copy?.mapTitle || 'KARACHI LIVE MAP'}</span>
        <span className="mono crt-pkt" dir="ltr">{copy?.localTime || 'LOCAL TIME'} {time} PKT</span>
      </div>

      <div className="crt-screen">
        <div className="crt-scanlines" aria-hidden="true" />
        <svg viewBox="0 0 360 220" className="crt-svg" role="img" aria-label="Radar map centered on Karachi, Pakistan">
          <circle cx="180" cy="110" r="95" fill="none" stroke="rgba(0,255,65,0.2)" strokeDasharray="4 4" />
          <circle cx="180" cy="110" r="60" fill="none" stroke="rgba(0,255,65,0.28)" />
          <circle cx="180" cy="110" r="26" fill="none" stroke="rgba(0,255,65,0.35)" />
          <line x1="20" y1="110" x2="340" y2="110" stroke="rgba(0,255,65,0.16)" />
          <line x1="180" y1="10" x2="180" y2="210" stroke="rgba(0,255,65,0.16)" />

          <polyline
            points="35,170 95,148 145,142 180,115 235,105 295,62 330,48"
            fill="none"
            stroke="rgba(0,255,65,0.45)"
            strokeWidth="1.5"
          />
          <polyline
            points="115,40 155,75 180,110 210,145 265,175"
            fill="none"
            stroke="rgba(0,255,65,0.25)"
            strokeDasharray="3 3"
          />

          <line x1="180" y1="110" x2="265" y2="45" stroke="#00FF41" strokeWidth="1.5" className="crt-sweep" />

          <circle cx="180" cy="110" r="6" fill="#00FF41" />
          <circle cx="180" cy="110" r="14" fill="none" stroke="#00FF41" strokeWidth="1.5" className="crt-ping" />
          <text x="194" y="105" fill="#00FF41" fontFamily="monospace" fontSize="11" fontWeight="700">
            KARACHI_PK
          </text>
          <text x="194" y="121" fill="#A7F3D0" fontFamily="monospace" fontSize="9.5">
            {IDENTITY.coordinates}
          </text>
        </svg>
      </div>

      <div className="crt-bezel-bottom">
        <span className="mono muted">{copy?.basedIn || 'BASED IN'}: {IDENTITY.location}</span>
        <span className="mono" style={{ color: 'var(--dc-emerald)' }}>{copy?.availableOnline || 'AVAILABLE ONLINE'}</span>
      </div>
    </div>
  );
}
