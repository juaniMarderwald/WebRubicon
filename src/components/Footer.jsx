export function Footer({ institutionName, contact }) {
  return (
    <footer id="contacto" className="site-footer">
      <div className="container footer-grid">
        <div>
          <h2>{institutionName}</h2>
          <p>
            Gracias por visitar nuestro sitio. Estamos disponibles para recibir
            consultas, propuestas y nuevas vinculaciones institucionales.
          </p>
        </div>

        <address className="contact-list">
          <span>{contact.address}</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>{contact.phone}</a>
        </address>

        <div className="social-links" aria-label="Redes sociales">
          <a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={contact.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={contact.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <small>© {new Date().getFullYear()} {institutionName}. Todos los derechos reservados.</small>
      </div>
    </footer>
  );
}
