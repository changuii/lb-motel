import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { ReactLenis, useLenis } from 'lenis/react'
import { useReducedMotion } from 'motion/react'
import { Analytics } from '@vercel/analytics/react'
import AppRoutes from './routes/AppRoutes.tsx'
import Header from './components/Header.tsx'
import Footer from './components/Footer.tsx'
import { pages } from './data/site.ts'

// 라우트 이동 시 맨 위로 + 탭 제목/설명 갱신 (첫 로드는 prerender HTML이 이미 갖고 있음)
function RouteEffects() {
  const { pathname } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, lenis])

  useEffect(() => {
    const meta = pages[pathname.replace(/(.)\/$/, '$1')]
    document.title = meta?.title ?? '페이지를 찾을 수 없습니다 | LB 모텔'
    if (meta) document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [pathname])

  return null
}

function App() {
  const reduceMotion = useReducedMotion()

  return (
    <>
      {!reduceMotion && <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 0.9 }} />}
      <RouteEffects />
      <Analytics />
      <Header />
      <main>
        <AppRoutes />
      </main>
      <Footer />
    </>
  )
}

export default App
