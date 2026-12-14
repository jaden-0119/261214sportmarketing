import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { publications } from '../data/local/seed/publications'
import { LanguageProvider } from '../i18n/LanguageProvider'
import { CitationPanel } from './CitationPanel'

function setup() {
  const pub = publications[0]
  if (!pub) throw new Error('seed publication missing')
  render(
    <LanguageProvider>
      <CitationPanel pub={pub} />
    </LanguageProvider>,
  )
}

describe('CitationPanel', () => {
  it('기본은 APA이고, 형식 버튼 순서는 APA·Vancouver·Harvard·RIS·BibTeX이다', () => {
    setup()
    const names = screen.getAllByRole('button', { pressed: undefined }).map((b) => b.textContent)
    expect(names.slice(0, 5)).toEqual(['APA 7', 'Vancouver', 'Harvard', 'RIS', 'BibTeX'])
    expect(screen.getByRole('button', { name: 'APA 7' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'APA 7 복사' })).toBeInTheDocument()
  })

  it('형식을 바꾸면 인용문과 복사 버튼 이름이 바뀐다', async () => {
    const user = userEvent.setup()
    setup()
    await user.click(screen.getByRole('button', { name: 'RIS' }))
    expect(screen.getByTestId('citation-text')).toHaveTextContent('TY - JOUR')
    expect(screen.getByRole('button', { name: 'RIS 복사' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'BibTeX' }))
    expect(screen.getByTestId('citation-text')).toHaveTextContent('@article{')

    await user.click(screen.getByRole('button', { name: 'Vancouver' }))
    expect(screen.getByTestId('citation-text')).toHaveTextContent('doi:10.3389/fpubh.2026.1979036')
  })
})
