import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 2 节 · 第 4 部分
 *
 * @returns 该分节正文。
 */
export default function S2Part4(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>6. 标记（二）：多个标记 —— "连线后与原图的关系"</BlockTitle>
        <p>当图中出现<b>两个（或多个）标记物</b>时，考点自动升级为两类：</p>
        <PointList>
          <li><b>标记物之间的比较：</b>两个点/箭头是否在同一区域、是否对称、距离远近等。</li>
          <li><b>连线后与原图的关系：</b>把两个标记物连起来，看这条连线与原图的<b>线条、面</b>有什么关系——这是近年最高频的考法。</li>
        </PointList>
        <Callout variant="key">
          <b>连线后常考的三种关系</b>
          <PointList>
            <li>连线与原图某条线<b>平行 / 垂直</b>；</li>
            <li>连线<b>经过图形的最大面</b>（经过面积最大的那个区域）；</li>
            <li>连线经过<b>交点 / 顶点</b>，或把图形分成<b>相同的部分</b>。</li>
          </PointList>
        </Callout>
        <Callout variant="formula"><span className="formula">两个标记 → 先连线，再看"线与原图"的关系（平行 / 垂直 / 经过最大面）</span></Callout>
      
        <Example>
          <ExampleHeader>📝 例题8 · 标记：连线后与原图线条平行/垂直（2022 上海-72%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>将下列六个图形按一定规律分为两大类，正确的是：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 266 227" role="img" aria-label="六个图形分组">
      <g transform="translate(12,12)">
                <defs>
                  <pattern id="L2-e8-hatch1" width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
                    <line x1={0} y1={0} x2={0} y2={5} stroke="#6b7280" strokeWidth={1.1} />
                  </pattern>
                  <pattern id="L2-e8-hatch2" width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1={0} y1={0} x2={0} y2={5} stroke="#6b7280" strokeWidth={1.1} />
                  </pattern>
                  <pattern id="L2-e8-hatch3" width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
                    <line x1={0} y1={0} x2={0} y2={5} stroke="#6b7280" strokeWidth={1.1} />
                  </pattern>
                </defs>
                
                <g transform="translate(10,10)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="6,48 6,20 44,20" fill="url(#L2-e8-hatch1)" stroke="#1f2937" strokeWidth={2} />
                  <line x1={48} y1={6} x2={48} y2={56} stroke="#f59e0b" strokeWidth={2.4} />
                  <circle cx={48} cy={12} r={3.4} fill="#1f2937" />
                  <circle cx={48} cy={50} r={3.4} fill="#1f2937" />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>①</text>
                </g>
                
                <g transform="translate(90,10)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="31,16 56,48 6,48" fill="url(#L2-e8-hatch1)" stroke="#1f2937" strokeWidth={2} />
                  <line x1={31} y1={6} x2={31} y2={56} stroke="#f59e0b" strokeWidth={2.4} />
                  <circle cx={31} cy={12} r={3.4} fill="#1f2937" />
                  <circle cx={31} cy={50} r={3.4} fill="#1f2937" />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>②</text>
                </g>
                
                <g transform="translate(170,10)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={16} y={12} width={40} height={36} fill="url(#L2-e8-hatch1)" stroke="#1f2937" strokeWidth={2} />
                  <line x1={12} y1={6} x2={12} y2={56} stroke="#f59e0b" strokeWidth={2.4} />
                  <circle cx={12} cy={12} r={3.4} fill="#1f2937" />
                  <circle cx={12} cy={50} r={3.4} fill="#1f2937" />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>③</text>
                </g>
                
                <g transform="translate(10,110)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="12,50 12,26 46,50" fill="url(#L2-e8-hatch3)" stroke="#1f2937" strokeWidth={2} />
                  <line x1={6} y1={56} x2={40} y2={14} stroke="#f59e0b" strokeWidth={2.4} />
                  <circle cx={34} cy={20} r={3.4} fill="#1f2937" />
                  <circle cx={8} cy={54} r={3.4} fill="#1f2937" />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>④</text>
                </g>
                
                <g transform="translate(90,110)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={10} y={14} width={38} height={36} fill="url(#L2-e8-hatch2)" stroke="#1f2937" strokeWidth={2} />
                  <line x1={6} y1={10} x2={52} y2={54} stroke="#f59e0b" strokeWidth={2.4} />
                  <circle cx={10} cy={14} r={3.4} fill="#1f2937" />
                  <circle cx={50} cy={52} r={3.4} fill="#1f2937" />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>⑤</text>
                </g>
                
                <g transform="translate(170,110)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="46,16 46,48 12,32" fill="url(#L2-e8-hatch3)" stroke="#1f2937" strokeWidth={2} />
                  <line x1={6} y1={10} x2={6} y2={56} stroke="#f59e0b" strokeWidth={2.4} />
                  <circle cx={6} cy={14} r={3.4} fill="#1f2937" />
                  <circle cx={6} cy={52} r={3.4} fill="#1f2937" />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>⑥</text>
                </g>
              </g>
      </svg>
              <figcaption>图：六个图形（橙色为两点连线示意）</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 498 131.1" role="img" aria-label="四个选项：按平行/垂直分成两类">
      <g transform="translate(18,12)">
                <rect x={4} y={10} width={106} height={58} rx={6} fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={57} y={46} fill="#1f2937" fontSize={12.5} textAnchor="middle">①③⑥,②④⑤</text>
                <rect x={120} y={10} width={106} height={58} rx={6} fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={173} y={46} fill="#1f2937" fontSize={12.5} textAnchor="middle">①③⑤,②④⑥</text>
                <rect x={236} y={10} width={106} height={58} rx={6} fill="none" stroke="#10b981" strokeWidth={3} />
                <text x={289} y={46} fill="#10b981" fontSize={12.5} textAnchor="middle">①⑤⑥,②③④</text>
                <rect x={352} y={10} width={106} height={58} rx={6} fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={405} y={46} fill="#1f2937" fontSize={12.5} textAnchor="middle">①②④,③⑤⑥</text>
                <text x={57} y={94} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
                <text x={173} y={94} fill="#1f2937" fontSize={13} textAnchor="middle">B</text>
                <text x={289} y={94} fill="#10b981" fontSize={13} textAnchor="middle">C</text>
                <text x={405} y={94} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>六幅图都有两个小黑点，把两点连线（图中橙色线）后看这条线与原图线条的关系：<br />①连线是<b>竖直</b>的，与三角形竖直的那条直角边<b>平行</b>；⑤连线沿正方形对角线方向，与斜线填充方向<b>平行</b>；⑥连线竖直，与三角形竖直边<b>平行</b>；<br />②③④的连线则与原图线条<b>垂直</b>（②的竖线与底边垂直、③的竖线与上下边垂直、④的斜线与斜边垂直）。<br />故分成"平行"与"垂直"两类：①⑤⑥ / ②③④。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题9 · 标记：连线后经过"最大面"（2024 广东事业单位-61%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 406 110" role="img" aria-label="题干四个图形与问号">
      <g transform="translate(16,8)">
                
                <g transform="translate(6,14)">
                  <rect x={0} y={0} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="12,14 20,14 20,26 46,26 46,36 30,36 30,52 12,52" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={12} y1={14} x2={30} y2={22} stroke="#1f2937" strokeWidth={2} />
                  <line x1={24} y1={22} x2={38} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={8} y1={52} x2={46} y2={20} stroke="#f59e0b" strokeWidth={2.2} />
                  <circle cx={10} cy={50} r={3.2} fill="#1f2937" />
                  <circle cx={44} cy={22} r={3.2} fill="#1f2937" />
                </g>
                
                <g transform="translate(80,14)">
                  <rect x={0} y={0} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="14,12 42,8 54,28 40,54 16,48" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={14} y1={12} x2={40} y2={54} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={24} x2={54} y2={28} stroke="#1f2937" strokeWidth={2} />
                  <line x1={6} y1={16} x2={50} y2={58} stroke="#f59e0b" strokeWidth={2.2} />
                  <circle cx={8} cy={14} r={3.2} fill="#1f2937" />
                  <circle cx={48} cy={60} r={3.2} fill="#1f2937" />
                </g>
                
                <g transform="translate(154,14)">
                  <rect x={0} y={0} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="14,10 14,54 56,54" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={14} y1={28} x2={36} y2={28} stroke="#1f2937" strokeWidth={2} />
                  <line x1={14} y1={28} x2={36} y2={54} stroke="#1f2937" strokeWidth={2} />
                  <line x1={6} y1={56} x2={46} y2={34} stroke="#f59e0b" strokeWidth={2.2} />
                  <circle cx={8} cy={58} r={3.2} fill="#1f2937" />
                  <circle cx={44} cy={36} r={3.2} fill="#1f2937" />
                </g>
                
                <g transform="translate(228,14)">
                  <rect x={0} y={0} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={10} y={34} width={16} height={20} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={26} y={14} width={16} height={40} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={42} y={30} width={14} height={24} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={10} y1={30} x2={48} y2={46} stroke="#f59e0b" strokeWidth={2.2} />
                  <circle cx={12} cy={28} r={3.2} fill="#1f2937" />
                  <circle cx={46} cy={48} r={3.2} fill="#1f2937" />
                </g>
                <rect x={302} y={14} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                <text x={328} y={56} fill="#1f2937" fontSize={22}>?</text>
              </g>
      </svg>
              <figcaption>图：题干四个图形与问号</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 437 126" role="img" aria-label="四个选项图形">
      <g transform="translate(0,6)">
                
                <g transform="translate(58,16)">
                  <rect x={0} y={0} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="10,16 50,16 34,34 50,52 10,52" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={34} y1={34} x2={10} y2={16} stroke="#1f2937" strokeWidth={2} />
                  <line x1={34} y1={34} x2={10} y2={52} stroke="#1f2937" strokeWidth={2} />
                  <line x1={14} y1={54} x2={30} y2={42} stroke="#f59e0b" strokeWidth={2.2} />
                  <circle cx={12} cy={56} r={3.2} fill="#1f2937" />
                  <circle cx={32} cy={40} r={3.2} fill="#1f2937" />
                </g>
                
                <g transform="translate(155,16)">
                  <rect x={0} y={0} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <ellipse cx={33} cy={18} rx={22} ry={6} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={11} y1={18} x2={11} y2={52} stroke="#1f2937" strokeWidth={2} />
                  <line x1={55} y1={18} x2={55} y2={52} stroke="#1f2937" strokeWidth={2} />
                  <path d="M11,52 A22,6 0 0 0 55,52" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={33} y1={18} x2={33} y2={52} stroke="#1f2937" strokeWidth={2} />
                  <line x1={8} y1={14} x2={58} y2={14} stroke="#f59e0b" strokeWidth={2.2} />
                  <circle cx={10} cy={14} r={3.2} fill="#1f2937" />
                  <circle cx={56} cy={14} r={3.2} fill="#1f2937" />
                </g>
                
                <g transform="translate(252,16)">
                  <rect x={0} y={0} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="14,10 40,10 40,28 54,28 54,56 14,56" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={40} y1={28} x2={40} y2={56} stroke="#1f2937" strokeWidth={2} />
                  <line x1={20} y1={56} x2={46} y2={28} stroke="#f59e0b" strokeWidth={2.2} />
                  <circle cx={18} cy={58} r={3.2} fill="#1f2937" />
                  <circle cx={48} cy={26} r={3.2} fill="#1f2937" />
                </g>
                
                <g transform="translate(349,16)">
                  <rect x={0} y={0} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="12,22 34,10 34,26" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={12} y1={22} x2={56} y2={56} stroke="#1f2937" strokeWidth={2} />
                  <line x1={34} y1={10} x2={34} y2={56} stroke="#1f2937" strokeWidth={2} />
                  <line x1={34} y1={26} x2={12} y2={56} stroke="#1f2937" strokeWidth={2} />
                  <line x1={16} y1={12} x2={44} y2={26} stroke="#f59e0b" strokeWidth={2.2} />
                  <circle cx={14} cy={10} r={3.2} fill="#1f2937" />
                  <circle cx={46} cy={28} r={3.2} fill="#1f2937" />
                </g>
                <text x={83} y={95} fill="#1f2937" fontSize={13}>A</text>
                <text x={180} y={95} fill="#1f2937" fontSize={13}>B</text>
                <text x={277} y={95} fill="#10b981" fontSize={13}>C</text>
                <text x={374} y={95} fill="#1f2937" fontSize={13}>D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>每个图形上都有两个小黑点，把两点连线（橙色）后会发现：<b>这条连线恰好穿过图形中面积最大的那个面</b>。<br />对比选项：A 的连线只掠过小面；B 的连线在圆柱外侧；D 的连线穿过的是上方的小三角形面；只有 C 的连线完整地<b>经过了图形中最大的面</b>，符合规律。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>7. 标记（三）：两个标记点与"面的位置关系"</BlockTitle>
        <p>多个标记的另一种高频考法：不看连线，而是看<b>两个标记点所在的"面"的关系</b>——它们是落在<b>同一个区域</b>，还是分别落在<b>两个不同的区域</b>。</p>
        <Callout variant="key">
          <b>看法：</b>先把图形按内部线条分成若干小块区域，再看两个小黑点各自落在哪一块里：
          <PointList>
            <li>两点落在<b>同一区域</b> → 一类；</li>
            <li>两点分别落在<b>两个不同区域</b> → 另一类。</li>
          </PointList>
        </Callout>
        <Callout variant="tip"><b>配套技巧：</b>分组分类题一旦确定"标记点看面"，就只需盯住两个点之间有没有线条隔开，不必再数线、数角。</Callout>
      
        <Example>
          <ExampleHeader>📝 例题10 · 标记：两点是否在同一个面（2024 浙江-91%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 266 227" role="img" aria-label="六个图形分组">
      <g transform="translate(12,12)">
                
                <g transform="translate(10,10)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <line x1={0} y1={28} x2={62} y2={28} stroke="#1f2937" strokeWidth={2} />
                  <line x1={24} y1={28} x2={0} y2={0} stroke="#1f2937" strokeWidth={2} />
                  <line x1={24} y1={28} x2={24} y2={62} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={12} cy={14} r={3.6} fill="#1f2937" />
                  <circle cx={44} cy={14} r={3.6} fill="#1f2937" />
                  <line x1={14} y1={12} x2={42} y2={12} stroke="#f59e0b" strokeWidth={2} />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>①</text>
                </g>
                
                <g transform="translate(90,10)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <line x1={0} y1={30} x2={62} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={10} y1={0} x2={52} y2={62} stroke="#1f2937" strokeWidth={2} />
                  <line x1={46} y1={0} x2={6} y2={62} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={26} cy={16} r={3.6} fill="#1f2937" />
                  <circle cx={36} cy={20} r={3.6} fill="#1f2937" />
                  <line x1={26} y1={18} x2={36} y2={18} stroke="#f59e0b" strokeWidth={2} />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>②</text>
                </g>
                
                <g transform="translate(170,10)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <line x1={0} y1={26} x2={62} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={0} y1={26} x2={34} y2={62} stroke="#1f2937" strokeWidth={2} />
                  <line x1={34} y1={26} x2={34} y2={62} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={12} cy={12} r={3.6} fill="#1f2937" />
                  <circle cx={44} cy={44} r={3.6} fill="#1f2937" />
                  <line x1={14} y1={14} x2={42} y2={42} stroke="#f59e0b" strokeWidth={2} />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>③</text>
                </g>
                
                <g transform="translate(10,110)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <line x1={0} y1={34} x2={62} y2={34} stroke="#1f2937" strokeWidth={2} />
                  <line x1={40} y1={0} x2={40} y2={34} stroke="#1f2937" strokeWidth={2} />
                  <line x1={20} y1={34} x2={52} y2={62} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={28} cy={46} r={3.6} fill="#1f2937" />
                  <circle cx={36} cy={54} r={3.6} fill="#1f2937" />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>④</text>
                </g>
                
                <g transform="translate(90,110)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <line x1={0} y1={22} x2={30} y2={22} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={0} x2={30} y2={62} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={34} x2={62} y2={20} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={16} cy={38} r={3.6} fill="#1f2937" />
                  <circle cx={40} cy={48} r={3.6} fill="#1f2937" />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>⑤</text>
                </g>
                
                <g transform="translate(170,110)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <line x1={0} y1={28} x2={62} y2={28} stroke="#1f2937" strokeWidth={2} />
                  <line x1={0} y1={0} x2={36} y2={28} stroke="#1f2937" strokeWidth={2} />
                  <line x1={42} y1={28} x2={42} y2={62} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={44} cy={14} r={3.6} fill="#1f2937" />
                  <circle cx={26} cy={46} r={3.6} fill="#1f2937" />
                  <line x1={44} y1={16} x2={28} y2={44} stroke="#f59e0b" strokeWidth={2} />
                  <text x={24} y={80} fill="#1f2937" fontSize={13}>⑥</text>
                </g>
              </g>
      </svg>
              <figcaption>图：六个图形（橙色为两点连线示意）</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 480.1 121.1" role="img" aria-label="四个选项">
      <g transform="translate(2,8)">
                <rect x={20} y={14} width={90} height={52} rx={6} fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={40} y={46} fill="#1f2937" fontSize={15}>①②⑥,③④⑤</text>
                <rect x={130} y={14} width={90} height={52} rx={6} fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={150} y={46} fill="#1f2937" fontSize={15}>①③④,②⑤⑥</text>
                <rect x={240} y={14} width={90} height={52} rx={6} fill="none" stroke="#10b981" strokeWidth={3} />
                <text x={260} y={46} fill="#10b981" fontSize={15}>①③⑥,②④⑤</text>
                <rect x={350} y={14} width={90} height={52} rx={6} fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={370} y={46} fill="#1f2937" fontSize={15}>①④⑥,②③⑤</text>
                <text x={52} y={88} fill="#1f2937" fontSize={13}>A</text>
                <text x={162} y={88} fill="#1f2937" fontSize={13}>B</text>
                <text x={272} y={88} fill="#10b981" fontSize={13}>C</text>
                <text x={382} y={88} fill="#1f2937" fontSize={13}>D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>六幅图里都有一条直线（或几条线）把正方形分成若干区域，并有两个小黑点。看两个黑点的位置关系：<br /><b>②④⑤</b>的两个黑点落在<b>同一个面</b>内（两点之间没有线条隔开）；<br /><b>①③⑥</b>的两个黑点落在<b>两个不同的面</b>里（两点之间被线条隔开）。<br />这就是"两个标记点与面的位置关系"。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>8. 全讲速记（样式规律＋标记）</BlockTitle>
        <Callout variant="key">
          <b>【样式规律】（运算）</b>
          <PointList>
            <li>命题者作图特点：每幅图图案部分一样。</li>
            <li>考点：①加减同异　②黑白运算。</li>
          </PointList>
          <b>【加减同异】</b>
          <PointList>
            <li>命题者作图特点：图案部分一样，且位置对应。</li>
            <li>考点：1.相加；2.相减/求异（去掉相同线条）；3.求同（保留相同线条）。</li>
            <li>答题思路：确定"加减同异"后，第一步先看图1、图2是否有相同线条。<br />① 有相同先运算，再考虑图3转的可能；<br />② 无相同先旋转，跟图3对比：图2与图3有相同线条→图1转；图1与图3有相同线条→图2转。</li>
          </PointList>
          <b>【黑白运算】</b>
          <PointList>
            <li>命题者作图特点：图形轮廓和分割区域相同，且黑块数量不同。</li>
            <li>答题思路：相同位置的运算。</li>
            <li>小技巧：1.相同区域；2.对比选项。</li>
          </PointList>
        </Callout>
        <Callout variant="key">
          <b>【标记作用】</b>
          <PointList>
            <li>命题者作图特点：每幅图图案部分一样，例如都有黑点、白点、箭头等小图案进行标记。</li>
            <li>考点：1.<b>标记位置</b>（常见：上、下、左、右、内、外）；2.<b>标记图形</b>——<br />　<b>点：</b>曲直性、引发的线条数量；<br />　<b>线：</b>直线/曲线、最长线/最短线、线的位置；<br />　<b>角：</b>直角/锐角/钝角、最大角/最小角；<br />　<b>面：</b>单独面/相交面、相同区域/不同区域、形状、属性、面积。</li>
            <li><b>多个标记：</b>1.标记物之间的比较；2.连线后与原图的关系。</li>
          </PointList>
        </Callout>
        <Callout variant="formula"><span className="formula">实战思维：加减同异 → 先看图1图2相同线条 → 有相同（先运算，可能图3动）／无相同（先旋转：13一样→图2动，23一样→图1动）</span></Callout>
        <Callout variant="tip"><b>一句话总结：</b>图案有一样的部分，就往"运算"里想——<b>线条动脑（加减同异），黑块动眼（黑白运算）</b>；图里有小标记，就问自己"它在标什么、连起来又与原图什么关系"。</Callout>
      </Block>
            <Block>
        <BlockTitle>补充3. 遍历（缺啥补啥）——样式规律的"补充考点"</BlockTitle>
        <p>夸夸刷把它单列成<b>"◆ 补充考点：样式规律 → 遍历"</b>（（一）P128、（三）P116/P128）。<b>出题者作图：相同的元素重复出现</b>；<b>解题思路：缺啥补啥（缺元素/颜色/位置/方向）</b>。</p>
        <p>识别特征：题干是<b>九宫格或两行/两列</b>，每一幅都由"<b>上下/内外两个小图案拼成</b>"，同一批小图案反复出现。看的时候<b>把每一层拆开单看</b>：上层排一遍、下层排一遍，缺哪个补哪个。</p>
        <Callout variant="key">口诀：<b>重复出现 = 遍历，缺啥补啥</b>。分层看：<b>元素层（形状）排一遍 + 颜色层排一遍 + 位置层排一遍 + 方向层排一遍</b>。</Callout>
        <Example>
          <ExampleHeader>📝 例题3 · 圆内 + 圆外双层遍历（25联考-78%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 326 202" role="img" aria-label="三乘三九宫格，每格为圆加内部线条加外部小图案">
      <g transform="translate(0,6)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={156} y={20} width={44} height={44} /><rect x={208} y={20} width={44} height={44} /><rect x={260} y={20} width={44} height={44} />
                <rect x={156} y={72} width={44} height={44} /><rect x={208} y={72} width={44} height={44} /><rect x={260} y={72} width={44} height={44} />
                <rect x={156} y={124} width={44} height={44} /><rect x={208} y={124} width={44} height={44} /><rect x={260} y={124} width={44} height={44} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <circle cx={178} cy={42} r={16} /><line x1={162} y1={42} x2={194} y2={42} /><line x1={178} y1={26} x2={178} y2={58} />
                <circle cx={230} cy={42} r={16} />
                <circle cx={282} cy={42} r={16} /><line x1={271} y1={31} x2={293} y2={53} />
                <circle cx={178} cy={94} r={16} /><line x1={167} y1={105} x2={189} y2={83} />
                <circle cx={230} cy={94} r={16} /><line x1={214} y1={94} x2={246} y2={94} /><line x1={230} y1={78} x2={230} y2={110} />
                <circle cx={282} cy={94} r={16} />
                <circle cx={178} cy={146} r={16} />
                <circle cx={230} cy={146} r={16} /><line x1={219} y1={157} x2={241} y2={135} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <circle cx={152} cy={42} r={4} />
                <rect x={292} y={38} width={9} height={8} />
              </g>
              <g fill="#1f2937" stroke="none">
                <polygon points="225,16 235,16 230,26" />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <polygon points="173,86 183,86 178,94" />
                <rect x={292} y={90} width={9} height={8} />
              </g>
              <g fill="#1f2937">
                <circle cx={282} cy={118} r={4.5} />
                <rect x={278} y={146} width={9} height={8} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <circle cx={230} cy={170} r={4} />
              </g>
              <text x={282} y={148} fontSize={26} fill="#6b7280" textAnchor="middle">?</text>
            </g>
      </svg><figcaption>图：题干九宫格（每格＝一个圆：内部"十"/空白/斜线 + 圆外挂一个小图案）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 406 130" role="img" aria-label="四个选项：圆内十字，圆外三角分别在上右下左">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={76} y={20} width={68} height={68} /><rect x={156} y={20} width={68} height={68} /><rect x={236} y={20} width={68} height={68} /><rect x={316} y={20} width={68} height={68} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <circle cx={110} cy={54} r={16} /><line x1={94} y1={54} x2={126} y2={54} /><line x1={110} y1={38} x2={110} y2={70} />
                <polygon points="105,36 115,36 110,26" />
                <circle cx={190} cy={54} r={16} /><line x1={174} y1={54} x2={206} y2={54} /><line x1={190} y1={38} x2={190} y2={70} />
                <polygon points="208,49 208,59 218,54" />
                <circle cx={270} cy={54} r={16} /><line x1={254} y1={54} x2={286} y2={54} /><line x1={270} y1={38} x2={270} y2={70} />
                <polygon points="265,72 275,72 270,82" />
                <circle cx={350} cy={54} r={16} /><line x1={334} y1={54} x2={366} y2={54} /><line x1={350} y1={38} x2={350} y2={70} />
                <polygon points="332,49 332,59 322,54" />
              </g>
              <g fontSize={12} fill="#1f2937" textAnchor="middle">
                <text x={110} y={103} fill="#1f2937">A</text><text x={190} y={103} fill="#1f2937">B</text><text x={270} y={103} fill="#1f2937">C</text><text x={350} y={103} fill="#1f2937">D</text>
              </g>
            </g>
      </svg><figcaption>选项 A / B / C / D（圆内都是"十"，圆外三角分别在上 / 右 / 下 / 左）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>①<b>圆内层</b>：空白、十字、斜线，每行每列各出现一次 → 第 3 行缺"十字"。②<b>圆外层形状</b>：小圆、小三角、小方块，每行每列各一次 → 第 3 行缺"小三角"。③<b>圆外层位置</b>：左→上→右→下 顺时针循环，第 3 行已有"右、下"，缺"左"。④颜色：黑白交替出现，此处为白色。故"圆内十字 + 左挂白三角"。<br /><span className="correct">答案：D</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
