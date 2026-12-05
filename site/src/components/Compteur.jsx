import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

const format = (n, decimales) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })

export default function Compteur({ valeur, decimales = 0, suffixe = '' }) {
  const ref = useRef(null)
  const vu = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduit = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!vu) return
    if (reduit) {
      setN(valeur)
      return
    }
    let raf
    const debut = performance.now()
    const duree = 1600
    const pas = (t) => {
      const p = Math.min(1, (t - debut) / duree)
      setN(valeur * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(pas)
    }
    raf = requestAnimationFrame(pas)
    return () => cancelAnimationFrame(raf)
  }, [vu, valeur, reduit])

  return (
    <span ref={ref}>
      {format(n, decimales)}
      {suffixe}
    </span>
  )
}
