import { useState, type ReactNode } from 'react'
import { Plus, Bell } from 'lucide-react'
import { act, useAppDispatch } from '../store'
import { Avatar, Badge, Button, IconButton, Input, Modal, Progress, Segmented, Select, Tabs, Toggle } from '../components/ui'

type Ctl = { key: string; label: string; options: string[] }
export type Comp = { id: string; name: string; desc: string; ctls: Ctl[]; render: (p: Record<string, string>) => ReactNode; code: (p: Record<string, string>) => string; a11y: string[]; dos: [string, string] }

function ModalDemo({ size }: { size: string }) {
  const [o, setO] = useState(false); const d = useAppDispatch()
  return <><Button onClick={() => setO(true)}>Open {size} dialog</Button><Modal open={o} onClose={() => setO(false)} title="Archive project?" footer={<><Button variant="ghost" onClick={() => setO(false)}>Cancel</Button><Button onClick={() => { setO(false); d(act.toast('Project archived')) }}>Archive project</Button></>}><p className="text-mut">You can restore it from Settings for 30 days.</p></Modal></>
}
function ToggleDemo({ desc }: { desc: string }) { const [v, setV] = useState(true); return <div className="w-80"><Toggle label="Email notifications" desc={desc === 'yes' ? 'Weekly summary every Monday' : undefined} checked={v} onChange={setV} /></div> }
function TabsDemo() { const [v, setV] = useState<'a' | 'b' | 'c'>('a'); return <Tabs value={v} onChange={setV} items={[{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Activity', count: 4 }, { id: 'c', label: 'Settings' }]} /> }
function SegDemo() { const [v, setV] = useState<'d' | 'w' | 'm'>('w'); return <Segmented label="Range" value={v} onChange={setV} items={[{ id: 'd', label: 'Day' }, { id: 'w', label: 'Week' }, { id: 'm', label: 'Month' }]} /> }
function ToastDemo({ tone }: { tone: string }) { const d = useAppDispatch(); return <Button variant="secondary" onClick={() => d(act.toast(tone === 'bad' ? 'Upload failed. Try again.' : tone === 'info' ? '3 new comments' : 'Changes saved', tone as 'ok'))}>Show toast</Button> }

export const COMPONENTS: Comp[] = [
  { id: 'button', name: 'Button', desc: 'Triggers an action. Use one primary button per view.', ctls: [{ key: 'variant', label: 'Variant', options: ['primary', 'secondary', 'ghost', 'danger'] }, { key: 'size', label: 'Size', options: ['md', 'sm'] }, { key: 'icon', label: 'Icon', options: ['no', 'yes'] }],
    render: p => <Button variant={p.variant as 'primary'} size={p.size as 'md'} icon={p.icon === 'yes' ? <Plus size={16} /> : undefined}>Create project</Button>,
    code: p => `<Button variant="${p.variant}" size="${p.size}"${p.icon === 'yes' ? ' icon={<Plus />}' : ''}>\n  Create project\n</Button>`,
    a11y: ['Label with a verb: "Create project", never "OK".', 'Focus ring always visible, 2 px offset.', 'Disabled buttons keep 40% opacity and lose pointer events.'], dos: ['One primary action, clear verb', 'Three primary buttons side by side'] },
  { id: 'icon-button', name: 'Icon button', desc: 'A compact action with a required tooltip and accessible name.', ctls: [{ key: 'icon', label: 'Icon', options: ['bell', 'plus'] }],
    render: p => <IconButton label={p.icon === 'bell' ? 'Notifications' : 'Add item'}>{p.icon === 'bell' ? <Bell size={18} /> : <Plus size={18} />}</IconButton>,
    code: p => `<IconButton label="${p.icon === 'bell' ? 'Notifications' : 'Add item'}">\n  <${p.icon === 'bell' ? 'Bell' : 'Plus'} />\n</IconButton>`,
    a11y: ['The label becomes aria-label and the tooltip.', 'Hit area is 40 × 40 px minimum.'], dos: ['Familiar icons with a tooltip', 'Abstract icons with no label'] },
  { id: 'input', name: 'Input', desc: 'Single-line text with a visible label, hint and error.', ctls: [{ key: 'state', label: 'State', options: ['default', 'hint', 'error'] }],
    render: p => <div className="w-80"><Input label="Work email" placeholder="ana@studio.com" hint={p.state === 'hint' ? 'We only use it to send invoices' : undefined} error={p.state === 'error' ? 'This email is missing a domain, like @studio.com' : undefined} /></div>,
    code: p => `<Input\n  label="Work email"${p.state === 'hint' ? '\n  hint="We only use it to send invoices"' : ''}${p.state === 'error' ? '\n  error="This email is missing a domain"' : ''}\n/>`,
    a11y: ['Labels are always visible; placeholders only show format.', 'Errors link through aria-describedby and say how to fix it.', 'Validate on blur, clear the error as soon as it is fixed.'], dos: ['"This email is missing a domain"', '"Invalid input"'] },
  { id: 'select', name: 'Select', desc: 'Pick one option from a short list.', ctls: [{ key: 'size', label: 'Options', options: ['4', '2'] }],
    render: p => <div className="w-72"><Select label="Plan">{(p.size === '4' ? ['Free', 'Starter', 'Pro', 'Team'] : ['Monthly', 'Yearly']).map(o => <option key={o}>{o}</option>)}</Select></div>,
    code: () => `<Select label="Plan">\n  <option>Free</option>\n  <option>Pro</option>\n</Select>`,
    a11y: ['Native select: keyboard and screen readers for free.', 'Over 7 options, switch to a searchable combobox.'], dos: ['Short, mutually exclusive options', '30 options with no search'] },
  { id: 'toggle', name: 'Toggle', desc: 'Turns a setting on or off right away.', ctls: [{ key: 'desc', label: 'Description', options: ['yes', 'no'] }],
    render: p => <ToggleDemo desc={p.desc} />, code: p => `<Toggle\n  label="Email notifications"${p.desc === 'yes' ? '\n  desc="Weekly summary every Monday"' : ''}\n  checked={on}\n  onChange={setOn}\n/>`,
    a11y: ['role="switch" with aria-checked.', 'Changes apply instantly; no Save button needed.'], dos: ['Settings that apply right away', 'Choices that need a Submit'] },
  { id: 'tabs', name: 'Tabs', desc: 'Switch between views of the same object.', ctls: [{ key: 'kind', label: 'Kind', options: ['tabs', 'segmented'] }],
    render: p => p.kind === 'tabs' ? <TabsDemo /> : <SegDemo />, code: p => p.kind === 'tabs' ? `<Tabs value={tab} onChange={setTab} items={[\n  { id: 'a', label: 'Overview' },\n  { id: 'b', label: 'Activity', count: 4 },\n]} />` : `<Segmented label="Range" value={range} onChange={setRange} items={[\n  { id: 'd', label: 'Day' },\n  { id: 'w', label: 'Week' },\n]} />`,
    a11y: ['role="tablist" and aria-selected.', 'Segmented controls use role="radiogroup".'], dos: ['2 to 5 short labels', 'Tabs that look like buttons'] },
  { id: 'badge', name: 'Badge', desc: 'A short status label.', ctls: [{ key: 'tone', label: 'Tone', options: ['neutral', 'acc', 'ok', 'warn', 'bad'] }, { key: 'dot', label: 'Live dot', options: ['no', 'yes'] }],
    render: p => <Badge tone={p.tone as 'ok'} dot={p.dot === 'yes'}>{{ neutral: 'Draft', acc: 'New', ok: 'Paid', warn: 'Pending', bad: 'Overdue' }[p.tone]}</Badge>,
    code: p => `<Badge tone="${p.tone}"${p.dot === 'yes' ? ' dot' : ''}>Paid</Badge>`, a11y: ['Never rely on color alone: the text carries the meaning.'], dos: ['One or two words', 'Full sentences in a badge'] },
  { id: 'progress', name: 'Progress', desc: 'Shows how far a task has gone.', ctls: [{ key: 'v', label: 'Value', options: ['25', '60', '100'] }],
    render: p => <div className="w-80"><Progress value={+p.v} label="Upload" /><p className="mt-2 text-sm text-mut">{p.v}% uploaded</p></div>, code: p => `<Progress value={${p.v}} label="Upload" />`,
    a11y: ['role="progressbar" with aria-valuenow.', 'Pair it with text for the exact value.'], dos: ['Tasks longer than 1 second', 'Progress for instant actions'] },
  { id: 'avatar', name: 'Avatar', desc: 'Initials with a stable color per person.', ctls: [{ key: 'size', label: 'Size', options: ['40', '32', '56'] }],
    render: p => <div className="flex -space-x-2">{['Ana Ruiz', 'Leo Park', 'Mia Gómez'].map(n => <span key={n} className="rounded-full ring-2 ring-bg"><Avatar name={n} size={+p.size} /></span>)}</div>, code: p => `<Avatar name="Ana Ruiz" size={${p.size}} />`,
    a11y: ['Decorative: the name is always written next to it.'], dos: ['Initials when there is no photo', 'Random colors on every render'] },
  { id: 'dialog', name: 'Dialog', desc: 'Interrupts to confirm something important.', ctls: [{ key: 'size', label: 'Width', options: ['default'] }],
    render: p => <ModalDemo size={p.size} />, code: () => `<Modal open={open} onClose={close} title="Archive project?"\n  footer={<Button>Archive project</Button>}>\n  You can restore it for 30 days.\n</Modal>`,
    a11y: ['Esc and a click outside close it.', 'Focus moves inside and returns to the trigger.', 'Destructive buttons name the object: "Archive project".'], dos: ['Name the action and the object', '"Are you sure?" with OK / Cancel'] },
  { id: 'toast', name: 'Toast', desc: 'Confirms something happened, then leaves.', ctls: [{ key: 'tone', label: 'Tone', options: ['ok', 'info', 'bad'] }],
    render: p => <ToastDemo tone={p.tone} />, code: p => `dispatch(toast('Changes saved', '${p.tone}'))`,
    a11y: ['Lives in an aria-live="polite" region.', 'Disappears after 3.2 s; never holds an action you can lose.'], dos: ['Short confirmation of what happened', 'Critical errors that vanish'] },
]
