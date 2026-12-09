import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 第 10 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S10Part2(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>8. 跨章节综合例题（选自本册讲义真题）</BlockTitle>
        <Callout variant="key">
          说明：本册第 5~8 页有 2025 国考（执法卷 / 地市卷）真题串讲，第 26~75 页有各分支配套真题。以下几道为跨章节综合题。
          另有几道真题（如“黑白圆点部分数”“黑白块相邻比较”“对称轴穿过小黑球”）因原图是密集像素点阵、逐格还原易失真，本片段跳过不作图。
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题1 · 位置·平移（交替规律）（2025 国考地市卷）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 560 120" role="img" aria-label="题干图形：方框内小圆与小方块依次移动">
      <g transform="translate(0,10)">
                <rect x={22} y={12} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={37} y={27} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
                <circle cx={52} cy={27} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
                <rect x={67} y={62} width={10} height={10} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
      
                <rect x={110} y={12} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={125} y={27} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
                <rect x={134} y={22} width={10} height={10} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
                <circle cx={159} cy={73} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
      
                <rect x={198} y={12} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={213} y={27} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
                <circle cx={213} cy={42} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
                <rect x={217} y={68} width={10} height={10} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
      
                <rect x={286} y={12} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={301} y={27} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
                <circle cx={347} cy={27} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
                <rect x={342} y={39} width={10} height={10} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
      
                <rect x={374} y={12} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={389} y={27} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
                <rect x={389} y={22} width={10} height={10} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
                <circle cx={408} cy={73} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
      
                <rect x={462} y={12} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={500} y={62} textAnchor="middle" fontSize={30} fontWeight="700" fill="#1f2937">?</text>
              </g>
      </svg>
              <figcaption>图：题干图形（圆＝一个规律，方块＝另一个规律）</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 404 140.7" role="img" aria-label="四个选项">
      <g transform="translate(0,14)">
                <rect x={36} y={8} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={51} y={23} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
                <circle cx={64} cy={23} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
                <rect x={68} y={64} width={10} height={10} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
                <text x={74} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">A</text>
      
                <rect x={126} y={8} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={141} y={23} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
                <circle cx={187} cy={23} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
                <rect x={182} y={39} width={10} height={10} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
                <text x={164} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">B</text>
      
                <rect x={216} y={8} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={231} y={23} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
                <circle cx={231} cy={30} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
                <rect x={272} y={40} width={10} height={10} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
                <text x={254} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">C</text>
      
                <rect x={306} y={8} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={321} y={23} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
                <circle cx={367} cy={23} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
                <rect x={338} y={64} width={10} height={10} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
                <text x={344} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D（蓝圆＝圆形，橙方＝正方形）</figcaption>
            </figure>
            <ExampleAnswer>
              <b>解析：</b>题干相邻图形状完全一样，只是两个元素换位 → 走“<b>位置</b>”。讲义标注两条结论：<b>①两个规律交替，1、3、5 与 2、4、6 跳着看；②圆形顺时针动 3 个“半格”，正方形逆时针动 3 个“半格”。</b>
              按“跳着看”，第 6 幅应与第 2、4 幅同属一组：圆在第 4 幅位于右上角，继续顺时针 3 个半格应转到<b>上方偏左</b>；方块在第 4 幅位于右侧，继续逆时针 3 个半格应转到<b>下方（下边中部）</b>。逐项比对：B、D 圆在右上角，C 方块在右侧，均不符；只有 A 是“圆在上方偏左 + 方块在下边中部”。
              <br /><span className="correct">答案：A</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题2 · 图形间位置·第2条线相交（2025 国考地市卷）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 572 120" role="img" aria-label="题干图形：折线组合，第一组三幅、第二组两幅加问号">
      <g transform="translate(2,8)">
                
                <rect x={20} y={14} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polyline points="38,34 68,34 68,62" fill="none" stroke="#1f2937" strokeWidth={2} />
                <polyline points="38,34 38,70 62,70" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={44} y1={46} x2={58} y2={62} stroke="#1f2937" strokeWidth={2} />
      
                <rect x={106} y={14} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polyline points="124,32 148,32 148,74" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={124} y1={32} x2={124} y2={62} stroke="#1f2937" strokeWidth={2} />
                <line x1={148} y1={32} x2={166} y2={50} stroke="#1f2937" strokeWidth={2} />
                <line x1={136} y1={60} x2={148} y2={74} stroke="#1f2937" strokeWidth={2} />
      
                <rect x={192} y={14} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <line x1={212} y1={34} x2={252} y2={34} stroke="#1f2937" strokeWidth={2} />
                <line x1={232} y1={34} x2={232} y2={74} stroke="#1f2937" strokeWidth={2} />
                <line x1={232} y1={34} x2={254} y2={62} stroke="#1f2937" strokeWidth={2} />
                <line x1={212} y1={52} x2={212} y2={72} stroke="#1f2937" strokeWidth={2} />
      
                
                <rect x={300} y={14} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polyline points="318,30 346,30 346,58 318,58" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={318} y1={30} x2={318} y2={56} stroke="#1f2937" strokeWidth={2} />
                <line x1={332} y1={44} x2={356} y2={72} stroke="#1f2937" strokeWidth={2} />
      
                <rect x={386} y={14} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polyline points="404,36 428,36 428,66 404,66" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={428} y1={36} x2={450} y2={32} stroke="#1f2937" strokeWidth={2} />
                <line x1={428} y1={52} x2={450} y2={52} stroke="#1f2937" strokeWidth={2} />
      
                <rect x={472} y={14} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={510} y={62} textAnchor="middle" fontSize={30} fontWeight="700" fill="#1f2937">?</text>
              </g>
      </svg>
              <figcaption>图：题干图形（两组式，第一组 3 幅、第二组 2 幅 + 问号）</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 618 140.7" role="img" aria-label="四个选项">
      <g transform="translate(0,14)">
                <rect x={40} y={8} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polyline points="58,34 90,34 90,52 72,52" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={58} y1={34} x2={58} y2={70} stroke="#1f2937" strokeWidth={2} />
                <line x1={70} y1={52} x2={96} y2={72} stroke="#1f2937" strokeWidth={2} />
                <text x={78} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">A</text>
      
                <rect x={200} y={8} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polyline points="220,30 220,76 248,76" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={220} y1={30} x2={248} y2={58} stroke="#1f2937" strokeWidth={2} />
                <line x1={248} y1={30} x2={248} y2={74} stroke="#1f2937" strokeWidth={2} />
                <line x1={220} y1={76} x2={248} y2={76} stroke="#1f2937" strokeWidth={2} />
                <line x1={220} y1={58} x2={248} y2={58} stroke="#1f2937" strokeWidth={2} />
                <text x={238} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">B</text>
      
                <rect x={360} y={8} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <line x1={378} y1={36} x2={404} y2={36} stroke="#1f2937" strokeWidth={2} />
                <line x1={392} y1={36} x2={418} y2={36} stroke="#1f2937" strokeWidth={2} />
                <polyline points="392,36 392,74 418,74" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={378} y1={36} x2={378} y2={60} stroke="#1f2937" strokeWidth={2} />
                <text x={398} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">C</text>
      
                <rect x={520} y={8} width={76} height={76} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polyline points="540,32 566,32 566,56" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={540} y1={32} x2={540} y2={66} stroke="#1f2937" strokeWidth={2} />
                <line x1={552} y1={46} x2={578} y2={46} stroke="#1f2937" strokeWidth={2} />
                <text x={558} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer>
              <b>解析：</b>题干图形都由若干条<b>直线段</b>拼成，没有封闭区域、也没有曲线 → 归入“<b>图形间位置/线条之间关系</b>”一类。讲义标注的规律是“<b>位置关系-第 2 条线相交</b>”：每一幅图中，按书写顺序数的<b>第 2 条线段一定与其它线段相交</b>（形成交叉），而选项 A、B、C 的第 2 条线段都只是“相接”而不相交，只有 D 满足。
              <br /><span className="correct">答案：D</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题3 · 样式（运算）·叠加（讲义例题）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 542 114" role="img" aria-label="题干图形：第一组叠加，第二组两幅加问号">
      <g transform="translate(0,2)">
                
                <rect x={30} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={40} y={30} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={56.7} y1={30} x2={56.7} y2={80} stroke="#1f2937" strokeWidth={2} />
                <line x1={73.3} y1={30} x2={73.3} y2={80} stroke="#1f2937" strokeWidth={2} />
                <rect x={40} y={30} width={16.7} height={50} fill="none" stroke="#f59e0b" strokeWidth={2} />
                <rect x={73.3} y={30} width={16.7} height={50} fill="none" stroke="#f59e0b" strokeWidth={2} />
      
                <rect x={114} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={124} y={30} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={124} y1={42.5} x2={174} y2={42.5} stroke="#1f2937" strokeWidth={2} />
                <line x1={124} y1={55} x2={174} y2={55} stroke="#1f2937" strokeWidth={2} />
                <line x1={124} y1={67.5} x2={174} y2={67.5} stroke="#1f2937" strokeWidth={2} />
      
                <rect x={198} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={208} y={30} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={224.7} y1={30} x2={224.7} y2={80} stroke="#1f2937" strokeWidth={2} />
                <line x1={241.3} y1={30} x2={241.3} y2={80} stroke="#1f2937" strokeWidth={2} />
                <line x1={208} y1={42.5} x2={258} y2={42.5} stroke="#1f2937" strokeWidth={2} />
                <line x1={208} y1={55} x2={258} y2={55} stroke="#1f2937" strokeWidth={2} />
                <line x1={208} y1={67.5} x2={258} y2={67.5} stroke="#1f2937" strokeWidth={2} />
                <rect x={208} y={30} width={16.7} height={50} fill="none" stroke="#f59e0b" strokeWidth={2} />
                <rect x={241.3} y={30} width={16.7} height={50} fill="none" stroke="#f59e0b" strokeWidth={2} />
      
                
                <rect x={282} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={292} y={30} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
                <rect x={292} y={30} width={16.7} height={50} fill="#e5e7eb" stroke="#6b7280" strokeWidth={1.5} />
                <line x1={308.7} y1={30} x2={308.7} y2={80} stroke="#1f2937" strokeWidth={2} />
      
                <rect x={366} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={376} y={30} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={376} y1={30} x2={426} y2={80} stroke="#1f2937" strokeWidth={2} />
                <line x1={426} y1={30} x2={401} y2={80} stroke="#1f2937" strokeWidth={2} />
      
                <rect x={450} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={485} y={68} textAnchor="middle" fontSize={30} fontWeight="700" fill="#1f2937">?</text>
              </g>
      </svg>
              <figcaption>图：题干图形（前 3 幅为第一组，后 2 幅 + 问号为第二组；橙色框＝相同区域）</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 472 134.7" role="img" aria-label="四个选项">
      <g transform="translate(0,2)">
                <rect x={110} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={120} y={30} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
                <rect x={120} y={30} width={16.7} height={50} fill="#e5e7eb" stroke="#6b7280" strokeWidth={1.5} />
                <line x1={136.7} y1={30} x2={136.7} y2={80} stroke="#1f2937" strokeWidth={2} />
                <line x1={120} y1={30} x2={170} y2={80} stroke="#1f2937" strokeWidth={2} />
                <text x={145} y={107} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">A</text>
      
                <rect x={200} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={210} y={30} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={226.7} y1={30} x2={226.7} y2={80} stroke="#1f2937" strokeWidth={2} />
                <line x1={243.3} y1={30} x2={243.3} y2={80} stroke="#1f2937" strokeWidth={2} />
                <text x={235} y={107} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">B</text>
      
                <rect x={290} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={300} y={30} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={300} y1={30} x2={350} y2={80} stroke="#1f2937" strokeWidth={2} />
                <text x={325} y={107} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">C</text>
      
                <rect x={380} y={20} width={70} height={70} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={390} y={30} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={415} y={107} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer>
              <b>解析：</b>题干为“<b>两组式</b>”，图形都由同一种“方框 + 内部线条”构成，属于“<b>部分一样</b>”→ 走“<b>样式（运算）</b>”。第一组：第 1 幅（两条竖线）与第 2 幅（三条横线）<b>直接叠加</b>得到第 3 幅（竖线 + 横线同时在），即“<b>叠加</b>”。
              第二组照此办理：第 1 幅（左侧灰条 + 一条竖线）与第 2 幅（一条对角线 + 一条斜线）叠加，结果必须同时保留“左侧灰条 + 竖线 + 对角线”。B 少了灰条和对角线，C 少了灰条和竖线，D 内部全空，只有 A 完全吻合。
              <br /><span className="correct">答案：A</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题4 · 属性·对称轴数量（讲义例题）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性（图中数字为该图形的对称轴条数）：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 597 145.5" role="img" aria-label="题干图形：对称轴数量依次递减">
      <g transform="translate(0,13.5)">
                
                <rect x={45} y={30} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={85} y={22} textAnchor="middle" fontSize={14} fontWeight="700" fill="#f59e0b">6</text>
                <polygon points="85,46 109,86 61,86" fill="none" stroke="#1f2937" strokeWidth={2} />
                <polygon points="85,94 109,54 61,54" fill="none" stroke="#1f2937" strokeWidth={2} />
      
                
                <rect x={135} y={30} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={175} y={22} textAnchor="middle" fontSize={14} fontWeight="700" fill="#f59e0b">5</text>
                <circle cx={175} cy={70} r={28} fill="none" stroke="#1f2937" strokeWidth={2} />
                <polygon points="175,48 189,87 157,63 193,63 161,87" fill="none" stroke="#2563eb" strokeWidth={1.8} />
      
                
                <rect x={225} y={30} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={265} y={22} textAnchor="middle" fontSize={14} fontWeight="700" fill="#f59e0b">4</text>
                <rect x={239} y={44} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
                <rect x={251} y={56} width={28} height={28} fill="none" stroke="#2563eb" strokeWidth={1.8} />
                <line x1={239} y1={44} x2={291} y2={96} stroke="#1f2937" strokeWidth={1.6} />
                <line x1={291} y1={44} x2={239} y2={96} stroke="#1f2937" strokeWidth={1.6} />
      
                
                <rect x={315} y={30} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={355} y={22} textAnchor="middle" fontSize={14} fontWeight="700" fill="#f59e0b">3</text>
                <circle cx={355} cy={70} r={28} fill="none" stroke="#1f2937" strokeWidth={2} />
                <polygon points="355,46 380,86 330,86" fill="none" stroke="#2563eb" strokeWidth={1.8} />
      
                
                <rect x={405} y={30} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={445} y={22} textAnchor="middle" fontSize={14} fontWeight="700" fill="#f59e0b">2</text>
                <polygon points="445,40 453,60 471,70 453,80 445,100 437,80 419,70 437,60" fill="none" stroke="#1f2937" strokeWidth={2} />
      
                
                <rect x={495} y={30} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={535} y={22} textAnchor="middle" fontSize={14} fontWeight="700" fill="#f59e0b">?</text>
                <text x={535} y={80} textAnchor="middle" fontSize={30} fontWeight="700" fill="#1f2937">?</text>
              </g>
      </svg>
              <figcaption>图：题干图形（橙字为该图的对称轴条数）</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 522 146.7" role="img" aria-label="四个选项">
      <g transform="translate(0,8)">
                <rect x={120} y={14} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="140,34 140,74 160,54" fill="none" stroke="#1f2937" strokeWidth={2} />
                <polygon points="180,34 180,74 160,54" fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={160} y={114} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">A</text>
      
                <rect x={220} y={14} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <circle cx={260} cy={54} r={26} fill="none" stroke="#1f2937" strokeWidth={2} />
                <path d="M242,54 L278,54 A18,18 0 0 1 242,54 Z" fill="none" stroke="#2563eb" strokeWidth={2} />
                <text x={260} y={114} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">B</text>
      
                <rect x={320} y={14} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <rect x={334} y={28} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
                <polygon points="340,34 340,74 360,54" fill="none" stroke="#2563eb" strokeWidth={2} />
                <polygon points="380,34 380,74 360,54" fill="none" stroke="#2563eb" strokeWidth={2} />
                <text x={360} y={114} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">C</text>
      
                <rect x={420} y={14} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <circle cx={460} cy={54} r={24} fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={460} y1={30} x2={460} y2={78} stroke="#2563eb" strokeWidth={1.8} />
                <line x1={460} y1={54} x2={481} y2={42} stroke="#2563eb" strokeWidth={1.8} />
                <line x1={460} y1={54} x2={481} y2={66} stroke="#2563eb" strokeWidth={1.8} />
                <text x={460} y={114} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer>
              <b>解析：</b>题干图形都很规整、对称 → 走“<b>属性</b>”，先识别（都是轴对称图形），再<b>后细化</b>：数对称轴条数。讲义在图上方直接标出：<b>6、5、4、3、2</b>，依次递减 1，所以问号处应是 <b>1 条对称轴</b>的图形。
              A 是左右两个三角形组成的“蝴蝶结”，有水平、竖直 2 条轴；C 是正方形内嵌蝴蝶结，有 2 条轴；D 是圆内三条辐条（近似三轮辐），有 3 条轴；B 是圆内一个下半圆盘，只有 1 条竖直对称轴。
              <br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题5 · 数量 + 属性·最大面是轴对称图形（2025 国考执法卷）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 597 124" role="img" aria-label="题干图形：不规则多边形被分割，最大面为轴对称图形">
      <g transform="translate(0,2)">
                
                <rect x={45} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="59,32 85,32 97,60 85,88 59,88" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={79} y1={32} x2={79} y2={88} stroke="#1f2937" strokeWidth={2} />
                
                <rect x={135} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="149,62 175,30 201,62 201,88 149,88" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={149} y1={62} x2={201} y2={62} stroke="#1f2937" strokeWidth={2} />
                
                <rect x={225} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="239,32 291,32 291,56 269,56 269,88 239,88" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={239} y1={56} x2={291} y2={56} stroke="#1f2937" strokeWidth={2} />
                
                <rect x={315} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="329,34 375,34 361,88 343,88" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={329} y1={34} x2={375} y2={34} stroke="#1f2937" strokeWidth={2} />
                <line x1={337} y1={56} x2={369} y2={56} stroke="#1f2937" strokeWidth={2} />
                
                <rect x={405} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="419,30 471,30 457,58 471,86 419,86 433,58" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={419} y1={58} x2={471} y2={58} stroke="#1f2937" strokeWidth={2} />
                
                <rect x={495} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <text x={535} y={70} textAnchor="middle" fontSize={30} fontWeight="700" fill="#1f2937">?</text>
              </g>
      </svg>
              <figcaption>图：题干图形（每幅图都被分割成若干面，其中面积最大的那个面是轴对称图形）</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 512 139.7" role="img" aria-label="四个选项">
      <g transform="translate(0,2)">
                <rect x={110} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="124,32 154,32 166,44 154,52 166,60 154,88 136,80 124,88" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={124} y1={52} x2={166} y2={52} stroke="#1f2937" strokeWidth={2} />
                <text x={150} y={113} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">A</text>
      
                <rect x={210} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="224,30 276,30 276,86 250,86 250,56 224,56" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={224} y1={44} x2={276} y2={44} stroke="#1f2937" strokeWidth={2} />
                <text x={250} y={113} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">B</text>
      
                <rect x={310} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="326,74 356,74 380,60 350,60 350,32 326,46" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={326} y1={60} x2={350} y2={60} stroke="#1f2937" strokeWidth={2} />
                <text x={350} y={113} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">C</text>
      
                <rect x={410} y={20} width={80} height={80} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                <polygon points="424,32 476,32 476,66 448,86 424,66" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={424} y1={52} x2={476} y2={52} stroke="#1f2937" strokeWidth={2} />
                <text x={450} y={113} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer>
              <b>解析：</b>题干 5 幅图都由不规则外轮廓 + 内部线条分割成多个面，且每幅图的<b>面数量/形状无规律递增</b>，说明考的<b>不是面数量，而是面的“属性”</b>——讲义标注为“<b>最大面 + 轴对称</b>”：<b>每幅图中面积最大的那个面，都是轴对称图形</b>（图1 最大面是左右对称的长方形；图2 是左右对称的方形；图3、图4、图5 的最大面也都关于一条轴线左右对称）。
              逐项检验：B 的最大面是“L 形”，不是轴对称图形；C 的最大面是平行四边形（只有中心对称、没有对称轴）；D 的最大面是一个不规则五边形，也不对称。只有 A 的最大面是左右对称的图形。
              <br /><span className="correct">答案：A</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题6 · 综合（立体截面，2025 国考执法卷 81 题）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左边为给定的多面体，现用经 P、Q、R 三点的平面对其进行切割，问哪个选项是其切面？</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 270.8 273" role="img" aria-label="给定的多面体（等轴测示意）">
                
                <polygon points="170,200 200,217 200,183 170,166" fill="#f9fafb" stroke="#1f2937" strokeWidth={2} />
                
                <polygon points="200,217 170,234 170,200 200,183" fill="#eef2ff" stroke="#1f2937" strokeWidth={2} />
                
                <polygon points="170,132 200,149 170,166 140,149" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                
                <polygon points="170,200 140,217 140,183 170,166" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                
                <polygon points="200,217 230,234 230,200 200,183" fill="#f9fafb" stroke="#1f2937" strokeWidth={2} />
                
                <polygon points="200,183 230,200 200,217 170,200" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                
                <polygon points="230,234 200,251 200,217 230,200" fill="#eef2ff" stroke="#1f2937" strokeWidth={2} />
                
                <line x1={140} y1={183} x2={140} y2={217} stroke="#6b7280" strokeWidth={1.5} strokeDasharray="4 3" />
                <line x1={170} y1={166} x2={140} y2={183} stroke="#6b7280" strokeWidth={1.5} strokeDasharray="4 3" />
                
                <circle cx={140} cy={217} r={3.5} fill="#ef4444" />
                <circle cx={170} cy={234} r={3.5} fill="#10b981" />
                <circle cx={230} cy={200} r={3.5} fill="#7c3aed" />
                <text x={122.0} y={193.5} fontSize={16} fontWeight="700" fill="#ef4444">P</text>
                <text x={170.0} y={193.5} fontSize={16} fontWeight="700" fill="#10b981">Q</text>
                <text x={238.0} y={193.5} fontSize={16} fontWeight="700" fill="#7c3aed">R</text>
              </svg>
              <figcaption>图：给定多面体与 P、Q、R 三点（等轴测示意）</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 450 137" role="img" aria-label="四个选项的切面形状">
                
                <path d="M120,24 L170,24 L170,52 L146,52 L146,72 L132,72 L132,52 L120,52 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={145} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">A</text>
                
                <path d="M210,24 L232,24 L232,44 L252,44 L252,56 L242,56 L242,72 L228,72 L228,56 L210,56 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={231} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">B</text>
                
                <path d="M300,72 L300,50 L316,30 L336,40 L336,56 L352,56 L352,72 L328,72 L328,80 L314,80 L314,72 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={326} y={112} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">C</text>
                
                <rect x={396} y={22} width={26} height={16} fill="none" stroke="#1f2937" strokeWidth={2} />
                <path d="M390,44 L428,44 L428,58 L412,58 L412,76 L398,76 L398,58 L390,58 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={409} y={102} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1f2937">D</text>
              </svg>
              <figcaption>选项 A / B / C / D（切面形状）</figcaption>
            </figure>
            <ExampleAnswer>
              <b>解析：</b>立体截面题仍走“<b>先分类、后验证</b>”的路子：先看这个多面体是个“<b>阶梯状</b>”的方块组合（高的一块 + 矮的一块），再想经 P、Q、R 三点的平面切下去会切到哪些面。
              经 P（左侧底角）、Q（正面底边中点）、R（右侧面）三点作截面，切面必然“从左侧竖直面进入 → 经过台阶的竖直立面 → 从右侧面切出”，所以切面轮廓应是：<b>上部一块较宽的矩形 + 下部偏左伸出一个方形小凸角</b>。
              B、C 的凸角位置不对（B 在右下、C 在下方且上部带斜边），D 的图形被拆成了两块（不可能是一刀切出的连通切面），只有 A 与推理吻合。
              <br /><span className="correct">答案：A</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
