import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 7 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S7Part3(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>7. 截面基础：外轮廓判方向，复杂立体拆常见（例题 8~13）</BlockTitle>
        <Callout variant="key">截面三原则：<b>①一刀切 ②刀无限大 ③不能拐弯</b>；解题主线：<b>外轮廓判断切割方向</b>，<b>复杂立体 → 拆成常见立体图形</b>。</Callout>
        <Example>
        <ExampleHeader>📝 例题8 · 截面（圆锥台挖圆锥 · 20联考 74%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一圆锥台如下图所示，从正中心挖掉一个小圆锥体，然后从任意面剖开，下面哪一项<b>不可能</b>是该圆锥台的截面？</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 184 176" role="img" aria-label="题干：圆锥台，从正中心挖掉一个小圆锥体">
      <g transform="translate(0,8)">
      <path d="M84,30 L58,130 A52,16 0 0 0 162,130 L136,30 A26,16 0 0 1 84,30 Z" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M84,30 A26,16 0 0 1 136,30" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" />
      <ellipse cx={110} cy={30} rx={26} ry={16} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <ellipse cx={110} cy={30} rx={12} ry={7} fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <path d="M98,33 L110,128 M122,33 L110,128" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" fill="none" />
      <path d="M58,126 A52,16 0 0 0 162,126" stroke="#f59e0b" strokeWidth={2} fill="none" /></g>
      </svg><figcaption>图：题干：圆锥台（中心挖去一个小圆锥体）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 464 157" role="img" aria-label="选项 A 半圆、B 大圆内含小圆、C 两个梯形、D 大圆">
      <g transform="translate(2,14)">
      <path d="M20,90 A40,40 0 0 1 100,90 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={175} cy={48} r={40} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={175} cy={48} r={10} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="250,90 262,20 288,20 300,90" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="300,90 312,20 338,20 350,90" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={400} cy={50} r={40} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <text x={60} y={118} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={172} y={118} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={284} y={118} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={396} y={118} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>用<b>外轮廓判断切割方向</b>：<br />· 过轴的竖直切面（一刀切到底）→ 外轮廓是等腰梯形，中间被圆锥空腔切掉一个"V"，正好是两个梯形的形状（C 可以）；<br />· 平行底面、在空腔范围内横切 → 外面一个大圆、里面一个小圆（B 可以）；<br />· 斜切穿过空腔 → 得到"半椭圆/半圆+直线"（A 可以）；<br />· 而 D 是<b>一个实心大圆</b>：只有切面完全躲开圆锥空腔（即<b>贴着最底面</b>去切）才可能出现，这是"极端情况——无限接近外表面"，考试不认。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题9 · 截面（正方体挖圆锥孔 · 21广东 75%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>下列选项中，<b>不属于</b>左侧立体图形的截面的是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 218 188" role="img" aria-label="题干：正方体从顶面挖去一个圆锥形孔">
      <g transform="translate(0,6)">
      <rect x={40} y={40} width={120} height={120} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="40,40 160,40 196,16 76,16" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="160,40 196,16 196,136 160,160" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M40,160 L76,136 M76,136 L196,136 M76,136 L76,16" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <ellipse cx={112} cy={42} rx={30} ry={11} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M84,45 L104,120 M140,45 L120,120" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" fill="none" />
      <ellipse cx={112} cy={120} rx={10} ry={5} fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /></g>
      </svg><figcaption>图：题干：正方体挖去一个圆锥形孔</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 472 151" role="img" aria-label="选项 A 方框内两同心圆、B 方框内梯形槽、C 方框、D 方框内一个圆">
      <g transform="translate(12,2)">
      <rect x={10} y={20} width={86} height={86} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={53} cy={63} r={28} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={53} cy={63} r={15} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={126} y={20} width={86} height={86} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M146,20 L152,58 L186,58 L192,20" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={242} y={20} width={86} height={86} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={352} y={20} width={86} height={86} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={395} cy={63} r={24} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <text x={53} y={124} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={169} y={124} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={285} y={124} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={401} y={124} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D（方框＝截面外轮廓）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>每个选项外面的方框＝正方体被切出的外轮廓，关键看<b>里面的孔</b>。孔是"上大下小的圆锥"：<br />· 竖直过孔的轴线切 → 外轮廓是矩形，孔被切成一个上宽下窄的梯形槽（B 可以）；<br />· 平行底面、在孔的下方切 → 只剩一个正方形（C 可以）；<br />· 平行底面、穿过孔切 → 正方形里出现<b>一个</b>圆（D 可以）；<br />· A 画的是"方框里两个同心圆"，即要求孔是一段上下等粗的<b>圆筒/环</b>才能切出环；圆锥孔横切只会得到一个圆，<b>切不出同心圆环</b>。<br /><span className="correct">答案：A</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题10 · 截面（空心立体的截面 · 22国考 73%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>左图是给定的空心立体图形，将其从任一面剖开，右边哪项<b>可能</b>是该立体图形的截面？</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 252 165.9" role="img" aria-label="题干：给定的空心立体图形（上圆锥尖朝上、下圆锥尖朝下，内部空心）">
      <g transform="translate(0,2)">
      <path d="M170,20 L110,70 L230,70 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M110,70 A60,20 0 0 0 230,70" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M110,70 L150,140 M230,70 L190,140" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M150,140 A40,14 0 0 0 190,140" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M150,140 A40,14 0 0 1 190,140" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <ellipse cx={170} cy={66} rx={34} ry={11} fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <path d="M158,58 L170,44 M182,58 L170,44" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" fill="none" />
      <path d="M150,140 A40,14 0 0 1 190,140" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /></g>
      </svg><figcaption>图：题干：空心立体图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 464 147" role="img" aria-label="选项 A 五边形、B 同心圆、C 很尖的三角形、D 矩形">
      <g transform="translate(0,14)">
      <polygon points="60,14 96,40 82,84 38,84 24,40" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={180} cy={48} r={40} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={180} cy={48} r={13} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="280,66 340,26 348,36" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={390} y={20} width={52} height={60} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <text x={62} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={174} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={286} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={398} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>题目问的是哪一项<b>可能</b>是截面（陷阱：不是"不可能"）。<br />这个立体是<b>空心</b>的（上下都是锥面、中间是空腔）：<br />· 平行于中间那个大圆盘横切 → 外面一个大圆、里面一个小圆，即<b>圆环状</b>的"同心圆"，B 可以；<br />· 竖直过轴切 → 是"两个三角形上下对接"的菱形轮廓，不是五边形（A 不行）；<br />· 侧面能切出的三角形/四边形状与 C、D 画的对不上（C 太尖、D 是矩形，都没有相应的平面范围）。<br />所以只有 B 能由"一刀"切出。<br /><span className="correct">答案：B</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题11 · 截面（阶梯多面体的截面 · 23浙江 64%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>左图为给定的多面体，将其从任一面剖开，哪项<b>不可能</b>是该多面体的截面？</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 320 192" role="img" aria-label="题干：由长方体拼成的阶梯状多面体">
      <g transform="translate(0,30)">
      <rect x={60} y={90} width={160} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="60,90 220,90 258,52 98,52" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="220,90 258,52 258,102 220,140" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={120} y={30} width={70} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="120,30 190,30 228,-8 158,-8" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="190,30 228,-8 228,52 190,90" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={190} y={60} width={70} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="190,60 260,60 298,22 228,22" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="260,60 298,22 298,72 260,110" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M60,140 L98,102 M98,102 L220,102 M98,102 L98,52" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /></g>
      </svg><figcaption>图：题干：给定的多面体</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 424 141" role="img" aria-label="选项 A 凸字形缺口、B 矩形加细条、C 一个 L 形、D 两个 L 形错位">
      <g transform="translate(2,8)">
      <path d="M20,80 L20,56 L44,56 L44,32 L68,32 L68,56 L92,56 L92,80 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={126} y={20} width={44} height={34} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={120} y={58} width={62} height={12} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M242,80 L242,20 L268,20 L268,56 L306,56 L306,80 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M340,50 L340,14 L356,14 L356,34 L376,34 L376,50 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M356,86 L356,50 L372,50 L372,70 L400,70 L400,86 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <text x={56} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={168} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={280} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={392} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>外轮廓判断切割方向 + <b>关注"长度"</b>。<br />这个多面体是三块长方体拼成的阶梯：前一块长条、后一块高块、右侧一块矮块。<br />· A、B、C：切面或者沿"阶梯"纵向切、或者平行于某个面切，轮廓长度与实物的长条／高块对得上；<br />· D 是两个 L 形上下错位，要求切面同时横跨两个不同高度且都在水平方向"伸出来"，<b>两个 L 的长度不可能同时满足</b>（实物上这两块的伸出长度无法被同一个平面截出）。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题12 · 截面（圆柱挖空的截面 · 23国考 62%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>下面是给定的立体图形（大圆柱内的虚线部分为挖空部分），将其从任一面剖开，下面哪一项<b>不可能</b>是该立体图形的截面？</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 244 189" role="img" aria-label="题干：大圆柱内挖空一圈圆柱，上方立着一个小圆柱">
      <g transform="translate(0,21)">
      <ellipse cx={160} cy={46} rx={62} ry={18} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M98,46 L98,128 A62,18 0 0 0 222,128 L222,46" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M98,128 A62,18 0 0 1 222,128" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" />
      <path d="M112,46 A62,18 0 0 0 208,46" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <path d="M132,50 L132,132 M188,50 L188,132" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" fill="none" />
      <ellipse cx={160} cy={50} rx={28} ry={9} fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <ellipse cx={160} cy={132} rx={28} ry={9} fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <path d="M132,50 L132,10 A28,9 0 0 1 188,10 L188,50" fill="#e5e7eb" fillOpacity="0.75" stroke="#1f2937" strokeWidth={2} />
      <ellipse cx={160} cy={10} rx={28} ry={9} fill="#e5e7eb" fillOpacity="0.9" stroke="#1f2937" strokeWidth={2} /></g>
      </svg><figcaption>图：题干：圆柱组合体（大圆柱内虚线部分为挖空部分）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 430 149" role="img" aria-label="选项 A 三个同心圆、B 凸字形、C 拱形半圆、D 马蹄拱形">
      <g transform="translate(4,14)">
      <circle cx={60} cy={50} r={42} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={60} cy={50} r={27} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <circle cx={60} cy={50} r={14} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M136,86 L136,50 L152,50 L152,10 L176,10 L176,50 L192,50 L192,86 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M216,86 L216,52 A40,30 0 0 1 296,52 L296,86 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M336,86 L336,50 A34,34 0 0 1 404,50 L404,86 L378,86 L378,58 A8,8 0 0 0 362,58 L362,86 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <text x={60} y={110} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={160} y={110} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={260} y={110} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={360} y={110} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>外轮廓判断切割方向，注意"<b>底部可以看出几个圆</b>"。<br />· 竖直过轴线切 → 上面小矩形（上圆柱）叠在下面大矩形（大圆柱）上，就是 B 的凸字形；<br />· 斜切大圆柱侧面 → 半椭圆/半圆＋直线，C 可以；<br />· 切两个圆柱交界处 → 出现 D 那种拱形；<br />· 而 A 是<b>三个同心圆</b>：水平切这个立体，最多只能得到"大圆（外壁）+ 小圆（挖空孔）"<b>两个</b>圆——必须腔体是"管套环"才能再多一圈，题目给的是单层挖空，切不出三个圆。<br /><span className="correct">答案：A</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题13 · 截面（正方体挖圆柱 · 24山西 44%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>将一个正方体从中间挖去一个圆柱，得到如左图所示的新立体图形，从任意面剖开，右边哪一项<b>不可能</b>是该立体图形的截面？</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 228 192" role="img" aria-label="题干：正方体从中间挖去一个竖直圆柱">
      <rect x={50} y={50} width={120} height={120} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="50,50 170,50 206,26 86,26" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="170,50 206,26 206,146 170,170" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M50,170 L86,146 M86,146 L206,146 M86,146 L86,26" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <ellipse cx={122} cy={52} rx={24} ry={9} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M98,52 L98,140 A24,9 0 0 0 146,140 L146,52" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M98,140 A24,9 0 0 1 146,140" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /></svg><figcaption>图：题干：正方体从中间挖去一个圆柱</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 466 179" role="img" aria-label="选项 A 三角形带弧、B 方形上下带半圆缺口、C 方形内含圆孔、D 六边形">
      <g transform="translate(0,22)">
      <path d="M50,90 L84,20 L118,90 A20,8 0 0 0 50,90 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M158,16 L172,16 A16,16 0 0 1 204,16 L218,16 L218,108 L204,108 A16,16 0 0 0 172,108 L158,108 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={256} y={16} width={70} height={92} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <ellipse cx={291} cy={78} rx={18} ry={12} fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <polygon points="380,30 412,14 444,30 444,90 412,106 380,90" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <text x={84} y={132} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={182} y={132} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={280} y={132} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={378} y={132} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>孔是<b>竖直</b>贯通的圆柱，截面必须"合得上"：<br />· 斜切过孔（刀从顶面切向侧面）→ 外轮廓是三角形，边上被圆柱面切出一小段弧，A 可以；<br />· 水平切（过孔）→ 正方形里一个圆，C 可以；<br />· 斜切（过六个面）→ 六边形，D 可以；<br />· B 的方框<b>上下两条边各有一个半圆缺口</b>：这要求圆柱的轴线是<b>水平</b>的（刀垂直于轴线切）。本题孔是竖直的，竖直切面切圆柱只会得到两条<b>平行的直线</b>（即矩形内部两条竖线），不可能在上下边缘切出半圆。<br /><span className="correct">答案：B</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      </Block>
      <Block>
        <BlockTitle>8. 截面拔高：三点确定一个面（例题 14~15）+ 小结</BlockTitle>
        <p>考试新趋势：<b>三点确定一个面</b>——题干给出三个顶点，问切面（或截面）是哪个。解密口诀：</p>
        <PointList>
          <li><b>连接两点，再通过第三点画平行线</b>（如"连接 ab，再通过 c 画 ab 的平行线"/"连接 PQ，再通过 R 画 PQ 的平行线"）；</li>
          <li>切面在立体表面走，凡是从<b>同一方向</b>切过去的边，在切面上是一组<b>平行边</b>；</li>
          <li>数每一排的个数、看每一排的颜色（若方块有深浅），切面图就出来了。</li>
        </PointList>
        <Example>
        <ExampleHeader>📝 例题14 · 截面（三顶点确定的截面 · 25联考 69%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>下图为给定的多面体，将其沿 a、b、c 三个顶点所在的平面切开，其截面是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 289.6 197" role="img" aria-label="题干：阶梯状多面体，标出顶点 a、b、c">
      <g transform="translate(0,20)">
      <rect x={70} y={96} width={150} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="70,96 220,96 254,62 104,62" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="220,96 254,62 254,108 220,142" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={120} y={36} width={66} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="120,36 186,36 220,2 154,2" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="186,36 220,2 220,62 186,96" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={70} y={96} width={150} height={46} fill="#e5e7eb" fillOpacity="0.5" stroke="#1f2937" strokeWidth={2} />
      <circle cx={254} cy={96} r={4} fill="#ef4444" />
      <circle cx={186} cy={36} r={4} fill="#ef4444" />
      <circle cx={70} cy={142} r={4} fill="#ef4444" />
      <text x={264} y={100} fontSize={13} fill="#ef4444" textAnchor="middle" fontWeight="normal">a</text>
      <text x={180} y={26} fontSize={13} fill="#ef4444" textAnchor="middle" fontWeight="normal">b</text>
      <text x={56} y={152} fontSize={13} fill="#ef4444" textAnchor="middle" fontWeight="normal">c</text>
      <path d="M186,36 L254,96" stroke="#f59e0b" strokeWidth={1.8} strokeDasharray="5 3" fill="none" /></g>
      </svg><figcaption>图：题干：多面体及 a、b、c 三个顶点</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 442 135" role="img" aria-label="选项 A 平行四边形带缺口、B 阶梯形、C 阶梯形、D 阶梯形">
      <g transform="translate(2,2)">
      <path d="M20,80 L74,20 L124,20 L70,80 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M74,44 L98,44 L98,56 L74,56 Z" fill="none" stroke="#1f2937" strokeWidth={1.6} />
      <path d="M140,80 L140,40 L156,40 L156,20 L172,20 L172,56 L190,56 L190,80 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M156,56 L156,80 M172,56 L190,56 L190,80" fill="none" stroke="#1f2937" strokeWidth={1.4} />
      <path d="M240,80 L240,34 L286,34 L286,56 L310,56 L310,80 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M240,56 L286,56" fill="none" stroke="#1f2937" strokeWidth={1.4} />
      <path d="M350,80 L350,20 L368,20 L368,50 L392,50 L392,66 L418,66 L418,80 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <text x={60} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={165} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={270} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={375} y={108} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>三点确定一个面，口诀：<b>连接 ab，再通过 c 画 ab 的平行线</b>（因为 a、b 同在一条上表面的棱上，向上/向前延伸后与 c 所在平面相交成"平行线"，切面在立体上必然出现一组平行边）。<br />按这个办法把切面在实物上画出来：过 a、b 的直线先"切"到前面低台上，再从 c 引平行线，得到的轮廓是一个<b>阶梯形</b>（低台→高台→低台），B 与之吻合。<br />对比：A 是斜的平行四边形（切口方向不对）、C 只有一级台阶（少了前台上的一段）、D 的台阶方向与实际相反。<br /><span className="correct">答案：B</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Example>
        <ExampleHeader>📝 例题15 · 截面（三顶点确定的截面 · 25国考 36%）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>左边为给定的多面体，现用经 P、Q、R 三个顶点的平面对其进行切割，问哪个选项是其切面？</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 266 192" role="img" aria-label="题干：阶梯状多面体，标出顶点 P、Q、R">
      <g transform="translate(0,26)">
      <rect x={60} y={100} width={150} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="60,100 210,100 244,66 94,66" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="210,100 244,66 244,110 210,144" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={100} y={30} width={80} height={70} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="100,30 180,30 214,-4 134,-4" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="180,30 214,-4 214,66 180,100" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={140} y={60} width={70} height={40} fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="140,60 210,60 244,26 174,26" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="210,60 244,26 244,66 210,100" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M60,144 L94,110 M94,110 L210,110 M94,110 L94,66" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <path d="M100,30 L100,100" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" fill="none" />
      <circle cx={100} cy={30} r={4} fill="#ef4444" />
      <circle cx={180} cy={30} r={4} fill="#ef4444" />
      <circle cx={210} cy={100} r={4} fill="#ef4444" />
      <text x={88} y={24} fontSize={13} fill="#ef4444" textAnchor="middle" fontWeight="normal">P</text>
      <text x={184} y={24} fontSize={13} fill="#ef4444" textAnchor="middle" fontWeight="normal">Q</text>
      <text x={216} y={112} fontSize={13} fill="#ef4444" textAnchor="middle" fontWeight="normal">R</text>
      <path d="M100,30 L180,30" stroke="#f59e0b" strokeWidth={2} fill="none" />
      <path d="M100,74 L210,74" stroke="#f59e0b" strokeWidth={2} fill="none" /></g>
      </svg><figcaption>图：题干：多面体及 P、Q、R 三个顶点</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 468 129" role="img" aria-label="选项 A 阶梯形、B 正方形、C 两个错位矩形、D 两个错位矩形">
      <g transform="translate(2,4)">
      <path d="M20,84 L20,44 L38,44 L38,22 L56,22 L56,62 L76,62 L76,84 Z" fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={118} y={34} width={52} height={50} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={230} y={18} width={70} height={34} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={252} y={60} width={66} height={26} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={352} y={18} width={58} height={30} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <rect x={374} y={56} width={70} height={30} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <text x={60} y={100} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">A</text>
      <text x={160} y={100} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">B</text>
      <text x={260} y={100} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">C</text>
      <text x={360} y={100} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">D</text></g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>解密：<b>连接 PQ，再通过 R 画 PQ 的平行线</b>。<br />P、Q 同在顶面的一条棱上（橙色），把这条棱向前、向下"推"下去：经过 R 的那一侧，切面正好沿着<b>前一块长方体的侧面</b>切下去；此时切口是：上边一条水平线（PQ 所在棱的投影）＋两条竖线（前后两块块的竖直棱）＋下边一条水平线。<br />也就是说，这个切面恰好是<b>平行于一个侧面</b>的一刀 → 截面就是正方形。<br />A 是阶梯轮廓（对应的是"过三个不同高度的顶点"的切法）；C、D 两个错位矩形是切面没有切到整块时的假象。<br /><span className="correct">答案：B</span></ExampleAnswer>
        </ExampleBody>
      </Example>
        <Callout variant="key">本章小结：① <b>三视图</b>——外部轮廓定方向，内部线条定选项；原图无线不画、原图有线同一平面也不画；被遮挡的不画；曲面变直线。② <b>截面</b>——外轮廓判断切割方向；复杂立体拆常见立体；正方体共 15 种截面（无直角三角形、最多六边形）；三点定面用"平行线法"。</Callout>
        <Callout variant="tip">容易混淆的两句话：<b>"是哪一项"</b>与<b>"不是哪一项"</b>——历年真题里两种问法都出现过（如例题 8、10 问"可能是"，例题 9、11、12、13 问"不可能是"），做题先把问法圈出来。</Callout>
      </Block>
            <Block>
        <BlockTitle>补充10. 截面题三板斧：三原则 + "轮廓 + 黑块" + 易错点</BlockTitle>
        <p>夸夸刷（一）P103 给了切割的<b>三条原则</b>：<b>① 一刀切 ② 刀无限大 ③ 不能拐弯</b>；并用"出题者小心思"演示了三种"障眼法"：<b>"不直接告诉你斜切"、"在蓝线上移动 A 点截面不变"、"少一个点切割不变"、"少几块/加几个黑块截面怎么变"</b>。</p>
        <p>（三）P87-89（20 联考事业-47%）给出解题步骤：<b>"轮廓 + 黑块"确定截面</b>——先用外轮廓定形状，再看灰（黑）块落在哪几格。<b>易错点：外轮廓"长方形 &amp; 正方形"要分清</b>（斜着切出来的常是长方形，不是正方形）。</p>
        <Callout variant="key">口诀：<b>截面＝轮廓（形状）+ 黑块（位置）</b>；三原则"一刀切、刀无限大、不能拐弯"；<b>少一个点、点沿同一平面移动 → 截面不变</b>；<b>长方形 ≠ 正方形</b>。</Callout>
        <Example>
          <ExampleHeader>📝 例题10 · 正方体截面（24国考-40% / 20联考事业-47%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>上图为 13 个白色正方体和 5 个灰色正方体组合而成的多面体，现用经 A、B、C 三个顶点的平面对该多面体进行切割，正确的截面是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 400.2 188" role="img" aria-label="正方体斜切示意与切割三原则">
      <g transform="translate(0,3)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={60} y={45} width={80} height={80} />
                <polygon points="60,45 100,20 180,20 140,45" />
                <polygon points="140,45 180,20 180,100 140,125" />
              </g>
              <g stroke="#6b7280" fill="none" strokeWidth={0.8}>
                <line x1={86} y1={45} x2={86} y2={125} /><line x1={113} y1={45} x2={113} y2={125} />
                <line x1={60} y1={71} x2={140} y2={71} /><line x1={60} y1={98} x2={140} y2={98} />
                <line x1={73} y1={32} x2={153} y2={32} /><line x1={86} y1={19} x2={166} y2={19} />
                <line x1={113} y1={32} x2={113} y2={112} />
              </g>
              <polygon points="70,105 130,45 160,62 100,122" fill="#7c3aed" fillOpacity="0.18" stroke="#7c3aed" strokeWidth={1.4} />
              <g fill="#ef4444">
                <circle cx={60} cy={45} r={3} /><circle cx={140} cy={45} r={3} /><circle cx={140} cy={125} r={3} />
              </g>
              <g fontSize={11} fill="#ef4444">
                <text x={44} y={42} fill="#ef4444">A</text><text x={145} y={42} fill="#ef4444">B</text><text x={145} y={138} fill="#ef4444">C</text>
              </g>
              <g fontSize={12.5} fill="#1f2937">
                <text x={230} y={40} fill="#1f2937">切割三原则</text>
                <text x={230} y={64} fill="#1f2937">① 一刀切（一刀到底）</text>
                <text x={230} y={88} fill="#1f2937">② 刀无限大</text>
                <text x={230} y={112} fill="#1f2937">③ 不能拐弯</text>
                <text x={230} y={138} fill="#7c3aed">少一个点 / 点在平面内移动</text>
                <text x={230} y={160} fill="#7c3aed">→ 截面不变</text>
              </g>
            </g>
      </svg><figcaption>图：经 A、B、C 三点斜切（紫面）与切割三原则</figcaption></figure>
            <ExampleAnswer><b>解析：</b>三点里 A、C 在同一个面上 → 先连 A、C；再用 B 作 AC 的平行线，围出的四边形就是截面（此题为斜切，截面是长方形而非正方形）。再按"轮廓 + 黑块"：外轮廓定形状、灰块位置定格数，逐项核对，只有 B 项形状与灰块都对得上。<br /><span className="correct">答案：B</span><br /><span style={{ color: '#6b7280' }}>（20 联考事业-47%："17 白 + 10 灰"大正方体，同一思路，答案见该题解析。）</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
