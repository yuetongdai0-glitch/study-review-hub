import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 第 1 节 · 第 6 部分
 *
 * @returns 该分节正文。
 */
export default function S1Part6(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>11. 进阶：非常规平移（16 宫格拆分 2 部分 / 4 部分）</BlockTitle>
        <p>整张 16 宫格按上下左右怎么都对不上时，优先拆块分别看平移：</p>
        <p>① <b>内外分开 / 拆 2 部分</b>：分为内圈 4 格 + 外圈 12 格（或上/下、左/右各 8 格），常见考法是外圈整体平移、内圈沿<b>十字交点</b>顺/逆时针跳；<br />② <b>升级拆 4 部分</b>：若拆两块仍无规律，拆成 4 个象限，用<b>①找特殊（大区域作锚点）②就近原则</b>归组。</p>
        <Callout variant="key">口诀：<b>整体不动 → 先分内外/两块 → 再拆 4 部分</b>。拆不出来时，立刻转看"相邻比较"。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 437.2 202" role="img" aria-label="十六宫格内外分开示意">
      <g transform="translate(20.4,0)">
            <g stroke="#2563eb" strokeWidth={1.2} fill="#dbeafe">
              <rect x={40} y={30} width={26} height={26} /><rect x={66} y={30} width={26} height={26} /><rect x={92} y={30} width={26} height={26} /><rect x={118} y={30} width={26} height={26} />
              <rect x={40} y={56} width={26} height={26} /><rect x={118} y={56} width={26} height={26} />
              <rect x={40} y={82} width={26} height={26} /><rect x={118} y={82} width={26} height={26} />
              <rect x={40} y={108} width={26} height={26} /><rect x={66} y={108} width={26} height={26} /><rect x={92} y={108} width={26} height={26} /><rect x={118} y={108} width={26} height={26} />
            </g>
            <g stroke="#f59e0b" strokeWidth={1.2} fill="#fef3c7">
              <rect x={66} y={56} width={26} height={26} /><rect x={92} y={56} width={26} height={26} />
              <rect x={66} y={82} width={26} height={26} /><rect x={92} y={82} width={26} height={26} />
            </g>
            <text x={92} y={160} fontSize={12.5} textAnchor="middle" fill="#1f2937">16 宫格：内外分开</text>
            <text x={92} y={178} fontSize={11.5} textAnchor="middle" fill="#6b7280">外圈 12 格（蓝） · 内圈 4 格（橙）</text>
            <line x1={158} y1={95} x2={192} y2={95} stroke="#6b7280" strokeWidth={1.6} />
            <polygon points="192,95 184,91 184,99" fill="#6b7280" />
            <text x={248} y={52} fontSize={12.5} textAnchor="middle" fill="#2563eb">外圈：整体平移</text>
            <text x={248} y={70} fontSize={12.5} textAnchor="middle" fill="#f59e0b">内圈：十字交点移动</text>
            <g stroke="#f59e0b" strokeWidth={1.3} fill="#fef3c7">
              <rect x={226} y={92} width={24} height={24} /><rect x={250} y={92} width={24} height={24} />
              <rect x={226} y={116} width={24} height={24} /><rect x={250} y={116} width={24} height={24} />
            </g>
            <g fill="#f59e0b">
              <circle cx={250} cy={104} r={3} />
            </g>
            <text x={300} y={106} fontSize={12} fill="#6b7280">黑块沿</text>
            <text x={300} y={124} fontSize={12} fill="#6b7280">交点跳</text>
            <text x={350} y={160} fontSize={12.5} textAnchor="middle" fill="#10b981">拆 2 部分分别看</text>
          </g>
      </svg>
          <figcaption>图：16 宫格"内外分开看 / 拆分 2 部分"示意</figcaption>
        </figure>
        <Example>
          <ExampleHeader>📝 例题6 · 16 宫格内外分开，十字交叉点顺时针移动</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列选项中，最符合所给图形变化规律的是。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 421 127" role="img" aria-label="例题题干五幅十六宫格图形">
              <rect x={60} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={71} y={38} width={11} height={11} fill="#1f2937" /><rect x={60} y={49} width={11} height={11} fill="#1f2937" /><rect x={71} y={49} width={11} height={11} fill="#1f2937" /><rect x={82} y={49} width={11} height={11} fill="#1f2937" /><rect x={71} y={60} width={11} height={11} fill="#1f2937" />
              <rect x={119} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={141} y={38} width={11} height={11} fill="#1f2937" /><rect x={130} y={49} width={11} height={11} fill="#1f2937" /><rect x={141} y={49} width={11} height={11} fill="#1f2937" /><rect x={152} y={49} width={11} height={11} fill="#1f2937" /><rect x={141} y={60} width={11} height={11} fill="#1f2937" />
              <rect x={178} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={200} y={49} width={11} height={11} fill="#1f2937" /><rect x={189} y={60} width={11} height={11} fill="#1f2937" /><rect x={200} y={60} width={11} height={11} fill="#1f2937" /><rect x={211} y={60} width={11} height={11} fill="#1f2937" /><rect x={200} y={71} width={11} height={11} fill="#1f2937" />
              <rect x={237} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={248} y={49} width={11} height={11} fill="#1f2937" /><rect x={237} y={60} width={11} height={11} fill="#1f2937" /><rect x={248} y={60} width={11} height={11} fill="#1f2937" /><rect x={259} y={60} width={11} height={11} fill="#1f2937" /><rect x={248} y={71} width={11} height={11} fill="#1f2937" />
              <rect x={296} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={307} y={38} width={11} height={11} fill="#1f2937" /><rect x={296} y={49} width={11} height={11} fill="#1f2937" /><rect x={307} y={49} width={11} height={11} fill="#1f2937" /><rect x={318} y={49} width={11} height={11} fill="#1f2937" /><rect x={307} y={60} width={11} height={11} fill="#1f2937" />
              <rect x={355} y={38} width={44} height={44} fill="none" stroke="#ef4444" strokeWidth={1.4} strokeDasharray="4 3" />
              <text x={377} y={70} fontSize={24} fill="#ef4444" textAnchor="middle">?</text>
              <text x={82} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">①</text>
              <text x={141} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">②</text>
              <text x={200} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">③</text>
              <text x={259} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">④</text>
              <text x={318} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">⑤</text>
            </svg><figcaption>图：题干"十字黑块群"的交叉点在内 4 格上顺时针移动</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 426 125" role="img" aria-label="例题四个选项">
              <rect x={60} y={35} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={71} y={46} width={11} height={11} fill="#1f2937" /><rect x={60} y={57} width={11} height={11} fill="#1f2937" /><rect x={71} y={57} width={11} height={11} fill="#1f2937" /><rect x={82} y={57} width={11} height={11} fill="#1f2937" /><rect x={71} y={68} width={11} height={11} fill="#1f2937" />
              <rect x={160} y={35} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={182} y={35} width={11} height={11} fill="#1f2937" /><rect x={171} y={46} width={11} height={11} fill="#1f2937" /><rect x={182} y={46} width={11} height={11} fill="#1f2937" /><rect x={193} y={46} width={11} height={11} fill="#1f2937" /><rect x={182} y={57} width={11} height={11} fill="#1f2937" />
              <rect x={260} y={35} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={282} y={46} width={11} height={11} fill="#1f2937" /><rect x={271} y={57} width={11} height={11} fill="#1f2937" /><rect x={282} y={57} width={11} height={11} fill="#1f2937" /><rect x={293} y={57} width={11} height={11} fill="#1f2937" /><rect x={282} y={68} width={11} height={11} fill="#1f2937" />
              <rect x={360} y={35} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={371} y={35} width={11} height={11} fill="#1f2937" /><rect x={360} y={46} width={11} height={11} fill="#1f2937" /><rect x={371} y={46} width={11} height={11} fill="#1f2937" /><rect x={382} y={46} width={11} height={11} fill="#1f2937" /><rect x={371} y={57} width={11} height={11} fill="#1f2937" />
              <text x={82} y={100} fontSize={12.5} fill="#6b7280" textAnchor="middle">A</text>
              <text x={182} y={100} fontSize={12.5} fill="#6b7280" textAnchor="middle">B</text>
              <text x={282} y={100} fontSize={12.5} fill="#6b7280" textAnchor="middle">C</text>
              <text x={382} y={100} fontSize={12.5} fill="#6b7280" textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>整体平移一直数不出规律 → 启用"<b>16 宫格拆 2 部分</b>"。把 16 格分成内 4 格（中间 2×2）与外 12 格：黑块群的<b>十字交叉点</b>在内圈上依次走了 <b>左上 → 右上 → 右下 → 左下 → 左上</b>，是<b>顺时针一圈一停</b>。<br />⑤ 的交叉点在左上，故问号处交叉点应回到<b>右上</b>，即选项 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>12. 混淆辨析：16 宫格"两个黑球"的三重身份</BlockTitle>
        <p>同样是 16 宫格里放 2 个黑球，按变化方式分三种完全不同的考点：</p>
        <DataTable>
          <thead>
            <tr><th>考法身份</th><th>核心特征</th><th>判别动作</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="考法身份"><b>位置平移</b></td><td data-label="核心特征">两球各自或整体沿固定步数移动</td><td data-label="判别动作">逐幅追踪位置轨迹</td></tr>
            <tr><td data-label="考法身份"><b>相邻比较</b></td><td data-label="核心特征">单看每幅无规律，前后叠比才清晰</td><td data-label="判别动作">前后两幅叠着找谁动、谁不动</td></tr>
            <tr><td data-label="考法身份"><b>图形关系</b></td><td data-label="核心特征">位置随意，但两球间距/相对方位恒定</td><td data-label="判别动作">盯住两球连线长度或斜率</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="key">口诀：<b>两球一格 → 先看个数相同，再判"一起动（位置）/ 叠着比（相邻）/ 看间距（关系）"</b>。</Callout>
        <Example>
          <ExampleHeader>📝 例题7 · 16 宫格两黑球（25深圳-78%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从四个选项中选择一个替代问号，使之呈现一定规律性，最合适的是。（题干为 5 幅 4×4 宫格，每幅 2 个黑点；）</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 416 284" role="img" aria-label="三行十六宫格示意位置相邻比较图形关系">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.1}>
                <rect x={110} y={20} width={64} height={64} /><rect x={190} y={20} width={64} height={64} /><rect x={270} y={20} width={64} height={64} />
                <rect x={110} y={108} width={64} height={64} /><rect x={190} y={108} width={64} height={64} /><rect x={270} y={108} width={64} height={64} />
                <rect x={110} y={196} width={64} height={64} /><rect x={190} y={196} width={64} height={64} /><rect x={270} y={196} width={64} height={64} />
              </g>
              <g stroke="#6b7280" fill="none" strokeWidth={0.9}>
                <line x1={126} y1={20} x2={126} y2={84} /><line x1={142} y1={20} x2={142} y2={84} /><line x1={158} y1={20} x2={158} y2={84} />
                <line x1={110} y1={36} x2={174} y2={36} /><line x1={110} y1={52} x2={174} y2={52} /><line x1={110} y1={68} x2={174} y2={68} />
                <line x1={206} y1={20} x2={206} y2={84} /><line x1={222} y1={20} x2={222} y2={84} /><line x1={238} y1={20} x2={238} y2={84} />
                <line x1={190} y1={36} x2={254} y2={36} /><line x1={190} y1={52} x2={254} y2={52} /><line x1={190} y1={68} x2={254} y2={68} />
                <line x1={286} y1={20} x2={286} y2={84} /><line x1={302} y1={20} x2={302} y2={84} /><line x1={318} y1={20} x2={318} y2={84} />
                <line x1={270} y1={36} x2={334} y2={36} /><line x1={270} y1={52} x2={334} y2={52} /><line x1={270} y1={68} x2={334} y2={68} />
                <line x1={126} y1={108} x2={126} y2={172} /><line x1={142} y1={108} x2={142} y2={172} /><line x1={158} y1={108} x2={158} y2={172} />
                <line x1={110} y1={124} x2={174} y2={124} /><line x1={110} y1={140} x2={174} y2={140} /><line x1={110} y1={156} x2={174} y2={156} />
                <line x1={206} y1={108} x2={206} y2={172} /><line x1={222} y1={108} x2={222} y2={172} /><line x1={238} y1={108} x2={238} y2={172} />
                <line x1={190} y1={124} x2={254} y2={124} /><line x1={190} y1={140} x2={254} y2={140} /><line x1={190} y1={156} x2={254} y2={156} />
                <line x1={286} y1={108} x2={286} y2={172} /><line x1={302} y1={108} x2={302} y2={172} /><line x1={318} y1={108} x2={318} y2={172} />
                <line x1={270} y1={124} x2={334} y2={124} /><line x1={270} y1={140} x2={334} y2={140} /><line x1={270} y1={156} x2={334} y2={156} />
                <line x1={126} y1={196} x2={126} y2={260} /><line x1={142} y1={196} x2={142} y2={260} /><line x1={158} y1={196} x2={158} y2={260} />
                <line x1={110} y1={212} x2={174} y2={212} /><line x1={110} y1={228} x2={174} y2={228} /><line x1={110} y1={244} x2={174} y2={244} />
                <line x1={206} y1={196} x2={206} y2={260} /><line x1={222} y1={196} x2={222} y2={260} /><line x1={238} y1={196} x2={238} y2={260} />
                <line x1={190} y1={212} x2={254} y2={212} /><line x1={190} y1={228} x2={254} y2={228} /><line x1={190} y1={244} x2={254} y2={244} />
                <line x1={286} y1={196} x2={286} y2={260} /><line x1={302} y1={196} x2={302} y2={260} /><line x1={318} y1={196} x2={318} y2={260} />
                <line x1={270} y1={212} x2={334} y2={212} /><line x1={270} y1={228} x2={334} y2={228} /><line x1={270} y1={244} x2={334} y2={244} />
              </g>
              <g fill="#1f2937">
                <circle cx={134} cy={44} r={4} /><circle cx={134} cy={60} r={4} />
                <circle cx={214} cy={44} r={4} /><circle cx={214} cy={60} r={4} />
                <circle cx={294} cy={44} r={4} /><circle cx={294} cy={60} r={4} />
                <circle cx={150} cy={140} r={4} /><circle cx={134} cy={156} r={4} />
                <circle cx={214} cy={148} r={4} /><circle cx={198} cy={164} r={4} />
                <circle cx={310} cy={132} r={4} /><circle cx={294} cy={148} r={4} />
                <circle cx={126} cy={204} r={4} /><circle cx={158} cy={204} r={4} />
                <circle cx={206} cy={220} r={4} /><circle cx={238} cy={220} r={4} />
                <circle cx={286} cy={236} r={4} /><circle cx={318} cy={236} r={4} />
              </g>
              <g fontSize={12.5} fill="#6b7280">
                <text x={344} y={56} fill="#6b7280">位置</text>
                <text x={344} y={144} fill="#6b7280">相邻比较</text>
                <text x={344} y={232} fill="#6b7280">图形关系</text>
              </g>
            </g>
      </svg><figcaption>图：16 宫格两黑球的三种考法（板书示意，夸夸刷（二）P73）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>5 幅都是 4×4 宫格内 2 个黑点：单看每幅找不到走向，把相邻两幅叠起来比可见黑点"换位"，属"相邻比较"；按变化幅度外推即得第 6 幅。<br /><span className="correct">答案：A</span><br /><span style={{ color: '#6b7280' }}>（题干黑点极小，未逐点描图；此处给出三种考法的辨析示意图。）</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>13. 工具速记：旋转 vs 翻转（时针法与箭头法）</BlockTitle>
        <p>判断两幅图是旋转还是翻转，直接用两件工具：</p>
        <DataTable>
          <thead>
            <tr><th>工具</th><th>画法要点</th><th>结论判定</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="工具"><b>箭头法</b></td><td data-label="画法要点">选指向性强的图案或唯一边画箭头，题干与选项画法一致</td><td data-label="结论判定">看箭头朝向与左右侧特征是否对调</td></tr>
            <tr><td data-label="工具"><b>时针法</b></td><td data-label="画法要点">坚持「三个同一」：同一起点、同一路径、同一终点</td><td data-label="结论判定">时针方向<b>相同 = 旋转</b>；<b>相反 = 翻转</b></td></tr>
          </tbody>
        </DataTable>
        <Callout variant="key">口诀：<b>旋转不改时针方向，翻转必改时针方向</b>。</Callout>
        <Example>
          <ExampleHeader>📝 例题11 · 旋转 / 翻转分两类（24联考-54%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 341.4 177" role="img" aria-label="同一图形旋转与翻转的时针方向对比">
              <defs>
                <marker id="ar2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#10b981" /></marker>
              </defs>
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={60} y={30} width={60} height={60} />
                <rect x={250} y={30} width={60} height={60} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <polyline points="72,80 108,42 108,80" />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <polyline points="262,80 298,42 298,80" />
              </g>
              <circle cx={60} cy={30} r={4} fill="#ef4444" />
              <circle cx={120} cy={90} r={4.5} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <path d="M70 40 C 86 34, 104 52, 112 74" fill="none" stroke="#10b981" strokeWidth={1.5} strokeDasharray="4 3" markerEnd="url(#ar2)" />
              <circle cx={310} cy={30} r={4} fill="#ef4444" />
              <circle cx={250} cy={90} r={4.5} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <path d="M300 40 C 284 34, 266 52, 258 74" fill="none" stroke="#10b981" strokeWidth={1.5} strokeDasharray="4 3" markerEnd="url(#ar2)" />
              <g fontSize={12} fill="#6b7280" textAnchor="middle">
                <text x={90} y={108} fill="#6b7280">图①</text><text x={280} y={108} fill="#6b7280">图②</text>
              </g>
              <g fontSize={12.5} fill="#1f2937" textAnchor="middle">
                <text x={230} y={132} fill="#1f2937">红点起点、蓝圈终点、虚线路径</text>
                <text x={230} y={152} fill="#10b981">①②时针方向相反 → 经过了翻转</text>
              </g>
            </svg><figcaption>图：时针法"三个同一"示意（起点 / 路径 / 终点）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>题干 5 幅都是"一个图案 + 一个小圆标记"，逐幅看不出位置平移；改用箭头法/时针法：以指向性强的线条作起点、路径、终点，<b>时针方向不变＝旋转，方向相反＝翻转</b>。据此 5 幅分成"旋转 / 翻转"两组，问号处应与所在组一致。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>14. 进阶：相邻比较的局部变化与"找大区域"三步法</BlockTitle>
        <p>相邻比较题往往只改一小块：<b>某个</b>（只动 1 个元素）、<b>局部</b>（一小块一起变）或<b>某排/某列</b>（其余行列固定）。遇到图案密集、越看越糊的题，按三步处理：</p>
        <Callout variant="key"><b>找大区域三步法</b><br />① <b>很像找不同，不像找相同</b>；<br />② <b>切大区域</b>：先锁定哪一整块稳住不动，横行看不出就换纵列；<br />③ <b>变化区可无规律</b>：不必死磕变动的那一格，直接选<b>与前一幅图最像（保留稳定大区域）</b>的选项。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 474 169" role="img" aria-label="相邻比较某个局部某排列示意">
            <g fill="#fff" stroke="#6b7280" strokeWidth={1.1}>
              <circle cx={45} cy={40} r={9} /><circle cx={88} cy={40} r={9} /><circle cx={131} cy={40} r={9} /><circle cx={174} cy={40} r={9} /><circle cx={217} cy={40} r={9} /><circle cx={260} cy={40} r={9} /><circle cx={303} cy={40} r={9} />
              <circle cx={45} cy={90} r={9} /><circle cx={88} cy={90} r={9} /><circle cx={131} cy={90} r={9} /><circle cx={174} cy={90} r={9} /><circle cx={217} cy={90} r={9} /><circle cx={260} cy={90} r={9} /><circle cx={303} cy={90} r={9} />
              <circle cx={45} cy={138} r={9} /><circle cx={88} cy={138} r={9} /><circle cx={131} cy={138} r={9} /><circle cx={174} cy={138} r={9} /><circle cx={217} cy={138} r={9} /><circle cx={260} cy={138} r={9} /><circle cx={303} cy={138} r={9} />
            </g>
            <circle cx={174} cy={40} r={9} fill="#2563eb" stroke="#2563eb" />
            <g fill="#f59e0b" stroke="#f59e0b">
              <circle cx={131} cy={90} r={9} /><circle cx={174} cy={90} r={9} /><circle cx={217} cy={90} r={9} />
            </g>
            <g fill="#10b981" stroke="#10b981">
              <circle cx={131} cy={138} r={9} /><circle cx={217} cy={138} r={9} /><circle cx={303} cy={138} r={9} />
            </g>
            <g fontSize={12.5} fill="#1f2937">
              <text x={340} y={45} fill="#2563eb">某个：只动 1 个</text>
              <text x={340} y={95} fill="#f59e0b">局部：一小块一起动</text>
              <text x={340} y={143} fill="#10b981">某排/列：隔格动</text>
            </g>
          </svg>
          <figcaption>图：相邻比较的三种"经济型"改法</figcaption>
        </figure>
        <Example>
          <ExampleHeader>📝 例题4 · 密集图案先找大区域（25 国考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列选项中，最符合所给图形变化规律的是。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 421 127" role="img" aria-label="例题题干五幅密集图案">
              <rect x={60} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={71} y={38} width={11} height={11} fill="#1f2937" /><rect x={82} y={38} width={11} height={11} fill="#1f2937" />
              <rect x={60} y={49} width={11} height={11} fill="#1f2937" /><rect x={71} y={49} width={11} height={11} fill="#1f2937" /><rect x={82} y={49} width={11} height={11} fill="#1f2937" /><rect x={93} y={49} width={11} height={11} fill="#1f2937" />
              <rect x={60} y={60} width={11} height={11} fill="#1f2937" /><rect x={71} y={60} width={11} height={11} fill="#1f2937" /><rect x={82} y={60} width={11} height={11} fill="#1f2937" /><rect x={93} y={60} width={11} height={11} fill="#1f2937" />
              <rect x={71} y={71} width={11} height={11} fill="#1f2937" /><rect x={82} y={71} width={11} height={11} fill="#1f2937" />
              <rect x={119} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={141} y={38} width={11} height={11} fill="#1f2937" />
              <rect x={119} y={49} width={11} height={11} fill="#1f2937" /><rect x={130} y={49} width={11} height={11} fill="#1f2937" /><rect x={141} y={49} width={11} height={11} fill="#1f2937" /><rect x={152} y={49} width={11} height={11} fill="#1f2937" />
              <rect x={119} y={60} width={11} height={11} fill="#1f2937" /><rect x={130} y={60} width={11} height={11} fill="#1f2937" /><rect x={141} y={60} width={11} height={11} fill="#1f2937" /><rect x={152} y={60} width={11} height={11} fill="#1f2937" />
              <rect x={141} y={71} width={11} height={11} fill="#1f2937" />
              <rect x={178} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={200} y={38} width={11} height={11} fill="#1f2937" />
              <rect x={189} y={49} width={11} height={11} fill="#1f2937" /><rect x={200} y={49} width={11} height={11} fill="#1f2937" /><rect x={211} y={49} width={11} height={11} fill="#1f2937" />
              <rect x={189} y={60} width={11} height={11} fill="#1f2937" /><rect x={200} y={60} width={11} height={11} fill="#1f2937" /><rect x={211} y={60} width={11} height={11} fill="#1f2937" />
              <rect x={200} y={71} width={11} height={11} fill="#1f2937" />
              <rect x={237} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={259} y={38} width={11} height={11} fill="#1f2937" />
              <rect x={248} y={49} width={11} height={11} fill="#1f2937" /><rect x={259} y={49} width={11} height={11} fill="#1f2937" />
              <rect x={248} y={60} width={11} height={11} fill="#1f2937" /><rect x={259} y={60} width={11} height={11} fill="#1f2937" /><rect x={270} y={60} width={11} height={11} fill="#1f2937" />
              <rect x={259} y={71} width={11} height={11} fill="#1f2937" />
              <rect x={296} y={38} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={318} y={38} width={11} height={11} fill="#1f2937" />
              <rect x={307} y={49} width={11} height={11} fill="#1f2937" /><rect x={318} y={49} width={11} height={11} fill="#1f2937" />
              <rect x={307} y={60} width={11} height={11} fill="#1f2937" /><rect x={318} y={60} width={11} height={11} fill="#1f2937" />
              <rect x={318} y={71} width={11} height={11} fill="#1f2937" />
              <rect x={355} y={38} width={44} height={44} fill="none" stroke="#ef4444" strokeWidth={1.4} strokeDasharray="4 3" />
              <text x={377} y={70} fontSize={24} fill="#ef4444" textAnchor="middle">?</text>
              <text x={82} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">①</text>
              <text x={141} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">②</text>
              <text x={200} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">③</text>
              <text x={259} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">④</text>
              <text x={318} y={102} fontSize={12} fill="#6b7280" textAnchor="middle">⑤</text>
            </svg><figcaption>图：题干相邻两幅"很像、只有一小块在变"</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 426 125" role="img" aria-label="例题四个选项">
              <rect x={60} y={35} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={60} y={35} width={11} height={11} fill="#1f2937" /><rect x={71} y={35} width={11} height={11} fill="#1f2937" /><rect x={82} y={35} width={11} height={11} fill="#1f2937" /><rect x={93} y={35} width={11} height={11} fill="#1f2937" />
              <rect x={60} y={46} width={11} height={11} fill="#1f2937" /><rect x={93} y={46} width={11} height={11} fill="#1f2937" />
              <rect x={60} y={57} width={11} height={11} fill="#1f2937" /><rect x={93} y={57} width={11} height={11} fill="#1f2937" />
              <rect x={60} y={68} width={11} height={11} fill="#1f2937" /><rect x={71} y={68} width={11} height={11} fill="#1f2937" /><rect x={82} y={68} width={11} height={11} fill="#1f2937" /><rect x={93} y={68} width={11} height={11} fill="#1f2937" />
              <rect x={160} y={35} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={171} y={35} width={11} height={11} fill="#1f2937" /><rect x={182} y={35} width={11} height={11} fill="#1f2937" />
              <rect x={171} y={46} width={11} height={11} fill="#1f2937" /><rect x={182} y={46} width={11} height={11} fill="#1f2937" />
              <rect x={171} y={57} width={11} height={11} fill="#1f2937" /><rect x={182} y={57} width={11} height={11} fill="#1f2937" />
              <rect x={171} y={68} width={11} height={11} fill="#1f2937" /><rect x={182} y={68} width={11} height={11} fill="#1f2937" />
              <rect x={260} y={35} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={271} y={35} width={11} height={11} fill="#1f2937" /><rect x={282} y={35} width={11} height={11} fill="#1f2937" />
              <rect x={271} y={46} width={11} height={11} fill="#1f2937" /><rect x={282} y={46} width={11} height={11} fill="#1f2937" />
              <rect x={271} y={57} width={11} height={11} fill="#1f2937" /><rect x={282} y={57} width={11} height={11} fill="#1f2937" /><rect x={293} y={57} width={11} height={11} fill="#1f2937" />
              <rect x={271} y={68} width={11} height={11} fill="#1f2937" /><rect x={282} y={68} width={11} height={11} fill="#1f2937" />
              <rect x={360} y={35} width={44} height={44} fill="none" stroke="#6b7280" strokeWidth={1} />
              <rect x={360} y={35} width={11} height={11} fill="#1f2937" /><rect x={393} y={35} width={11} height={11} fill="#1f2937" />
              <rect x={371} y={46} width={11} height={11} fill="#1f2937" /><rect x={382} y={46} width={11} height={11} fill="#1f2937" />
              <rect x={371} y={57} width={11} height={11} fill="#1f2937" /><rect x={382} y={57} width={11} height={11} fill="#1f2937" />
              <rect x={360} y={68} width={11} height={11} fill="#1f2937" /><rect x={393} y={68} width={11} height={11} fill="#1f2937" />
              <text x={82} y={100} fontSize={12.5} fill="#6b7280" textAnchor="middle">A</text>
              <text x={182} y={100} fontSize={12.5} fill="#6b7280" textAnchor="middle">B</text>
              <text x={282} y={100} fontSize={12.5} fill="#6b7280" textAnchor="middle">C</text>
              <text x={382} y={100} fontSize={12.5} fill="#6b7280" textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>每题之间图案高度相似 → 判定为<b>相邻比较</b>。①→②→③→④→⑤ 中"能稳住的那一大块"始终是同一个大小的方形区域，只是左边一列/上边一行的少数方块在变，属于"变化区域可以不规律"。<br />对照"与第⑤幅最像"的原则，只有 C 保留了那块稳定区域。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
