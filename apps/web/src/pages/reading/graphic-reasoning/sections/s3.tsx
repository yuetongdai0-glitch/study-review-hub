import type { ReactElement } from 'react'
import S3Part1 from './s3Part1'
import S3Part2 from './s3Part2'
import S3Part3 from './s3Part3'

/**
 * 第 3 节正文（拆分聚合）
 *
 * @returns 该节正文。
 */
export default function S4(): ReactElement {
  return (
    <>
      <S3Part1 />
      <S3Part2 />
      <S3Part3 />
    </>
  )
}
