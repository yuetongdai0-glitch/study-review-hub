import type { ReactElement } from 'react'
import CentralCases from './centralCases'
import CentralFlows from './centralFlows'
import CentralOptions from './centralOptions'
import CentralOptionTypes from './centralOptionTypes'
import CentralPatterns from './centralPatterns'
import CentralStructure from './centralStructure'

/**
 * 中心理解题（33555 + 264111）：按结构与选项分析拆分子模块组合呈现。
 *
 * @returns 该节正文。
 */
export default function S2(): ReactElement {
  return (
    <>
      <h2><span className="icon">🎯</span> 中心理解题</h2>
      <CentralStructure />
      <CentralPatterns />
      <CentralFlows />
      <CentralOptions />
      <CentralOptionTypes />
      <CentralCases />
    </>
  )
}
