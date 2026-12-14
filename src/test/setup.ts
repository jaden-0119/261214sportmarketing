import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// 각 테스트가 끝나면 화면을 정리하고 localStorage를 비워 테스트끼리 영향을 주지 않게 한다.
afterEach(() => {
  cleanup()
  window.localStorage.clear()
})
