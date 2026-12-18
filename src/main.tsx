import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/geist'
import '@fontsource/space-grotesk/700.css'
import './index.css'
import { store } from './store'
import { Layout } from './components/Layout'
import { Skeleton } from './components/ui'

const Home = lazy(() => import('./pages/Home'))
const Tokens = lazy(() => import('./pages/Tokens'))
const Theme = lazy(() => import('./pages/Theme'))
const Doc = lazy(() => import('./pages/Doc'))
const A11y = lazy(() => import('./pages/A11y'))
const Loading = () => <div className="grid gap-4"><Skeleton className="h-12 w-72" /><Skeleton className="h-72" /></div>

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            {([['/', Home], ['/tokens', Tokens], ['/theme', Theme], ['/components/:name', Doc], ['/accessibility', A11y], ['*', Home]] as const).map(([path, C]) => (
              <Route key={path} path={path} element={<Suspense fallback={<Loading />}><C /></Suspense>} />
            ))}
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
