import { useEffect, type ReactNode } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Sun, Moon, Menu } from 'lucide-react'
import { act, useAppDispatch, useAppSelector } from '../store'
import { accent, contrast } from '../lib/color'
import { COMPONENTS } from '../pages/registry'
import { IconButton, Logo, Toasts, cx } from './ui'

const GROUPS = [
  { title: 'Start', items: [{ to: '/', label: 'Overview' }] },
  { title: 'Foundations', items: [{ to: '/tokens', label: 'Tokens' }, { to: '/theme', label: 'Theme builder' }, { to: '/accessibility', label: 'Accessibility' }] },
  { title: 'Components', items: COMPONENTS.map(c => ({ to: `/components/${c.id}`, label: c.name })) },
]

export function useApplyTheme() {
  const t = useAppSelector(s => s.ui.theme)
  useEffect(() => {
    const r = document.documentElement, acc = accent(t.hue, t.dark)
    r.classList.toggle('dark', t.dark)
    r.style.setProperty('--acc', acc)
    r.style.setProperty('--acc-ink', contrast(acc, '#ffffff') >= 4.5 ? '#ffffff' : '#12131a')
    r.style.setProperty('--r', `${t.radius}px`)
    r.style.setProperty('--ctl', { compact: '36px', comfy: '44px', roomy: '52px' }[t.density])
  }, [t])
}

function Sidebar() {
  const d = useAppDispatch()
  return (
    <nav aria-label="Docs" className="scroll-thin h-full overflow-y-auto p-5">
      {GROUPS.map(g => (
        <div key={g.title} className="mb-6">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-mut">{g.title}</p>
          {g.items.map(i => <NavLink key={i.to} to={i.to} end onClick={() => d(act.setNav(false))} className={({ isActive }) => cx('block rounded-[var(--r)] px-3 py-2 text-[15px] transition', isActive ? 'bg-acc/10 font-medium text-acc' : 'text-mut hover:text-ink')}>{i.label}</NavLink>)}
        </div>
      ))}
    </nav>
  )
}

export function Layout({ children }: { children?: ReactNode }) {
  useApplyTheme()
  const dark = useAppSelector(s => s.ui.theme.dark); const nav = useAppSelector(s => s.ui.nav); const d = useAppDispatch()
  return (
    <div className="flex h-full flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-acc focus:px-3 focus:py-2 focus:text-acc-ink">Skip to content</a>
      <header className="flex h-16 flex-none items-center gap-3 border-b border-line bg-bg/80 px-4 backdrop-blur lg:px-8">
        <IconButton label="Open menu" className="lg:hidden" onClick={() => d(act.setNav(true))}><Menu size={20} /></IconButton>
        <NavLink to="/"><Logo /></NavLink>
        <span className="rounded-full border border-line px-2 py-0.5 text-xs text-mut">v1.0</span>
        <div className="ml-auto flex items-center gap-1">
          <NavLink to="/theme" className="hidden rounded-[var(--r)] px-3 py-2 text-sm text-mut hover:text-ink sm:block">Theme builder</NavLink>
          <a href="https://github.com/juanjoseholguin/atlas-ui" target="_blank" rel="noreferrer" className="hidden rounded-[var(--r)] px-3 py-2 text-sm text-mut hover:text-ink sm:block">GitHub</a>
          <IconButton label={dark ? 'Light mode' : 'Dark mode'} onClick={() => d(act.toggleTheme())}>{dark ? <Sun size={18} /> : <Moon size={18} />}</IconButton>
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[250px] flex-none border-r border-line lg:block"><Sidebar /></aside>
        {nav && <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => d(act.setNav(false))}><aside className="anim-rise h-full w-[270px] border-r border-line bg-panel" onClick={e => e.stopPropagation()}><Sidebar /></aside></div>}
        <main id="main" className="scroll-thin min-h-0 flex-1 overflow-y-auto px-4 py-8 lg:px-12">{children ?? <div className="mx-auto max-w-5xl"><Outlet /></div>}</main>
      </div>
      <Toasts />
    </div>
  )
}
