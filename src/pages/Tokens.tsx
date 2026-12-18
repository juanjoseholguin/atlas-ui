import { useAppSelector } from '../store'
import { contrast, grade, scale } from '../lib/color'
import { Card } from '../components/ui'

const TYPE = [['Display', 56, 700], ['H1', 40, 700], ['H2', 28, 700], ['Body L', 18, 400], ['Body', 15, 400], ['Caption', 12, 500]] as const
export default function Tokens() {
  const hue = useAppSelector(s => s.ui.theme.hue)
  const sets = [['Accent', hue], ['Success', 152], ['Warning', 36], ['Danger', 4]] as const
  return (
    <div className="anim-rise">
      <h1 className="font-display text-5xl">Tokens</h1>
      <p className="mt-3 max-w-2xl text-lg text-mut">Every scale is generated from a hue. The number on each swatch is its contrast against white, graded for normal text.</p>
      <div className="mt-8 grid gap-6">
        {sets.map(([n, h]) => (
          <section key={n}><h2 className="mb-2 font-semibold">{n}</h2>
            <div className="grid grid-cols-5 overflow-hidden rounded-[calc(var(--r)+6px)] border border-line sm:grid-cols-10">
              {scale(h).map(s => { const r = contrast(s.hex, '#ffffff'), on = r >= 4.5 ? '#fff' : '#12131a'; return (
                <div key={s.step} className="h-24 p-2 text-[11px]" style={{ background: s.hex, color: on }}><b className="block">{s.step}</b><span className="block">{s.hex}</span><span className="block opacity-80">{r.toFixed(1)} · {grade(r)}</span></div>) })}
            </div></section>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <Card title="Type scale">{TYPE.map(([n, s, w]) => <div key={n} className="flex items-baseline gap-4 border-b border-line py-2 last:border-0"><span className="w-20 text-xs text-mut">{n} · {s}</span><span className={n === 'Display' || n.startsWith('H') ? 'font-display' : ''} style={{ fontSize: s, fontWeight: w, lineHeight: 1.15 }}>Atlas</span></div>)}</Card>
        <Card title="Space and radius">
          <div className="grid gap-2">{[4, 8, 12, 16, 24, 32, 48].map(s => <div key={s} className="flex items-center gap-3 text-sm"><span className="w-10 text-mut">{s}</span><span className="h-3 rounded bg-acc" style={{ width: s * 4 }} /></div>)}</div>
          <div className="mt-5 flex gap-3">{[0, 6, 12, 20, 999].map(r => <span key={r} className="grid h-14 w-14 place-items-center border-2 border-acc text-xs text-mut" style={{ borderRadius: r }}>{r === 999 ? 'full' : r}</span>)}</div>
        </Card>
      </div>
    </div>
  )
}
