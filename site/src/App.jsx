import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Bandeau from './components/Bandeau.jsx'
import Maison from './components/Maison.jsx'
import Prestations from './components/Prestations.jsx'
import Rituel from './components/Rituel.jsx'
import Galerie from './components/Galerie.jsx'
import Avis from './components/Avis.jsx'
import RendezVous from './components/RendezVous.jsx'
import Infos from './components/Infos.jsx'
import Footer from './components/Footer.jsx'
import Flottants from './components/Flottants.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Bandeau />
        <Prestations />
        <Maison />
        <Rituel />
        <Galerie />
        <Avis />
        <RendezVous />
        <Infos />
      </main>
      <Footer />
      <Flottants />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
