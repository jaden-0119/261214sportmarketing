import { useContext, useMemo } from 'react'
import { useI18n } from '../i18n/useI18n'
import { localizedPortfolio } from '../lib/localize'
import { ServicesContext } from './servicesContext'

/** 화면이 쓰는 데이터 서비스. 포트폴리오 데이터는 현재 언어에 맞게 자동 변환된다. */
export function useServices() {
  const services = useContext(ServicesContext)
  const { lang } = useI18n()
  return useMemo(
    () => ({ ...services, portfolio: localizedPortfolio(services.portfolio, lang) }),
    [services, lang],
  )
}
