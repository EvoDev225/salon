import config from '../config.js'
import { Losange } from './ui.jsx'

export default function Bandeau() {
  const items = [...config.bandeau, ...config.bandeau]
  return (
    <div className="overflow-hidden border-y border-or/20 bg-nuit py-5" aria-label="Nos spécialités">
      <ul className="defile flex w-max items-center">
        {items.map((t, i) => (
          <li key={i} className="flex items-center whitespace-nowrap" aria-hidden={i >= config.bandeau.length}>
            <span className="px-6 font-serif text-[26px] italic leading-none text-ivoire sm:text-[30px]">{t}</span>
            <Losange size={9} className="text-or" />
          </li>
        ))}
      </ul>
    </div>
  )
}
