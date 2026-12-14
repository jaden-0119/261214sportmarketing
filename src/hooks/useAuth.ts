import { useCallback, useEffect, useState } from 'react'
import type { UserProfile } from '../data/types'
import { useServices } from './useServices'

/** 현재 로그인 사용자와 로그인/로그아웃 함수를 제공한다. */
export function useAuth() {
  const { auth } = useServices()
  const [user, setUser] = useState<UserProfile | null>(() => auth.getCurrentUser())

  useEffect(() => auth.onAuthChange(setUser), [auth])

  const signIn = useCallback(() => auth.signIn(), [auth])
  const signOut = useCallback(() => auth.signOut(), [auth])

  return { user, signIn, signOut, isDemo: auth.isDemo }
}
