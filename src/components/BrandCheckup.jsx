import { useState } from 'react';

export default function BrandCheckup({ onSendGaps, copy }) {
  const [checked, setChecked] = useState({});
  const [presetIndex, setPresetIndex] = useState(0);
  const focusArea = copy.presets[presetIndex] || copy.presets[0] || '';

  const toggle = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const questions = copy.questions;
  const score = questions.filter((q) => checked[q.id]).length;
  const total = questions.length;
  const pct = Math.round((score / total) * 100);
  const gaps = questions.filter((q) => !checked[q.id]);

  const verdict = score <= 2 ? copy.verdictLow : score <= 4 ? copy.verdictMid : copy.verdictHigh;

  const handleSendGaps = () => {
    const gapText =
      gaps.length > 0
        ? `Focus: ${focusArea}\n60-Second Brand Checkup Score: ${score}/${total}\nAreas I want to fix:\n${gaps.map((g) => `- ${g.gapLabel}`).join('\n')}\n\nLink / Handle: `
        : `Focus: ${focusArea}\n60-Second Brand Checkup Score: ${score}/${total} — Looking for a fresh growth review.\n\nLink / Handle: `;
    onSendGaps(gapText, focusArea);
  };

  return (
    <section className="surface-panel card checkup-box" style={{ marginBottom: 24 }}>
      <div className="checkup-head">
        <div>
          <span className="tag">{copy.tag}</span>
          <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 22, marginTop: 10 }}>
            {copy.title}
          </h2>
          <p className="muted" style={{ fontSize: 15, marginTop: 4 }}>
            {copy.subtitle}
          </p>
        </div>

        <div className="checkup-score-badge">
          <span
            className="mono checkup-score-num"
            dir="ltr"
            style={{ color: score <= 2 ? 'var(--dc-strike-red, #FF1E38)' : 'var(--dc-emerald)' }}
          >
            {score} / {total}
          </span>
          <span className="mono muted" style={{ fontSize: 11 }}>{copy.scoreLabel}</span>
        </div>
      </div>

      <div>
        <p className="label" style={{ marginBottom: 8 }}>{copy.presetHeading}</p>
        <div className="filter-row">
          {copy.presets.map((preset, idx) => (
            <button
              type="button"
              key={preset}
              className={`filter-btn${presetIndex === idx ? ' on' : ''}`}
              onClick={() => setPresetIndex(idx)}
            >
              {preset}
            </button>
          ))}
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
        {questions.map((q) => {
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
          {copy.ctaBtn}
        </button>
      </div>
    </section>
  );
}
