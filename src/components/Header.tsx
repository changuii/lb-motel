import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { navItems } from '../data/site.ts'

const Header = () => {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 페이지 이동하면 모바일 메뉴 닫기 (렌더 중 상태 조정, effect 불필요)
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setOpen(false)
  }

  // 메인 히어로 위에서만 투명 헤더
  const overHero = pathname === '/' && !scrolled && !open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        overHero ? 'bg-transparent text-white' : 'bg-ivory/90 text-ink shadow-[0_1px_0_rgba(43,36,32,0.08)] backdrop-blur-xl'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:h-20">
        <Link to="/" className="flex items-center gap-2.5" aria-label="LB 모텔 홈">
          <img src="/logo-mark.webp" alt="" width={32} height={32} className="size-8 rounded-lg" />
          <span className="font-serif text-xl font-semibold tracking-wide lg:text-2xl">LB Motel</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="주요 메뉴">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-[15px] font-medium transition ${
                  isActive ? (overHero ? 'bg-white/15' : 'bg-ink/[0.06]') : 'opacity-80 hover:opacity-100'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-10 place-items-center md:hidden"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink/10 px-6 pb-6 md:hidden" aria-label="모바일 메뉴">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `block py-4 text-lg font-semibold ${isActive ? 'text-brass' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Header
