import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 第 1 节 · 第 6 部分
 *
 * @returns 该分节正文。
 */
export default function S1Part6(): ReactElement {
  return (
    <>
            <Block>
        <BlockTitle>补充1. 位置规律"新模型"——个数递增</BlockTitle>
        <p>常规位置规律是"整幅图平移/旋转"，刘义恒在夸夸刷（四）第 38 页、夸夸刷（六）第 31 页单独拎出一个"新模型"：<b>图形长得几乎一样，但每幅图的元素个数在依次递增</b>（1、2、3、4、5……）。黑块、小球、线条、小图案都可以是递增对象，常与"黑块连成片 / 连成 L 形"同时出现。</p>
        <p>识别信号：① 五幅图外形一致、只是"越长越多"；② 前两幅差别很小（差 1 个元素）；③ 选项之间也是"个数差 1"。这时候先数个数，不要急着找平移方向。</p>
        <Callout variant="key">口诀：<b>图长得像、数量在涨——先数个数，再找位置</b>。<br />个数递增常伪装成"平移"，判据是：平移的图元素个数<b>不变</b>，递增的图元素个数<b>每图 +1</b>。</Callout>
      
        <Example>
          <ExampleHeader>📝 例题1 · 3×3 黑块个数递增（四 · 21广东 位置规律新模型）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 371.1 128" role="img" aria-label="题干五个三乘三黑块网格依次递增">
                <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
                  <rect x={22} y={28} width={60} height={60} /><rect x={88} y={28} width={60} height={60} /><rect x={154} y={28} width={60} height={60} /><rect x={220} y={28} width={60} height={60} /><rect x={286} y={28} width={60} height={60} />
                </g>
                <g stroke="#6b7280" strokeWidth={1}>
                  <line x1={42} y1={28} x2={42} y2={88} /><line x1={62} y1={28} x2={62} y2={88} /><line x1={22} y1={48} x2={82} y2={48} /><line x1={22} y1={68} x2={82} y2={68} />
                  <line x1={108} y1={28} x2={108} y2={88} /><line x1={128} y1={28} x2={128} y2={88} /><line x1={88} y1={48} x2={148} y2={48} /><line x1={88} y1={68} x2={148} y2={68} />
                  <line x1={174} y1={28} x2={174} y2={88} /><line x1={194} y1={28} x2={194} y2={88} /><line x1={154} y1={48} x2={214} y2={48} /><line x1={154} y1={68} x2={214} y2={68} />
                  <line x1={240} y1={28} x2={240} y2={88} /><line x1={260} y1={28} x2={260} y2={88} /><line x1={220} y1={48} x2={280} y2={48} /><line x1={220} y1={68} x2={280} y2={68} />
                  <line x1={306} y1={28} x2={306} y2={88} /><line x1={326} y1={28} x2={326} y2={88} /><line x1={286} y1={48} x2={346} y2={48} /><line x1={286} y1={68} x2={346} y2={68} />
                </g>
                <g fill="#1f2937">
                  <rect x={22} y={28} width={20} height={20} />
                  <rect x={108} y={28} width={20} height={20} /><rect x={128} y={28} width={20} height={20} />
                  <rect x={174} y={28} width={20} height={20} /><rect x={174} y={48} width={20} height={20} /><rect x={174} y={68} width={20} height={20} />
                  <rect x={220} y={48} width={20} height={20} /><rect x={220} y={68} width={20} height={20} /><rect x={240} y={68} width={20} height={20} /><rect x={260} y={68} width={20} height={20} />
                  <rect x={306} y={28} width={20} height={20} /><rect x={306} y={48} width={20} height={20} /><rect x={306} y={68} width={20} height={20} /><rect x={286} y={68} width={20} height={20} /><rect x={326} y={68} width={20} height={20} />
                </g>
                <text x={342} y={70} fontSize={26} fontWeight="bold" textAnchor="middle" fill="#2563eb">?</text>
                <g fontSize={11.5} textAnchor="middle" fill="#6b7280">
                  <text fill="#6b7280" x={52} y={104}>1</text><text fill="#6b7280" x={118} y={104}>2</text><text fill="#6b7280" x={184} y={104}>3</text><text fill="#6b7280" x={250} y={104}>4</text><text fill="#6b7280" x={316} y={104}>5</text>
                </g>
              </svg>
              <figcaption>图：题干——黑块个数 1、2、3、4、5 依次递增</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 452 125" role="img" aria-label="四个选项的黑块网格">
                <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
                  <rect x={40} y={22} width={60} height={60} /><rect x={150} y={22} width={60} height={60} /><rect x={260} y={22} width={60} height={60} /><rect x={370} y={22} width={60} height={60} />
                </g>
                <g stroke="#6b7280" strokeWidth={1}>
                  <line x1={60} y1={22} x2={60} y2={82} /><line x1={80} y1={22} x2={80} y2={82} /><line x1={40} y1={42} x2={100} y2={42} /><line x1={40} y1={62} x2={100} y2={62} />
                  <line x1={170} y1={22} x2={170} y2={82} /><line x1={190} y1={22} x2={190} y2={82} /><line x1={150} y1={42} x2={210} y2={42} /><line x1={150} y1={62} x2={210} y2={62} />
                  <line x1={280} y1={22} x2={280} y2={82} /><line x1={300} y1={22} x2={300} y2={82} /><line x1={260} y1={42} x2={320} y2={42} /><line x1={260} y1={62} x2={320} y2={62} />
                  <line x1={390} y1={22} x2={390} y2={82} /><line x1={410} y1={22} x2={410} y2={82} /><line x1={370} y1={42} x2={430} y2={42} /><line x1={370} y1={62} x2={430} y2={62} />
                </g>
                <g fill="#1f2937">
                  <rect x={60} y={22} width={20} height={20} /><rect x={80} y={22} width={20} height={20} /><rect x={60} y={42} width={20} height={20} /><rect x={80} y={42} width={20} height={20} /><rect x={60} y={62} width={20} height={20} /><rect x={80} y={62} width={20} height={20} />
                  <rect x={170} y={22} width={20} height={20} /><rect x={190} y={22} width={20} height={20} /><rect x={190} y={42} width={20} height={20} /><rect x={190} y={62} width={20} height={20} /><rect x={170} y={62} width={20} height={20} />
                  <rect x={280} y={22} width={20} height={20} /><rect x={300} y={22} width={20} height={20} /><rect x={280} y={42} width={20} height={20} /><rect x={300} y={42} width={20} height={20} />
                  <rect x={390} y={22} width={20} height={20} /><rect x={410} y={22} width={20} height={20} /><rect x={410} y={42} width={20} height={20} /><rect x={410} y={62} width={20} height={20} />
                </g>
                <g fontSize={13} textAnchor="middle" fill="#2563eb">
                  <text fill="#2563eb" x={70} y={100}>A</text><text fill="#2563eb" x={180} y={100}>B</text><text fill="#2563eb" x={290} y={100}>C</text><text fill="#2563eb" x={400} y={100}>D</text>
                </g>
              </svg>
              <figcaption>选项 A / B / C / D（数黑块个数：6 / 5 / 4 / 3）</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>五幅图外形一致、黑块"越连越大"，数黑块个数依次为 1、2、3、4、5，问号处应为 6 个黑块。四个选项中只有 A 是 6 个黑块。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题2 · 4×4 黑块个数递增（四 · 位置规律新模型）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 411.1 130" role="img" aria-label="题干四个四乘四网格黑块递增加问号">
                <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
                  <rect x={30} y={24} width={72} height={72} /><rect x={112} y={24} width={72} height={72} /><rect x={194} y={24} width={72} height={72} /><rect x={276} y={24} width={72} height={72} />
                </g>
                <g stroke="#6b7280" strokeWidth={1}>
                  <line x1={48} y1={24} x2={48} y2={96} /><line x1={66} y1={24} x2={66} y2={96} /><line x1={84} y1={24} x2={84} y2={96} /><line x1={30} y1={42} x2={102} y2={42} /><line x1={30} y1={60} x2={102} y2={60} /><line x1={30} y1={78} x2={102} y2={78} />
                  <line x1={130} y1={24} x2={130} y2={96} /><line x1={148} y1={24} x2={148} y2={96} /><line x1={166} y1={24} x2={166} y2={96} /><line x1={112} y1={42} x2={184} y2={42} /><line x1={112} y1={60} x2={184} y2={60} /><line x1={112} y1={78} x2={184} y2={78} />
                  <line x1={212} y1={24} x2={212} y2={96} /><line x1={230} y1={24} x2={230} y2={96} /><line x1={248} y1={24} x2={248} y2={96} /><line x1={194} y1={42} x2={266} y2={42} /><line x1={194} y1={60} x2={266} y2={60} /><line x1={194} y1={78} x2={266} y2={78} />
                  <line x1={294} y1={24} x2={294} y2={96} /><line x1={312} y1={24} x2={312} y2={96} /><line x1={330} y1={24} x2={330} y2={96} /><line x1={276} y1={42} x2={348} y2={42} /><line x1={276} y1={60} x2={348} y2={60} /><line x1={276} y1={78} x2={348} y2={78} />
                </g>
                <g fill="#9ca3af">
                  <rect x={30} y={78} width={18} height={18} /><rect x={48} y={78} width={18} height={18} />
                  <rect x={112} y={78} width={18} height={18} /><rect x={130} y={78} width={18} height={18} /><rect x={148} y={78} width={18} height={18} />
                  <rect x={194} y={78} width={18} height={18} /><rect x={212} y={78} width={18} height={18} /><rect x={230} y={78} width={18} height={18} /><rect x={194} y={60} width={18} height={18} />
                  <rect x={276} y={78} width={18} height={18} /><rect x={294} y={78} width={18} height={18} /><rect x={312} y={78} width={18} height={18} /><rect x={276} y={60} width={18} height={18} /><rect x={276} y={42} width={18} height={18} />
                </g>
                <text x={382} y={70} fontSize={26} fontWeight="bold" textAnchor="middle" fill="#2563eb">?</text>
                <g fontSize={11.5} textAnchor="middle" fill="#6b7280">
                  <text fill="#6b7280" x={66} y={106}>2</text><text fill="#6b7280" x={148} y={106}>3</text><text fill="#6b7280" x={230} y={106}>4</text><text fill="#6b7280" x={312} y={106}>5</text>
                </g>
              </svg>
              <figcaption>图：题干——灰块个数 2、3、4、5 依次递增</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 446 133" role="img" aria-label="四个选项的四乘四网格">
      <g transform="translate(0,2)">
                <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
                  <rect x={34} y={20} width={72} height={72} /><rect x={140} y={20} width={72} height={72} /><rect x={246} y={20} width={72} height={72} /><rect x={352} y={20} width={72} height={72} />
                </g>
                <g stroke="#6b7280" strokeWidth={1}>
                  <line x1={52} y1={20} x2={52} y2={92} /><line x1={70} y1={20} x2={70} y2={92} /><line x1={88} y1={20} x2={88} y2={92} /><line x1={34} y1={38} x2={106} y2={38} /><line x1={34} y1={56} x2={106} y2={56} /><line x1={34} y1={74} x2={106} y2={74} />
                  <line x1={158} y1={20} x2={158} y2={92} /><line x1={176} y1={20} x2={176} y2={92} /><line x1={194} y1={20} x2={194} y2={92} /><line x1={140} y1={38} x2={212} y2={38} /><line x1={140} y1={56} x2={212} y2={56} /><line x1={140} y1={74} x2={212} y2={74} />
                  <line x1={264} y1={20} x2={264} y2={92} /><line x1={282} y1={20} x2={282} y2={92} /><line x1={300} y1={20} x2={300} y2={92} /><line x1={246} y1={38} x2={318} y2={38} /><line x1={246} y1={56} x2={318} y2={56} /><line x1={246} y1={74} x2={318} y2={74} />
                  <line x1={370} y1={20} x2={370} y2={92} /><line x1={388} y1={20} x2={388} y2={92} /><line x1={406} y1={20} x2={406} y2={92} /><line x1={352} y1={38} x2={424} y2={38} /><line x1={352} y1={56} x2={424} y2={56} /><line x1={352} y1={74} x2={424} y2={74} />
                </g>
                <g fill="#9ca3af">
                  <rect x={52} y={74} width={18} height={18} /><rect x={70} y={74} width={18} height={18} /><rect x={88} y={74} width={18} height={18} /><rect x={52} y={56} width={18} height={18} /><rect x={70} y={56} width={18} height={18} />
                  <rect x={158} y={74} width={18} height={18} /><rect x={176} y={74} width={18} height={18} /><rect x={194} y={74} width={18} height={18} /><rect x={158} y={56} width={18} height={18} />
                  <rect x={264} y={74} width={18} height={18} /><rect x={282} y={74} width={18} height={18} /><rect x={300} y={74} width={18} height={18} /><rect x={264} y={20} width={18} height={18} /><rect x={264} y={38} width={18} height={18} /><rect x={264} y={56} width={18} height={18} />
                  <rect x={370} y={74} width={18} height={18} /><rect x={388} y={74} width={18} height={18} /><rect x={406} y={74} width={18} height={18} /><rect x={370} y={20} width={18} height={18} /><rect x={370} y={38} width={18} height={18} /><rect x={370} y={56} width={18} height={18} /><rect x={388} y={56} width={18} height={18} />
                </g>
                <g fontSize={13} textAnchor="middle" fill="#2563eb">
                  <text fill="#2563eb" x={70} y={106}>A</text><text fill="#2563eb" x={176} y={106}>B</text><text fill="#2563eb" x={282} y={106}>C</text><text fill="#2563eb" x={388} y={106}>D</text>
                </g>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D（个数 5 / 4 / 6 / 7）</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>仍是"个数递增"，灰块 2、3、4、5，问号处应为 6 个；四个选项中 C 为 6 个。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>补充2. 宫格平移细化：内外分开看 + 16 宫格拆分 2 部分</BlockTitle>
        <p>夸夸刷（四）第 37 页把"宫格类平移"拆成两条支线，这是页面上没展开的：</p>
        <p>① <b>内部有规律 → 内外分开看</b>。9/16/25 宫格里，把格子分成"<b>外圈</b>"和"<b>内圈</b>"两套独立编号，各自看自己的运动，不要把整张格当成一条线。判据是"有黑块始终不动"或"某一圈规律明显、另一圈乱"。</p>
        <p>② <b>内部无规律 → 16 宫格拆分 2 部分（非常规平移）</b>。当按常规上下左右怎么都对不上时，把 16 宫格<b>拆成两块</b>（例如内圈 4 格 + 外圈 12 格，或左 8 格 + 右 8 格）分别平移，常配合"<b>十字交点移动</b>"——黑块沿着两圈的交点/交界格跳。</p>
        <Callout variant="key">口诀：<b>先分内外，再分两块</b>。<br />外圈 12 格整体平移（可循环/对角）；内圈 4 格按"十字交点"跳。拆不出来时再回到"相邻比较"。</Callout>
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
      </Block>
            <Block>
        <BlockTitle>补充3. 平移的三种"走法"：循环走 · 反弹走 · 下一列</BlockTitle>
        <p>夸夸刷（五）第 79 页专门讲一个易被忽略的点：格子里的元素走到边界之后怎么办，共三种——</p>
        <p>① <b>循环走</b>：走到末尾后从另一头"穿回来"继续（首尾相接成环）。<br />② <b>反弹走</b>：走到末尾后<b>原路折返</b>，方向相反。<br />③ <b>下一列（下一行）</b>：走到一行的尽头后，<b>跳到下一行的开头</b>继续走。</p>
        <Callout variant="key">口诀：<b>到边了，看它是"绕回来、弹回来，还是跳下一行"</b>。<br />题干里出现"某个元素始终在动、且规律在首尾断开"时，优先验这三种走法。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 464.5 188.7" role="img" aria-label="循环走反弹走下一列三种走法示意">
      <g transform="translate(0,7.7)">
            <g fill="#fff" stroke="#6b7280" strokeWidth={1.2}>
              <circle cx={60} cy={45} r={7} /><circle cx={94} cy={45} r={7} /><circle cx={128} cy={45} r={7} /><circle cx={162} cy={45} r={7} /><circle cx={196} cy={45} r={7} /><circle cx={230} cy={45} r={7} /><circle cx={264} cy={45} r={7} /><circle cx={298} cy={45} r={7} />
              <circle cx={60} cy={98} r={7} /><circle cx={94} cy={98} r={7} /><circle cx={128} cy={98} r={7} /><circle cx={162} cy={98} r={7} /><circle cx={196} cy={98} r={7} /><circle cx={230} cy={98} r={7} /><circle cx={264} cy={98} r={7} /><circle cx={298} cy={98} r={7} />
              <circle cx={60} cy={151} r={7} /><circle cx={94} cy={151} r={7} /><circle cx={128} cy={151} r={7} /><circle cx={162} cy={151} r={7} /><circle cx={196} cy={151} r={7} /><circle cx={230} cy={151} r={7} /><circle cx={264} cy={151} r={7} /><circle cx={298} cy={151} r={7} />
            </g>
            <circle cx={128} cy={45} r={7} fill="#2563eb" stroke="#2563eb" />
            <circle cx={264} cy={98} r={7} fill="#f59e0b" stroke="#f59e0b" />
            <circle cx={264} cy={151} r={7} fill="#10b981" stroke="#10b981" />
            <circle cx={60} cy={151} r={7} fill="#10b981" stroke="#10b981" />
            <path d="M60 26 L298 26" stroke="#2563eb" strokeWidth={1.4} fill="none" />
            <polygon points="298,26 290,22 290,30" fill="#2563eb" />
            <path d="M298 15 C 320 10 320 34 298 30" stroke="#2563eb" strokeWidth={1.4} fill="none" />
            <path d="M60 80 L298 80" stroke="#f59e0b" strokeWidth={1.4} fill="none" />
            <polygon points="298,80 290,76 290,84" fill="#f59e0b" />
            <polygon points="60,80 68,76 68,84" fill="#f59e0b" />
            <path d="M60 132 L298 132" stroke="#10b981" strokeWidth={1.4} fill="none" />
            <polygon points="298,132 290,128 290,136" fill="#10b981" />
            <path d="M298 132 C 320 134 320 148 300 150" stroke="#10b981" strokeWidth={1.4} fill="none" />
            <g fontSize={12.5} fill="#1f2937">
              <text x={330} y={50} fill="#2563eb">循环走：绕回起点</text>
              <text x={330} y={103} fill="#f59e0b">反弹走：原路折返</text>
              <text x={330} y={156} fill="#10b981">下一列：跳到下一行</text>
            </g>
          </g>
      </svg>
          <figcaption>图：平移三种走法示意（蓝点循环、橙点反弹、绿点跳下一行）</figcaption>
        </figure>
      </Block>
            <Block>
        <BlockTitle>补充13. 相邻比较的"良心"：某个 / 局部 / 某排（列）</BlockTitle>
        <p>夸夸刷（五）第 99—101 页把"相邻比较"讲得更细，这是页面上只提名字、没有展开的：<b>相邻比较不一定是整幅图逐个比，出题者往往只改"一小块"</b>。三种经济型改法——</p>
        <p>① <b>某个</b>：每相邻两图只有一个元素动（其余不动）——最典型的"良心题"；<br />② <b>局部</b>：相邻两图某个局部区域内元素整体变化；<br />③ <b>某排 / 某列</b>：只有某一行或某一列在动，其余行/列固定。</p>
        <Callout variant="key">口诀：<b>相邻比较——先找"不动的"，再看"动的那一小块"</b>。<br />特征：相邻图图案很像，一小撮黑块不动 → 用"动 / 不动"切分，比整图对比更快。</Callout>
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
      </Block>
            <Block>
        <BlockTitle>补充6. 相邻比较的隐藏技能 · "找大区域"三步法</BlockTitle>
        <p>相邻比较（每两幅图之间只变一点）大家都练过，但刷题里出现了一类"<b>越看越糊</b>"的题：图案很密、很像，可就是找不到那个"变了的点"。老师的做法叫"<b>找大区域</b>"，一共三步：</p>
        <Callout variant="key"><b>相邻比较 · 找大区域 三步法</b><br />① <b>步骤一：很像找不同，不像找相同。</b>越像，越要用"找不同"的眼睛；越不像，反而先找"哪些区域一模一样"。<br />② <b>步骤二：找大区域。</b>先把整幅图切成"一大块一大块"，看哪一整块是稳的、哪一整块在变。横行看不出来，<b>就换纵列</b>看。<br />③ <b>注意点：变化区域，除了"颜色"和"移动"，还可能"完全没规律"</b>——不要死磕那个变了的点，抓住"没变的大区域"即可选答案。</Callout>
        <p>考场上更实用的一条：<b>选一个"与前一幅图最像的选项"</b>。相邻比较题的正确选项，通常不是最"漂亮"的，而是与上一幅图差异最小的那一个。</p>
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
            <Block>
        <BlockTitle>补充9. 宫格平移的隐藏分支 · "16 宫格拆分 2 部分"</BlockTitle>
        <p>宫格平移（9 / 16 / 25 / 36 宫格、蜂窝）的常规套路是"内外分开看 / 上下左右斜着动"。但超大杯在位置规律复盘里单列了一条非常规分支，也是很多人卡住的地方：</p>
        <Callout variant="key"><b>非常规平移 → "16 宫格拆分 2 部分"</b><br />当某个 16 宫格图形<b>整体平移数不出规律</b>时，把这 16 个格子拆成"<b>内 4 格 + 外 12 格</b>"（或"上 2 行 / 下 2 行"）两部分，<b>分别数各自的移动规律</b>。<br />典型考题叫"<b>16 宫格 - 内外分开 - 十字交点移动</b>"：那个"十字 / 黑块群"的<b>交叉点沿着内圈的 4 个格子顺时针转</b>。</Callout>
        <p>配套的还有一条更细的"线细化"树，专门对付"贪吃蛇 / 全划"型图形：<b>没有小球</b>时看首尾（方向、平行垂直、两条线之间的线条数）和数量（直角、平行线）；<b>有小球</b>时先看"内部是否相同"→ 内外分开，再看"是不是分 2 堆呈现"→ 每堆个数 = <b>线条穿过小球的个数</b>（真题：线条穿过小球 16 个、没穿过 9 个）。</p>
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
    </>
  )
}
