import { About } from "./components/About.jsx";
import { Footer } from "./components/Footer.jsx";
import { Gallery } from "./components/Gallery.jsx";
import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { LinksGrid } from "./components/LinksGrid.jsx";
import { siteContent } from "./data/siteContent.js";

function App() {
  return (
    <>
      <Header institutionName={siteContent.institutionName} />
      <main>
        <Hero content={siteContent} />
        <About about={siteContent.about} services={siteContent.services} />
        <Gallery images={siteContent.gallery} />
        <LinksGrid links={siteContent.links} />
      </main>
      <Footer
        institutionName={siteContent.institutionName}
        contact={siteContent.contact}
      />
    </>
  );
}

export default App;
