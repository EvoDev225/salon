import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import config from '../config.js'
import Compteur from './Compteur.jsx'
import { Reveal, SurTitre, TitreMixte } from './ui.jsx'

function CachetTournant() {
  // Texte court : il doit tenir exactement sur un tour (circonférence r=46 ≈ 289)
  const quartier = config.marque.ville.split(',')[0]
  const texte = `${config.marque.nom} · ${quartier} · depuis 2014 · `
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <defs>
        <path id="cercle-cachet" d="M14 60a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
      </defs>
      <circle cx="60" cy="60" r="59" fill="var(--c-bordeaux)" />
      <circle cx="60" cy="60" r="36" fill="none" stroke="var(--c-or)" strokeOpacity=".45" strokeWidth=".6" />
      {/* Rotation autour du centre du cercle (60,60), pas du bloc de texte */}
      <g
        className="animate-[spin_22s_linear_infinite] motion-reduce:animate-none"
        style={{ transformBox: 'view-box', transformOrigin: '60px 60px' }}
      >
        <text fill="var(--c-or)" fontSize="8.4" fontFamily="DM Mono, monospace">
          <textPath href="#cercle-cachet" textLength="286" lengthAdjust="spacing">
            {texte.toUpperCase()}
          </textPath>
        </text>
      </g>
      <text x="60" y="69" textAnchor="middle" fill="var(--c-ivoire)" fontFamily="Bodoni Moda, serif" fontStyle="italic" fontSize="26">
        {config.marque.monogramme}
      </text>
    </svg>
  )
}

export default function Maison() {
  const { maison } = config
  const ref = useRef(null)
  const reduit = useReducedMotion()
  // Parallaxe seulement sur grand écran : sur mobile, elle remontait les photos et laissait un vide dessous
  const [large, setLarge] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1024)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const maj = () => setLarge(mq.matches)
    maj()
    mq.addEventListener('change', maj)
    return () => mq.removeEventListener('change', maj)
  }, [])
  const parallaxe = large && !reduit
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yGrande = useTransform(scrollYProgress, [0, 1], parallaxe ? [60, -60] : [0, 0])
  const yPetite = useTransform(scrollYProgress, [0, 1], parallaxe ? [120, -100] : [0, 0])

  return (
    <section id="maison" ref={ref} className="clair scroll-mt-16 bg-ivoire py-20 text-nuit sm:py-28">
      <div className="conteneur grid items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <SurTitre className="text-bordeaux">{maison.surtitre}</SurTitre>
          </Reveal>
          <TitreMixte lignes={maison.titre} serifClass="text-bordeaux" className="mt-5 text-[clamp(40px,6vw,76px)]" />
          {maison.texte.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.7] text-nuit/80">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <p className="mt-6 font-serif text-[22px] italic text-bordeaux">— {maison.signature}</p>
          </Reveal>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-nuit/15 pt-8">
            {maison.compteurs.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <dt className="font-serif text-[clamp(38px,4.6vw,56px)] leading-none text-bordeaux">
                  <Compteur valeur={c.valeur} decimales={c.decimales} suffixe={c.suffixe} />
                </dt>
                <dd className="t-label mt-3 text-[11px] leading-[1.5] text-nuit/70">{c.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] pb-16 lg:pb-0">
          <motion.div style={{ y: yGrande }} className="relative ml-auto w-[82%]">
            <Reveal y={50}>
              <div className="arche overflow-hidden">
                <img
                  src={maison.imagePrincipale}
                  alt={maison.imagePrincipaleAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
          </motion.div>
          <motion.div
            style={{ y: yPetite }}
            className="absolute bottom-0 left-0 w-[52%] overflow-hidden rounded-[18px] border-[6px] border-ivoire shadow-[0_30px_60px_-30px_rgb(28_13_16/0.6)] lg:bottom-[-30px]"
          >
            <img
              src={maison.imageSecondaire}
              alt={maison.imageSecondaireAlt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </motion.div>
          <div className="absolute right-[-6px] top-[-34px] h-[104px] w-[104px] sm:h-[120px] sm:w-[120px]">
            <CachetTournant />
          </div>
        </div>
      </div>
    </section>
  )
}
