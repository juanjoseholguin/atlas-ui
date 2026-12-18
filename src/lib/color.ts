/** Utilidades de color: escala por tono y contraste WCAG 2.2. */
export const hsl = (h: number, s: number, l: number) => {
  s /= 100; l /= 100
  const k = (n: number) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l)
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  return '#' + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('')
}
export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const
const L = [97, 93, 85, 75, 64, 54, 46, 38, 28, 18]
export const scale = (hue: number, sat = 78) => STEPS.map((s, i) => ({ step: s, hex: hsl(hue, i < 2 ? sat - 10 : sat, L[i]) }))
const lin = (c: number) => { c /= 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4 }
export const lum = (hex: string) => { const n = parseInt(hex.slice(1), 16); return .2126 * lin(n >> 16) + .7152 * lin((n >> 8) & 255) + .0722 * lin(n & 255) }
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) }
export const grade = (r: number, large = false) => r >= (large ? 4.5 : 7) ? 'AAA' : r >= (large ? 3 : 4.5) ? 'AA' : 'Fail'
export const isHex = (v: string) => /^#[0-9a-f]{6}$/i.test(v)

/** Accent for a hue that always reaches 4.5:1 on the page background: lightness moves until it passes. */
export function accent(hue: number, dark: boolean) {
  const bg = dark ? '#13141a' : '#ffffff'
  let l = dark ? 66 : 52
  while (contrast(hsl(hue, 78, l), bg) < 4.5 && l > 20 && l < 90) l += dark ? 2 : -2
  return hsl(hue, 78, l)
}
