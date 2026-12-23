import { Copy, RotateCcw } from 'lucide-react'
import { copy } from '../lib/copy'
import { act, useAppDispatch, useAppSelector } from '../store'
import { accent, contrast, grade, hsl } from '../lib/color'
import { Badge, Button, Card, Input, Segmented, Slider, Tabs, Toggle } from '../components/ui'
import { useState } from 'react'

export default function Theme() {
  const t = useAppSelector(s => s.ui.theme); const d = useAppDispatch()
  const [tab, setTab] = useState<'a' | 'b'>('a'); const [on, setOn] = useState(true)
  const acc = accent(t.hue, t.dark), r = contrast(acc, t.dark ? '#13141a' : '#ffffff'), ink = contrast(acc, '#ffffff') >= 4.5 ? '#ffffff' : '#12131a'
  const css = `:root {\n  --acc: ${acc};\n  --acc-ink: ${ink};\n  --r: ${t.radius}px;\n  --ctl: ${{ compact: 36, comfy: 44, roomy: 52 }[t.density]}px;\n}`
  return (
    <div className="anim-rise">
      <h1 className="font-display text-5xl">Theme builder</h1>
      <p className="mt-3 max-w-2xl text-lg text-mut">Drag the hue. The whole site, this page included, rebuilds its theme. If a color is too light to read, Atlas darkens it until it passes AA.</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-[340px_1fr]">
        <Card>
          <div className="grid gap-6">
            <div><Slider label={`Hue · ${t.hue}°`} value={Math.round(t.hue / 3.6)} onChange={v => d(act.setTheme({ hue: Math.round(v * 3.6) }))} left="0°" right="360°" />
              <div className="mt-2 h-3 rounded-full" style={{ background: 'linear-gradient(90deg,' + Array.from({ length: 13 }, (_, i) => hsl(i * 30, 78, 52)).join(',') + ')' }} /></div>
            <Slider label={`Radius · ${t.radius}px`} value={Math.round(t.radius / .24)} onChange={v => d(act.setTheme({ radius: Math.round(v * .24) }))} left="Sharp" right="Round" />
            <div className="grid gap-2"><span className="text-[15px] font-medium">Density</span><Segmented label="Density" value={t.density} onChange={v => d(act.setTheme({ density: v }))} items={[{ id: 'compact', label: 'Compact' }, { id: 'comfy', label: 'Comfy' }, { id: 'roomy', label: 'Roomy' }]} /></div>
            <Toggle label="Dark mode" checked={t.dark} onChange={() => d(act.toggleTheme())} />
            <div className="flex items-center justify-between rounded-[var(--r)] bg-raise p-3 text-sm"><span>Accent on {t.dark ? 'dark' : 'white'}: <b>{r.toFixed(2)}</b></span><Badge tone={grade(r) === 'Fail' ? 'bad' : 'ok'}>{grade(r, true)} large · {grade(r)} text</Badge></div>
            <Button variant="ghost" icon={<RotateCcw size={16} />} onClick={() => d(act.resetTheme())}>Reset</Button>
          </div>
        </Card>
        <div className="grid gap-4">
          <Card title="Preview">
            <Tabs value={tab} onChange={setTab} items={[{ id: 'a', label: 'Account' }, { id: 'b', label: 'Billing', count: 2 }]} />
            <div className="mt-5 grid gap-4 sm:grid-cols-2"><Input label="Full name" defaultValue="Ana Ruiz" /><Input label="Email" defaultValue="ana@" error="Add a domain, like @studio.com" /></div>
            <div className="mt-4"><Toggle label="Two-factor authentication" desc="Recommended for admins" checked={on} onChange={setOn} /></div>
            <div className="mt-5 flex flex-wrap gap-2"><Button>Save changes</Button><Button variant="secondary">Cancel</Button><Badge tone="acc">Pro</Badge></div>
          </Card>
          <Card title="Export" action={<Button size="sm" variant="secondary" icon={<Copy size={14} />} onClick={() => { copy(css).then(ok => d(ok ? act.toast('CSS variables copied') : act.toast('Your browser blocked the copy', 'bad'))) }}>Copy CSS</Button>}>
            <pre className="overflow-x-auto rounded-[var(--r)] bg-raise p-4 font-mono text-[13.5px] leading-relaxed"><code>{css}</code></pre>
          </Card>
        </div>
      </div>
    </div>
  )
}
