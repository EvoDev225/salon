import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import config from '../config.js'
import { Reveal, SurTitre, TitreMixte } from './ui.jsx'

function useColonnes() {
  const [n, setN] = useState(() => (typeof window !== 'undefined' && window.innerWidth >= 1024 ? 3 : 2))
  useEffect(() => {
    const maj = () => setN(window.innerWidth >= 1024 ? 3 : 2)
    window.addEventListener('resize', maj)
    return () => window.removeEventListener('resize', maj)
  }, [])
  return n
}

function Vignette({ img, i }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (i % 3) * 0.08 }}
      className={`group relative overflow-hidden bg-bordeaux ${img.forme === 'arche' ? 'arche' : 'rounded-[14px]'}`}
    >
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        className={`w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06] ${
          img.forme === 'arche' ? 'aspect-[3/4]' : i % 2 ? 'aspect-[4/5]' : 'aspect-square'
        }`}
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-nuit/80 to-transparent px-4 pb-3 pt-10 lg:translate-y-full lg:transition-transform lg:duration-500 lg:group-hover:translate-y-0">
        <span className="t-label text-[10.5px] text-ivoire">{img.legende}</span>
        <span className="t-label text-[10.5px] text-or">0{i + 1}</span>
      </figcaption>
    </motion.figure>
  )
}

export default function Galerie() {
  const { galerie } = config
  const ref = useRef(null)
  const cols = useColonnes()
  const reduit = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const amp = reduit ? 0 : cols === 3 ? 1 : 0.5
  const y0 = useTransform(scrollYProgress, [0, 1], [0, -60 * amp])
  const y1 = useTransform(scrollYProgress, [0, 1], [90 * amp, -110 * amp])
  const y2 = useTransform(scrollYProgress, [0, 1], [20 * amp, -50 * amp])
  const ys = [y0, y1, y2]

  const colonnes = Array.from({ length: cols }, (_, c) =>
    galerie.images.map((img, i) => ({ img, i })).filter(({ i }) => i % cols === c),
  )

  return (
    <section id="galerie" ref={ref} className="scroll-mt-16 overflow-hidden bg-nuit py-20 sm:py-28">
      <div className="conteneur">
        <div className="text-center">
          <Reveal>
            <SurTitre className="justify-center text-or">{galerie.surtitre}</SurTitre>
          </Reveal>
          <TitreMixte lignes={galerie.titre} className="mt-5 text-[clamp(40px,6.4vw,84px)] text-ivoire" />
        </div>

        <div className="mt-14 grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-7">
          {colonnes.map((col, c) => (
            <motion.div key={c} style={{ y: ys[c] }} className="flex flex-col gap-3 sm:gap-5 lg:gap-7">
              {col.map(({ img, i }) => (
                <Vignette key={img.src + i} img={img} i={i} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
