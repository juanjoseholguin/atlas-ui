import { useEffect, useId, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { X, CheckCircle2, Info, AlertTriangle } from 'lucide-react'
import { act, useAppDispatch, useAppSelector } from '../store'

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')
export { cx }

export function Logo({ size = 28, word = true }: { size?: number; word?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="var(--acc)" />
        <circle cx="32" cy="32" r="17" fill="none" stroke="var(--acc-ink)" strokeWidth="4" />
        <ellipse cx="32" cy="32" rx="7" ry="17" fill="none" stroke="var(--acc-ink)" strokeWidth="4" />
        <path d="M15 32h34" stroke="var(--acc-ink)" strokeWidth="4" />
      </svg>
      {word && <span className="font-display text-[22px] leading-none">Atlas UI</span>}
    </span>
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'sm' | 'md'; icon?: ReactNode }
export function Button({ variant = 'primary', size = 'md', icon, className, children, ...p }: BtnProps) {
  const v = {
    primary: 'bg-acc text-acc-ink hover:brightness-110 shadow-[0_1px_0_rgba(255,255,255,.25)_inset]',
    secondary: 'bg-raise text-ink border border-line hover:border-mut/50',
    ghost: 'text-ink hover:bg-raise',
    danger: 'bg-bad/12 text-bad border border-bad/30 hover:bg-bad/20',
  }[variant]
  return (
    <button {...p} className={cx('inline-flex items-center justify-center gap-2 rounded-[var(--r)] font-medium transition disabled:opacity-40 disabled:pointer-events-none', size === 'sm' ? 'h-9 px-3 text-sm' : 'h-[var(--ctl)] px-4 text-[15px]', v, className)}>
      {icon}{children}
    </button>
  )
}

export function IconButton({ label, children, className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <span className="group relative inline-flex">
      <button aria-label={label} {...p} className={cx('grid h-10 w-10 place-items-center rounded-[var(--r)] text-mut transition hover:bg-raise hover:text-ink', className)}>{children}</button>
      <Tip>{label}</Tip>
    </span>
  )
}

export const Tip = ({ children }: { children: ReactNode }) => (
  <span role="tooltip" className="pointer-events-none absolute left-1/2 top-full z-50 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-xs text-bg opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">{children}</span>
)

type Field = { label: string; hint?: string; error?: string }
export function Input({ label, hint, error, className, ...p }: InputHTMLAttributes<HTMLInputElement> & Field) {
  const id = useId()
  return (
    <label htmlFor={id} className={cx('grid gap-1.5', className)}>
      <span className="text-sm font-medium">{label}</span>
      <input id={id} aria-invalid={!!error} aria-describedby={hint || error ? id + 'h' : undefined} {...p}
        className={cx('h-[var(--ctl)] rounded-[var(--r)] border bg-panel px-3.5 text-[15px] outline-none transition placeholder:text-mut/70 focus:border-acc', error ? 'border-bad' : 'border-line')} />
      {(error || hint) && <span id={id + 'h'} className={cx('text-xs', error ? 'text-bad' : 'text-mut')}>{error || hint}</span>}
    </label>
  )
}
export function Textarea({ label, hint, className, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement> & Field) {
  const id = useId()
  return (
    <label htmlFor={id} className={cx('grid gap-1.5', className)}>
      <span className="text-sm font-medium">{label}</span>
      <textarea id={id} {...p} className="min-h-24 rounded-[var(--r)] border border-line bg-panel px-3.5 py-2.5 text-[15px] outline-none focus:border-acc" />
      {hint && <span className="text-xs text-mut">{hint}</span>}
    </label>
  )
}
export function Select({ label, children, className, ...p }: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  const id = useId()
  return (
    <label htmlFor={id} className={cx('grid gap-1.5', className)}>
      <span className="text-sm font-medium">{label}</span>
      <select id={id} {...p} className="h-[var(--ctl)] rounded-[var(--r)] border border-line bg-panel px-3 text-[15px] outline-none focus:border-acc">{children}</select>
    </label>
  )
}

export function Toggle({ checked, onChange, label, desc, hideLabel }: { checked: boolean; onChange: (v: boolean) => void; label: string; desc?: string; hideLabel?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={hideLabel ? label : undefined} onClick={() => onChange(!checked)} className="flex w-full items-center justify-between gap-4 rounded-[var(--r)] py-2 text-left">
      <span className={hideLabel ? 'sr-only' : ''}><span className="block text-[15px] font-medium">{label}</span>{desc && <span className="block text-sm text-mut">{desc}</span>}</span>
      <span className={cx('relative h-7 w-12 flex-none rounded-full transition', checked ? 'bg-acc' : 'bg-line')}>
        <span className={cx('absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all', checked ? 'left-6' : 'left-1')} />
      </span>
    </button>
  )
}

export function Slider({ label, value, onChange, left, right }: { label: string; value: number; onChange: (v: number) => void; left: string; right: string }) {
  const id = useId()
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-[15px] font-medium">{label}</label>
      <input id={id} type="range" min={0} max={100} value={value} onChange={e => onChange(+e.target.value)} className="accent-[var(--acc)]" />
      <div className="flex justify-between text-xs text-mut"><span>{left}</span><span>{right}</span></div>
    </div>
  )
}

const tones = { neutral: 'bg-raise text-mut', acc: 'bg-acc/15 text-acc', ok: 'bg-ok/15 text-ok', warn: 'bg-warn/15 text-warn', bad: 'bg-bad/15 text-bad', beam: 'bg-beam/15 text-beam' }
export const Badge = ({ tone = 'neutral', children, dot }: { tone?: keyof typeof tones; children: ReactNode; dot?: boolean }) => (
  <span className={cx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium', tones[tone])}>
    {dot && <span className="h-1.5 w-1.5 rounded-full bg-current pulse-dot" />}{children}
  </span>
)

const avBg = ['#ff6b4a', '#f2b705', '#4fd18f', '#7aa7ff', '#c084fc', '#ffc861']
export function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const i = name.split(' ').map(p => p[0]).slice(0, 2).join('')
  const c = avBg[[...name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % avBg.length]
  return <span aria-hidden="true" className="grid flex-none place-items-center rounded-full font-semibold text-[#111]" style={{ width: size, height: size, background: c, fontSize: size * .38 }}>{i}</span>
}

export const Card = ({ children, className, title, action }: { children: ReactNode; className?: string; title?: string; action?: ReactNode }) => (
  <section className={cx('rounded-[calc(var(--r)+6px)] border border-line bg-panel p-5', className)}>
    {title && <header className="mb-4 flex items-center justify-between gap-3"><h2 className="text-[15px] font-semibold">{title}</h2>{action}</header>}
    {children}
  </section>
)

export function Tabs<T extends string>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: { id: T; label: string; count?: number }[] }) {
  return (
    <div role="tablist" className="flex gap-1 border-b border-line">
      {items.map(it => (
        <button key={it.id} role="tab" aria-selected={value === it.id} onClick={() => onChange(it.id)}
          className={cx('-mb-px flex items-center gap-2 border-b-2 px-3 pb-2.5 pt-1 text-sm font-medium transition', value === it.id ? 'border-acc text-ink' : 'border-transparent text-mut hover:text-ink')}>
          {it.label}{it.count != null && <span className="rounded-full bg-raise px-1.5 text-xs text-mut">{it.count}</span>}
        </button>
      ))}
    </div>
  )
}

export function Segmented<T extends string>({ value, onChange, items, label }: { value: T; onChange: (v: T) => void; items: { id: T; label: string }[]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-[var(--r)] bg-raise p-1">
      {items.map(it => (
        <button key={it.id} role="radio" aria-checked={value === it.id} onClick={() => onChange(it.id)}
          className={cx('h-8 rounded-lg px-3 text-sm font-medium transition', value === it.id ? 'bg-panel text-ink shadow-sm' : 'text-mut hover:text-ink')}>{it.label}</button>
      ))}
    </div>
  )
}

export function Modal({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    ref.current?.querySelector<HTMLElement>('input,select,textarea,button')?.focus()
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); prev?.focus() }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4 backdrop-blur-sm" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={title} className="anim-rise w-full max-w-lg rounded-[calc(var(--r)+6px)] border border-line bg-panel shadow-2xl">
        <header className="flex items-center justify-between border-b border-line px-5 py-4"><h2 className="text-lg font-semibold">{title}</h2><IconButton label="Close" onClick={onClose}><X size={18} /></IconButton></header>
        <div className="grid gap-4 px-5 py-5">{children}</div>
        {footer && <footer className="flex justify-end gap-2 border-t border-line px-5 py-4">{footer}</footer>}
      </div>
    </div>
  )
}

