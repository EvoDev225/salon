import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../config.js'
import { Fleche, Reveal, SurTitre, TitreMixte, choisirPrestation, ease } from './ui.jsx'

export default function Prestations() {
  const { prestations: p } = config
  const [actif, setActif] = useState(p.categories[0].id)
  const cat = p.categories.find((c) => c.id === actif)

  return (
    <section id="prestations" className="clair scroll-mt-16 bg-beige py-20 text-nuit sm:py-28">
      <div className="conteneur">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Reveal>
              <SurTitre className="text-bordeaux">{p.surtitre}</SurTitre>
            </Reveal>
            <TitreMixte lignes={p.titre} serifClass="text-bordeaux" className="mt-5 text-[clamp(40px,6.4vw,84px)]" />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[40ch] text-[17px] leading-[1.65] text-nuit/80">{p.intro}</p>
            <p className="t-label mt-4 inline-flex items-center gap-2 rounded-full border border-bordeaux/30 px-3 py-1.5 text-[11px] text-bordeaux">
              {p.mention}
            </p>
          </Reveal>
        </div>

        {/* Onglets */}
        <Reveal delay={0.1}>
          <div
            className="sans-barre -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0"
            role="tablist"
            aria-label="Catégories de prestations"
          >
            {p.categories.map((c) => {
              const on = c.id === actif
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="panneau-prestations"
                  onClick={() => setActif(c.id)}
                  className={`relative shrink-0 rounded-full border px-5 py-3 text-[15px] font-medium transition-colors ${
                    on ? 'border-bordeaux text-ivoire' : 'border-nuit/20 text-nuit/80 hover:border-bordeaux hover:text-bordeaux'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="onglet-actif"
                      className="absolute inset-0 rounded-full bg-bordeaux"
                      transition={{ duration: 0.5, ease }}
                    />
                  )}
                  <span className="relative">
                    <span className="sm:hidden">{c.court}</span>
                    <span className="hidden sm:inline">{c.label}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div id="panneau-prestations" role="tabpanel" className="mt-10 grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          {/* Image de la catégorie */}
          <div className="relative min-w-0">
            <div className="arche relative aspect-[4/3] overflow-hidden bg-nuit sm:aspect-[16/10] lg:sticky lg:top-24 lg:aspect-[4/5]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={cat.id}
                  src={cat.image}
                  alt={cat.imageAlt}
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-nuit/85 to-transparent p-6 pt-20">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={cat.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.45 }}
                    className="font-serif text-[22px] italic leading-[1.25] text-ivoire sm:text-[26px]"
                  >
                    {cat.accroche}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Liste des prestations */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={cat.id}
              initial="cache"
              animate="vu"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              variants={{ vu: { transition: { staggerChildren: 0.07 } } }}
              className="min-w-0 border-t border-nuit/15"
            >
              {cat.liste.map((s, i) => (
                <motion.li
                  key={s.nom}
                  variants={{ cache: { opacity: 0, y: 18 }, vu: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
                  className="group grid grid-cols-[auto_1fr] gap-x-5 border-b border-nuit/15 py-6 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                >
                  <span className="t-label pt-2 text-[11px] text-bordeaux sm:pt-0">0{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-[25px] leading-[1.15] text-nuit transition-colors group-hover:text-bordeaux sm:text-[30px]">
                      {s.nom}
                    </h3>
                    <p className="mt-1.5 text-[15.5px] leading-[1.55] text-nuit/75">{s.detail}</p>
                    <p className="t-label mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] text-nuit/60">
                      <span>Durée · {s.duree}</span>
                      <span className="text-bordeaux">Sur devis</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => choisirPrestation(s.nom)}
                    className="btn-pilule col-start-2 mt-4 justify-self-start border-bordeaux text-bordeaux hover:bg-bordeaux hover:text-ivoire sm:col-start-3 sm:mt-0"
                    aria-label={`Réserver : ${s.nom}`}
                  >
                    {p.cta} <Fleche size={12} />
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
