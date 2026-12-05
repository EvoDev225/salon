import config, { lienWhatsApp } from '../config.js'
import Facade from './Facade.jsx'
import { Losange, Reveal, SurTitre, TitreMixte } from './ui.jsx'

const minutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function estOuvert(jours, d = new Date()) {
  const j = jours[d.getDay()]
  if (j.ferme) return false
  const t = d.getHours() * 60 + d.getMinutes()
  return t >= minutes(j.ouverture) && t < minutes(j.fermeture)
}

const heure = (h) => h.replace(':', ' h ').replace(' h 00', ' h')

export default function Infos() {
  const { infos, horaires, contact } = config
  const ouvert = estOuvert(horaires.jours)
  const aujourdhui = new Date().getDay()
  const ordre = [1, 2, 3, 4, 5, 6, 0]

  return (
    <section id="infos" className="clair scroll-mt-16 bg-beige py-20 text-nuit sm:py-28">
      <div className="conteneur grid gap-14 lg:grid-cols-[1fr_1fr_0.8fr] lg:gap-12">
        <div>
          <Reveal>
            <SurTitre className="text-bordeaux">{infos.surtitre}</SurTitre>
          </Reveal>
          <TitreMixte lignes={infos.titre} serifClass="text-bordeaux" className="mt-5 text-[clamp(38px,5vw,64px)]" />
          <Reveal delay={0.1}>
            <address className="mt-8 not-italic">
              <p className="text-[20px] font-semibold">{contact.adresse}</p>
              <p className="text-[17px] text-nuit/80">{contact.ville}</p>
              <p className="mt-2 text-[15px] text-nuit/70">{contact.repere}</p>
              <p className="mt-6 text-[17px]">
                <span className="t-label mr-3 text-[11px] text-bordeaux">Tél.</span>
                {contact.telephone}
              </p>
              <p className="mt-1 text-[17px]">
                <span className="t-label mr-3 text-[11px] text-bordeaux">Mail</span>
                {contact.email}
              </p>
            </address>
            <ul className="mt-8 flex flex-wrap gap-2">
              {infos.acces.map((a) => (
                <li key={a} className="rounded-full border border-nuit/20 px-3.5 py-1.5 text-[14px] text-nuit/80">
                  {a}
                </li>
              ))}
            </ul>
            <a
              href={lienWhatsApp(`Bonjour ${config.marque.nom}, pouvez-vous m’envoyer l’itinéraire du salon ?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="lien-souligne mt-8 text-bordeaux"
            >
              Recevoir l’itinéraire sur WhatsApp
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="flex items-center justify-between border-b border-nuit/15 pb-4">
            <h3 className="t-label text-[12px] text-bordeaux">Horaires</h3>
            <span
              className={`t-label inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10.5px] ${
                ouvert ? 'bg-bordeaux text-ivoire' : 'border border-nuit/25 text-nuit/70'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${ouvert ? 'bg-or' : 'bg-nuit/40'}`} aria-hidden="true" />
              {ouvert ? 'Ouvert maintenant' : 'Fermé pour le moment'}
            </span>
          </div>
          <ul>
            {ordre.map((k) => {
              const j = horaires.jours[k]
              const auj = k === aujourdhui
              return (
                <li
                  key={j.nom}
                  className={`flex items-center justify-between border-b border-nuit/10 py-3.5 text-[16.5px] ${
                    auj ? 'font-semibold text-bordeaux' : 'text-nuit/85'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {auj && <Losange size={7} />}
                    {j.nom}
                  </span>
                  <span className="font-mono text-[14.5px]">
                    {j.ferme ? 'Fermé' : `${heure(j.ouverture)} – ${heure(j.fermeture)}`}
                  </span>
                </li>
              )
            })}
          </ul>
          <p className="mt-4 text-[14px] text-nuit/65">Le dimanche, uniquement sur rendez-vous.</p>
        </Reveal>

        <div className="mx-auto w-full max-w-[300px] lg:max-w-none">
          <Facade mode="trait" couleur="var(--c-bordeaux)" />
          <p className="t-label mt-4 text-center text-[10.5px] text-nuit/60">Le salon · Riviera 2</p>
        </div>
      </div>
    </section>
  )
}
