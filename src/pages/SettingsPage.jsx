import { LANGUAGES } from '../data/i18n.js';

export default function SettingsPage({
  t,
  lang,
  theme,
  soundOn,
  onSelectLang,
  onSelectTheme,
  onToggleSound,
  onReplayLoader,
}) {
  const themeChoices = [
    { id: 'light', label: t.menu.themeLight || 'Light' },
    { id: 'dark', label: t.menu.themeDark || 'Dark' },
    { id: 'amoled', label: t.menu.themeAmoled || 'True AMOLED' },
  ];

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.settings.eyebrow}</span>
        <h1>{t.settings.title}</h1>
        <p>{t.settings.subtitle}</p>
      </div>

      <section className="section section-flush">
        <div className="container">
          <div className="g2">
            <div className="surface-panel card">
              <span className="tag">01</span>
              <h2 className="card-h2">{t.settings.langHead}</h2>
              <p className="muted card-sub">{t.settings.langDesc}</p>
              <div className="filter-row row-gap-sm">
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
              <h2 className="card-h2">{t.settings.audioHead}</h2>
              <p className="muted card-sub">{t.settings.audioDesc}</p>
              <div className="filter-row row-gap-sm">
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
              <h2 className="card-h2">{t.settings.replayHead}</h2>
              <div className="btn-row row-gap-sm">
                <button type="button" className="ctrl-btn on" onClick={onReplayLoader}>
                  {t.settings.replayLoaderBtn}
                </button>
              </div>
            </div>

            <div className="surface-panel card">
              <span className="tag">04</span>
              <h2 className="card-h2">{t.settings.themeHead}</h2>
              <p className="muted card-sub">{t.settings.themeDesc}</p>
              <div className="filter-row row-gap-sm">
                {themeChoices.map((tc) => (
                  <button
                    key={tc.id}
                    type="button"
                    className={`filter-btn${theme === tc.id ? ' on' : ''}`}
                    onClick={() => onSelectTheme(tc.id)}
                  >
                    {tc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
