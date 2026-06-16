import { SectionTitle } from "./SectionTitle.jsx";

export function LinksGrid({ links }) {
  return (
    <section id="enlaces" className="section-padding">
      <div className="container">
        <SectionTitle
          eyebrow="Accesos rápidos"
          title="Enlaces útiles"
          text="Agregá acá formularios, redes, documentos, calendario o sistemas externos."
        />

        <div className="links-grid">
          {links.map((link) => (
            <a
              key={link.label}
              className="link-card"
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              <span>{link.label}</span>
              <p>{link.description}</p>
              <strong>Ir al enlace →</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