export function Toasts() {
  const toasts = useAppSelector(s => s.ui.toasts)
  const d = useAppDispatch()
  useEffect(() => {
    if (!toasts.length) return
    const t = setTimeout(() => d(act.dismiss(toasts[0].id)), 3200)
    return () => clearTimeout(t)
  }, [toasts, d])
  return (
    <div aria-live="polite" className="fixed bottom-5 right-5 z-[60] grid gap-2">
      {toasts.map(t => (
        <div key={t.id} className="anim-rise flex items-center gap-3 rounded-[var(--r)] border border-line bg-panel px-4 py-3 text-sm shadow-xl">
          {t.tone === 'ok' ? <CheckCircle2 size={18} className="text-ok" /> : t.tone === 'bad' ? <AlertTriangle size={18} className="text-bad" /> : <Info size={18} className="text-beam" />}
          {t.text}
        </div>
      ))}
    </div>
  )
}

export const Skeleton = ({ className }: { className?: string }) => <div className={cx('skeleton rounded-lg', className)} />
export const Progress = ({ value, label }: { value: number; label: string }) => (
  <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-raise">
    <div className="h-full rounded-full bg-acc transition-all" style={{ width: `${value}%` }} />
  </div>
)
export const Kbd = ({ children }: { children: ReactNode }) => <kbd className="rounded-md border border-line bg-raise px-1.5 py-0.5 font-sans text-[11px] text-mut">{children}</kbd>
export const Empty = ({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) => (
  <div className="grid place-items-center gap-3 rounded-[calc(var(--r)+6px)] border border-dashed border-line px-6 py-12 text-center">
    <span className="grid h-12 w-12 place-items-center rounded-[calc(var(--r)+6px)] bg-raise text-mut">{icon}</span>
    <div><p className="font-semibold">{title}</p><p className="mt-1 max-w-sm text-sm text-mut">{text}</p></div>{action}
  </div>
)
export const PageHead = ({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div><h1 className="font-display text-[44px] leading-[.95] tracking-tight">{title}</h1>{sub && <p className="mt-2 max-w-2xl text-mut">{sub}</p>}</div>
    {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
  </div>
)
