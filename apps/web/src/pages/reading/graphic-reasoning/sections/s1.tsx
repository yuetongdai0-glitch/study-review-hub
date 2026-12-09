import type { ReactElement } from 'react'
import S1Part1 from './s1Part1'
import S1Part2 from './s1Part2'
import S1Part3 from './s1Part3'
import S1Part4 from './s1Part4'
import S1Part5 from './s1Part5'
import S1Part6 from './s1Part6'

/**
 * 第 1 节正文（拆分聚合）
 *
 * @returns 该节正文。
 */
export default function S2(): ReactElement {
  return (
    <>
      <S1Part1 />
      <S1Part2 />
      <S1Part3 />
      <S1Part4 />
      <S1Part5 />
      <S1Part6 />
    </>
  )
}
