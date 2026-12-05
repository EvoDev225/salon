import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../config.js'
import { ease } from './ui.jsx'

export function Monogramme({ taille = 40, className = '' }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full border border-or/70 font-serif italic text-or ${className}`}
      style={{ width: taille, height: taille, fontSize: taille * 0.4 }}
      aria-hidden="true"
    >
      {config.marque.monogramme}
    </span>
  )
}

export default function Nav() {
  const [ouvert, setOuvert] = useState(false)
  const [compact, setCompact] = useState(false)
  const { navigation, marque } = config
  const gauche = navigation.slice(0, 3)
  const droite = navigation.slice(3)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = ouvert ? 'hidden' : ''
  }, [ouvert])

  const lien = 'text-[14px] font-medium text-ivoire/80 transition-colors hover:text-or'

  return (
    <motion.header
      initial={{ y: -110, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 2.5, ease }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Bandeau haut, typo machine comme une étiquette */}
      <div
        className={`overflow-hidden bg-nuit text-center transition-[height] duration-500 ${compact ? 'h-0' : 'h-8'}`}
      >
        <p className="t-label flex h-8 items-center justify-center px-4 text-[10.5px] text-ivoire/80 sm:text-[11.5px]">
          <span className="whitespace-nowrap sm:hidden">{config.bandeauHautCourt}</span>
          <span className="hidden whitespace-nowrap sm:inline">{config.bandeauHaut}</span>
        </p>
      </div>

      <div
        className={`transition-colors duration-500 ${
          compact ? 'border-b border-or/15 bg-bordeaux/95 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav
          className={`conteneur grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500 ${
            compact ? 'h-16' : 'h-[76px]'
          }`}
          aria-label="Navigation principale"
        >
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setOuvert(true)}
              className="btn-pilule border-ivoire/40 text-ivoire hover:border-or hover:text-or lg:hidden"
              aria-label="Ouvrir le menu"
              aria-expanded={ouvert}
            >
              <span className="flex flex-col gap-[5px]" aria-hidden="true">
                <span className="h-px w-4 bg-current" />
                <span className="h-px w-4 bg-current" />
              </span>
              <span className="hidden sm:inline">Menu</span>
            </button>
            <ul className="hidden items-center gap-7 lg:flex">
              {gauche.map((l) => (
                <li key={l.ancre}>
                  <a href={l.ancre} className={lien}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a href="#top" className="flex items-center gap-3" aria-label={`${marque.nom}, retour en haut`}>
            <Monogramme taille={compact ? 34 : 40} className="hidden transition-all duration-500 sm:flex" />
            <span className="flex flex-col items-center sm:items-start">
              <span className="whitespace-nowrap font-serif text-[21px] italic leading-none text-ivoire sm:text-[24px]">
                {marque.nom}
              </span>
              <span className="t-label mt-1.5 text-[9.5px] leading-none text-or lg:hidden">{config.demo}</span>
            </span>
          </a>

          <div className="flex items-center justify-end gap-7">
            {droite.map((l) => (
              <a key={l.ancre} href={l.ancre} className={`${lien} hidden lg:inline`}>
                {l.label}
              </a>
            ))}
            <a
              href="#rendez-vous"
              className="btn-pilule border-or bg-or px-4 text-nuit hover:bg-transparent hover:text-or"
            >
              <span className="sm:hidden">RDV</span>
              <span className="hidden sm:inline">Rendez-vous</span>
            </a>
          </div>
        </nav>
      </div>

      {/* Menu rendu directement dans <body> : hors du header (z-50), il passe au-dessus
          de la barre « Prendre rendez-vous » et du bouton retour en haut */}
      {createPortal(
      <AnimatePresence>
        {ouvert && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-bordeaux"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="conteneur flex h-[76px] items-center justify-between">
              <span className="font-serif text-[22px] italic">{marque.nom}</span>
              <button
                type="button"
                onClick={() => setOuvert(false)}
                className="btn-pilule border-ivoire/40 text-ivoire"
                aria-label="Fermer le menu"
              >
                Fermer
              </button>
            </div>
            <ul className="conteneur mt-6 flex flex-1 flex-col">
              {[...navigation, { label: 'Rendez-vous', ancre: '#rendez-vous' }].map((l, i) => (
                <motion.li
                  key={l.ancre}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease }}
                  className="border-b border-or/20"
                >
                  <a
                    href={l.ancre}
                    onClick={() => setOuvert(false)}
                    className="flex items-baseline justify-between py-4 text-[34px] font-light uppercase leading-none text-ivoire"
                  >
                    {l.label}
                    <span className="t-label text-or">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="conteneur t-label pb-8 text-[11px] text-ivoire/70">
              {config.contact.adresse} · {config.contact.telephone}
            </p>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </motion.header>
  )
}
