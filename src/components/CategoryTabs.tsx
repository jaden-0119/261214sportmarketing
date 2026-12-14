import { Link } from 'react-router'
import { PUB_CATEGORIES, type PubCategory } from '../lib/pubCategory'
import { useI18n } from '../i18n/useI18n'

/** 논문 분류 4개를 한 줄로 보여 주는 탭. 좁은 화면에서는 가로로 스크롤된다. */
export function CategoryTabs({ active }: { active: PubCategory }) {
  const { t } = useI18n()
  const tabs = PUB_CATEGORIES.map((c) => ({
    id: c,
    to: `/publications?cat=${c}`,
    label: t(`cat.${c}` as const),
  }))
  return (
    <nav aria-label={t('cat.label')} className="mb-6 overflow-x-auto">
      <ul className="flex min-w-max gap-2 border-b border-slate-200">
        {tabs.map((tab) => {
          const current = tab.id === active
          return (
            <li key={tab.id}>
              <Link
                to={tab.to}
                aria-current={current ? 'page' : undefined}
                className={`-mb-px block whitespace-nowrap border-b-4 px-4 py-3 text-sm font-semibold transition ${
                  current
                    ? 'border-km-red text-km-blue-900'
                    : 'border-transparent text-muted hover:text-km-blue-900'
                }`}
              >
                {tab.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
