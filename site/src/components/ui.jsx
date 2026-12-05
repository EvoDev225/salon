import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div', ...rest }) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

// Titre mixte : capitales fines + serif italique (lignes venant de config.js)
export function TitreMixte({ lignes, className = '', serifClass = 'text-or', as = 'h2', anime = true }) {
  const Comp = as
  return (
    <Comp className={`t-titre ${className}`}>
      {lignes.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${l.italique ? `t-serif ${serifClass}` : ''}`}
            initial={anime ? { y: '105%' } : false}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1, delay: i * 0.1, ease }}
          >
            {l.texte}
          </motion.span>
        </span>
      ))}
    </Comp>
  )
}

export function SurTitre({ children, className = '' }) {
  return (
    <p className={`t-label flex items-center gap-3 ${className}`}>
      <Losange />
      {children}
    </p>
  )
}

export function Losange({ size = 8, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" aria-hidden="true" className={className}>
      <path d="M4 0L8 4L4 8L0 4Z" fill="currentColor" />
    </svg>
  )
}

export function Fleche({ className = '', size = 14, direction = 'droite' }) {
  const rot = { droite: 0, haut: -90, bas: 90, gauche: 180 }[direction]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: `rotate(${rot}deg)` }}
    >
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

// Bulle de discussion générique (pas de logo de marque)
export function IconeMessage({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3.5c4.97 0 9 3.36 9 7.5s-4.03 7.5-9 7.5c-1.1 0-2.15-.16-3.12-.46L4 20l1.3-3.7C3.88 14.97 3 13.08 3 11c0-4.14 4.03-7.5 9-7.5z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Etoile({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7z" fill="currentColor" />
    </svg>
  )
}

// Événement global : une prestation choisie remplit le formulaire de rendez-vous
export const choisirPrestation = (nom) => {
  window.dispatchEvent(new CustomEvent('choisir-prestation', { detail: nom }))
  document.getElementById('rendez-vous')?.scrollIntoView({ behavior: 'smooth' })
}
