export default function SettingsPage({
  t,
  theme,
  soundOn,
  onSelectTheme,
  onToggleSound,
  onReplayLoader,
}) {
  const themeChoices = [
    { id: 'crimson', label: t.menu.themeCrimson || 'White on Red' },
    { id: 'dark', label: t.menu.themeDark || 'Matrix Dark' },
    { id: 'light', label: t.menu.themeLight || 'Clean Light' },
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
              <h2 className="card-h2">{t.settings.statusHead}</h2>
              <p className="muted card-sub">{t.settings.statusNote}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
