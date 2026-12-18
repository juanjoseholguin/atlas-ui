import { Link } from 'react-router-dom'
import { ArrowRight, Palette, Accessibility, Blocks, SwatchBook } from 'lucide-react'
import { COMPONENTS } from './registry'
import { Badge, Button, Card, Input, Progress, Toggle } from '../components/ui'
import { useState } from 'react'

export default function Home() {
  const [on, setOn] = useState(true)
  return (
    <div className="anim-rise">
      <section className="beam-bg -mx-4 rounded-[calc(var(--r)+12px)] px-6 py-14 lg:-mx-6 lg:px-10">
        <Badge tone="acc">v1.0 · 11 components · WCAG 2.2 AA</Badge>
        <h1 className="mt-5 max-w-3xl font-display text-6xl leading-[1.02] lg:text-7xl">The design system that themes itself.</h1>
        <p className="mt-5 max-w-xl text-lg text-mut">Atlas UI gives product teams accessible React components, documented tokens and a live theme builder. Change one hue and every component follows, with contrast checked for you.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/theme"><Button icon={<Palette size={16} />}>Open theme builder</Button></Link><Link to="/components/button"><Button variant="secondary">Browse components</Button></Link></div>
      </section>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2" title="Live preview">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Project name" defaultValue="Atlas onboarding" />
            <div className="grid content-end gap-3"><Toggle label="Notify the team" checked={on} onChange={setOn} /></div>
            <div className="sm:col-span-2"><div className="mb-1.5 flex justify-between text-sm"><span>Migration</span><span className="text-mut">72%</span></div><Progress value={72} label="Migration" /></div>
            <div className="flex flex-wrap gap-2 sm:col-span-2"><Button>Save changes</Button><Button variant="secondary">Preview</Button><Badge tone="ok" dot>Synced</Badge></div>
          </div>
        </Card>
        <Card title="What's inside"><ul className="grid gap-3 text-[15px]">
          {[[Blocks, `${COMPONENTS.length} components with live props`], [SwatchBook, 'Color, type, space and radius tokens'], [Palette, 'Theme builder with CSS export'], [Accessibility, 'Contrast checker built in']].map(([I, t]) => { const Icon = I as typeof Blocks; return <li key={t as string} className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-[var(--r)] bg-acc/10 text-acc"><Icon size={18} /></span>{t as string}</li> })}
        </ul></Card>
      </div>
      <h2 className="mt-12 font-display text-3xl">Components</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {COMPONENTS.map(c => <Link key={c.id} to={`/components/${c.id}`} className="group flex items-center justify-between rounded-[calc(var(--r)+6px)] border border-line bg-panel p-4 transition hover:border-acc"><span><b className="block">{c.name}</b><span className="text-sm text-mut">{c.desc.split('.')[0]}</span></span><ArrowRight size={16} className="text-mut transition group-hover:translate-x-1 group-hover:text-acc" /></Link>)}
      </div>
    </div>
  )
}
