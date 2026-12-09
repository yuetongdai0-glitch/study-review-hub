import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout } from '@/components/content'

/**
 * 第 4 节 · 第 6 部分
 *
 * @returns 该分节正文。
 */
export default function S4Part6(): ReactElement {
  return (
    <>
            <Block>
        <BlockTitle>补充7. 两套图形题（对比式）——分别数"曲线/直线"个数</BlockTitle>
        <p>夸夸刷（六）第 104 页、夸夸刷（五）第 9 页都出现同一种问法："<b>每道题包含两套图形……使第二套图形也表现出自己的特征</b>"。它不是普通的九宫格，而是<b>对比式</b>：第一套找规律，第二套沿用同一规律（但数值不同）。</p>
        <p>常考的规律就是<b>分别数曲线条数与直线条数</b>（六 · 23 北京：第一套 曲 2,3,2 / 直 4,4,2；第二套 曲 5,3 / 直 6,3）。也可能是数黑/白块个数。</p>
        <Callout variant="key">口诀：<b>两套图形，各算各的数，规律一样数不同</b>。<br />先在第一套里找"曲线数、直线数"的变化关系，再把同一关系套到第二套的"?"上。</Callout>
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
        <BlockTitle>补充10. 蜂窝类（吃馅饼）：无小球看线条，有小球看穿过个数</BlockTitle>
        <p>夸夸刷（七）第 95—97 页、夸夸刷（四）第 76 页的"蜂窝类"是页面上只提了名字、没有展开的模型。它的底层逻辑与 25 宫格一样（内外、常规），但分成两支：</p>
        <p>① <b>无小球</b>：数"首尾线"的方向、平行 / 垂直关系、两条线之间的线条数；或数直角、平行线数量。<br />② <b>有小球</b>：内部相同 → 内外分开看；<b>按小球分成 2 堆 / 3 堆</b>，看每堆个数，或数"<b>线条穿过了几个小球</b>"。</p>
        <Callout variant="key">口诀：<b>无小球数线（首尾线、平行、直角），有小球数堆（每堆个数、穿过个数）</b>。<br />识别信号：图案是蜂窝状大区域；"如何识别平移"就是看"大图案（多）/个数（少）"。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 458.5 196" role="img" aria-label="蜂窝类示意">
      <g transform="translate(0,2)"><g transform="translate(0,16)">
            <g stroke="#6b7280" strokeWidth={1.2} fill="#fff">
              <polygon points="150,80 172,99 172,137 150,156 128,137 128,99" />
              <polygon points="194,99 216,80 238,99 238,137 216,156 194,137" />
              <polygon points="194,99 216,80 238,99 238,61 216,42 194,61" />
              <polygon points="106,99 128,80 150,99 150,61 128,42 106,61" />
              <polygon points="150,42 172,61 172,23 150,4 128,23 128,61" />
            </g>
            <g fill="#1f2937">
              <polygon points="194,99 216,80 238,99 238,61 216,42 194,61" />
              <polygon points="150,42 172,61 172,23 150,4 128,23 128,61" />
            </g>
            <line x1={106} y1={60} x2={238} y2={140} stroke="#ef4444" strokeWidth={1.8} />
            <text x={300} y={60} fontSize={12.5} fill="#7c3aed">有小球：数穿过的球</text>
            <text x={300} y={82} fontSize={12.5} fill="#7c3aed">（分 2 堆 / 3 堆看个数）</text>
            <text x={300} y={120} fontSize={12.5} fill="#2563eb">无小球：数首尾线</text>
            <text x={300} y={142} fontSize={12.5} fill="#2563eb">（平行 / 垂直 / 直角）</text>
          </g></g>
      </svg>
          <figcaption>图：蜂窝类示意（黑格为小球，红线为穿过线条）</figcaption>
        </figure>
      </Block>
            <Block>
        <BlockTitle>补充11. 空间题的"小心思"——立体考查平面：面为主、点其次</BlockTitle>
        <p>夸夸刷（七）第 125 页点出一个新趋势：题目画的是立体图形（小方块堆、立体拼合），但真正考的却是<b>平面的数量规律</b>——2023 上海、2020 四川考"全部-面数量"，2021 联考考"点数量"。</p>
        <Callout variant="key">考查方向：<b>面为主，点其次</b>。<br />看到一堆小方块/立体堆积图，若三视图、拼合都不通，就整体数<b>面</b>（有时数点），别被"立体"吓住。</Callout>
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
        <BlockTitle>补充13. 最大面 / 最小面的三大新趋势</BlockTitle>
        <p>"最大面 / 最小面"在老题库里只考"形状是三角形还是四边形"，现在已经细到三个新方向。超大杯把它叫"<b>最大面 - 新趋势</b>"，并且标注为<b>高频</b>：</p>
        <Callout variant="key"><b>最大 / 最小面的三大新趋势</b><br />① <b>在"关联下一个图形"</b>：最小面的<b>形状</b>恰好是<b>下一幅图的外框</b>（24 联考事业）。<br />② <b>在"属性"上做文章</b>：最大面的<b>曲直性</b>（25 深圳事业）、最大面的<b>对称性 / 对称轴方向</b>（25 国考）。<br />③ <b>在与外框的关系上做文章</b>：最大/最小面与外框是"<b>自己</b>"（同形状）还是"<b>邻居</b>"（相邻同形状）。<br />另有一条面积类：<b>最大面占原图的一半</b>。</Callout>
        <p>更完整的"大小面 + 形状 / 属性 / 面积"六问清单：① 形状（三角形、四边形）；② 形状与外框关系（自己）；③ 形状与外框关系（邻居）；④ 属性—最大/小面的对称性；⑤ 属性—最大/小面的曲直性；⑥ 面积—占原图的一半。</p>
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
