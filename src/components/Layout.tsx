import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useI18n } from '../i18n/useI18n'
import { AuthBar } from './AuthBar'
import { LanguageToggle } from './LanguageToggle'

const navItems = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/publications', key: 'nav.publications', end: false },
  { to: '/projects', key: 'nav.projects', end: false },
  { to: '/cv', key: 'nav.cv', end: false },
  { to: '/about', key: 'nav.about', end: false },
] as const

export function Layout() {
  const { pathname } = useLocation()
  const { t } = useI18n()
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
        {t('skip')}
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2.5">
          <Link to="/" className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-md bg-km-blue-900 font-serif text-sm font-bold text-km-red-light"
            >
              SC
            </span>
            <span className="font-serif text-lg font-bold text-km-blue-900">{t('brand')}</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <AuthBar />
            <LanguageToggle />
          </div>
          <nav aria-label={t('nav.main')} className="order-last w-full sm:order-none sm:w-auto">
            <ul className="-mb-px flex gap-1 overflow-x-auto">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `block whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-km-red text-km-blue-900'
                          : 'border-transparent text-muted hover:text-km-blue-900'
                      }`
                    }
                  >
                    {t(item.key)}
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

      <footer className="border-t-4 border-km-red bg-km-blue-950 text-sm text-slate-300">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-base font-semibold text-white">{t('brand')}</p>
          <p className="text-slate-400">{t('footer.sample')}</p>
        </div>
      </footer>
    </div>
  )
}
