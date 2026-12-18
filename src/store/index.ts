import { configureStore, createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux'

type Toast = { id: string; text: string; tone: 'ok' | 'info' | 'bad' }
export type ThemeCfg = { hue: number; radius: number; density: 'compact' | 'comfy' | 'roomy'; dark: boolean }
type UI = { cmdk: boolean; nav: boolean; toasts: Toast[]; theme: ThemeCfg }
const KEY = 'atlas:v1'
const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') as { theme?: ThemeCfg } } catch { return {} } })()

const ui = createSlice({
  name: 'ui',
  initialState: { cmdk: false, nav: false, toasts: [], theme: { hue: 245, radius: 12, density: 'comfy', dark: false, ...saved.theme } } as UI,
  reducers: {
    setTheme: (s, a: PayloadAction<Partial<ThemeCfg>>) => { Object.assign(s.theme, a.payload) },
    resetTheme: s => { s.theme = { hue: 245, radius: 12, density: 'comfy', dark: s.theme.dark } },
    toggleTheme: s => { s.theme.dark = !s.theme.dark },
    setCmdk: (s, a: PayloadAction<boolean>) => { s.cmdk = a.payload },
    setNav: (s, a: PayloadAction<boolean>) => { s.nav = a.payload },
    toast: { reducer: (s, a: PayloadAction<Toast>) => { s.toasts.push(a.payload) }, prepare: (text: string, tone: Toast['tone'] = 'ok') => ({ payload: { id: nanoid(), text, tone } }) },
    dismiss: (s, a: PayloadAction<string>) => { s.toasts = s.toasts.filter(t => t.id !== a.payload) },
  },
})
export const store = configureStore({ reducer: { ui: ui.reducer } })
store.subscribe(() => { try { localStorage.setItem(KEY, JSON.stringify({ theme: store.getState().ui.theme })) } catch { /* private mode */ } })
export const act = ui.actions
export type RootState = ReturnType<typeof store.getState>
export const useAppDispatch = () => useDispatch<typeof store.dispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
