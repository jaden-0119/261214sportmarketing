import { useState } from 'react'
import type { Publication } from '../data/types'
import { useI18n } from '../i18n/useI18n'
import {
  CITATION_STYLES,
  CITATION_STYLE_LABELS,
  citationVersions,
  formatCitation,
  hasDistinctCitationLanguages,
  type CitationLang,
  type CitationStyle,
} from '../lib/citation'
import { CopyCitationButton } from './CopyCitationButton'

const NOTE_KEYS: Record<
  CitationStyle,
  'pub.citeNote' | 'cite.noteVancouver' | 'cite.noteRis' | 'cite.noteBibtex'
> = {
  apa: 'pub.citeNote',
  harvard: 'pub.citeNote',
  vancouver: 'cite.noteVancouver',
  ris: 'cite.noteRis',
  bibtex: 'cite.noteBibtex',
}

/** 인용 형식(APA·Vancouver·Harvard·RIS·BibTeX)을 골라 보고 복사하는 영역. */
export function CitationPanel({ pub }: { pub: Publication }) {
  const { t, lang } = useI18n()
  const [style, setStyle] = useState<CitationStyle>('apa')
  // KCI 논문은 한국어판/영어판 중 골라 복사할 수 있다. 처음에는 화면 언어를 따른다.
  const [citeLang, setCiteLang] = useState<CitationLang>(lang)
  const chooseLang = hasDistinctCitationLanguages(pub)
  const target = chooseLang ? citationVersions(pub)[citeLang] : pub
  const text = formatCitation(target, style)
  const langName = citeLang === 'ko' ? t('cite.langKo') : t('cite.langEn')
  const isCode = style === 'ris' || style === 'bibtex'

  return (
    <div className="mt-4">
      <div role="group" aria-label={t('pub.cite')} className="flex flex-wrap gap-1.5">
        {CITATION_STYLES.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={style === s}
            onClick={() => setStyle(s)}
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              style === s
                ? 'border-km-blue-900 bg-km-blue-900 text-white'
                : 'border-km-blue-100 bg-white text-km-blue-900 hover:bg-km-blue-50'
            }`}
          >
            {CITATION_STYLE_LABELS[s]}
          </button>
        ))}
      </div>
      {chooseLang && (
        <div role="group" aria-label={t('cite.lang')} className="mt-2 flex items-center gap-1.5">
          <span className="mr-1 text-sm text-muted">{t('cite.lang')}</span>
          {(['ko', 'en'] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={citeLang === l}
              onClick={() => setCiteLang(l)}
              className={`rounded-md border px-2.5 py-0.5 text-sm transition-colors ${
                citeLang === l
                  ? 'border-km-red bg-km-red-50 font-medium text-km-red-700'
                  : 'border-km-blue-100 bg-white text-muted hover:bg-km-blue-50'
              }`}
            >
              {l === 'ko' ? t('cite.langKo') : t('cite.langEn')}
            </button>
          ))}
        </div>
      )}
      {isCode ? (
        <pre
          data-testid="citation-text"
          className="mt-3 overflow-x-auto rounded-lg border-l-4 border-km-red bg-km-blue-50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap"
        >
          {text}
        </pre>
      ) : (
        <p
          data-testid="citation-text"
          className="mt-3 rounded-lg border-l-4 border-km-red bg-km-blue-50 p-4 font-serif text-sm leading-relaxed"
        >
          {text}
        </p>
      )}
      <p className="mt-1 text-xs text-slate-600">{t(NOTE_KEYS[style])}</p>
      <div className="mt-2">
        <CopyCitationButton
          key={`${style}-${citeLang}`}
          text={text}
          label={
            t('copy.button', { style: CITATION_STYLE_LABELS[style] }) +
            (chooseLang ? ` (${langName})` : '')
          }
        />
      </div>
    </div>
  )
}
