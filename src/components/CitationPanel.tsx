import { useState } from 'react'
import type { Publication } from '../data/types'
import { useI18n } from '../i18n/useI18n'
import {
  CITATION_STYLES,
  CITATION_STYLE_LABELS,
  formatCitation,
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
  const { t } = useI18n()
  const [style, setStyle] = useState<CitationStyle>('apa')
  const text = formatCitation(pub, style)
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
          key={style}
          text={text}
          label={t('copy.button', { style: CITATION_STYLE_LABELS[style] })}
        />
      </div>
    </div>
  )
}
