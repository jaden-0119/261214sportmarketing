import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { CvPage } from './CvPage'

describe('CvPage', () => {
  it('학력·경력 등 약력 섹션을 표시한다', async () => {
    render(
      <MemoryRouter>
        <CvPage />
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { name: '학력' })).toBeInTheDocument()
    expect(screen.getByText('계명대학교 체육대학 스포츠마케팅학과 조교수')).toBeInTheDocument()
    expect(screen.getByText('태권도 5단')).toBeInTheDocument()
  })
})
