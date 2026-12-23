import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Copy, Check, X, ArrowRight } from 'lucide-react'
import { copy } from '../lib/copy'
import { act, useAppDispatch } from '../store'
import { COMPONENTS } from './registry'
import { Button, Card, Empty, Segmented } from '../components/ui'

export default function Doc() {
  const { name } = useParams(); const d = useAppDispatch()
  const i = COMPONENTS.findIndex(c => c.id === name); const c = COMPONENTS[i]
  const [p, setP] = useState<Record<string, string>>({}); const [bg, setBg] = useState<'dots' | 'plain'>('dots')
  useEffect(() => { if (c) setP(Object.fromEntries(c.ctls.map(k => [k.key, k.options[0]]))) }, [c])
  if (!c) return <Empty icon={<X size={20} />} title="Component not found" text="Pick one from the sidebar." />
  if (Object.keys(p).length !== c.ctls.length) return null
  const code = c.code(p)
  return (
    <article className="anim-rise">
      <p className="text-sm text-mut">Components</p>
      <h1 className="mt-1 font-display text-5xl">{c.name}</h1>
      <p className="mt-3 max-w-2xl text-lg text-mut">{c.desc}</p>
      <Card className="mt-8 p-0">
        <div className={`grid min-h-64 place-items-center rounded-t-[calc(var(--r)+6px)] p-10 ${bg === 'dots' ? 'dots' : ''}`}>{c.render(p)}</div>
        <div className="flex flex-wrap items-end gap-5 border-t border-line p-4">
          {c.ctls.map(k => (
            <div key={k.key} className="grid gap-1.5"><span className="text-xs font-medium text-mut">{k.label}</span>
              <Segmented label={k.label} value={p[k.key]} onChange={v => setP({ ...p, [k.key]: v })} items={k.options.map(o => ({ id: o, label: o }))} /></div>
          ))}
          <div className="ml-auto grid gap-1.5"><span className="text-xs font-medium text-mut">Canvas</span><Segmented label="Canvas" value={bg} onChange={setBg} items={[{ id: 'dots', label: 'Grid' }, { id: 'plain', label: 'Plain' }]} /></div>
        </div>
        <div className="relative border-t border-line bg-raise/60 p-5">
          <pre className="overflow-x-auto font-mono text-[13.5px] leading-relaxed"><code>{code}</code></pre>
          <Button size="sm" variant="secondary" className="absolute right-4 top-4" icon={<Copy size={14} />} onClick={() => { copy(code).then(ok => d(ok ? act.toast('Code copied') : act.toast('Your browser blocked the copy', 'bad'))) }}>Copy</Button>
        </div>
      </Card>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card title="Accessibility"><ul className="grid gap-2 text-[15px]">{c.a11y.map(a => <li key={a} className="flex gap-2"><Check size={16} className="mt-1 flex-none text-ok" />{a}</li>)}</ul></Card>
        <div className="grid gap-4">
          <div className="rounded-[calc(var(--r)+6px)] border-t-4 border-ok bg-panel p-5"><p className="text-sm font-semibold text-ok">Do</p><p className="mt-1">{c.dos[0]}</p></div>
          <div className="rounded-[calc(var(--r)+6px)] border-t-4 border-bad bg-panel p-5"><p className="text-sm font-semibold text-bad">Don't</p><p className="mt-1">{c.dos[1]}</p></div>
        </div>
      </div>
      {COMPONENTS[i + 1] && <Link to={`/components/${COMPONENTS[i + 1].id}`} className="mt-10 flex items-center justify-end gap-2 text-acc">Next: {COMPONENTS[i + 1].name}<ArrowRight size={16} /></Link>}
    </article>
  )
}
