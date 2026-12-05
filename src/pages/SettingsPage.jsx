import { LANGUAGES } from '../data/i18n.js';

export default function SettingsPage({
  t,
  lang,
  theme,
  soundOn,
  onSelectLang,
  onToggleSound,
  onReplayLoader,
}) {
  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.settings.eyebrow}</span>
        <h1>{t.settings.title}</h1>
        <p>{t.settings.subtitle}</p>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="g2">
            <div className="surface-panel card">
              <span className="tag">01</span>
              <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 20 }}>{t.settings.langHead}</h2>
              <p className="muted" style={{ fontSize: 14.5 }}>{t.settings.langDesc}</p>
              <div className="filter-row" style={{ marginTop: 8 }}>
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    className={`filter-btn${lang === l.code ? ' on' : ''}`}
                    onClick={() => onSelectLang(l.code)}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="surface-panel card">
              <span className="tag">02</span>
              <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 20 }}>{t.settings.audioHead}</h2>
              <p className="muted" style={{ fontSize: 14.5 }}>{t.settings.audioDesc}</p>
              <div className="filter-row" style={{ marginTop: 8 }}>
                <button
                  type="button"
                  className={`filter-btn${soundOn ? ' on' : ''}`}
                  onClick={onToggleSound}
                >
                  {soundOn ? t.menu.soundOn : t.menu.soundOff}
                </button>
              </div>
            </div>

            <div className="surface-panel card">
              <span className="tag">03</span>
              <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 20 }}>{t.settings.replayHead}</h2>
              <div className="btn-row" style={{ marginTop: 8 }}>
                <button type="button" className="ctrl-btn on" onClick={onReplayLoader}>
                  {t.settings.replayLoaderBtn}
                </button>
              </div>
            </div>

            <div className="surface-panel card">
              <span className="tag">04</span>
              <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 20 }}>{t.settings.themeHead}</h2>
              <p className="muted" style={{ fontSize: 14.5 }}>{t.settings.themeDesc}</p>
              <div className="btn-row" style={{ marginTop: 8 }}>
                <span className="tag" style={{ borderColor: 'var(--dc-emerald)', color: 'var(--dc-emerald)' }}>
                  {theme === 'light' ? t.menu.themeLight : t.menu.themeDark}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
