'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PHILOSOPHER_QUOTES } from '../../data/philosopher-quotes.js';

const AUDIT_MODES = [
  {
    id: 'self',
    cmd: '/audit self',
    label: 'Self Audit',
    questions: [
      'Can you state what you do, who you help, and why it matters in one plain sentence?',
      'Do your daily actions match your stated priorities instead of chasing vanity tasks?',
      'Do you have documented proof (numbers, links, or artifacts) for your top 3 claims?',
      'Are you removing noise before adding new commitments?',
    ],
  },
  {
    id: 'social',
    cmd: '/audit social',
    label: 'Social Media Audit',
    questions: [
      'Does your bio clearly state your offer, location/context, and next action in 3 seconds?',
      'Are your pinned posts proving expertise rather than generic inspiration?',
      'Do your 3 core content pillars balance authority, storytelling, and conversion?',
      'Is your CTA pathway frictionless (direct link, DM keyword, or contact page)?',
    ],
  },
  {
    id: 'short-form',
    cmd: '/audit short-form',
    label: 'Short-Form Content Audit',
    questions: [
      'Does the first 2 seconds name a real tension or visual hook without slow intros?',
      'Is every cut purposeful so viewers stay past the 50% mark?',
      'Does the video sound natural when read aloud (zero corporate jargon)?',
      'Does it end with one clear takeaway or action rather than 3 competing CTAs?',
    ],
  },
  {
    id: 'founder',
    cmd: '/audit founder',
    label: "Founder's Audit",
    questions: [
      'Is the founder voice distinct from generic competitor copy?',
      'Are real wins, failures, and customer lessons shared transparently?',
      'Does personal brand content consistently funnel back to the company offer?',
      'Is there a repeatable weekly publishing cadence instead of burst posting?',
    ],
  },
];

const OPTIONS = [
  { value: 2, label: 'Yes (2)' },
  { value: 1, label: 'Partial (1)' },
  { value: 0, label: 'No (0)' },
];

export default function FrameworkPage() {
  const [modeId, setModeId] = useState('self');
  const [answers, setAnswers] = useState({});

  const activeMode = AUDIT_MODES.find((m) => m.id === modeId) || AUDIT_MODES[0];
  const modeAnswers = answers[modeId] || {};
  const maxScore = activeMode.questions.length * 2;
  const totalScore = activeMode.questions.reduce((sum, _, idx) => sum + (modeAnswers[idx] ?? 0), 0);
  const answeredCount = Object.keys(modeAnswers).length;
  const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  const setAnswer = (qIdx, val) => {
    setAnswers((prev) => ({
      ...prev,
      [modeId]: { ...(prev[modeId] || {}), [qIdx]: val },
    }));
  };

  const resetMode = () => {
    setAnswers((prev) => ({ ...prev, [modeId]: {} }));
  };

  const quote = PHILOSOPHER_QUOTES[1] || PHILOSOPHER_QUOTES[0];

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">Framework</span>
        <h1>Command-driven audit framework</h1>
        <p>Select an audit mode below and score each checkpoint honestly.</p>
      </div>

      <section className="section section-flush">
        <div className="container" style={{ display: 'grid', gap: 24 }}>
          <div role="tablist" aria-label="Audit modes" className="work-tabs" style={{ marginBottom: 0 }}>
            {AUDIT_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={modeId === m.id}
                className={`ctrl-btn${modeId === m.id ? ' on' : ''}`}
                onClick={() => setModeId(m.id)}
              >
                <span className="mono" style={{ opacity: 0.7, marginRight: 6 }}>{m.cmd}</span>
                {m.label}
              </button>
            ))}
          </div>

          <div className="surface-panel" style={{ padding: 28, display: 'grid', gap: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <span className="mono muted" style={{ fontSize: 12 }}>{activeMode.cmd}</span>
                <h2 style={{ fontSize: 22, fontWeight: 500, marginTop: 4 }}>{activeMode.label}</h2>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="mono" style={{ fontSize: 18, color: 'var(--dc-emerald)' }}>
                  {pct}% ({answeredCount}/{activeMode.questions.length})
                </span>
                <button type="button" className="ctrl-btn" onClick={resetMode} aria-label="Reset current audit">
                  <RotateCcw size={14} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              {activeMode.questions.map((q, idx) => (
                <div
                  key={q}
                  style={{
                    padding: 16,
                    border: '1px solid var(--dc-border)',
                    borderRadius: 'var(--dc-radius)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 12,
                  }}
                >
                  <span style={{ maxWidth: '58ch', fontSize: 15 }}>
                    <span className="mono muted" style={{ marginRight: 8 }}>0{idx + 1}.</span>
                    {q}
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`ctrl-btn${modeAnswers[idx] === opt.value ? ' on' : ''}`}
                        onClick={() => setAnswer(idx, opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <blockquote className="surface-panel card" style={{ gap: 8 }}>
            <p className="muted" style={{ fontSize: 15, lineHeight: 1.6 }}>
              &ldquo;{quote.text}&rdquo;
            </p>
            <footer className="mono" style={{ fontSize: 12 }}>{quote.author}</footer>
          </blockquote>
        </div>
      </section>
    </div>
  );
}
