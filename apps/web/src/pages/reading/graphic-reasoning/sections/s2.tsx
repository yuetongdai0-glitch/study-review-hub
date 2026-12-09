import type { ReactElement } from 'react'
import S2Part1 from './s2Part1'
import S2Part2 from './s2Part2'
import S2Part3 from './s2Part3'
import S2Part4 from './s2Part4'
import S2Part5 from './s2Part5'

/**
 * 第 2 节正文（拆分聚合）
 *
 * @returns 该节正文。
 */
export default function S3(): ReactElement {
  return (
    <>
      <S2Part1 />
      <S2Part2 />
      <S2Part3 />
      <S2Part4 />
      <S2Part5 />
    </>
  )
}
