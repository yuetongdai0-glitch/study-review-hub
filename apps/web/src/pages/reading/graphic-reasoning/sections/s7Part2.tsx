import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 7 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S7Part2(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>5. 三视图精讲：先定方向，再定选项（例题 1~5）</BlockTitle>
        <Callout variant="key">本块统一答题思路：<b>外部轮廓定方向，内部线条定选项</b>；外部轮廓拿不准时——<b>外部轮廓：找特殊</b>（找最有特征的那一块、那一个角）。</Callout>
        <Example>
        <ExampleHeader>📝 例题1 · 三视图（三视图与几何体对应 · 25联考 84%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>下面三视图依次与三个几何图形对应，三个几何图形的正确顺序是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 434 156.8" role="img" aria-label="题干：三组三视图（每组含主视图、左视图、俯视图）">
      <g transform="translate(12,14)">
      <rect x={10} y={8} width={118} height={96} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <polyline points="24,40 40,40 40,26 56,26 56,40 40,40" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M24,40 L24,54 L46,54 L46,40 Z" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={70} y={26} width={20} height={30} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={90} y={40} width={14} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={34} y={70} width={24} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={34} y={86} width={52} height={12} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={146} y={8} width={118} height={96} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={162} y={22} width={34} height={34} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M162,22 L196,56" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={204} y={26} width={24} height={34} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={228} y={22} width={18} height={24} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={162} y={66} width={22} height={18} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={162} y={84} width={34} height={14} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={282} y={8} width={118} height={96} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={296} y={22} width={22} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={296} y={42} width={34} height={18} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={346} y={22} width={20} height={38} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M366,22 L386,60 L346,60 Z" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <polyline points="296,70 296,86 318,86 318,78 340,78 340,70" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={296} y={70} width={22} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <text x={69} y={118} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal">①</text>
      <text x={205} y={118} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal">②</text>
      <text x={341} y={118} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal">③</text></g>
      </svg><figcaption>图：题干：三组三视图 ①②③</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 412 581" role="img" aria-label="三个几何体①②③的立体图">
      <rect x={60} y={70} width={70} height={70} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="60,70 130,70 162,38 92,38" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="130,70 162,38 162,108 130,140" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M60,140 L92,108 M92,108 L162,108 M92,108 L92,38" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <polygon points="60,70 130,70 130,140 60,140" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M60,70 L130,140" stroke="#f59e0b" strokeWidth={2} fill="none" />
      <rect x={120} y={86} width={66} height={66} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="120,86 186,86 214,58 148,58" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="186,86 214,58 214,124 186,152" fill="none" stroke="#1f2937" strokeWidth={2} />
      <text x={105} y={176} fontSize={14} fill="#2563eb" textAnchor="middle" fontWeight="normal">①</text>
      <g transform="translate(230,10)">
      <rect x={20} y={60} width={62} height={80} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="20,60 82,60 106,36 44,36" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="82,60 106,36 106,116 82,140" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M20,140 L44,116 M44,116 L106,116 M44,116 L44,36" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <polygon points="20,106 44,84 82,84 82,60 20,60" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M20,60 L82,140" stroke="#f59e0b" strokeWidth={2} fill="none" />
      <rect x={86} y={96} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="86,96 138,96 160,74 108,74" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="138,96 160,74 160,126 138,148" fill="none" stroke="#1f2937" strokeWidth={2} />
      <text x={105} y={186} fontSize={14} fill="#2563eb" textAnchor="middle" fontWeight="normal">②</text>
      </g>
      <g transform="translate(20,190)">
      <rect x={20} y={110} width={70} height={40} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="20,110 90,110 114,86 44,86" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="90,110 114,86 114,126 90,150" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={90} y={60} width={70} height={90} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="90,60 160,60 184,36 114,36" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="160,60 184,36 184,126 160,150" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M90,150 L114,126 M114,126 L184,126 M114,126 L114,36" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <path d="M90,150 L160,60" stroke="#f59e0b" strokeWidth={2} fill="none" />
      <text x={100} y={366} fontSize={14} fill="#2563eb" textAnchor="middle" fontWeight="normal">③</text>
      </g></svg><figcaption>图：题干：三个几何体 ①②③</figcaption></figure><figure className="fig"><svg viewBox="0 0 134.5 132" role="img" aria-label="选项：A ②①③ B ②③① C ①③② D ③①②">
      <g transform="translate(0,9)">
      <text x={60} y={26} fontSize={13} fill="#1f2937" textAnchor="start" fontWeight="normal">A. ②①③</text>
      <text x={60} y={50} fontSize={13} fill="#1f2937" textAnchor="start" fontWeight="normal">B. ②③①</text>
      <text x={60} y={74} fontSize={13} fill="#1f2937" textAnchor="start" fontWeight="normal">C. ①③②</text>
      <text x={60.0} y={98} fontSize={13} fill="#1f2937" textAnchor="start" fontWeight="normal">D. ③①②</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>三视图题先"外部轮廓定方向"，再用内部线条定选项。<br />· 三视图<b>②</b>的主视图是"正方形带一条对角线"，只有<b>几何体①</b>（正面是一块斜板＋方体）从正面看才会出现这条对角线；<br />· 三视图<b>③</b>的俯视图是"L 形"、主视图右侧是一块斜下来的直角三角，对应<b>几何体②</b>（楔形块＋方块）；<br />· 三视图<b>①</b>的俯视图是"小方块＋宽横条"的 T 形，主视图是阶梯＋斜线，对应<b>几何体③</b>（前低后高的阶梯＋斜板）。<br />所以三视图①②③依次对应几何体③①②。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题2 · 三视图（主视图与俯视图 · 24联考事业 83%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>以下是给定的立体图形，下面哪一项中的图形是该立体图形正确的<b>主视图和俯视图</b>？</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 248 180" role="img" aria-label="题干立体图：右端为圆弧面的阶梯块，前方一个小正方体">
      <g transform="translate(2,0)">
      <path d="M60,120 L60,72 L106,72 L106,52 L152,52 L152,120" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M152,120 A44,44 0 0 0 196,96 L196,72 L152,52" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="60,72 106,72 106,52 152,52 152,72 196,72 224,44 120,44" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M60,72 L88,44 M60,120 L88,92" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M88,44 L120,44" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M60,120 L88,92 L196,92" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <rect x={20} y={112} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="20,112 66,112 88,90 42,90" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="66,112 88,90 88,136 66,158" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M20,158 L42,136 M42,136 L88,136 M42,136 L42,90" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <path d="M20,112 L66,158" stroke="#f59e0b" strokeWidth={1.8} fill="none" /></g>
      </svg><figcaption>图：题干：给定的立体图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 424 265" role="img" aria-label="四个选项：每个选项由主视图（左，红弧＝圆角）与俯视图（右，橙色竖线＝分格）组成">
      <g transform="translate(12,2)">
      <g transform="translate(10,10)"><path d="M0,58 L0,34 L20,34 L20,44 L34,44 L34,14 L50,14 L50,44 L70,44 L70,58 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M50,44 L70,44" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={0} y={44} width={20} height={14} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={86} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={102} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={118} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={86} y={26} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M102,10 L102,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" />
      <path d="M118,10 L118,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" /></g>
      <g transform="translate(240,10)"><path d="M0,58 L0,34 L20,34 L20,44 L34,44 L34,14 L50,14 L50,44 L70,44 L70,58 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M50,44 L70,44" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={0} y={44} width={20} height={14} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={86} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={102} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={118} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={134} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={86} y={26} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M102,10 L102,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" />
      <path d="M118,10 L118,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" />
      <path d="M134,10 L134,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" /></g>
      <g transform="translate(10,80)"><path d="M0,58 L0,34 L20,34 L20,44 L34,44 L34,14 L50,14 L50,44 L70,44 L70,58 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M50,44 A20,20 0 0 1 70,44" fill="none" stroke="#ef4444" strokeWidth={2.2} />
      <rect x={0} y={44} width={20} height={14} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={86} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={102} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={118} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={86} y={26} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M102,10 L102,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" />
      <path d="M118,10 L118,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" /></g>
      <g transform="translate(240,80)"><path d="M0,58 L0,34 L20,34 L20,44 L34,44 L34,14 L50,14 L50,44 L70,44 L70,58 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M50,44 A20,20 0 0 1 70,44" fill="none" stroke="#ef4444" strokeWidth={2.2} />
      <rect x={0} y={44} width={20} height={14} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={86} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={102} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={118} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={134} y={10} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={86} y={26} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M102,10 L102,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" />
      <path d="M118,10 L118,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" />
      <path d="M134,10 L134,42" stroke="#f59e0b" strokeWidth={1.8} fill="none" /></g>
      <text x={50} y={168} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={280} y={168} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={50} y={238} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={280} y={238} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D（主视图 + 俯视图）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>答题思路"<b>对比选项，找差异</b>"。四个选项只差两处：<br />① <b>主视图右端</b>（红色处）：A、B 是直角，C、D 是圆弧。立体右端本来就是圆弧面，从正面看必然是<b>圆角</b> → 排除 A、B；<br />② <b>俯视图的分格</b>（橙色竖线）：台阶沿左右方向分成 <b>4 格</b> → C 只画了 3 格，排除。<br />所以只有 D 同时满足"轮廓圆角 + 俯视图 4 格"。<br />补充："外部轮廓定方向，内部线条定选项"——<b>线条平行、看不见的棱不画线</b>。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题3 · 三视图（从任一角度观察 · 24福建事业 35%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>给定的多面体如图所示，从任一角度观看，该多面体的视图<b>不可能</b>是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 304 198" role="img" aria-label="题干立体图：门形柱体＋底部斜板＋前方小方块">
      <g transform="translate(0,2)">
      <path d="M92,44 L212,44 L212,124 L180,124 L180,80 L124,80 L124,124 L92,124 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="92,44 212,44 240,20 120,20" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="212,44 240,20 240,100 212,124" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="124,80 152,56 208,56 180,80" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M152,56 L152,112" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M124,80 L124,124 M180,80 L180,124" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <polygon points="150,124 240,100 282,116 192,140" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="192,140 282,116 282,132 192,156" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M150,124 L150,140 L192,140" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={70} y={128} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="70,128 116,128 138,106 92,106" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="116,128 138,106 138,152 116,174" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M70,174 L92,152 M92,152 L138,152 M92,152 L92,106" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /></g>
      </svg><figcaption>图：题干：给定的多面体</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 454 149" role="img" aria-label="选项 A 主视图轮廓、B 仰视图 L 形、C 俯视图台阶、D 右视图两段矩形">
      <g transform="translate(12,12)">
      <path d="M10,10 L10,90 L80,90 L80,10 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M30,10 L30,90 M52,10 L52,90" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M66,10 L66,30 L80,30" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M52,74 L80,74" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M120,90 L120,10 L136,10 L136,60 L200,60 L200,90 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M240,90 L240,60 L270,60 L270,40 L300,40 L300,20 L318,20 L318,90 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M270,60 L270,90 M300,40 L300,90" fill="none" stroke="#1f2937" strokeWidth={1.4} />
      <path d="M350,90 L350,74 L368,74 L368,60 L420,60 L420,90 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M350,60 L420,60" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <text x={50} y={112} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={165} y={112} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={280} y={112} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={395} y={112} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>题目是"<b>任意角度</b>观察"，标准三视图之外，仰视、右视等也算。<br />· A 的轮廓＋两条竖线＋右上缺口，正是从<b>正前方</b>看到的样子（门形洞口的两条竖棱＋斜板）→ 主视图可以；<br />· B 的 L 形轮廓，是从<b>下方</b>仰视得到的外轮廓 → 仰视图可以；<br />· C 的台阶轮廓，是从<b>上方向下</b>看到的外轮廓 → 俯视图可以；<br />· D 中右下方那一块被单独分隔出一条横线，而从右往左看时，门形柱与斜板<b>处在同一竖直平面</b>上，<b>不需要画这条线</b>（原图有线，压平到同一平面就不画）→ 右视图不可能。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题4 · 三视图（四棱锥的俯视图 · 25广东 79%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>如图所示，四棱锥的底面为矩形，其中一条棱垂直于底面，那么该四棱锥的俯视图最有可能是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 242.3 170" role="img" aria-label="题干：四棱锥，底面 ABCD 为矩形，侧棱 PA 垂直于底面">
      <g transform="translate(0,11)">
      <polygon points="60,120 170,120 210,92 100,92" fill="none" stroke="#f59e0b" strokeWidth={2} />
      <polygon points="60,120 170,120 60,20" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="170,120 210,92 60,20" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="100,92 210,92 60,20" fill="#dbeafe" fillOpacity="0.5" stroke="#1f2937" strokeWidth={2} />
      <path d="M60,20 L60,120" stroke="#2563eb" strokeWidth={2.4} fill="none" />
      <path d="M100,92 L170,120" stroke="#ef4444" strokeWidth={2} fill="none" />
      <path d="M60,120 L210,92" stroke="#10b981" strokeWidth={1.8} strokeDasharray="4 3" fill="none" />
      <text x={48} y={24} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal">P</text>
      <text x={46} y={132} fontSize={12} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={174} y={134} fontSize={12} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={216} y={92} fontSize={12} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={90} y={88} fontSize={12} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：题干：四棱锥（一条侧棱 PA⊥底面）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 466 119" role="img" aria-label="选项 A 空矩形、B 矩形带半条斜线、C 矩形带一条对角线、D 矩形带两条对角线">
      <g transform="translate(14,2)">
      <rect x={8} y={20} width={92} height={52} fill="none" stroke="#f59e0b" strokeWidth={2} />
      <rect x={118} y={20} width={92} height={52} fill="none" stroke="#f59e0b" strokeWidth={2} />
      <path d="M118,20 L156,72" stroke="#1f2937" strokeWidth={1.8} fill="none" />
      <rect x={228} y={20} width={92} height={52} fill="none" stroke="#f59e0b" strokeWidth={2} />
      <path d="M228,72 L320,20" stroke="#1f2937" strokeWidth={1.8} fill="none" />
      <rect x={338} y={20} width={92} height={52} fill="none" stroke="#f59e0b" strokeWidth={2} />
      <path d="M338,20 L430,72 M338,72 L430,20" stroke="#1f2937" strokeWidth={1.8} fill="none" />
      <text x={54} y={92} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={164} y={92} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={274} y={92} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={384} y={92} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>俯视＝从头顶向下看，<b>看得见的棱才画线</b>。<br />顶点 P 在顶点 A 的正上方，所以：<br />· 垂直棱 <b>PA</b>（蓝）投影到 A 点，缩成一个点 → 不产生线；<br />· 两条侧棱 PB、PD 的投影正好落在矩形的边 AB、AD 上 → 与轮廓重合（绿虚线），<b>不用另画</b>；<br />· 只有对角线方向的那条侧棱 PC，投影成矩形的一条对角线 → 这才是俯视图里唯一多出来的线。<br />所以俯视图＝矩形＋一条对角线，且对角线的位置由 P 所在的那个角决定。<br /><span className="correct">答案：C</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题5 · 三视图（九宫格 · 25联考 87%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 380 348" role="img" aria-label="题干九宫格：每列自上而下为立体图、主/左视图、俯视图">
      <g transform="translate(2,12)">
      <path d="M20,14 L20,314" stroke="#1f2937" strokeWidth={1.4} fill="none" />
      <path d="M130,14 L130,314" stroke="#1f2937" strokeWidth={1.4} fill="none" />
      <path d="M240,14 L240,314" stroke="#1f2937" strokeWidth={1.4} fill="none" />
      <path d="M350,14 L350,314" stroke="#1f2937" strokeWidth={1.4} fill="none" />
      <path d="M20,14 L350,14" stroke="#1f2937" strokeWidth={1.4} fill="none" />
      <path d="M20,114 L350,114" stroke="#1f2937" strokeWidth={1.4} fill="none" />
      <path d="M20,214 L350,214" stroke="#1f2937" strokeWidth={1.4} fill="none" />
      <path d="M20,314 L350,314" stroke="#1f2937" strokeWidth={1.4} fill="none" />
      <g transform="translate(48,32)"><path d="M-26,0 L-26,54 A26,8 0 0 0 26,54 L26,0" fill="none" stroke="#1f2937" strokeWidth={1.8} /><ellipse cx={0} cy={0} rx={26} ry={8} fill="none" stroke="#1f2937" strokeWidth={1.8} /></g>
      <g transform="translate(154,28)"><rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.8} /><polygon points="0,0 52,0 72,-18 20,-18" fill="none" stroke="#1f2937" strokeWidth={1.8} /><polygon points="52,0 72,-18 72,34 52,52" fill="none" stroke="#1f2937" strokeWidth={1.8} /></g>
      <polygon points="280,44 314,44 326,34 292,34" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="266,92 334,92 356,74 288,74" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M266,92 L280,44 M334,92 L314,44 M356,74 L326,34" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M288,74 L292,34" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <path d="M266,92 L288,74 M288,74 L356,74" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <rect x={48} y={136} width={52} height={60} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={158} y={136} width={54} height={60} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="266,196 322,196 306,136 282,136" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={74} cy={266} r={26} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={158} y={240} width={54} height={54} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <text x={294} y={276} fontSize={30} fill="#1f2937" textAnchor="middle" fontWeight="normal">?</text>
      <text x={74} y={126} fontSize={12} fill="#ef4444" textAnchor="middle" fontWeight="normal">主/左</text>
      <text x={184} y={126} fontSize={12} fill="#ef4444" textAnchor="middle" fontWeight="normal">主/左</text>
      <text x={294} y={126} fontSize={12} fill="#ef4444" textAnchor="middle" fontWeight="normal">主/左</text>
      <text x={74} y={226} fontSize={12} fill="#ef4444" textAnchor="middle" fontWeight="normal">俯</text>
      <text x={184} y={226} fontSize={12} fill="#ef4444" textAnchor="middle" fontWeight="normal">俯</text>
      <text x={294} y={226} fontSize={12} fill="#ef4444" textAnchor="middle" fontWeight="normal">俯</text></g>
      </svg><figcaption>图：题干：九宫格（每列＝立体图＋主/左视图＋俯视图）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 413.7 219" role="img" aria-label="选项 A 矩形、B 正方形带内框与角线、C 正方形内切圆、D 圆内接正方形">
      <g transform="translate(12,12)">
      <rect x={10} y={20} width={70} height={44} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={110} y={10} width={70} height={64} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={140} y={30} width={40} height={44} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M110,30 L180,30 M110,74 L180,74 M140,10 L140,30 M180,30 L180,74" fill="none" stroke="#1f2937" strokeWidth={1.4} />
      <path d="M110,30 L180,74 M110,74 L180,30" fill="none" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={240} y={10} width={80} height={64} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={280} cy={42} r={30} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={30} y={96} width={70} height={64} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={65} cy={128} r={30} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={45} y={108} width={40} height={40} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <text x={45} y={182} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={155} y={182} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={265} y={182} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={375} y={182} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>九宫格按<b>列</b>看：每一列 = 同一个立体的「立体图 + 主/左视图 + 俯视图」。<br />· 第一列：圆柱 → 主视图＝矩形（√）、俯视图＝圆（√）；<br />· 第二列：长方体立放 → 主视图＝正方形（√）、俯视图＝正方形（√）；<br />· 第三列：<b>四棱台</b>（上下底面都是正方形、四个侧面是等腰梯形）→ 主视图＝梯形（√），俯视图要看<b>从上往下所有能看见的棱</b>：外轮廓是大正方形，里面还能看见<b>顶面小正方形</b>的四条边，以及四条<b>斜棱</b>在水平面上的投影（四个角上的短斜线）。<br />所以俯视图＝大正方形＋内接小正方形＋四角斜线，只有 B 符合。<br /><span className="correct">答案：B</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      </Block>
      <Block>
        <BlockTitle>6. 三视图拔高：小方块、堆码、组合体（例题 6~7）</BlockTitle>
        <p>"拔高"题的共同点：<b>图案本身很碎，只能靠"对比题干、找相同视角"来做</b>。老师把出题套路叫"<b>加密</b>"：</p>
        <PointList>
          <li><b>加密一："小方块"考查三视图</b>——一排小方块立体图，考的就是"从固定方向看是否同一个视图"；</li>
          <li><b>加密二：对比题干，找相同视角</b>——先看题干哪两张图某个方向看过去完全一样，再用它去筛选项。</li>
        </PointList>
        <Example>
        <ExampleHeader>📝 例题6 · 三视图（墙角堆码的俯视图 · 25浙江 59%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>墙角堆码共计 15 个纸箱，左侧为堆码的效果图，堆码纸箱的俯视图可能是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 160 178" role="img" aria-label="题干：墙角堆码的 15 个纸箱（左侧为堆码效果图）">
      <rect x={60} y={130} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="60,130 86,130 99,117 73,117" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="86,130 99,117 99,143 86,156" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={47} y={65} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="47,65 73,65 86,52 60,52" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="73,65 86,52 86,78 73,91" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={47} y={91} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="47,91 73,91 86,78 60,78" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="73,91 86,78 86,104 73,117" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={47} y={117} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="47,117 73,117 86,104 60,104" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="73,117 86,104 86,130 73,143" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={86} y={130} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="86,130 112,130 125,117 99,117" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="112,130 125,117 125,143 112,156" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={34} y={52} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="34,52 60,52 73,39 47,39" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="60,52 73,39 73,65 60,78" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={34} y={78} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="34,78 60,78 73,65 47,65" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="60,78 73,65 73,91 60,104" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={34} y={104} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="34,104 60,104 73,91 47,91" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="60,104 73,91 73,117 60,130" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={73} y={91} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="73,91 99,91 112,78 86,78" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="99,91 112,78 112,104 99,117" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={73} y={117} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="73,117 99,117 112,104 86,104" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="99,117 112,104 112,130 99,143" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={60} y={52} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="60,52 86,52 99,39 73,39" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="86,52 99,39 99,65 86,78" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={60} y={78} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="60,78 86,78 99,65 73,65" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="86,78 99,65 99,91 86,104" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={60} y={104} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="60,104 86,104 99,91 73,91" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="86,104 99,91 99,117 86,130" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={99} y={117} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="99,117 125,117 138,104 112,104" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="125,117 138,104 138,130 125,143" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={86} y={78} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="86,78 112,78 125,65 99,65" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="112,78 125,65 125,91 112,104" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={86} y={104} width={26} height={26} fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="86,104 112,104 125,91 99,91" fill="none" stroke="#1f2937" strokeWidth={1.5} /><polygon points="112,104 125,91 125,117 112,130" fill="none" stroke="#1f2937" strokeWidth={1.5} /></svg><figcaption>图：题干：墙角堆码效果图（共15个纸箱）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 472 177.1" role="img" aria-label="四个选项：不同形状的斜排方格图案">
      <g><rect x={70} y={110} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={110} y={110} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={80} y={100} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={100} y={100} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={50} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={70} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={40} y={80} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} /></g>
      <g><rect x={150} y={80} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={170} y={80} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={190} y={80} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={210} y={80} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={160} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={180} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={200} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={170} y={100} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={190} y={100} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={180} y={110} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} /></g>
      <g><rect x={260} y={80} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={300} y={80} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={270} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={290} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={310} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={280} y={100} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={300} y={100} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={290} y={110} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} /></g>
      <g><rect x={390} y={80} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={430} y={80} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={400} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={420} y={90} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={390} y={100} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={410} y={100} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <rect x={400} y={110} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={1.6} /></g>
      <text x={80} y={152} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={190} y={152} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={300} y={152} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={410} y={152} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></svg><figcaption>图：选项 A / B / C / D（斜排方格＝俯视图）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>俯视图＝从正上方往下看，<b>每一格只要有纸箱，就要出现一个方格</b>；被上面纸箱挡住、看不见的箱子，它的格子也必须占位。<br />把 15 个纸箱逐个数：<b>看得见的 12 个 + 被遮挡但位置仍占用的 3 个 = 15 格</b>。<br />· A、D 图案的方格数与位置和实际堆码对不上（有的格子悬空、有的位置缺失）；<br />· B 把堆码看成"实体一排"，多出了几格；<br />· 只有 C 满足"12 格可见 + 3 格被挡"，总格数正好 15，且相对位置与堆码一致。<br />要点：<b>高度不够被挡住的箱子，俯视图上照样要占格</b>（"看不见"≠"不存在"）。<br /><span className="correct">答案：C</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题7 · 三视图（组合体的视图 · 25浙江 53%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>左图为一个实心长方体、一个挖孔长方体和一个四面体组合成的多面体，问下列哪一个不可能是其视图？</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 288 212" role="img" aria-label="题干：实心长方体、挖孔长方体、四面体组合成的多面体">
      <g transform="translate(0,22)">
      <rect x={182} y={46} width={60} height={100} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="182,46 242,46 264,24 204,24" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="242,46 264,24 264,124 242,146" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={204} y={72} width={16} height={56} fill="none" stroke="#2563eb" strokeWidth={1.8} />
      <rect x={132} y={16} width={112} height={18} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="132,16 244,16 266,-6 154,-6" fill="none" stroke="#1f2937" strokeWidth={2} transform="translate(0,6)" />
      <polygon points="244,16 266,-6 266,12 244,34" fill="none" stroke="#1f2937" strokeWidth={2} transform="translate(0,6)" />
      <rect x={132} y={16} width={112} height={18} fill="none" stroke="#2563eb" strokeWidth={2} />
      <rect x={30} y={76} width={56} height={64} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="30,76 86,76 108,54 52,54" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="86,76 108,54 108,118 86,140" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,140 L52,118 M52,118 L108,118 M52,118 L52,54" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <polygon points="112,168 196,168 154,92" fill="#fca5a5" fillOpacity="0.5" stroke="#f59e0b" strokeWidth={2} />
      <path d="M154,92 L154,142" stroke="#f59e0b" strokeWidth={1.6} strokeDasharray="4 3" fill="none" />
      <path d="M112,168 L154,142 L196,168" stroke="#f59e0b" strokeWidth={1.6} strokeDasharray="4 3" fill="none" /></g>
      </svg><figcaption>图：题干：组合体（实心长方体＋挖孔长方体＋四面体）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 444 155" role="img" aria-label="选项 A 方框加横条与三角、B 竖矩形带小三角、C 方框内三角形、D 方框内细长竖条">
      <g transform="translate(12,18)">
      <rect x={10} y={20} width={80} height={70} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={10} y={4} width={80} height={16} fill="none" stroke="#2563eb" strokeWidth={1.8} />
      <polygon points="20,90 90,90 55,20" fill="none" stroke="#f59e0b" strokeWidth={2} />
      <rect x={120} y={40} width={52} height={50} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="130,40 162,40 146,10" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={230} y={10} width={80} height={80} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="240,80 300,80 270,20" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M270,20 L270,80" stroke="#1f2937" strokeWidth={1.6} fill="none" />
      <rect x={340} y={10} width={70} height={80} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={367} y={28} width={16} height={48} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <text x={50} y={112} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={160} y={112} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={270} y={112} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={380} y={112} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>外部轮廓定方向，内部线条定选项。看"孔"能不能被看见：<br />· A、B、C 都能在某个方向上把孔或三角的投影画出来，线条位置也说得通；<br />· D 里那条<b>细长的竖直矩形</b>（对应挖孔长方体的孔）——从该方向看过去，<b>这条棱被前面的四面体（橙色三角）挡住了</b>，"被遮挡的部分看不见"，所以这条线不该出现。<br />要点：视图中的线必须是<b>能看见的棱或（同一平面上）确实存在的轮廓线</b>，被挡住的不画。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Callout variant="tip">提示：这类题<b>看一分钟题目，可以不用全会</b>——先把"某个方向一定相同"这个特征找出来，用特征去排选项，比死磕每个视图快得多。</Callout>
      </Block>
    </>
  )
}
