import { useEffect, useState } from 'react';
import MatrixRain from './MatrixRain.jsx';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';
const TARGET = 'ABDUL HADI';

export default function BootGate({ onNext, onSkip }) {
  const [label, setLabel] = useState('DECIPHER');
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLabel(TARGET);
      setResolved(true);
      return undefined;
    }

    let step = 0;
    const total = 18;
    const timer = setInterval(() => {
      step += 1;
      if (step < 6) {
        setLabel('DECIPHER');
        return;
      }
      const progress = Math.floor(((step - 6) / (total - 6)) * TARGET.length);
      const next = TARGET.split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < progress) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setLabel(next);
      if (step >= total) {
        clearInterval(timer);
        setLabel(TARGET);
        setResolved(true);
      }
    }, 65);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="gate-screen" onClick={onNext} role="region" aria-label="Decipher Boot Gate">
      <div className="gate-bg" aria-hidden="true">
        <MatrixRain enabled theme="dark" speed={1.15} color="#00FF41" />
      </div>

      <button
        type="button"
        className="gate-skip"
        onClick={(e) => {
          e.stopPropagation();
          onSkip();
        }}
      >
        [SKIP_BOOT]
      </button>

      <div className="gate-center">
        <p className="gate-sys">PORTFOLIO // KARACHI, PK</p>
        <h1 className="gate-title flicker-boot">{label}</h1>
        <p className="gate-hint">
          {resolved ? '[ CLICK ANYWHERE TO ENTER ]' : '[ LOADING... ]'}
        </p>
      </div>
    </div>
  );
}
