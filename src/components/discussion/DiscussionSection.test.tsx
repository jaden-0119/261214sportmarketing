import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ServicesProvider } from '../ServicesProvider'
import { LocalAuthService } from '../../data/local/LocalAuthService'
import { LocalDiscussionRepository } from '../../data/local/LocalDiscussionRepository'
import { LocalPortfolioRepository } from '../../data/local/LocalPortfolioRepository'
import type { DataServices } from '../../data/repository'
import { DiscussionSection } from './DiscussionSection'

function setup() {
  const auth = new LocalAuthService()
  const services: DataServices = {
    portfolio: new LocalPortfolioRepository(),
    discussion: new LocalDiscussionRepository(() => auth.getCurrentUser()),
    auth,
  }
  render(
    <ServicesProvider value={services}>
      <DiscussionSection targetType="publication" targetId="sample-pub-1" />
    </ServicesProvider>,
  )
  return { auth }
}

describe('DiscussionSection', () => {
  it('비로그인이면 입력창 대신 로그인 안내를 보여 준다', () => {
    setup()
    expect(screen.getByText('로그인 후 참여할 수 있습니다.')).toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('로그인하면 입력창이 나타나고, HTML은 글자 그대로 표시된다', async () => {
    const user = userEvent.setup()
    setup()
    await user.click(screen.getByRole('button', { name: '데모 사용자로 로그인' }))

    const input = await screen.findByRole('textbox', { name: '의견 남기기' })
    await user.type(input, '<b>굵게</b>')
    await user.click(screen.getByRole('button', { name: '댓글 등록' }))

    // 태그가 해석되지 않고 문자열 그대로 보인다(XSS 방지)
    expect(await screen.findByText('<b>굵게</b>')).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.queryByText('굵게', { selector: 'b' })).not.toBeInTheDocument(),
    )
  })
})
