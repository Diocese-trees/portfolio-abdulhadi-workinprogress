'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Terminal,
  X,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { Instagram } from '../../components/BrandIcons.jsx';
import { AUDIT_QUIZZES, buildAuditWhatsAppUrl } from '../../data/audit-quiz.js';
import { INSTANT_DM } from '../../data/portfolio-registry.js';
import { playUiTone } from '../../utils/sound.js';

const MODE_LIST = Object.values(AUDIT_QUIZZES);

const FRAMEWORK_STEPS = [
  {
    code: '01',
    title: 'Rebuild',
    desc: 'Strip out generic claims, bloated link trees, and weak hooks. Rebuild your core offer in plain English backed by verifiable proof.',
  },
  {
    code: '02',
    title: 'Rethink',
    desc: 'Align your content pillars, short-form scripts, and founder positioning around real buyer psychology instead of trend chasing.',
  },
  {
    code: '03',
    title: 'Rewire',
    desc: 'Connect every post, reel, and campaign to a clean 1-tap conversion path so attention turns into DMs, calls, and sales.',
  },
];

export default function FrameworkPage() {
  const [activeMode, setActiveMode] = useState(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const isSoundEnabled = () =>
    typeof window !== 'undefined' && window.localStorage.getItem('dc-sound') === '1';

  const startQuiz = (mode) => {
    playUiTone('boot', isSoundEnabled());
    setActiveMode(mode);
    setStep(0);
    setAnswers([]);
  };

  const closeQuiz = () => {
    playUiTone('click', isSoundEnabled());
    setActiveMode(null);
    setStep(0);
    setAnswers([]);
  };

  const selectOption = (points) => {
    const nextAnswers = [...answers.slice(0, step), points];
    const nextStep = step + 1;
    setAnswers(nextAnswers);
    setStep(nextStep);

    if (activeMode && nextStep >= activeMode.questions.length) {
      playUiTone('ping', isSoundEnabled());
    } else {
      playUiTone('click', isSoundEnabled());
    }
  };

  const goBackStep = () => {
    if (step <= 0) return;
    playUiTone('click', isSoundEnabled());
    setStep((prev) => prev - 1);
  };

  const totalScore = answers.reduce((sum, n) => sum + n, 0);
  const maxScore = activeMode ? activeMode.questions.length * 20 : 100;
  const isComplete = Boolean(activeMode && step >= activeMode.questions.length);

  const matchedBand = isComplete
    ? activeMode.bands.find((b) => totalScore >= b.min) || activeMode.bands[activeMode.bands.length - 1]
    : null;

  // Keyboard shortcuts inside modal: Escape closes, A-D or 1-4 selects option
  useEffect(() => {
    if (!activeMode) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeQuiz();
        return;
      }
      if (isComplete) return;
      const currentQ = activeMode.questions[step];
      if (!currentQ) return;
      const key = e.key.toLowerCase();
      const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        const idx = map[key];
        if (currentQ.options[idx]) {
          selectOption(currentQ.options[idx].points);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMode, step, isComplete, answers]);

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '56px' }}>
      {/* Header */}
      <header style={{ display: 'grid', gap: '14px', maxWidth: '70ch' }}>
        <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
          04 // INTERACTIVE COMMAND FRAMEWORK
        </span>
        <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(30px, 4.5vw, 46px)', lineHeight: 1.08 }}>
          Rebuild, Rethink & Rewire
        </h1>
        <p style={{ fontSize: '16px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>
          Select a diagnostic track below to launch a 5-question interactive popup checkup. You get an instant score, 3 concrete fixes, and a 1-tap WhatsApp handoff.
        </p>
      </header>

      {/* 4 Interactive Audit Mode Cards */}
      <section aria-label="Audit Modes" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
        {MODE_LIST.map((mode, idx) => (
          <article
            key={mode.id}
            style={{
              padding: '24px',
              background: 'var(--dc-surface)',
              border: '1px solid var(--dc-border)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div style={{ display: 'grid', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Terminal size={14} /> {mode.command}
                </span>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
                  0{idx + 1} · 5 Qs
                </span>
              </div>
              <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px', lineHeight: 1.25 }}>
                {mode.title}
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.6 }}>
                {mode.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => startQuiz(mode)}
              style={{
                padding: '12px 16px',
                background: 'var(--dc-accent)',
                color: 'var(--dc-accent-ink)',
                fontFamily: 'var(--dc-font-mono)',
                fontSize: '13px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span>Launch Popup Audit</span>
              <ArrowRight size={15} />
            </button>
          </article>
        ))}
      </section>

      {/* 3-Step Methodology Overview */}
      <section style={{ display: 'grid', gap: '20px' }}>
        <div>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>THE OPERATING SYSTEM</span>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', marginTop: '4px' }}>
            How Every Engagement Runs
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {FRAMEWORK_STEPS.map((item) => (
            <article
              key={item.code}
              style={{
                padding: '22px',
                background: 'var(--dc-surface)',
                border: '1px solid var(--dc-border)',
                display: 'grid',
                gap: '10px',
              }}
            >
              <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>STEP {item.code}</span>
              <h3 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px' }}>{item.title}</h3>
              <p style={{ fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.6 }}>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Direct Handoff Strip */}
      <section
        style={{
          padding: '26px 28px',
          background: 'var(--dc-surface-2)',
          border: '1px solid var(--dc-border-strong)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'grid', gap: '6px' }}>
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={14} /> 48-HOUR MANUAL CHECKUP
          </span>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px' }}>
            Prefer a direct human teardown of your channel or ads?
          </h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <a
            href={INSTANT_DM.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '10px 16px',
              background: 'var(--dc-accent)',
              color: 'var(--dc-accent-ink)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <MessageCircle size={14} /> WhatsApp DM
          </a>
          <a
            href={INSTANT_DM.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '10px 16px',
              border: '1px solid var(--dc-border)',
              color: 'var(--dc-text)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Instagram size={14} /> Instagram DM
          </a>
          <Link href="/work" style={{ padding: '10px 14px', border: '1px solid var(--dc-border)', color: 'var(--dc-muted)', fontFamily: 'var(--dc-font-mono)', fontSize: '12px' }}>
            See Proof →
          </Link>
        </div>
      </section>

      {/* Game-Like 1-Question-at-a-Time Popup Modal */}
      {activeMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMode.title}
          onClick={closeQuiz}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 70,
            background: 'rgba(0, 0, 0, 0.84)',
            display: 'grid',
            placeItems: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(640px, 100%)',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--dc-drawer-bg)',
              border: '1px solid var(--dc-border-strong)',
              padding: '28px',
              display: 'grid',
              gap: '20px',
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>
                {activeMode.command} {isComplete ? '// DIAGNOSIS COMPLETE' : `// Q${step + 1} OF ${activeMode.questions.length}`}
              </span>
              <button
                type="button"
                onClick={closeQuiz}
                aria-label="Close audit modal"
                style={{ padding: '6px', border: '1px solid var(--dc-border)' }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Live Progress Bar */}
            <div style={{ height: '4px', width: '100%', background: 'var(--dc-surface-2)' }}>
              <div
                style={{
                  height: '100%',
                  width: `${Math.min(100, Math.round((step / activeMode.questions.length) * 100))}%`,
                  background: 'var(--dc-accent)',
                  transition: 'width 0.22s ease',
                }}
              />
            </div>

            {!isComplete ? (
              <div style={{ display: 'grid', gap: '18px' }}>
                <h3 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '21px', lineHeight: 1.32 }}>
                  {activeMode.questions[step].prompt}
                </h3>

                <div style={{ display: 'grid', gap: '10px' }}>
                  {activeMode.questions[step].options.map((opt, idx) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => selectOption(opt.points)}
                      style={{
                        textAlign: 'left',
                        padding: '14px 16px',
                        background: 'var(--dc-surface)',
                        border: '1px solid var(--dc-border)',
                        color: 'var(--dc-text)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '15px',
                        lineHeight: 1.45,
                      }}
                    >
                      <span
                        className="mono"
                        style={{
                          color: 'var(--dc-accent)',
                          fontSize: '12px',
                          border: '1px solid var(--dc-border)',
                          padding: '2px 6px',
                          flexShrink: 0,
                        }}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '4px' }}>
                  <button
                    type="button"
                    onClick={goBackStep}
                    disabled={step === 0}
                    className="mono"
                    style={{
                      fontSize: '12px',
                      color: step === 0 ? 'var(--dc-border)' : 'var(--dc-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: step === 0 ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <ArrowLeft size={14} /> Previous
                  </button>
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
                    PRESS A-D OR 1-4 TO ANSWER
                  </span>
                </div>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>VERDICT</span>
                    <h3 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', color: 'var(--dc-accent)' }}>
                      {matchedBand.label}
                    </h3>
                  </div>
                  <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '34px' }}>
                    {totalScore} / {maxScore}
                  </strong>
                </div>

                <div style={{ padding: '16px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '10px' }}>
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>TOP 3 FIXES TO EXECUTE NEXT</span>
                  {matchedBand.fixes.map((fix) => (
                    <div key={fix} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '14px', lineHeight: 1.5 }}>
                      <CheckCircle2 size={15} color="var(--dc-accent)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{fix}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => startQuiz(activeMode)}
                    style={{
                      padding: '10px 14px',
                      border: '1px solid var(--dc-border)',
                      fontFamily: 'var(--dc-font-mono)',
                      fontSize: '12px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <RotateCcw size={14} /> Retake Audit
                  </button>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    <a
                      href={buildAuditWhatsAppUrl({
                        modeTitle: activeMode.title,
                        score: totalScore,
                        maxScore,
                        band: matchedBand.label,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: '10px 16px',
                        background: 'var(--dc-accent)',
                        color: 'var(--dc-accent-ink)',
                        fontFamily: 'var(--dc-font-mono)',
                        fontSize: '12px',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <MessageCircle size={14} /> Send Score on WhatsApp
                    </a>
                    <a
                      href={INSTANT_DM.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: '10px 14px',
                        border: '1px solid var(--dc-border)',
                        color: 'var(--dc-text)',
                        fontFamily: 'var(--dc-font-mono)',
                        fontSize: '12px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Instagram size={14} /> IG DM
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
