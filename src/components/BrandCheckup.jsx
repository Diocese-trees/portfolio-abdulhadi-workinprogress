import { useState } from 'react';

const CHECKUP_QUESTIONS = [
  {
    id: 'bio',
    text: 'Does your bio explain what you do in 5 seconds?',
    gapLabel: 'Clear 5-second bio & profile positioning',
  },
  {
    id: 'hook',
    text: 'Do the first 3 seconds of your videos give a clear reason to keep watching?',
    gapLabel: 'Stronger 3-second video hooks',
  },
  {
    id: 'honesty',
    text: 'Is every claim and number in your ads 100% real with no fake urgency?',
    gapLabel: 'Honest ad claims & Advegen 100-point review',
  },
  {
    id: 'cta',
    text: 'Does every post lead visitors to one clear next step?',
    gapLabel: 'Single clear next step / conversion path',
  },
  {
    id: 'tracking',
    text: 'Do you track which posts actually bring signups or messages?',
    gapLabel: 'Tracking posts that drive real signups or leads',
  },
];

export default function BrandCheckup({ onSendGaps }) {
  const [checked, setChecked] = useState({});

  const toggle = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const score = CHECKUP_QUESTIONS.filter((q) => checked[q.id]).length;
  const total = CHECKUP_QUESTIONS.length;
  const pct = Math.round((score / total) * 100);
  const gaps = CHECKUP_QUESTIONS.filter((q) => !checked[q.id]);

  const verdict =
    score <= 2
      ? 'High potential: fixing 2 or 3 gaps below will quickly lift clarity and results.'
      : score <= 4
        ? 'Solid base: tightening the remaining gaps will sharpen conversion.'
        : 'Strong foundation: ready to scale what already works.';

  const handleSendGaps = () => {
    const gapText =
      gaps.length > 0
        ? `60-Second Brand Checkup Score: ${score}/${total}\nAreas I want to fix:\n${gaps.map((g) => `- ${g.gapLabel}`).join('\n')}\n\nLink / Handle: `
        : `60-Second Brand Checkup Score: ${score}/${total} — Looking for a fresh growth review.\n\nLink / Handle: `;
    onSendGaps(gapText);
  };

  return (
    <section className="surface-panel card checkup-box" style={{ marginBottom: 24 }}>
      <div className="checkup-head">
        <div>
          <span className="tag">60-SECOND CHECKUP</span>
          <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 22, marginTop: 10 }}>
            Check Your Brand &amp; Social Presence
          </h2>
          <p className="muted" style={{ fontSize: 15, marginTop: 4 }}>
            Tick what you already have in place. Send the missing items straight into the audit form below.
          </p>
        </div>

        <div className="checkup-score-badge">
          <span className="mono checkup-score-num" style={{ color: score <= 2 ? 'var(--dc-strike-red, #FF1E38)' : 'var(--dc-emerald)' }}>
            {score} / {total}
          </span>
          <span className="mono muted" style={{ fontSize: 11 }}>SCORE</span>
        </div>
      </div>

      <div className="checkup-bar-track" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={total}>
        <div
          className="checkup-bar-fill"
          style={{
            width: `${pct}%`,
            background: score <= 2 ? 'var(--dc-strike-red, #FF1E38)' : 'var(--dc-emerald)',
          }}
        />
      </div>

      <div className="checkup-list">
        {CHECKUP_QUESTIONS.map((q) => {
          const isOn = Boolean(checked[q.id]);
          return (
            <label key={q.id} className={`checkup-item${isOn ? ' checked' : ''}`}>
              <input
                type="checkbox"
                checked={isOn}
                onChange={() => toggle(q.id)}
              />
              <span>{q.text}</span>
            </label>
          );
        })}
      </div>

      <div className="checkup-footer">
        <p className="mono muted" style={{ fontSize: 12.5 }}>{verdict}</p>
        <button type="button" className="btn btn-signal" onClick={handleSendGaps}>
          Send My Gaps for a Free Audit
        </button>
      </div>
    </section>
  );
}
