import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout } from '@/components/content'

/**
 * 第 4 节 · 第 6 部分
 *
 * @returns 该分节正文。
 */
export default function S4Part6(): ReactElement {
  return (
    <>      <Block>
        <BlockTitle>11. 拓展：两套对比式图形（曲直分算）</BlockTitle>
        <p>遇到"每道题包含两套图形"的对比式题型，第一套找规律，第二套沿用同一规律（数值可不同）。高频考法是<b>分别数曲线数与直线数</b>，再比较两组内部的数量关系。</p>
        <Callout variant="key">口诀：<b>两套图形，各算各的数，规律一样数不同</b>。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 464 170.1" role="img" aria-label="两套图形对比示意">
      <g transform="translate(0,13.1)">
            <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
              <rect x={30} y={30} width={70} height={70} /><rect x={112} y={30} width={70} height={70} /><rect x={194} y={30} width={70} height={70} />
            </g>
            <g stroke="#1f2937" strokeWidth={1.4} fill="none">
              <path d="M45 85 L45 55 Q65 45 85 55 L85 85" />
              <path d="M127 85 L127 52 Q147 60 147 85" />
              <path d="M215 82 L243 50 L243 82" />
            </g>
            <g fontSize={11.5} textAnchor="middle" fill="#2563eb">
              <text fill="#2563eb" x={65} y={20}>曲2 / 直4</text><text fill="#2563eb" x={147} y={20}>曲3 / 直4</text><text fill="#2563eb" x={229} y={20}>曲2 / 直2</text>
            </g>
            <text x={286} y={70} fontSize={16} textAnchor="middle" fill="#f59e0b">⇒</text>
            <text x={286} y={90} fontSize={11} textAnchor="middle" fill="#f59e0b">同规律</text>
            <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
              <rect x={310} y={30} width={60} height={70} /><rect x={382} y={30} width={60} height={70} />
            </g>
            <g stroke="#1f2937" strokeWidth={1.4} fill="none">
              <path d="M322 85 Q336 48 356 85" />
              <path d="M396 82 L414 52 L428 82" />
            </g>
            <g fontSize={11} textAnchor="middle" fill="#2563eb">
              <text fill="#2563eb" x={340} y={20}>曲5 / 直6</text><text fill="#2563eb" x={412} y={20}>曲3 / 直3</text>
            </g>
            <text x={286} y={132} fontSize={12.5} textAnchor="middle" fill="#1f2937">第一套找关系，第二套沿用</text>
          </g>
      </svg>
          <figcaption>图：两套图形对比式——第一套（左三格）找曲线/直线规律，第二套（右）沿用</figcaption>
        </figure>
      </Block>
      <Block>
        <BlockTitle>12. 拓展：立体外表考平面数量（面为主、点其次）</BlockTitle>
        <p>题干画成小方块堆积或立体拼合图形，但三视图、拼合都走不通时，往往考的是<b>平面数量规律</b>（如 23 上海、20 四川考总面数，21 联考考点数量）。</p>
        <Callout variant="key">口诀：<b>立体不通转平面，数面为主、数点其次</b>。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 444.5 157" role="img" aria-label="立体图形考查数量示意">
            <g stroke="#1f2937" strokeWidth={1.4} fill="#e5e7eb">
              <rect x={70} y={60} width={34} height={34} />
              <polygon points="70,60 87,43 121,43 104,60" />
              <polygon points="104,60 121,43 121,77 104,94" />
              <rect x={104} y={60} width={34} height={34} />
              <polygon points="104,60 121,43 155,43 138,60" />
              <polygon points="138,60 155,43 155,77 138,94" />
              <rect x={87} y={77} width={34} height={34} />
              <polygon points="87,77 104,60 138,60 121,77" />
              <polygon points="121,77 138,60 138,94 121,111" />
            </g>
            <text x={120} y={132} fontSize={12} textAnchor="middle" fill="#6b7280">立体堆积图</text>
            <text x={230} y={80} fontSize={13} textAnchor="middle" fill="#10b981">→</text>
            <text x={360} y={58} fontSize={12.5} textAnchor="middle" fill="#2563eb">整体数「面」</text>
            <text x={360} y={80} fontSize={12.5} textAnchor="middle" fill="#f59e0b">其次数「点」</text>
            <text x={360} y={102} fontSize={11.5} textAnchor="middle" fill="#6b7280">（三视图 / 拼合不通时）</text>
          </svg>
          <figcaption>图：立体图形但考平面数量（面为主、点其次）</figcaption>
        </figure>
      </Block>
      <Block>
        <BlockTitle>13. 拓展：最大面 / 最小面的三大新趋势</BlockTitle>
        <p>最大面 / 最小面已从单纯看"三角形/四边形"细化为三个高频方向：</p>
        <Callout variant="key">① <b>关联下一幅图</b>：最小面的形状恰好是下一幅图的外框（24 联考事业）；<br />② <b>属性细化</b>：最大面的曲直性（25 深圳事业）、对称性或对称轴方向（25 国考）；<br />③ <b>与外框关系</b>：最大/最小面与自身外框或相邻外框同形状，或最大面占原图面积 1/2。</Callout>
        <figure className="fig"><svg viewBox="0 0 464 156" role="img" aria-label="最大面三大新趋势示意">
      <g transform="translate(2,0)">
          <rect x={20} y={34} width={130} height={86} rx={6} fill="none" stroke="#2563eb" strokeWidth={1.4} />
          <text x={85} y={56} fontSize={11.5} fill="#2563eb" textAnchor="middle">① 最小面形状</text>
          <text x={85} y={74} fontSize={11.5} fill="#2563eb" textAnchor="middle">＝ 下一图外框</text>
          <polygon points="50,86 78,86 78,112 50,112" fill="none" stroke="#1f2937" strokeWidth={1.5} />
          <text x={112} y={104} fontSize={15} fill="#ef4444" textAnchor="middle">→</text>
          <rect x={165} y={34} width={130} height={86} rx={6} fill="none" stroke="#10b981" strokeWidth={1.4} />
          <text x={230} y={56} fontSize={11.5} fill="#10b981" textAnchor="middle">② 最大 / 最小面</text>
          <text x={230} y={74} fontSize={11.5} fill="#10b981" textAnchor="middle">曲直性 · 对称性</text>
          <circle cx={230} cy={98} r={14} fill="none" stroke="#1f2937" strokeWidth={1.5} />
          <text x={230} y={114} fontSize={10.5} fill="#6b7280" textAnchor="middle">全曲 / 全直 / 混合</text>
          <rect x={310} y={34} width={130} height={86} rx={6} fill="none" stroke="#f59e0b" strokeWidth={1.4} />
          <text x={375} y={56} fontSize={11.5} fill="#f59e0b" textAnchor="middle">③ 与外框关系</text>
          <text x={375} y={74} fontSize={11.5} fill="#f59e0b" textAnchor="middle">"自己" / "邻居"</text>
          <rect x={352} y={84} width={46} height={22} fill="none" stroke="#1f2937" strokeWidth={1.5} />
          <rect x={352} y={84} width={23} height={22} fill="none" stroke="#7c3aed" strokeWidth={1.6} />
          <text x={375} y={116} fontSize={10.5} fill="#6b7280" textAnchor="middle">同形？相邻同形？</text>
          <text x={230} y={132} fontSize={11} fill="#6b7280" textAnchor="middle">真题：24 联考事业 · 25 深圳事业 · 25 国考</text>
        </g>
      </svg><figcaption>图：最大面 / 最小面的三大新趋势</figcaption></figure>
      </Block>
    </>
  )
}
