import { useContext } from 'react'
import { ServicesContext } from './servicesContext'

export function useServices() {
  return useContext(ServicesContext)
}
