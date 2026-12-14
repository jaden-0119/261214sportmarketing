import { useEffect, useState } from 'react'

interface AsyncState<T> {
  data: T | null
  error: Error | null
  loading: boolean
}

interface Settled<T> {
  source: () => Promise<T>
  data: T | null
  error: Error | null
}

/**
 * 비동기 데이터 불러오기 훅.
 * load 함수가 바뀌면(useCallback 의존값이 바뀌면) 다시 불러온다.
 * 화면 이동으로 컴포넌트가 사라진 뒤 도착한 응답은 무시한다(cancelled).
 */
export function useAsync<T>(load: () => Promise<T>): AsyncState<T> {
  const [settled, setSettled] = useState<Settled<T> | null>(null)

  useEffect(() => {
    let cancelled = false
    load().then(
      (data) => {
        if (!cancelled) setSettled({ source: load, data, error: null })
      },
      (err: unknown) => {
        if (!cancelled) {
          setSettled({
            source: load,
            data: null,
            error: err instanceof Error ? err : new Error(String(err)),
          })
        }
      },
    )
    return () => {
      cancelled = true
    }
  }, [load])

  // 마지막 응답이 현재 load에 대한 것이 아니면 아직 로딩 중
  const current = settled && settled.source === load ? settled : null
  return {
    data: current?.data ?? null,
    error: current?.error ?? null,
    loading: current === null,
  }
}
