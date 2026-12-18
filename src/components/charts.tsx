import { useState } from 'react'

/** Conversaciones por hora. Sombrea el horario en que la oficina está cerrada. */
export function HourArea({ data, open = 8, close = 18, h = 220 }: { data: number[]; open?: number; close?: number; h?: number }) {
  const W = 720, P = 28, max = Math.max(...data) * 1.15
  const x = (i: number) => P + (i / (data.length - 1)) * (W - P * 2)
  const y = (v: number) => h - 26 - (v / max) * (h - 46)
  const line = data.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('')
  const [hover, setHover] = useState<number | null>(null)
  const closed = data.reduce((a, v, i) => (i < open || i >= close ? a + v : a), 0)
  const total = data.reduce((a, v) => a + v, 0)
  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${h}`} className="w-full" role="img" aria-label={`${Math.round((closed / total) * 100)}% de las conversaciones llegan con la oficina cerrada`}
        onMouseLeave={() => setHover(null)} onMouseMove={e => { const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect(); const i = Math.round(((e.clientX - r.left) / r.width * W - P) / (W - P * 2) * (data.length - 1)); setHover(Math.max(0, Math.min(23, i))) }}>
        <defs>
          <linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--acc)" stopOpacity=".45" /><stop offset="1" stopColor="var(--acc)" stopOpacity="0" /></linearGradient>
          <pattern id="night" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--mut)" strokeOpacity=".18" strokeWidth="2" /></pattern>
        </defs>
        <rect x={P} y={10} width={x(open) - P} height={h - 36} fill="url(#night)" />
        <rect x={x(close)} y={10} width={W - P - x(close)} height={h - 36} fill="url(#night)" />
        {[0, .5, 1].map(f => <line key={f} x1={P} x2={W - P} y1={y(max / 1.15 * f)} y2={y(max / 1.15 * f)} stroke="var(--line)" />)}
        <path d={`${line}L${x(23)},${h - 26}L${x(0)},${h - 26}Z`} fill="url(#ga)" />
        <path d={line} fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinejoin="round" />
        {[0, 6, 12, 18, 23].map(i => <text key={i} x={x(i)} y={h - 6} textAnchor="middle" fontSize="11" fill="var(--mut)">{i === 23 ? '11 p. m.' : i === 0 ? '12 a. m.' : i < 12 ? `${i} a. m.` : i === 12 ? '12 m.' : `${i - 12} p. m.`}</text>)}
        <text x={x(close) + 8} y={26} fontSize="11" fill="var(--mut)">Oficina cerrada</text>
        {hover != null && <g><line x1={x(hover)} x2={x(hover)} y1={10} y2={h - 26} stroke="var(--mut)" strokeDasharray="3 3" /><circle cx={x(hover)} cy={y(data[hover])} r="5" fill="var(--acc)" stroke="var(--panel)" strokeWidth="2" /></g>}
      </svg>
      {hover != null && (
        <div className="pointer-events-none absolute top-2 rounded-lg border border-line bg-panel px-2.5 py-1.5 text-xs shadow-lg" style={{ left: `calc(${(x(hover) / W) * 100}% + 8px)` }}>
          <b>{data[hover]}</b> conversaciones · {hover}:00
        </div>
      )}
    </figure>
  )
}

export function Bars({ data, h = 160 }: { data: { label: string; value: number; hl?: boolean }[]; h?: number }) {
  const max = Math.max(...data.map(d => d.value))
  return (
    <div className="flex items-end gap-2" style={{ height: h }} role="img" aria-label={data.map(d => `${d.label}: ${d.value}`).join(', ')}>
      {data.map(d => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-xs text-mut">{d.value}</span>
          <div className="w-full rounded-t-lg transition-all" style={{ height: (d.value / max) * (h - 44), background: d.hl ? 'var(--acc)' : 'var(--line)' }} />
          <span className="text-xs text-mut">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export function Donut({ value, label, size = 132 }: { value: number; label: string; size?: number }) {
  const r = 52, c = 2 * Math.PI * r
  return (
    <figure className="relative grid flex-none place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="-rotate-90" width={size} height={size} role="img" aria-label={`${label}: ${value}%`}>
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--line)" strokeWidth="12" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--acc)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(value / 100) * c} ${c}`} />
      </svg>
      <figcaption className="absolute text-center"><b className="block font-display text-4xl leading-none">{value}%</b><span className="text-xs text-mut">{label}</span></figcaption>
    </figure>
  )
}

export function Spark({ data, w = 96, h = 32 }: { data: number[]; w?: number; h?: number }) {
  const max = Math.max(...data), min = Math.min(...data)
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 3 - ((v - min) / (max - min || 1)) * (h - 6)}`).join(' ')
  return <svg width={w} height={h} aria-hidden="true"><polyline points={pts} fill="none" stroke="var(--acc)" strokeWidth="2" strokeLinejoin="round" /></svg>
}

export function Funnel({ steps }: { steps: { label: string; value: number }[] }) {
  const max = steps[0]?.value || 1
  return (
    <ol className="grid gap-2.5">
      {steps.map((s, i) => (
        <li key={s.label} className="grid grid-cols-[110px_1fr_48px] items-center gap-3 text-sm">
          <span className="text-mut">{s.label}</span>
          <span className="h-7 overflow-hidden rounded-lg bg-raise"><span className="block h-full rounded-lg" style={{ width: `${(s.value / max) * 100}%`, background: `color-mix(in oklab, var(--acc) ${100 - i * 18}%, #ffc861)` }} /></span>
          <b className="text-right">{s.value}</b>
        </li>
      ))}
    </ol>
  )
}
