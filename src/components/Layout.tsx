import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { AuthBar } from './AuthBar'

const navItems = [
  { to: '/', label: '홈', end: true },
  { to: '/publications', label: '논문', end: false },
  { to: '/projects', label: '연구 프로젝트', end: false },
  { to: '/about', label: '연구실 소개', end: false },
]

export function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // 페이지를 이동하면 맨 위로 스크롤한다.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        본문 바로가기
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2.5">
          <Link to="/" className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-md bg-navy-900 font-serif text-sm font-bold text-gold-400"
            >
              SM
            </span>
            <span className="font-serif text-lg font-bold text-navy-900">스포츠마케팅 연구실</span>
          </Link>
          <AuthBar />
          <nav aria-label="주 메뉴" className="order-last w-full sm:order-none sm:w-auto">
            <ul className="-mb-px flex gap-1 overflow-x-auto">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `block whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-gold-500 text-navy-900'
                          : 'border-transparent text-muted hover:text-navy-900'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">
        {isHome ? (
          <Outlet />
        ) : (
          <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:py-12">
            <Outlet />
          </div>
        )}
      </main>

      <footer className="bg-navy-950 text-sm text-slate-300">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-base font-semibold text-white">스포츠마케팅 연구실</p>
          <p className="text-slate-400">
            현재 화면의 논문·프로젝트는 모두 <strong className="text-gold-400">샘플 데이터</strong>
            입니다.
          </p>
        </div>
      </footer>
    </div>
  )
}
