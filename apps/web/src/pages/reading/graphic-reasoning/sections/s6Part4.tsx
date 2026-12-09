import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 第 6 节 · 第 4 部分
 *
 * @returns 该分节正文。
 */
export default function S6Part4(): ReactElement {
  return (
    <>
            <Block>
        <BlockTitle>补充6. 展开图速记：相对面 + 公共顶点三面数字和</BlockTitle>
        <p>夸夸刷（四）第 18 页、夸夸刷（七）第 118 页反复出现一条速记：<b>中间隔 1 个，或隔 1 列，都是相对面</b>。这条比死记"Z 字型 / 1-4-1"更快：只要两个面之间横着（或竖着）刚好"隔一个"，或中间隔了整整一列/一行，它们就是相对面。</p>
        <p>七 · 第 118 页（24 江苏）把它反过来用：给四个展开图，问"哪个展开图还原成正方体后，存在同一个公共顶点的三个面上的数字之和为 8"——先确定相对面，再把<b>不相对的三面凑成一个顶点</b>去求和。</p>
        <Callout variant="key">速记：<b>隔 1 个 / 隔 1 列 = 相对面</b>。<br />公共顶点上的三个面一定<b>两两相邻</b>（互为邻居），因此挑顶点时要先排掉两两相对的面。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 457 153" role="img" aria-label="相对面速记示意">
            <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
              <rect x={40} y={40} width={30} height={30} /><rect x={70} y={40} width={30} height={30} /><rect x={100} y={40} width={30} height={30} />
            </g>
            <rect x={70} y={40} width={30} height={30} fill="#10b981" stroke="#10b981" />
            <text x={85} y={92} fontSize={12} textAnchor="middle" fill="#10b981">隔 1 个 → 相对面</text>
            <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
              <rect x={220} y={26} width={30} height={30} /><rect x={220} y={56} width={30} height={30} /><rect x={250} y={56} width={30} height={30} /><rect x={250} y={86} width={30} height={30} />
            </g>
            <rect x={220} y={26} width={30} height={30} fill="#f59e0b" stroke="#f59e0b" />
            <rect x={250} y={86} width={30} height={30} fill="#f59e0b" stroke="#f59e0b" />
            <text x={250} y={128} fontSize={12} textAnchor="middle" fill="#f59e0b">隔 1 列 → 相对面</text>
            <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
              <rect x={360} y={26} width={30} height={30} /><rect x={360} y={56} width={30} height={30} /><rect x={390} y={56} width={30} height={30} />
            </g>
            <rect x={360} y={26} width={30} height={30} fill="#2563eb" stroke="#2563eb" />
            <rect x={390} y={56} width={30} height={30} fill="#2563eb" stroke="#2563eb" />
            <text x={390} y={108} fontSize={12} textAnchor="middle" fill="#2563eb">隔 1 列 → 相对面</text>
          </svg>
          <figcaption>图：相对面速记（高亮两格互为相对面）</figcaption>
        </figure>
        <Example>
          <ExampleHeader>📝 例题1 · 公共顶点三面数字和（七 · 24江苏-63%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列是四个正方体的外表面展开图，其中哪个展开图还原成正方体后，存在同一个公共顶点的三个面上的数字之和为 8？</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 404 147" role="img" aria-label="四个展开图选项">
                <g stroke="#1f2937" strokeWidth={1.3} fill="#fff">
                  <rect x={52} y={26} width={26} height={26} /><rect x={78} y={26} width={26} height={26} />
                  <rect x={78} y={52} width={26} height={26} /><rect x={104} y={52} width={26} height={26} /><rect x={130} y={52} width={26} height={26} />
                  <rect x={130} y={78} width={26} height={26} />
                </g>
                <g fontSize={12} textAnchor="middle" fill="#1f2937">
                  <text fill="#1f2937" x={65} y={44}>1</text><text fill="#1f2937" x={91} y={44}>2</text><text fill="#1f2937" x={91} y={70}>3</text><text fill="#1f2937" x={117} y={70}>4</text><text fill="#1f2937" x={143} y={70}>6</text><text fill="#1f2937" x={143} y={96}>5</text>
                </g>
                <g stroke="#1f2937" strokeWidth={1.3} fill="#fff">
                  <rect x={200} y={26} width={26} height={26} /><rect x={226} y={26} width={26} height={26} /><rect x={252} y={26} width={26} height={26} />
                  <rect x={174} y={52} width={26} height={26} /><rect x={200} y={52} width={26} height={26} /><rect x={226} y={52} width={26} height={26} /><rect x={252} y={52} width={26} height={26} />
                  <rect x={200} y={78} width={26} height={26} />
                </g>
                <g fontSize={12} textAnchor="middle" fill="#1f2937">
                  <text fill="#1f2937" x={213} y={44}>4</text><text fill="#1f2937" x={239} y={44}>3</text><text fill="#1f2937" x={265} y={44}>5</text><text fill="#1f2937" x={187} y={70}>2</text><text fill="#1f2937" x={213} y={70}>2</text><text fill="#1f2937" x={239} y={70}>4</text><text fill="#1f2937" x={265} y={70}>6</text><text fill="#1f2937" x={213} y={96}>1</text>
                </g>
                <g stroke="#1f2937" strokeWidth={1.3} fill="#fff">
                  <rect x={330} y={26} width={26} height={26} /><rect x={356} y={26} width={26} height={26} />
                  <rect x={330} y={52} width={26} height={26} /><rect x={356} y={52} width={26} height={26} />
                  <rect x={304} y={78} width={26} height={26} /><rect x={330} y={78} width={26} height={26} />
                </g>
                <g fontSize={12} textAnchor="middle" fill="#1f2937">
                  <text fill="#1f2937" x={343} y={44}>6</text><text fill="#1f2937" x={369} y={44}>2</text><text fill="#1f2937" x={343} y={70}>3</text><text fill="#1f2937" x={369} y={70}>6</text><text fill="#1f2937" x={317} y={96}>1</text><text fill="#1f2937" x={343} y={96}>4</text>
                </g>
                <g fontSize={12.5} textAnchor="middle" fill="#2563eb">
                  <text fill="#2563eb" x={104} y={122}>A</text><text fill="#2563eb" x={226} y={122}>B</text><text fill="#2563eb" x={343} y={122}>C</text>
                </g>
              </svg>
              <figcaption>选项 A / B / C（D 为另一组，原题共四图）</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>先用"隔 1 个 / 隔 1 列"把相对面锁死，再在剩下三三相邻的组合里求和找 8。三个面若能共顶点，必须两两相邻；凡是出现相对面组合的直接排除。按此筛，只有 C 的展开图能找到三面数字和为 8。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
