import { useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'
import { contrast, grade, isHex } from '../lib/color'
import { Badge, Button, Card, Input } from '../components/ui'

export default function A11y() {
  const [fg, setFg] = useState('#4f46e5'); const [bg, setBg] = useState('#ffffff')
  const ok = isHex(fg) && isHex(bg); const r = ok ? contrast(fg, bg) : 0
  const rows = [['Normal text', grade(r)], ['Large text (24 px+)', grade(r, true)], ['UI parts and icons', r >= 3 ? 'AA' : 'Fail']]
  return (
    <div className="anim-rise">
      <h1 className="font-display text-5xl">Accessibility</h1>
      <p className="mt-3 max-w-2xl text-lg text-mut">Every Atlas component ships with keyboard support, visible focus and contrast that passes WCAG 2.2 AA. Check your own pairs here.</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card title="Contrast checker">
          <div className="flex items-end gap-2">
            <Input className="flex-1" label="Text" value={fg} onChange={e => setFg(e.target.value)} error={isHex(fg) ? '' : 'Use a 6-digit hex, like #4f46e5'} />
            <Button variant="secondary" aria-label="Swap colors" className="w-11 px-0" icon={<ArrowLeftRight size={16} />} onClick={() => { setFg(bg); setBg(fg) }} />
            <Input className="flex-1" label="Background" value={bg} onChange={e => setBg(e.target.value)} error={isHex(bg) ? '' : 'Use a 6-digit hex, like #ffffff'} />
          </div>
          <div className="mt-5 rounded-[var(--r)] border border-line p-6" style={{ background: ok ? bg : undefined, color: ok ? fg : undefined }}><p className="font-display text-4xl">Aa · {ok ? r.toFixed(2) : '–'}:1</p><p className="mt-2">The quick brown fox jumps over the lazy dog.</p></div>
          <ul className="mt-5 grid gap-2">{rows.map(([n, g]) => <li key={n} className="flex items-center justify-between text-[15px]"><span>{n}</span><Badge tone={g === 'Fail' ? 'bad' : 'ok'}>{ok ? g : '–'}</Badge></li>)}</ul>
        </Card>
        <Card title="Built into every component">
          <ul className="grid gap-3 text-[15px]">{['Visible focus ring on every interactive element', 'Full keyboard support: Tab, Enter, Space, Esc', 'Roles and states: switch, tab, radio, dialog, progressbar', 'Errors tell you how to fix them, linked with aria-describedby', 'Toasts announced politely through aria-live', 'Motion turns off with prefers-reduced-motion', 'Touch targets of 40 px or more'].map(t => <li key={t} className="flex gap-3"><span className="mt-2 h-2 w-2 flex-none rounded-full bg-acc" />{t}</li>)}</ul>
        </Card>
      </div>
    </div>
  )
}
