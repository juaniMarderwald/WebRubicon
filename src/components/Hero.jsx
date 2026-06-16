export function Hero({ content }) {
  return (
    <section id="inicio" className="hero-section section-padding">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{content.slogan}</p>
          <h1>{content.heroTitle}</h1>
          <p className="hero-text">{content.heroText}</p>

          <div className="hero-actions">
            <a className="button button-primary" href={content.primaryCta.href}>
              {content.primaryCta.label}
            </a>
            <a className="button button-secondary" href={content.secondaryCta.href}>
              {content.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="hero-card" aria-label="Resumen institucional">
          <img
            src="/images/Rubicon Cartel.jpg"
            alt="Personas participando en una actividad institucional"
          />
          {/* <div className="stats-grid">
            {content.stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div> */}
        </div>
      </div>
    </section>
  );
}
