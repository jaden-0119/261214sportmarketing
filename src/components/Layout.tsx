import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'
import { AuthBar } from './AuthBar'

const navItems = [
  { to: '/', label: '홈', end: true },
  { to: '/publications', label: '논문', end: false },
  { to: '/projects', label: '연구 프로젝트', end: false },
  { to: '/about', label: '연구실 소개', end: false },
]

export function Layout() {
  const { pathname } = useLocation()

  // 페이지를 이동하면 맨 위로 스크롤한다.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        본문 바로가기
      </a>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
          <Link to="/" className="text-lg font-bold text-blue-900">
            스포츠마케팅 연구실
          </Link>
          <nav aria-label="주 메뉴">
            <ul className="flex flex-wrap gap-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `block rounded px-3 py-2 text-sm font-medium ${
                        isActive ? 'bg-blue-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <AuthBar />
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-600">
        현재 화면의 논문·프로젝트는 모두 샘플 데이터입니다.
      </footer>
    </div>
  )
}
