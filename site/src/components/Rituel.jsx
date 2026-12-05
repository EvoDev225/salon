import { motion } from 'framer-motion'
import config from '../config.js'
import { Reveal, SurTitre, TitreMixte, ease } from './ui.jsx'

const ICONES = {
  loupe: ['M10.5 4a6.5 6.5 0 1 1 0 13a6.5 6.5 0 0 1 0-13z', 'M15.3 15.3L21 21'],
  goutte: ['M12 3C12 3 5 10.5 5 14.5a7 7 0 0 0 14 0C19 10.5 12 3 12 3z', 'M8.8 15a3.2 3.2 0 0 0 3.2 3.2'],
  ciseaux: [
    'M8.5 7a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0z',
    'M8.5 17a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0z',
    'M8 8.5L20 18M8 15.5L20 6',
  ],
  etoile: ['M12 2L13.8 10.2L22 12L13.8 13.8L12 22L10.2 13.8L2 12L10.2 10.2Z', 'M19 3v3M17.5 4.5h3'],
}

function Icone({ nom, delai }) {
  return (
    <svg viewBox="0 0 24 24" className="h-11 w-11" fill="none" stroke="var(--c-or)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONES[nom].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.3, delay: delai + i * 0.2, ease: [0.65, 0, 0.35, 1] }}
        />
      ))}
    </svg>
  )
}

export default function Rituel() {
  const { rituel } = config
  return (
    <section className="relative overflow-hidden bg-bordeaux py-20 sm:py-28">
      <div className="conteneur">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <SurTitre className="text-or">{rituel.surtitre}</SurTitre>
            </Reveal>
            <TitreMixte lignes={rituel.titre} className="mt-5 text-[clamp(40px,6vw,80px)] text-ivoire" />
          </div>
        </div>

        <div className="relative mt-14">
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden h-px origin-left bg-or/50 lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease }}
          />
          <ol className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {rituel.etapes.map((e, i) => (
              <Reveal
                as="li"
                key={e.titre}
                delay={i * 0.12}
                className="group relative border-t border-or/30 py-8 sm:pr-8 lg:border-t-0 lg:pt-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[-5px] hidden h-[9px] w-[9px] rotate-45 bg-or lg:block"
                />
                <div className="flex items-start justify-between gap-4">
                  <Icone nom={e.icone} delai={0.3 + i * 0.15} />
                  <span className="font-serif text-[56px] italic leading-none text-or/35 transition-colors duration-500 group-hover:text-or">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-[22px] font-medium text-ivoire">{e.titre}</h3>
                <p className="mt-2 max-w-[30ch] text-[16px] leading-[1.6] text-ivoire/75">{e.texte}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
