import { motion } from 'framer-motion'
import { useId } from 'react'
import config from '../config.js'
import { ease } from './ui.jsx'

// Façade du salon dessinée au trait (viewBox 400 × 520).
// mode "hero" : se dessine à l'ouverture, puis la photo monte à l'intérieur de l'arche.
// mode "trait" : se dessine quand elle entre à l'écran (section Infos).

const balustres = Array.from({ length: 18 }, (_, i) => `M${80 + i * 14} 288V300`).join(' ')

const CADRE = [
  'M30 520V200A170 170 0 0 1 370 200V520',
  'M46 520V200A154 154 0 0 1 354 200V520',
  'M186 24H214L209 50H191Z',
  'M20 200H56M344 200H380',
  'M0 519.5H400',
]

const DETAILS = [
  // imposte en éventail
  'M100 200A100 100 0 0 1 300 200H100',
  'M170 200A30 30 0 0 1 230 200',
  'M200 170V100M226 185L286.6 150M174 185L113.4 150M215 174L250 113.4M185 174L150 113.4',
  // balcon
  'M70 286H330M70 302H330',
  balustres,
  // porte en arche
  'M164 520V392A36 36 0 0 1 236 392V520',
  'M200 356V520M176 504V420M224 504V420',
  // fenêtres
  'M76 470V372A26 26 0 0 1 128 372V470Z',
  'M102 346V470M76 412H128',
  'M272 470V372A26 26 0 0 1 324 372V470Z',
  'M298 346V470M272 412H324',
  'M70 476H134M266 476H330',
  // marches
  'M152 510H248M144 515H256',
  // plantes en pot
  'M138 520L141 500H157L160 520',
  'M149 500C140 485 132 480 126 470M149 500C150 482 148 474 152 462M149 500C158 486 164 482 168 476',
  'M240 520L243 500H259L262 520',
  'M251 500C260 485 268 480 274 470M251 500C250 482 252 474 248 462M251 500C242 486 236 482 232 476',
]

export default function Facade({ mode = 'hero', image, imageAlt = '', couleur = 'var(--c-or)', className = '' }) {
  const uid = useId().replace(/:/g, '')
  const hero = mode === 'hero'

  // Déclenchement : au montage (hero) ou à l'entrée dans l'écran (trait)
  const declencheur = hero
    ? { initial: 'debut', animate: 'fin' }
    : { initial: 'debut', whileInView: 'fin', viewport: { once: true, margin: '0px 0px -15% 0px' } }

  const trait = (i, base) => ({
    debut: { pathLength: 0, opacity: 0 },
    fin: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: hero ? 1.1 : 1.6, delay: base + i * (hero ? 0.06 : 0.08), ease: [0.65, 0, 0.35, 1] },
        opacity: { duration: 0.01, delay: base + i * (hero ? 0.06 : 0.08) },
      },
    },
  })

  return (
    <motion.svg
      viewBox="0 0 400 520"
      className={`block h-auto w-full overflow-visible ${className}`}
      role="img"
      aria-label={hero ? imageAlt : `Façade dessinée du salon ${config.marque.nom}`}
      {...declencheur}
    >
      <defs>
        <clipPath id={`arche-${uid}`}>
          <path d="M46 520V200A154 154 0 0 1 354 200V520Z" />
        </clipPath>
        {hero && (
          <mask id={`rideau-${uid}`}>
            <motion.rect
              x="0"
              width="400"
              height="520"
              fill="#fff"
              variants={{ debut: { attrY: 520 }, fin: { attrY: 0, transition: { duration: 1.05, delay: 1.7, ease } } }}
            />
          </mask>
        )}
        <linearGradient id={`ombre-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#1c0d10" stopOpacity="0" />
          <stop offset="1" stopColor="#1c0d10" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Photo qui monte dans l'arche */}
      {hero && image && (
        <g clipPath={`url(#arche-${uid})`} mask={`url(#rideau-${uid})`}>
          <motion.image
            href={image}
            x="0"
            y="0"
            width="400"
            height="520"
            preserveAspectRatio="xMidYMid slice"
            style={{ transformOrigin: '200px 360px' }}
            variants={{ debut: { scale: 1.25 }, fin: { scale: 1, transition: { duration: 2.2, delay: 1.7, ease } } }}
          />
          <rect width="400" height="520" fill={`url(#ombre-${uid})`} />
        </g>
      )}

      <g fill="none" stroke={couleur} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Détails : s'effacent quand la photo est en place (hero) */}
        <motion.g
          variants={
            hero ? { debut: { opacity: 1 }, fin: { opacity: 0, transition: { duration: 0.7, delay: 2.15 } } } : undefined
          }
        >
          {DETAILS.map((d, i) => (
            <motion.path key={i} d={d} variants={trait(i, hero ? 0.25 : 0.35)} />
          ))}
        </motion.g>

        {/* Enseigne */}
        <motion.rect
          x="46"
          y="222"
          width="308"
          height="34"
          fill="var(--c-bordeaux)"
          stroke="none"
          variants={
            hero
              ? { debut: { opacity: 0 }, fin: { opacity: 0.92, transition: { duration: 0.6, delay: 2.1 } } }
              : { debut: { opacity: 0 }, fin: { opacity: 0 } }
          }
        />
        <motion.path d="M46 222H354M46 256H354" variants={trait(0, hero ? 0.5 : 0.5)} />
        <motion.text
          x="200"
          y="245"
          textAnchor="middle"
          fill={couleur}
          stroke="none"
          fontFamily="Manrope, sans-serif"
          fontSize="15"
          fontWeight="600"
          letterSpacing="6.5"
          variants={{ debut: { opacity: 0 }, fin: { opacity: 1, transition: { duration: 0.8, delay: hero ? 1.25 : 1.4 } } }}
        >
          {config.marque.enseigne}
        </motion.text>

        {/* Cadre : reste visible, comme un écrin doré */}
        {CADRE.map((d, i) => (
          <motion.path key={i} d={d} variants={trait(i, 0)} strokeWidth={i < 2 ? 1.6 : 1.4} />
        ))}
      </g>
    </motion.svg>
  )
}
