import { motion } from 'framer-motion'
import config from '../config.js'
import Facade from './Facade.jsx'
import { Fleche, Losange, ease } from './ui.jsx'

export default function Hero() {
  const { hero } = config

  return (
    <section id="top" className="relative overflow-hidden bg-bordeaux pt-[118px] pb-14 lg:pt-[108px] lg:pb-10">
      {/* Halo doré derrière la façade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[30%] h-[70vh] w-[70vh] -translate-x-1/2 rounded-full opacity-40 blur-3xl lg:left-[72%]"
        style={{ background: 'radial-gradient(circle, rgb(207 169 104 / 0.35), transparent 65%)' }}
      />

      <div className="conteneur relative grid items-center gap-10 lg:min-h-[calc(100svh-108px)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
        {/* Façade dessinée → photo */}
        <div className="order-first mx-auto w-[min(74vw,330px)] sm:w-[min(52vw,380px)] lg:order-last lg:w-[min(36vw,calc((100svh-170px)*0.77))]">
          <Facade mode="hero" image={hero.image} imageAlt={hero.imageAlt} />
        </div>

        <div className="relative text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.9, ease }}
            className="t-label flex items-center justify-center gap-3 text-or lg:justify-start"
          >
            <Losange /> {hero.surtitre}
          </motion.p>

          <h1 className="t-titre mt-5 text-[clamp(46px,7.4vw,110px)] text-ivoire">
            {hero.titre.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.1em] leading-[0.98]">
                <motion.span
                  className={`block ${l.italique ? 't-serif reflet' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 2.05 + i * 0.12, ease }}
                >
                  {l.texte}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.5, ease }}
            className="mx-auto mt-6 max-w-[46ch] text-[17px] leading-[1.6] text-ivoire/85 lg:mx-0 lg:text-[18px]"
          >
            {hero.sousTitre}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.7, ease }}
            className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a href="#rendez-vous" className="btn-or w-full sm:w-auto">
              {hero.ctaPrincipal} <Fleche />
            </a>
            <a href="#prestations" className="lien-souligne text-ivoire">
              {hero.ctaSecondaire}
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-or/20 pt-5 lg:justify-start"
          >
            {hero.infos.map((t, i) => (
              <li key={t} className="t-label flex items-center gap-5 text-[11.5px] text-ivoire/75">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-or" aria-hidden="true" />}
                {t}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
