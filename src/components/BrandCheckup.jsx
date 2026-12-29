'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Send } from 'lucide-react';

export default function BrandCheckup({ copy, onSendGaps }) {
  const [presetIndex, setPresetIndex] = useState(0);
  const [checked, setChecked] = useState({});
  const [copied, setCopied] = useState(false);

  const questions = copy.questions || [];
  const total = questions.length || 5;
  const score = questions.reduce((acc, q) => acc + (checked[q.id] ? 1 : 0), 0);
  const pct = Math.round((score / total) * 100);
  const focusArea = (copy.presets && copy.presets[presetIndex]) || 'Marketing';

  const toggle = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const gaps = questions.filter((q) => !checked[q.id]);
  const verdict = score <= 2 ? copy.verdictLow : score <= 4 ? copy.verdictMid : copy.verdictHigh;

  const buildReportText = () =>
    gaps.length > 0
      ? `Focus: ${focusArea}\n60-Second Brand Checkup Score: ${score}/${total}\nAreas to fix:\n${gaps.map((g) => `- ${g.gapLabel}`).join('\n')}`
      : `Focus: ${focusArea}\n60-Second Brand Checkup Score: ${score}/${total} · Ready for scale.`;

  const handleSendGaps = () => {
    onSendGaps(`${buildReportText()}\n\nLink / Handle: `, focusArea);
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(buildReportText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <motion.section
      className="surface-panel card checkup-box"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      aria-label={copy.title}
    >
      <div className="checkup-head">
        <div>
          <span className="tag">{copy.tag}</span>
          <h2 className="card-h2 row-gap-sm">{copy.title}</h2>
          <p className="muted card-sub">{copy.subtitle}</p>
        </div>

        <div className="checkup-score-badge">
          <div className="checkup-gauge-wrap" aria-hidden="true">
            <svg viewBox="0 0 76 76" width="76" height="76">
              <circle cx="38" cy="38" r={radius} fill="none" stroke="var(--dc-border)" strokeWidth="5" />
              <motion.circle
                cx="38"
                cy="38"
                r={radius}
                fill="none"
                stroke={score <= 2 ? 'var(--dc-strike-red, #FF1E38)' : 'var(--dc-emerald)'}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                transform="rotate(-90 38 38)"
              />
            </svg>
            <span className="mono checkup-score-num checkup-gauge-val" dir="ltr">
              {score}/{total}
            </span>
          </div>
          <span className="mono muted card-sub">{copy.scoreLabel}</span>
        </div>
      </div>

      <div>
        <p className="label row-gap-sm">{copy.presetHeading}</p>
        <div className="filter-row row-gap-sm">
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

      <div className="checkup-list">
        {questions.map((q, idx) => {
          const isOn = Boolean(checked[q.id]);
          return (
            <motion.label
              key={q.id}
              className={`checkup-item${isOn ? ' checked' : ''}`}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
            >
              <input type="checkbox" checked={isOn} onChange={() => toggle(q.id)} />
              <span>{q.label || q.text}</span>
            </motion.label>
          );
        })}
      </div>

      <div className="checkup-footer">
        <p className="mono muted card-sub">{verdict}</p>
        <div className="dock-btns">
          <button type="button" className="ctrl-btn" onClick={handleCopyReport}>
            {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            {copied ? (copy.copiedReport || 'Copied') : (copy.copyReport || 'Copy Score Report')}
          </button>
          <button type="button" className="btn btn-signal" onClick={handleSendGaps}>
            <Send size={13} aria-hidden="true" /> {copy.ctaSend || copy.ctaBtn}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
