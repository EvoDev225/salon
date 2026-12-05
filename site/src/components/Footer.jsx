import config from '../config.js'
import { Monogramme } from './Nav.jsx'

export default function Footer() {
  const { marque, contact, navigation, footer } = config
  return (
    <footer className="bg-nuit pb-24 pt-20 lg:pb-20">
      <div className="conteneur">
        <div className="grid gap-12 border-b border-or/20 pb-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Monogramme taille={54} />
            <p className="mt-6 max-w-[30ch] font-serif text-[26px] italic leading-[1.3] text-ivoire">{footer.phrase}</p>
          </div>
          <nav aria-label="Liens du pied de page">
            <p className="t-label text-[11px] text-or">Le site</p>
            <ul className="mt-4 space-y-2.5">
              {[...navigation, { label: 'Rendez-vous', ancre: '#rendez-vous' }].map((l) => (
                <li key={l.ancre}>
                  <a href={l.ancre} className="text-[16px] text-ivoire/80 transition-colors hover:text-or">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="t-label text-[11px] text-or">Contact</p>
            <ul className="mt-4 space-y-2.5 text-[16px] text-ivoire/80">
              <li>{contact.adresse}</li>
              <li>{contact.ville}</li>
              <li>{contact.telephone}</li>
              <li>{contact.email}</li>
              <li>{contact.reseaux}</li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-10 select-none whitespace-nowrap text-center font-serif text-[clamp(56px,13.5vw,196px)] italic leading-none text-or/90"
        >
          {marque.nom}
        </p>

        <div className="t-label mt-10 flex flex-col items-center justify-between gap-3 text-[10.5px] text-ivoire/55 sm:flex-row">
          <span>© 2026 {marque.nom}</span>
          <span className="text-or">{footer.mentions}</span>
        </div>
      </div>
    </footer>
  )
}
