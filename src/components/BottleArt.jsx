import { useId } from 'react'

/* Ilustración vectorial del frasco. Se usa cuando el producto no tiene foto. */
export default function BottleArt({ product, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const glassId = `glass-${uid}`
  const goldId = `gold-${uid}`
  const capId = `cap-${uid}`
  const bgId = `bg-${uid}`
  const shadowId = `shadow-${uid}`
  const { dark, mid, glow } = product.colors

  const words = product.name.toUpperCase().split(/\s+/)
  const lines = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (current && next.length > 14) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  const visibleLines = lines.slice(0, 3)
  const fontSize = visibleLines.length > 2 ? 11 : visibleLines.length > 1 ? 13 : 17
  const firstY = 354 - (visibleLines.length - 1) * 8

  return (
    <svg viewBox="0 0 480 600" className={className} role="img" aria-label={`Frasco de ${product.name}`}>
      <defs>
        <radialGradient id={bgId} cx="50%" cy="38%" r="72%">
          <stop offset="0" stopColor={glow} />
          <stop offset="1" stopColor="#050505" />
        </radialGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={dark} />
          <stop offset=".45" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dc9a" />
          <stop offset=".5" stopColor="#d4af37" />
          <stop offset="1" stopColor="#8c6b28" />
        </linearGradient>
        <linearGradient id={capId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#181512" />
          <stop offset=".5" stopColor="#3b3327" />
          <stop offset="1" stopColor="#100e0c" />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity=".75" />
        </filter>
      </defs>

      <rect width="480" height="600" fill={`url(#${bgId})`} />
      <ellipse cx="240" cy="524" rx="128" ry="20" fill="#000" opacity=".6" />
      <g filter={`url(#${shadowId})`}>
        <rect x="198" y="86" width="84" height="76" rx="6" fill={`url(#${capId})`} />
        <rect x="205" y="93" width="70" height="62" rx="4" fill="none" stroke={`url(#${goldId})`} strokeOpacity=".6" />
        <rect x="212" y="162" width="56" height="16" rx="3" fill={`url(#${goldId})`} />
        <path d="M160 178 H320 Q344 178 344 208 V478 Q344 502 320 502 H160 Q136 502 136 478 V208 Q136 178 160 178 Z"
          fill={`url(#${glassId})`} stroke={`url(#${goldId})`} strokeWidth="2" />
        <path d="M156 204 Q148 212 148 232 V458 Q148 478 162 484" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="10" strokeLinecap="round" />
        <rect x="164" y="286" width="152" height="128" rx="3" fill="#0a0a0a" stroke={`url(#${goldId})`} strokeWidth="1.4" />
        <text x="240" y="321" fontFamily="Georgia, serif" fontSize="14" letterSpacing="5" fill="#d4af37" textAnchor="middle">TORFUMS</text>
        <line x1="184" y1="334" x2="296" y2="334" stroke="#8c6b28" strokeWidth="1" />
        {visibleLines.map((line, i) => (
          <text key={i} x="240" y={firstY + i * (fontSize + 3)} fontFamily="Georgia, serif" fontSize={fontSize} fill="#f3dc9a" textAnchor="middle">
            {line}
          </text>
        ))}
        <text x="240" y="394" fontFamily="Arial, sans-serif" fontSize="8" letterSpacing="2" fill="#b99a55" textAnchor="middle">
          EAU DE PARFUM · 100 ML
        </text>
      </g>
    </svg>
  )
}
