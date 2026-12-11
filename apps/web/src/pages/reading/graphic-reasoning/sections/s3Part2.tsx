import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'
import { BlackWhiteDecisionBoard } from '../components/VisualBoards'

/**
 * 第 3 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S3Part2(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>4. 对称性·拔高：黑白块（黑球/白球）的“加密”与“解密”</BlockTitle>
      <BlackWhiteDecisionBoard />
      <p>出题者最爱把对称性藏进"黑白块"里——表面看是一堆随手撒的小球，其实是刻意排的。</p>
      <Callout variant="key">
      <b>加密：</b>随意的分布　→　（出题者刻意规则）　→　<b>对称性</b>
      </Callout>
      <p><b>解密（一）先识别</b>——看清楚到底是"谁"对称：</p>
      <PointList>
      <li>1. <b>整体对称</b>（黑球+白球一起看）；</li>
      <li>2. <b>仅黑色对称</b>（只看黑球）；</li>
      <li>3. <b>仅白色对称</b>（只看白球）。黑色、白色往往<b>交替出现</b>（一幅黑对称、一幅白对称）。</li>
      </PointList>
      <p><b>解密（二）后细化</b>：</p>
      <PointList>
      <li>1. 只有<b>一条对称轴</b>时，优先考虑<b>对称轴方向</b>；</li>
      <li>2. 方向没答案，考虑<b>对称轴与黑球个数的结合</b>：数"黑球整体个数"或"<b>对称轴穿过的小黑球个数</b>"；</li>
      <li>3. 出现<b>多个规则图形</b>时，考虑<b>对称轴之间的位置关系</b>（平行、垂直、重合）。</li>
      </PointList>
      
      <Example>
        <ExampleHeader>📝 例题6 · 黑白球·对称轴穿过小黑球的个数（2025 国考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 451 329" role="img" aria-label="六个五乘五黑白球方阵，红色线为小球部分的对称轴，①②④轴上穿过4个黑球，③⑤⑥轴上穿过2个黑球">
            <text x={95.0} y={40.0} fontSize={13} fill="#6b7280" textAnchor="middle">①</text>
            <circle cx={51.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={59.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={51.0} cy={81.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={81.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={81.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={81.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={81.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={51.0} cy={103.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={103.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={103.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={103.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={103.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={51.0} cy={125.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={125.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={51.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <line x1={124.1} y1={51.9} x2={43.9} y2={132.1} stroke="#ef4444" strokeWidth={2.6} />
            <text x={235.0} y={40.0} fontSize={13} fill="#6b7280" textAnchor="middle">②</text>
            <circle cx={191.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={59.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={59.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={191.0} cy={81.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={81.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={81.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={81.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={81.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={191.0} cy={103.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={103.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={103.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={103.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={103.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={191.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={191.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <line x1={181.0} y1={81.0} x2={289.0} y2={81.0} stroke="#ef4444" strokeWidth={2.6} />
            <text x={375.0} y={40.0} fontSize={13} fill="#6b7280" textAnchor="middle">③</text>
            <circle cx={331.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={59.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={59.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={59.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={331.0} cy={81.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={81.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={81.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={81.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={81.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={331.0} cy={103.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={103.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={103.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={103.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={103.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={331.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={125.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={125.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={331.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={147.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <line x1={404.1} y1={51.9} x2={323.9} y2={132.1} stroke="#ef4444" strokeWidth={2.6} />
            <text x={95.0} y={190.0} fontSize={13} fill="#6b7280" textAnchor="middle">④</text>
            <circle cx={51.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={209.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={51.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={231.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={51.0} cy={253.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={253.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={253.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={253.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={253.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={51.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={51.0} cy={297.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={73.0} cy={297.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={95.0} cy={297.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={117.0} cy={297.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={139.0} cy={297.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <line x1={95.0} y1={199.0} x2={95.0} y2={307.0} stroke="#ef4444" strokeWidth={2.6} />
            <text x={235.0} y={190.0} fontSize={13} fill="#6b7280" textAnchor="middle">⑤</text>
            <circle cx={191.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={209.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={209.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={191.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={231.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={191.0} cy={253.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={253.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={253.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={253.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={253.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={191.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={275.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={191.0} cy={297.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={213.0} cy={297.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={235.0} cy={297.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={257.0} cy={297.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={279.0} cy={297.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <line x1={181.0} y1={253.0} x2={289.0} y2={253.0} stroke="#ef4444" strokeWidth={2.6} />
            <text x={375.0} y={190.0} fontSize={13} fill="#6b7280" textAnchor="middle">⑥</text>
            <circle cx={331.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={209.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={209.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={331.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={231.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={231.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={331.0} cy={253.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={253.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={253.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={253.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={253.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={331.0} cy={275.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={275.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={275.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={331.0} cy={297.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={353.0} cy={297.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={375.0} cy={297.0} r={10.0} fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
              <circle cx={397.0} cy={297.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={419.0} cy={297.0} r={10.0} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <line x1={353.0} y1={199.0} x2={353.0} y2={307.0} stroke="#ef4444" strokeWidth={2.6} />
          </svg><figcaption>图：题干六个图形（红色为黑球部分的对称轴）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 331.3 147.5" role="img" aria-label="选项分组文字">
      <g transform="translate(0,9)">
            <text x={230} y={28} fontSize={16} fill="#1f2937" textAnchor="middle">A．①②⑥，③④⑤</text>
            <text x={230} y={58} fontSize={16} fill="#10b981" textAnchor="middle">B．①②④，③⑤⑥　✓</text>
            <text x={230} y={88} fontSize={16} fill="#1f2937" textAnchor="middle">C．①③⑥，②④⑤</text>
            <text x={230.0} y={113.5} fontSize={16} fill="#1f2937" textAnchor="middle">D．①④⑤，②③⑥</text>
          </g>
      </svg><figcaption>选项 A / B / C / D（分组分类题选项为文字）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>每个图形都是 5×5 的黑白球方阵。只把<b>黑球</b>挑出来看，它们都能找到一条对称轴（图中红线）——<br />① 反斜对角线（轴上 4 个黑球）；② 第 2 行水平线（轴上 4 个黑球）；③ 反斜对角线（轴上 2 个黑球）；④ 第 3 列竖直线（轴上 4 个黑球）；⑤ 第 3 行水平线（轴上 2 个黑球）；⑥ 第 2 列竖直线（轴上 2 个黑球）。<br />即 <b>①②④ 的对称轴穿过 4 个小黑球，③⑤⑥ 的对称轴穿过 2 个小黑球</b>。<br /><span className="correct">答案：B</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      </Block>
      <Block>
      <BlockTitle>5. 曲直性：出现曲线（1/2、2/3）就看它</BlockTitle>
      <p><b>出题者作图</b>：题干里出现曲线，且大致有 1/2 或 2/3 的图形带曲线。<br />
      <b>解题思路</b>：每幅图图案不同 → 出现 1/2、2/3 曲线 → 想<b>曲直性</b>。</p>
      <Callout variant="key">
      <b>基础考点：区分三种情况</b>——<b>全直线</b> / <b>全曲线</b> / <b>曲线 + 直线</b>。
      </Callout>
      <Callout variant="tip">
      <b>高频区分：</b>"全直线"与"曲线 + 直线"最好考，出题者就爱在这里埋坑。<br />
      <b>灵活处理：</b>如果分不出"全曲线"和"曲线+直线"，可以<b>归为一类——有曲线</b>。<br />
      <b>新趋势：</b>题干里"<b>有无曲线</b>"也能作为分类依据。
      </Callout>
      <Callout variant="formula"><span className="formula">1/2、2/3 曲线 ——→ 曲直性（全直线｜全曲线｜曲线+直线）</span></Callout>
      
      <Example>
        <ExampleHeader>📝 例题7 · 曲直性·分组分类（2025 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 464 327.4" role="img" aria-label="六个图形：房子、同心圆、十字花、太阳、圆内交叉线、L形方框">
      <g transform="translate(2,8)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={20} y={14} width={130} height={130} /><rect x={165} y={14} width={130} height={130} /><rect x={310} y={14} width={130} height={130} />
              <rect x={20} y={158} width={130} height={130} /><rect x={165} y={158} width={130} height={130} /><rect x={310} y={158} width={130} height={130} />
              <path d="M85,34 L113,62 L113,132 L57,132 L57,62 Z" /><path d="M57,74 L113,74" />
              <circle cx={230} cy={79} r={40} /><circle cx={230} cy={79} r={21} />
              <path d="M375,24 L375,60 L410,60 L410,78 L432,78 L432,96 L410,96 L410,114 L375,114 L375,134 L356,134 L356,114 L340,114 L340,96 L318,96 L318,78 L340,78 L340,60 L356,60 L356,24 Z" strokeWidth={1.8} />
              <path d="M352,70 L388,70 L388,86 L352,86 Z" strokeWidth={1.6} />
              <circle cx={85} cy={223} r={30} />
              <path d="M85,193 L85,175 M85,253 L85,271 M55,223 L37,223 M115,223 L133,223 M64,202 L51,189 M106,202 L119,189 M64,244 L51,257 M106,244 L119,257" />
              <circle cx={230} cy={223} r={36} /><path d="M205,198 L255,248 M255,198 L205,248" />
              <path d="M375,172 L375,232 L405,232 L405,205 L432,205 L432,282 L348,282 L348,238 L375,238 Z" />
            </g>
            <g fill="#6b7280" fontSize={13} textAnchor="middle">
              <text x={85} y={160} fill="#6b7280">①</text><text x={230} y={160} fill="#6b7280">②</text><text x={375} y={160} fill="#6b7280">③</text>
              <text x={85.0} y={294.4} fill="#6b7280">④</text><text x={230.0} y={294.4} fill="#6b7280">⑤</text><text x={375.0} y={294.4} fill="#6b7280">⑥</text>
            </g>
          </g>
      </svg><figcaption>图：题干六个图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 327.0 132" role="img" aria-label="选项分组文字">
      <g transform="translate(0,13)">
            <text x={230} y={24} fontSize={15} fill="#1f2937" textAnchor="middle">A．①②③，④⑤⑥</text>
            <text x={230} y={46} fontSize={15} fill="#1f2937" textAnchor="middle">B．①③⑤，②④⑥</text>
            <text x={230} y={68} fontSize={15} fill="#10b981" textAnchor="middle">C．①③⑥，②④⑤　✓</text>
            <text x={230} y={94} fontSize={15} fill="#1f2937" textAnchor="middle">D．①④⑥，②③⑤</text>
          </g>
      </svg><figcaption>选项 A / B / C / D（分组分类题选项为文字）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>六幅图都是"图案各不相同、且出现了曲线"。按<b>曲直性</b>分：①房子、③十字花、⑥方框折线——<b>全由直线构成</b>；②同心圆、④太阳（圆 + 三角光芒）、⑤圆内交叉线——<b>都含有曲线</b>（④⑤为曲线+直线，②为全曲线，按"有曲线/无曲线"归为一类）。<br />即 <b>①③⑥ 全是直线，②④⑤ 含有曲线</b>。<br /><span className="correct">答案：C</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      <Example>
        <ExampleHeader>📝 例题8 · 曲直性·九宫格（2025 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 380.0 357" role="img" aria-label="三乘三九宫格：第一列全曲线，第二列全直线，第三列曲线加直线，右下角为问号">
      <g transform="translate(0,8)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={100} y={34} width={86} height={86} /><rect x={186} y={34} width={86} height={86} /><rect x={272} y={34} width={86} height={86} />
              <rect x={100} y={120} width={86} height={86} /><rect x={186} y={120} width={86} height={86} /><rect x={272} y={120} width={86} height={86} />
              <rect x={100} y={206} width={86} height={86} /><rect x={186} y={206} width={86} height={86} /><rect x={272} y={206} width={86} height={86} />
            </g>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <circle cx={143} cy={77} r={30} /><path d="M126,54 C142,64 144,90 126,100 M160,54 C144,64 142,90 160,100" />
              <path d="M241,44 L219,108 M200,104 L258,104 L252,113 L206,113 Z" />
              <circle cx={315} cy={77} r={30} /><path d="M315,62 L330,77 L315,92 L300,77 Z" />
              <path d="M315,62 L315,48 M330,77 L344,77 M315,92 L315,106 M300,77 L286,77" />
              <path d="M136,124 C128,136 128,150 132,162 C134,170 134,180 134,190 L152,190 C152,180 152,170 154,162 C158,150 158,136 150,124 Z" />
              <circle cx={162} cy={180} r={14} /><circle cx={158} cy={176} r={3} fill="#1f2937" stroke="none" /><circle cx={167} cy={185} r={3} fill="#1f2937" stroke="none" />
              <path d="M196,152 L204,152 L204,174 L196,174 Z M210,144 L220,144 L220,182 L210,182 Z M220,158 L240,158 L240,168 L220,168 Z M240,144 L250,144 L250,182 L240,182 Z M256,152 L264,152 L264,174 L256,174 Z" />
              <path d="M308,128 C332,140 332,186 308,198 M308,128 L308,198 M300,163 L340,163 M332,157 L341,163 L332,169 Z" />
              <circle cx={143} cy={249} r={30} /><circle cx={143} cy={249} r={12} /><circle cx={152} cy={240} r={4} fill="#1f2937" stroke="none" />
              <path d="M206,220 L206,282 M252,220 L252,282 M198,282 L260,282 M206,232 L252,232 M206,244 L252,244" />
              <text x={315} y={258} fontSize={26} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
            </g>
            <g fill="#f59e0b" fontSize={12} textAnchor="middle">
              <text x={143} y={26} fill="#f59e0b">全曲线</text><text x={229} y={26} fill="#f59e0b">全直线</text><text x={315} y={26} fill="#f59e0b">曲线+直线</text>
              <text x={143} y={324} fill="#f59e0b">全曲线</text><text x={229} y={324} fill="#f59e0b">全直线</text><text x={315} y={324} fill="#10b981">曲线+直线？</text>
            </g>
            <g fill="#6b7280" fontSize={11} textAnchor="middle">
              <text x={66} y={81} fill="#6b7280">网球</text><text x={66} y={167} fill="#6b7280">保龄球</text><text x={66} y={253} fill="#6b7280">台球</text>
              <text x={229} y={81} fill="#6b7280">撑杆</text><text x={229} y={167} fill="#6b7280">哑铃</text><text x={315} y={167} fill="#6b7280">弓箭</text>
              <text x={229} y={253} fill="#6b7280">栏架</text>
            </g>
          </g>
      </svg><figcaption>图：题干九宫格（右侧三列为同一行，图取自讲义）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 438 143" role="img" aria-label="四个选项：陀螺、排球、靶心、羽毛球">
      <g transform="translate(0,8)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={72} y={14} width={80} height={80} /><rect x={160} y={14} width={80} height={80} />
              <rect x={248} y={14} width={80} height={80} /><rect x={336} y={14} width={80} height={80} />
              <path d="M106,26 L118,26 M112,26 L112,42 M100,42 L124,42 L132,84 L92,84 Z M112,42 L112,84" />
              <circle cx={200} cy={54} r={30} /><path d="M200,25 C186,40 186,68 200,83 M168,46 C184,38 216,38 232,46 M174,72 C186,82 214,82 226,72" strokeWidth={1.6} />
              <circle cx={288} cy={54} r={32} /><circle cx={288} cy={54} r={20} /><circle cx={288} cy={54} r={8} />
              <path d="M364,68 C354,46 360,26 376,18 C392,26 398,46 388,68 Z" />
              <path d="M370,66 C364,48 368,30 376,22 M382,66 C388,48 384,30 376,22 M376,68 L376,22" />
              <circle cx={376} cy={78} r={12} /><path d="M364,78 L388,78" />
            </g>
            <text x={112} y={110} fontSize={13} fill="#1f2937" textAnchor="middle">A</text>
            <text x={200} y={110} fontSize={13} fill="#1f2937" textAnchor="middle">B</text>
            <text x={288} y={110} fontSize={13} fill="#1f2937" textAnchor="middle">C</text>
            <text x={376} y={110} fontSize={13} fill="#1f2937" textAnchor="middle">D</text>
            <text x={376.0} y={92.0} fontSize={15} fill="#10b981" textAnchor="middle">✓</text>
          </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>九宫格里的九个图案各不相同，而且都是<b>生活化的体育用品</b>，优先想属性。按<b>列</b>看曲直性：第一列（网球、保龄球、台球）以曲线为主；第二列（撑杆跳、哑铃、栏架）<b>全是直线</b>；第三列（足球、弓箭）是<b>曲线 + 直线</b>。所以问号处应是"曲线 + 直线"的图形。<br />A（陀螺）基本是直线，B（排球）是曲线，C（靶心）是曲线，D（羽毛球）既有曲线（球头）又有直线（羽毛），符合"曲线 + 直线"。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      </Block>
      <Block>
      <BlockTitle>6. 开闭性：图形"生活化"或"有缺口"就想它</BlockTitle>
      <p><b>出题者作图</b>：生活化图形，或图形上有<b>明显缺口</b>。<br />
      <b>解题思路</b>：每幅图图案不同 → 图形生活化 → 想<b>开闭性</b>。</p>
      <Callout variant="key">
      <b>基础考点：区分三种情况</b>——<b>全开放</b>（如 C）、<b>全封闭</b>（如 O）、<b>半开半封闭</b>（如 Q）。
      <PointList>
      <li><b>有面</b>时：图形<b>外部有线</b> → <b>半开半封闭</b>；图形<b>外部无线</b>（外面是光滑的封闭轮廓） → <b>全封闭</b>；</li>
      <li><b>没面</b>（围不出任何封闭区域） → <b>全开放</b>。</li>
      </PointList>
      </Callout>
      <Callout variant="tip"><b>灵活处理：</b>分不清"全封闭"和"半开半封"时，可以<b>归为一类——有面</b>；<b>特殊情况：没有面，也能分类</b>（全开放）。</Callout>
      
      <Example>
        <ExampleHeader>📝 例题9 · 开闭性·分组分类（2024 山东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 464 327.4" role="img" aria-label="六个生活化图形：手表、项链、梳子、眼镜、钥匙、灯泡">
      <g transform="translate(2,8)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={20} y={14} width={130} height={130} /><rect x={165} y={14} width={130} height={130} /><rect x={310} y={14} width={130} height={130} />
              <rect x={20} y={158} width={130} height={130} /><rect x={165} y={158} width={130} height={130} /><rect x={310} y={158} width={130} height={130} />
              <circle cx={85} cy={82} r={25} /><path d="M85,82 L85,66 M85,82 L97,90" />
              <path d="M70,59 L62,42 L108,42 L100,59 Z" />
              <path d="M70,105 L70,132 L100,132 L100,105 Z" />
              <path d="M212,34 L230,62 L248,34 Z" />
              <path d="M230,62 C196,84 208,130 254,130 C296,130 306,96 288,72" />
              <path d="M288,72 C306,96 296,130 254,130" />
              <path d="M232,66 C250,80 262,96 264,110" />
              <path d="M368,34 L368,132 L430,132 L430,34 Z" />
              <path d="M372,52 L426,52 M372,60 L426,60 M372,68 L426,68 M372,76 L426,76 M372,84 L426,84 M372,92 L426,92 M372,100 L426,100 M372,108 L426,108" strokeWidth={1.2} />
              <path d="M368,34 C390,44 408,44 430,34" />
              <path d="M41,238 L61,238 L69,248 L69,266 L61,276 L41,276 L33,266 L33,248 Z" />
              <path d="M33,248 L21,236" />
              <path d="M61,240 L78,240" />
              <path d="M78,240 L98,240 L106,250 L106,268 L98,278 L78,278 L78,240" />
              <path d="M106,250 L118,238" />
              <circle cx={230} cy={196} r={20} />
              <path d="M230,216 L230,282 M230,282 L244,282 L244,264 L232,264 L232,248 L244,248 L244,232" />
              <circle cx={375} cy={210} r={26} />
              <path d="M363,218 L367,200 L373,218 L379,200 L385,218 L389,200" />
              <path d="M363,236 L387,236 L384,266 L366,266 Z" />
              <path d="M367,246 L383,246 M368,256 L382,256" strokeWidth={1.4} />
            </g>
            <g fill="#f59e0b" fontSize={12} textAnchor="middle">
              <text x={85} y={160} fill="#f59e0b">全封闭</text><text x={230} y={160} fill="#f59e0b">全封闭</text><text x={375} y={160} fill="#f59e0b">半开半封闭</text>
              <text x={85.0} y={294.4} fill="#f59e0b">半开半封闭</text><text x={230.0} y={294.4} fill="#f59e0b">半开半封闭</text><text x={375.0} y={294.4} fill="#f59e0b">全封闭</text>
            </g>
          </g>
      </svg><figcaption>图：题干六个图形（手表、项链、梳子、眼镜、钥匙、灯泡）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 327.0 132" role="img" aria-label="选项分组文字">
      <g transform="translate(0,13)">
            <text x={230} y={24} fontSize={15} fill="#1f2937" textAnchor="middle">A．①②③，④⑤⑥</text>
            <text x={230} y={46} fontSize={15} fill="#1f2937" textAnchor="middle">B．①②④，③⑤⑥</text>
            <text x={230} y={68} fontSize={15} fill="#10b981" textAnchor="middle">C．①②⑥，③④⑤　✓</text>
            <text x={230} y={94} fontSize={15} fill="#1f2937" textAnchor="middle">D．①③④，②⑤⑥</text>
          </g>
      </svg><figcaption>选项 A / B / C / D（分组分类题选项为文字）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>六个图形都是<b>生活化图形</b>，考虑<b>开闭性</b>。看"有没有面、面外面还有没有线"：<br />①手表（封闭表盘＋封闭表带）、②项链（封闭项圈＋封闭吊坠）、⑥灯泡（封闭灯罩内还有封闭的灯丝图形）——轮廓是<b>光滑封闭</b>的，为<b>全封闭</b>；<br />③梳子、④眼镜、⑤钥匙——都是"<b>有面，但面外还甩出一截线</b>"，为<b>半开半封闭</b>。<br />即 <b>①②⑥ 全封闭，③④⑤ 半开半封闭</b>。<br /><span className="correct">答案：C</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      </Block>
      <Block>
      <BlockTitle>7. 图形间关系·基础：相离、包含、相交</BlockTitle>
      <p><b>命题者作图特点：极端情况</b>——要么<b>特别简单</b>（两三个几何图形摆在一起），要么<b>特别复杂</b>（一堆线条缠在一起）。看到"简单得不像话"或"复杂得看不清"，先想<b>图形间关系</b>。</p>
      <Callout variant="key">
      <b>三种基本关系（按"连接处"来区分）：</b>
      <PointList>
      <li><b>1. 相离</b>：两个图形互不接触；</li>
      <li><b>2. 包含</b>：一个图形完全在另一个图形内部（如圆内套三角形）；</li>
      <li><b>3. 相交</b>：分为【点】相交于点、相交于边（相切，老师口中的"一线牵"）、【面】相交于面。</li>
      </PointList>
      </Callout>
      <Callout variant="tip">
      <b>关键：通过"连接处"来区分</b>。两个图形贴在一起时，一定要分清是"<b>相交于点</b>"还是"<b>相切</b>"（线贴着线）——这正是出题者的第一个坑。
      </Callout>
      <p><b>常见考查方式：</b></p>
      <PointList>
      <li>① 区分"<b>交点</b>"和"<b>切点</b>"，以及连接处的<b>曲直性</b>；</li>
      <li>② 相交于<b>线</b>时：数<b>数量</b>；看<b>特点</b>——最长/最短、整体/局部、曲线/直线、线的位置（横/竖/斜）；</li>
      <li>③ 相交于<b>面</b>时：看<b>形状</b>（自身、外框）、<b>属性</b>（对称、曲直）、<b>面积</b>（是否为整体的 1/2）。</li>
      </PointList>
      
      <Example>
        <ExampleHeader>📝 例题10 · 相离 / 相切 / 相交（2023 北京）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>每道题包含两套图形和可供选择的 4 个图形。这两套图形具有某种相似性，也存在某种差异。要求你从四个选项中选择最适合取代问号的一个。正确的答案不仅使两套图形表现出最大的相似性，而且使第二套图形也表现出自己的特征。</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 472 176.3" role="img" aria-label="第一套：圆与折线相离、圆与折线相切、圆与图形相交；第二套：椭圆与折线相离、椭圆与折线相切，第六格为问号">
      <g transform="translate(2,0.2)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={20} y={40} width={66} height={66} /><rect x={86} y={40} width={66} height={66} /><rect x={152} y={40} width={66} height={66} />
              <rect x={250} y={40} width={66} height={66} /><rect x={316} y={40} width={66} height={66} /><rect x={382} y={40} width={66} height={66} />
              <circle cx={53} cy={73} r={18} /><path d="M20,104 L36,88 L24,80 L38,56" />
              <circle cx={119} cy={73} r={18} /><path d="M101,91 L137,91 M119,91 L119,104" />
              <circle cx={185} cy={73} r={18} /><path d="M162,104 L208,50 L202,104 Z" />
              <ellipse cx={288} cy={73} rx={20} ry={13} /><path d="M256,104 L268,92 L258,86 L266,66" />
              <ellipse cx={349} cy={73} rx={20} ry={13} /><path d="M329,86 L369,86 M349,86 L349,104" />
              <text x={415} y={82} fontSize={24} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
            </g>
            <g fill="#f59e0b" fontSize={11} textAnchor="middle">
              <text x={53} y={32} fill="#f59e0b">相离</text><text x={119} y={32} fill="#f59e0b">相切</text><text x={185} y={32} fill="#f59e0b">相交</text>
              <text x={283} y={32} fill="#f59e0b">相离</text><text x={349} y={32} fill="#f59e0b">相切</text><text x={415} y={32} fill="#f59e0b">？</text>
            </g>
            <text x={119} y={128} fontSize={12} fill="#2563eb" textAnchor="middle">第一套：相离 → 相切 → 相交</text>
            <text x={349} y={128} fontSize={12} fill="#7c3aed" textAnchor="middle">第二套：相离 → 相切 → ？</text>
            <text x={230} y={152} fontSize={12} fill="#6b7280" textAnchor="middle">第二套要"规律相似"，还要换上自己的元素（椭圆）</text>
          </g>
      </svg><figcaption>图：题干两套图形（每组各 3 格，末格为问号）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 411 144" role="img" aria-label="四个选项：椭圆与折线相离、圆内包含折线、圆与折线相切、椭圆与折线相交">
      <g transform="translate(0,6)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={71} y={16} width={66} height={66} /><rect x={155} y={16} width={66} height={66} />
              <rect x={239} y={16} width={66} height={66} /><rect x={323} y={16} width={66} height={66} />
              <ellipse cx={108} cy={44} rx={18} ry={12} /><path d="M76,78 L88,68 L78,62 L86,46" />
              <circle cx={188} cy={49} r={26} /><path d="M188,36 L202,64 L174,64 Z" />
              <circle cx={272} cy={49} r={26} /><path d="M246,75 L298,75 M272,75 L272,90" />
              <ellipse cx={356} cy={45} rx={24} ry={15} /><path d="M326,84 L386,20 L368,84 Z" />
            </g>
            <text x={104} y={96} fontSize={13} fill="#1f2937" textAnchor="middle">A</text>
            <text x={188} y={96} fontSize={13} fill="#1f2937" textAnchor="middle">B</text>
            <text x={272} y={96} fontSize={13} fill="#1f2937" textAnchor="middle">C</text>
            <text x={356} y={96} fontSize={13} fill="#1f2937" textAnchor="middle">D</text>
            <g fill="#f59e0b" fontSize={11} textAnchor="middle">
              <text x={104} y={114} fill="#f59e0b">相离</text><text x={188} y={114} fill="#f59e0b">包含</text>
              <text x={272} y={114} fill="#f59e0b">相切</text><text x={356} y={114} fill="#10b981">相交 ✓</text>
            </g>
          </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>第一套图形中，圆与另一个小图形的关系依次是<b>相离 → 相切 → 相交</b>。第二套图形要与第一套"规律最大相似"：第 4 格<b>相离</b>、第 5 格<b>相切</b>，所以第 6 格应该是<b>相交</b>，并且换上第二套自己的元素——<b>椭圆</b>。<br />A 是相离、B 是包含、C 是相切，只有 D（椭圆与折线相交）符合"椭圆 + 相交"。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      </Block>
    </>
  )
}
