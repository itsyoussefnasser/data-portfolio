// Lightweight SVG chart thumbnails for the portfolio cards
const charts = {
  bars: (
    <g>
      {[38, 62, 30, 78, 52, 90, 68].map((h, i) => (
        <rect key={i} x={16 + i * 26} y={110 - h} width="16" height={h} rx="3" fill={i === 5 ? '#F7941D' : '#D9D9D9'} />
      ))}
    </g>
  ),
  line: (
    <g fill="none" strokeLinecap="round">
      <path d="M14 96 C 46 88, 62 58, 92 62 S 148 40, 186 26" stroke="#F7941D" strokeWidth="3.5" />
      <path d="M14 78 C 50 76, 70 84, 100 80 S 156 66, 186 58" stroke="#D9D9D9" strokeWidth="3.5" />
      {[14, 62, 110, 158, 186].map((x, i) => (
        <circle key={i} cx={x} cy={[96, 70, 66, 40, 26][i]} r="4" fill="#F7941D" stroke="#fff" strokeWidth="2" />
      ))}
    </g>
  ),
  donut: (
    <g transform="translate(100 62)">
      <circle r="40" fill="none" stroke="#E7E7E7" strokeWidth="17" />
      <circle r="40" fill="none" stroke="#F7941D" strokeWidth="17" strokeDasharray="163 251" strokeLinecap="round" transform="rotate(-90)" />
      <circle r="40" fill="none" stroke="#3E3E3E" strokeWidth="17" strokeDasharray="50 251" strokeDashoffset="-170" transform="rotate(-90)" />
    </g>
  ),
  area: (
    <g>
      <path d="M14 100 C 50 92, 66 60, 98 66 S 152 38, 186 30 V 110 H 14 Z" fill="#F7941D" opacity="0.18" />
      <path d="M14 100 C 50 92, 66 60, 98 66 S 152 38, 186 30" fill="none" stroke="#F7941D" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  // pass network: players joined by passes, the key player in orange
  network: (
    <g>
      <path d="M22 62 L62 26 L104 58 L62 98 Z M104 58 L22 62 M62 26 L146 22 L104 58 L146 98 L62 98 M146 22 L182 60 L146 98 M104 58 L182 60" fill="none" stroke="#D9D9D9" strokeWidth="3" strokeLinejoin="round" />
      {[[22, 62], [62, 26], [62, 98], [146, 22], [146, 98], [182, 60]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="#3E3E3E" />
      ))}
      <circle cx="104" cy="58" r="14" fill="#F7941D" />
    </g>
  ),
  // running total with the newest rows in orange
  live: (
    <g>
      {[22, 30, 36, 46, 52, 62, 74, 88].map((h, i) => (
        <rect key={i} x={12 + i * 22} y={110 - h} width="14" height={h} rx="3" fill={i > 5 ? '#F7941D' : '#D9D9D9'} />
      ))}
      <path d="M19 76 L63 62 L107 46 L151 24" fill="none" stroke="#3E3E3E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
}

export default function MiniChart({ kind = 'bars', className = '' }) {
  return (
    <svg viewBox="0 0 200 120" className={className} role="img" aria-hidden="true">
      {charts[kind] ?? charts.bars}
    </svg>
  )
}
