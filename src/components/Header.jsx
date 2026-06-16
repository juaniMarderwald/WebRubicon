export function Header({ institutionName }) {
  const navItems = [
    { label: "Inicio", href: "#inicio" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Galería", href: "#galeria" },
    { label: "Enlaces", href: "#enlaces" },
    { label: "Contacto", href: "#contacto" }
  ];

  return (
    <header className="site-header">
      <div className="container header-layout">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          {/* <span className="brand-mark" aria-hidden="true">NE</span> */}
          <span>{institutionName}</span>
        </a>

        <nav className="main-nav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
