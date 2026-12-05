export default function DualLanding({ t, lang, onSelectLang, onPickDoor, onSkipToMenu }) {
  return (
    <div className="doors-screen" role="region" aria-label={t.doors.heading}>
      <div className="doors-topbar container">
        <span className="mono doors-eyebrow">{t.doors.eyebrow}</span>
        <button
          type="button"
          className="ctrl-btn"
          onClick={() => onSelectLang(lang === 'en' ? 'ur' : 'en')}
        >
          {lang === 'en' ? 'اردو (Urdu)' : 'English'}
        </button>
      </div>

      <div className="doors-body container">
        <div className="doors-intro">
          <h1>{t.doors.heading}</h1>
          <p>{t.doors.subtitle}</p>
        </div>

        <div className="doors-grid">
          <button
            type="button"
            className="door-card door-light"
            onClick={() => onPickDoor('light')}
          >
            <div className="door-top">
              <span className="mono door-tag">{t.doors.lightTag}</span>
              <span className="door-swatch light" aria-hidden="true" />
            </div>
            <div className="door-mid">
              <h2>{t.doors.lightTitle}</h2>
              <p>{t.doors.lightDesc}</p>
            </div>
            <span className="mono door-cta">{t.doors.lightCta}</span>
          </button>

          <button
            type="button"
            className="door-card door-matrix"
            onClick={() => onPickDoor('dark')}
          >
            <div className="door-top">
              <span className="mono door-tag">{t.doors.matrixTag}</span>
              <span className="door-swatch matrix" aria-hidden="true" />
            </div>
            <div className="door-mid">
              <h2>{t.doors.matrixTitle}</h2>
              <p>{t.doors.matrixDesc}</p>
            </div>
            <span className="mono door-cta">{t.doors.matrixCta}</span>
          </button>
        </div>

        <div className="doors-skip-wrap">
          <button type="button" className="ctrl-btn" onClick={onSkipToMenu}>
            {t.doors.skipToMenu}
          </button>
        </div>
      </div>
    </div>
  );
}
