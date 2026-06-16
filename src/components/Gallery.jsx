import { SectionTitle } from "./SectionTitle.jsx";

export function Gallery({ images }) {
  return (
    <section id="galeria" className="section-padding section-soft">
      <div className="container">
        <SectionTitle
          eyebrow="Galería"
          title="Momentos y espacios de nuestra institución"
          text="Reemplazá estas imágenes por fotos reales de la institución, actividades, equipo o instalaciones."
        />

        <div className="gallery-grid">
          {images.map((image) => (
            <figure key={image.src} className="gallery-item">
              <img src={image.src} alt={image.alt} loading="lazy" />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
