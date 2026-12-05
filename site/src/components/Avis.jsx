import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../config.js'
import { Etoile, Reveal, SurTitre, ease } from './ui.jsx'

const DUREE = 7000

export default function Avis() {
  const { avis } = config
  const [i, setI] = useState(0)
  const [pause, setPause] = useState(false)
  const n = avis.liste.length
  const aller = (d) => setI((v) => (v + d + n) % n)

  useEffect(() => {
    if (pause) return
    const t = setTimeout(() => aller(1), DUREE)
    return () => clearTimeout(t)
  }, [i, pause])

  const a = avis.liste[i]

  return (
    <section
      id="avis"
      className="clair relative scroll-mt-16 overflow-hidden bg-ivoire py-20 text-nuit sm:py-28"
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[-4%] select-none font-serif text-[clamp(260px,40vw,520px)] italic leading-none text-beige"
      >
        “
      </span>

      <div className="conteneur relative grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <Reveal>
          <SurTitre className="text-bordeaux">{avis.surtitre}</SurTitre>
          <div className="mt-6 flex gap-1 text-or">
            {Array.from({ length: 5 }).map((_, k) => (
              <Etoile key={k} size={22} />
            ))}
          </div>
          <p className="mt-3 text-[16px] text-nuit/75">{avis.note}</p>
        </Reveal>

        <div>
          <div className="relative min-h-[300px] sm:min-h-[260px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease }}
              >
                <blockquote className="font-serif text-[clamp(27px,3.6vw,46px)] italic leading-[1.22] text-nuit">
                  « {a.texte} »
                </blockquote>
                <figcaption className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="text-[17px] font-semibold text-bordeaux">{a.nom}</span>
                  <span className="t-label text-[11px] text-nuit/60">{a.prestation}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <div className="t-label flex items-center gap-3 text-[12px]">
              <button type="button" onClick={() => aller(-1)} className="py-2 text-nuit hover:text-bordeaux" aria-label="Avis précédent">
                Préc.
              </button>
              <span className="text-nuit/40" aria-hidden="true">|</span>
              <button type="button" onClick={() => aller(1)} className="py-2 text-nuit hover:text-bordeaux" aria-label="Avis suivant">
                Suiv.
              </button>
            </div>
            <div className="relative h-px flex-1 bg-nuit/15">
              <motion.span
                key={`${i}-${pause}`}
                className="absolute inset-y-0 left-0 block w-full origin-left bg-bordeaux"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: pause ? 0 : 1 }}
                transition={{ duration: pause ? 0 : DUREE / 1000, ease: 'linear' }}
              />
            </div>
            <span className="t-label text-[12px] text-nuit/70">
              0{i + 1} / 0{n}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
