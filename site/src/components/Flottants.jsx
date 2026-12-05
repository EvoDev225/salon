import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../config.js'
import { Fleche } from './ui.jsx'

// Badge démo, bouton retour en haut, barre de rendez-vous mobile
export default function Flottants() {
  const [visible, setVisible] = useState(false)
  const [barre, setBarre] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const passe = window.scrollY > window.innerHeight * 0.8
      setVisible(passe)
      const form = document.getElementById('rendez-vous')
      const r = form?.getBoundingClientRect()
      const surForm = r && r.top < window.innerHeight * 0.8 && r.bottom > 0
      setBarre(passe && !surForm)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="t-label fixed bottom-5 left-5 z-50 hidden rounded-full border border-or/40 bg-nuit/90 px-3 py-1.5 text-[10.5px] text-ivoire/85 backdrop-blur lg:block"
      >
        {config.demo}
      </motion.div>

      <AnimatePresence>
        {visible && (
          <motion.a
            href="#top"
            aria-label="Revenir en haut de la page"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className={`fixed right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-or/40 bg-nuit text-or transition-[bottom] duration-300 lg:bottom-6 lg:right-6 ${
              barre ? 'bottom-[84px]' : 'bottom-4'
            }`}
          >
            <Fleche direction="haut" size={14} />
          </motion.a>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {barre && (
          <motion.a
            href="#rendez-vous"
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            transition={{ duration: 0.4 }}
            className="btn-or fixed inset-x-3 bottom-3 z-50 shadow-[0_18px_40px_-16px_rgb(28_13_16/0.7)] lg:hidden"
          >
            {config.hero.ctaPrincipal} <Fleche />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  )
}
