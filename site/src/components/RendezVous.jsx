import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config, { lienWhatsApp } from '../config.js'
import { Monogramme } from './Nav.jsx'
import { Fleche, IconeMessage, Reveal, SurTitre, TitreMixte } from './ui.jsx'

const JOURS_COURTS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']

// Les 8 prochains jours d'ouverture (le lundi est fermé)
function prochainsJours(n = 8) {
  const res = []
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  while (res.length < n) {
    if (!config.horaires.jours[d.getDay()].ferme) {
      res.push({
        cle: d.toISOString().slice(0, 10),
        court: JOURS_COURTS[d.getDay()],
        num: d.getDate(),
        long: d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
      })
    }
    d.setDate(d.getDate() + 1)
  }
  return res
}

export default function RendezVous() {
  const { rendezVous: r, prestations } = config
  const jours = useMemo(() => prochainsJours(), [])
  const [f, setF] = useState({
    prestation: prestations.categories[0].liste[0].nom,
    jour: jours[1]?.cle ?? jours[0].cle,
    heure: r.creneaux[3],
    nom: '',
    note: '',
  })
  const maj = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }))

  useEffect(() => {
    const ecoute = (e) => setF((v) => ({ ...v, prestation: e.detail }))
    window.addEventListener('choisir-prestation', ecoute)
    return () => window.removeEventListener('choisir-prestation', ecoute)
  }, [])

  const jourLong = jours.find((j) => j.cle === f.jour)?.long
  const message = r.gabarit({ ...f, jour: jourLong })

  const envoyer = (e) => {
    e.preventDefault()
    window.open(lienWhatsApp(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="rendez-vous" className="relative scroll-mt-16 overflow-hidden bg-bordeaux py-20 sm:py-28">
      <div className="conteneur">
        <div className="max-w-[760px]">
          <Reveal>
            <SurTitre className="text-or">{r.surtitre}</SurTitre>
          </Reveal>
          <TitreMixte lignes={r.titre} className="mt-5 text-[clamp(40px,6.4vw,84px)] text-ivoire" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.65] text-ivoire/85">{r.intro}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal delay={0.1} className="min-w-0">
            <form onSubmit={envoyer} className="grid gap-8" noValidate>
              <label className="block">
                <span className="t-label mb-3 block text-[11px] text-or">1 · Prestation</span>
                <select className="champ appearance-none" value={f.prestation} onChange={maj('prestation')}>
                  {prestations.categories.map((c) => (
                    <optgroup key={c.id} label={c.label}>
                      {c.liste.map((s) => (
                        <option key={s.nom}>{s.nom}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>

              <fieldset className="min-w-0">
                <legend className="t-label mb-3 block text-[11px] text-or">2 · Jour</legend>
                <div className="sans-barre -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
                  {jours.map((j) => (
                    <button
                      key={j.cle}
                      type="button"
                      aria-pressed={f.jour === j.cle}
                      aria-label={j.long}
                      onClick={() => setF((v) => ({ ...v, jour: j.cle }))}
                      className="puce flex h-[72px] w-[62px] shrink-0 flex-col items-center justify-center gap-1 text-ivoire"
                      style={{ borderRadius: 999 }}
                    >
                      <span className="t-label text-[10px] opacity-80">{j.court}</span>
                      <span className="font-serif text-[22px] leading-none">{j.num}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="min-w-0">
                <legend className="t-label mb-3 block text-[11px] text-or">3 · Heure</legend>
                <div className="grid grid-cols-4 gap-2">
                  {r.creneaux.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={f.heure === c}
                      onClick={() => setF((v) => ({ ...v, heure: c }))}
                      className="puce py-3 font-mono text-[14px] text-ivoire"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="t-label mb-3 block text-[11px] text-ivoire/75">Votre prénom</span>
                  <input className="champ" value={f.nom} onChange={maj('nom')} placeholder="Ex. Aïcha" autoComplete="off" />
                </label>
                <label>
                  <span className="t-label mb-3 block text-[11px] text-ivoire/75">Précision (facultatif)</span>
                  <input className="champ" value={f.note} onChange={maj('note')} placeholder="Longueur, couleur, idée…" autoComplete="off" />
                </label>
              </div>

              <button type="submit" className="btn-or w-full py-[18px] text-[16px]">
                <IconeMessage /> {r.bouton} <Fleche />
              </button>
            </form>
          </Reveal>

          {/* Aperçu du message en direct */}
          <Reveal delay={0.2} className="min-w-0">
            <div className="lg:sticky lg:top-24">
              <p className="t-label mb-3 text-[11px] text-ivoire/70">{r.apercu}</p>
              <div className="overflow-hidden rounded-[26px] border border-or/25 bg-nuit">
                <div className="flex items-center gap-3 border-b border-ivoire/10 px-5 py-4">
                  <Monogramme taille={42} />
                  <div className="min-w-0">
                    <p className="font-semibold text-ivoire">{config.marque.nom}</p>
                    <p className="flex items-center gap-2 text-[13px] text-ivoire/70">
                      <span className="h-2 w-2 rounded-full bg-or" aria-hidden="true" />
                      Répond en moins d’une heure
                    </p>
                  </div>
                </div>
                <div className="min-h-[250px] space-y-3 px-5 py-6">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={message}
                      initial={{ opacity: 0.4, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="ml-auto w-fit max-w-[92%] whitespace-pre-line rounded-[18px] rounded-br-[4px] bg-ivoire px-4 py-3 text-[15px] leading-[1.55] text-nuit"
                    >
                      {message}
                    </motion.div>
                  </AnimatePresence>
                  <p className="t-label text-right text-[10px] text-ivoire/50">Envoyé depuis le site</p>
                </div>
              </div>
              <p className="mt-5 text-[15px] text-ivoire/75">
                Ou appelez-nous : <span className="font-semibold text-ivoire">{config.contact.telephone}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
