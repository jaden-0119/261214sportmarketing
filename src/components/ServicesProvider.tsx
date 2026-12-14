import type { ReactNode } from 'react'
import type { DataServices } from '../data/repository'
import { ServicesContext } from '../hooks/servicesContext'

export function ServicesProvider({
  value,
  children,
}: {
  value: DataServices
  children: ReactNode
}) {
  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>
}
