import { SectionTitle } from "./SectionTitle.jsx";

export function About({ about, services }) {
  return (
    <section id="nosotros" className="section-padding">
      <div className="container two-columns">
        <div>
          <SectionTitle eyebrow={about.eyebrow} title={about.title} />
          <div className="text-stack">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <article key={service.title} className="info-card">
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
