import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { Layout } from '../components/Layout'
import { LanguageProvider } from './LanguageProvider'
import { localizeProfile } from '../lib/localize'
import { profile } from '../data/local/seed/profile'

describe('언어 전환', () => {
  it('EN 버튼을 누르면 메뉴가 영어로 바뀌고, 한국어 버튼으로 되돌린다', async () => {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <MemoryRouter>
          <Layout />
        </MemoryRouter>
      </LanguageProvider>,
    )
    expect(screen.getAllByText('스포츠 소비 행동과학 연구실').length).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: 'English' }))
    expect(screen.getAllByText('Sport Consumer Behavioral Science Lab').length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Publications' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')

    await user.click(screen.getByRole('button', { name: '한국어' }))
    expect(screen.getByRole('link', { name: '논문' })).toBeInTheDocument()
  })

  it('프로필 데이터는 언어에 따라 이름·직위가 바뀐다', () => {
    expect(localizeProfile(profile, 'ko').name).toBe('정권혁')
    expect(localizeProfile(profile, 'ko').affiliation).toBe('계명대학교 체육대학 스포츠마케팅학과')
    expect(localizeProfile(profile, 'en').title).toBe('Assistant Professor')
  })
})
