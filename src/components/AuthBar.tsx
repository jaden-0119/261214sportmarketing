import { useAuth } from '../hooks/useAuth'
import { useI18n } from '../i18n/useI18n'

/** 헤더의 로그인 영역. 데모 로그인일 때는 실제 인증이 아님을 반드시 표시한다. */
export function AuthBar() {
  const { user, signIn, signOut, isDemo } = useAuth()
  const { t } = useI18n()

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      {isDemo && (
        <span className="rounded-md bg-km-red-50 px-2 py-1 text-xs font-medium text-km-red-700">
          {t('auth.demoBadge')}
        </span>
      )}
      {user ? (
        <>
          <span className="font-medium text-km-blue-900">{user.displayName}</span>
          <button
            type="button"
            onClick={() => void signOut()}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-slate-700 transition-colors hover:bg-slate-100"
          >
            {t('auth.signOut')}
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => void signIn()}
          className="rounded-md bg-km-blue-900 px-3 py-1.5 font-medium text-white transition-colors hover:bg-km-blue-800"
        >
          {isDemo ? t('auth.demoSignIn') : t('auth.googleSignIn')}
        </button>
      )}
    </div>
  )
}
