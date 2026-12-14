import { createContext } from 'react'
import { services } from '../data'
import type { DataServices } from '../data/repository'

/**
 * 화면에 데이터 서비스를 전달하는 통로.
 * 기본값은 data/index.ts의 팩토리 결과이고, 테스트에서는 ServicesProvider로 가짜 서비스를 넣는다.
 */
export const ServicesContext = createContext<DataServices>(services)
