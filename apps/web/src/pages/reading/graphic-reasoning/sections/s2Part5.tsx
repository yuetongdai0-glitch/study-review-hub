import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 第 2 节 · 第 5 部分
 *
 * @returns 该分节正文。
 */
export default function S2Part5(): ReactElement {
  return (
    <>
            <Block>
        <BlockTitle>补充4. 汉字题：偏旁"两两组合"＝部件遍历（特色刷题）</BlockTitle>
        <p>夸夸刷第六组"特色刷题"专门放了<b>汉字题</b>（（三）P111/P118）。汉字题的常见破法不是数笔画，而是<b>把字拆成两个部件</b>，看这组字的部件是不是"三个部件两两组合、每个部件出现两次"——本质就是<b>遍历（缺啥补啥）</b>。</p>
        <Callout variant="key">口诀：<b>汉字先拆部件，再数"哪个部件还欠一次"</b>。第一组＝A、B、C 三个部件两两组合（AB、AC、BC）；第二组只换部件，结构照抄。</Callout>
        <Example>
          <ExampleHeader>📝 例题4 · 汉字 · 部件遍历（24天津事业-77%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 459 108" role="img" aria-label="五个汉字好字安边运和一个问号">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={23} y={20} width={64} height={64} /><rect x={93} y={20} width={64} height={64} /><rect x={163} y={20} width={64} height={64} />
                <rect x={233} y={20} width={64} height={64} /><rect x={303} y={20} width={64} height={64} /><rect x={373} y={20} width={64} height={64} />
              </g>
              <g fontSize={30} fill="#1f2937" textAnchor="middle">
                <text x={55} y={63} fill="#1f2937">好</text><text x={125} y={63} fill="#1f2937">字</text><text x={195} y={63} fill="#1f2937">安</text><text x={265} y={63} fill="#1f2937">边</text><text x={335} y={63} fill="#1f2937">运</text>
              </g>
              <text x={405} y={63} fontSize={28} fill="#6b7280" textAnchor="middle">?</text>
            </g>
      </svg><figcaption>图：题干汉字"好、字、安、边、运"</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 389 127" role="img" aria-label="四个选项汉字过芸动适">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={93} y={20} width={64} height={64} /><rect x={163} y={20} width={64} height={64} /><rect x={233} y={20} width={64} height={64} /><rect x={303} y={20} width={64} height={64} />
              </g>
              <g fontSize={30} fill="#1f2937" textAnchor="middle">
                <text x={125} y={63} fill="#1f2937">过</text><text x={195} y={63} fill="#1f2937">芸</text><text x={265} y={63} fill="#1f2937">动</text><text x={335} y={63} fill="#1f2937">适</text>
              </g>
              <g fontSize={12} fill="#1f2937" textAnchor="middle">
                <text x={122} y={100} fill="#1f2937">A</text><text x={194} y={100} fill="#1f2937">B</text><text x={266} y={100} fill="#1f2937">C</text><text x={338} y={100} fill="#1f2937">D</text>
              </g>
            </g>
      </svg><figcaption>选项 A / B / C / D（过 / 芸 / 动 / 适）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>前三个字"好（女+子）、字（宀+子）、安（宀+女）"＝由<b>女、子、宀</b>三个部件两两组合，每个部件出现两次。后三个字"边（辶+力）、运（辶+云）、?"同理应由 <b>辶、力、云</b> 两两组合：辶已出现两次，力出现一次、云出现一次 → 缺的那个字要同时含"力 + 云"，即"动"。<br /><span className="correct">答案：C（动）</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>补充12. 出题者"外框怎么出"：同一组黑白块，换 4 种考法（提法未展开）</BlockTitle>
        <p>夸夸刷（二）P41-42 有一页只列了标题、没展开：<b>"出题者-外框'怎么出'"</b>——把同一组黑白块图，外框换成 <b>对称 / 图形关系 / 直角 / 直线</b> 四种考法，题干图形长得几乎一样，考点却完全不同。同页还给出"照抄"的四条路线：<b>①运算（做差/倍速）②位置（上下比较）③颜色（黑色→白色）④堆数（2 堆→3 堆）</b>。</p>
        <p>配套的"哪里抄"很直观：（二）P41 把 22 联考与 24 国考的黑白块个数并排摆——22 联考"黑色 6,4,3 / 白色 5,4,4"；24 国考"黑色 5,3,4,5,6 / 白色 4,4,3,6,5"——就是用同一套黑白块，换白/黑的数量关系再考一遍。（一）P114-115 同理：<b>24 国考"2 堆→黑色部分数"，24 山西"2 堆→黑色对称"</b>。</p>
        <Callout variant="key">口诀：<b>黑白块看腻了就换外框</b>——对称（仅黑/仅白）、图形关系（黑面与白面）、直角、直线，四种轮着考；数量不够就"黑↔白"互换、"2 堆→3 堆"、把对称轴"升级成 +个数"。</Callout>
      </Block>
            <Block>
        <BlockTitle>补充8. 混淆点：图形关系 vs 黑白运算（个数相等 vs 个数不相等）</BlockTitle>
        <p>夸夸刷（六）第 92 页给出一条极实用的判别标准：</p>
        <p>① <b>图形关系</b>——高频特征是<b>各图元素"个数相等"</b>（图形只在位置/交叠关系上变化，数量不变），此时看相离/相交/包含；<br />② <b>黑白运算</b>——高频特征是<b>各图元素"个数不相等"</b>（黑块有增有减），此时用相同位置"黑+白=？"去做加减同异。</p>
        <Callout variant="key">口诀：<b>个数相等看"关系"，个数不等做"运算"</b>。<br />刘义恒原话："不要死记硬背，出题者想'害人'"——同一个图形长得很像，判据就是数一数个数有没有变。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 445 141" role="img" aria-label="图形关系与黑白运算判别示意">
      <g transform="translate(0,1)">
            <g stroke="#6b7280" strokeWidth={1.2} fill="none">
              <circle cx={85} cy={60} r={34} /><circle cx={185} cy={60} r={34} />
            </g>
            <g fill="#1f2937">
              <circle cx={85} cy={45} r={5} /><circle cx={72} cy={70} r={5} /><circle cx={100} cy={72} r={5} />
              <circle cx={185} cy={45} r={5} /><circle cx={172} cy={70} r={5} /><circle cx={200} cy={72} r={5} />
            </g>
            <text x={135} y={115} fontSize={12.5} textAnchor="middle" fill="#10b981">个数相等 → 图形关系</text>
            <g stroke="#6b7280" strokeWidth={1.2} fill="none">
              <circle cx={330} cy={55} r={30} />
            </g>
            <g fill="#1f2937">
              <circle cx={330} cy={42} r={4.5} /><circle cx={318} cy={64} r={4.5} /><circle cx={344} cy={66} r={4.5} />
            </g>
            <text x={330} y={32} fontSize={11.5} textAnchor="middle" fill="#f59e0b">3 个黑点</text>
            <text x={330} y={100} fontSize={11.5} textAnchor="middle" fill="#f59e0b">5 个黑点（个数不等）</text>
            <text x={400} y={60} fontSize={13} textAnchor="middle" fill="#ef4444">→</text>
            <text x={400} y={80} fontSize={11.5} textAnchor="middle" fill="#ef4444">黑白运算</text>
          </g>
      </svg>
          <figcaption>图：个数相等看关系，个数不等做黑白运算</figcaption>
        </figure>
      </Block>
            <Block>
        <BlockTitle>补充7. 标记的扩展 · 从"标记点/面"到"标记线 / 标记角"</BlockTitle>
        <p>标记类考题的"标记物"边界一直在扩。除了常见的<b>标记点</b>（点本身：曲直性、引发的线条数量）和<b>标记面</b>（单独面/相交面、形状属性面积），近两年出现了两类新对象：</p>
        <Callout variant="key"><b>标记线</b>（黑点抓的是"一条线"）→ 考四件事：① 直线 / 曲线；② 最长线 / 最短线；③ 线的位置（横、竖、斜）；④ <b>两条被标记的线之间的关系：平行、垂直、方向、是否相交</b>。<br /><b>标记角</b>（黑点抓的是"一个角"）→ 考三件事：① 直角 / 锐角 / 钝角；② 最大角 / 最小角；③ 角所在的位置。</Callout>
        <p>真题锚点：<b>24 江苏</b>（标记线）、<b>25 北京</b>（标记角）、<b>25 沈阳事业</b>（图形中两条被标记线都是"一横一竖"，故称"横竖线"）。另外两个由老师自编的模拟题把这个考点推到难题层：<b>模拟1</b>——标记线的"平行、垂直 + 方向"（答案 C）；<b>模拟2</b>——标记的两条线"是否相交"（答案 D）。同一道题干，只换考点就能出不同的题，这就是超大杯反复强调的"<b>一图多考</b>"。</p>
        <Example>
          <ExampleHeader>📝 例题5 · 两条被标记的线（25 沈阳事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 446 131" role="img" aria-label="例题题干五个图形">
              <polygon points="29,88 29,48 52,30 75,48 75,88" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={52} y1={40} x2={52} y2={80} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={52} cy={40} r={2.6} fill="#ef4444" />
              <line x1={35} y1={60} x2={69} y2={60} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={69} cy={60} r={2.6} fill="#2563eb" />
              <polygon points="102,34 102,86 144,86 144,64 124,64 124,34" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={112} y1={46} x2={112} y2={76} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={112} cy={46} r={2.6} fill="#ef4444" />
              <line x1={126} y1={74} x2={138} y2={74} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={138} cy={74} r={2.6} fill="#2563eb" />
              <rect x={174} y={34} width={40} height={52} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={182} y1={78} x2={206} y2={44} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={206} cy={44} r={2.6} fill="#ef4444" />
              <line x1={196} y1={78} x2={208} y2={62} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={208} cy={62} r={2.6} fill="#2563eb" />
              <polygon points="256,34 274,34 274,46 286,46 286,74 274,74 274,86 256,86 256,74 244,74 244,46 256,46" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={265} y1={42} x2={265} y2={80} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={265} cy={80} r={2.6} fill="#ef4444" />
              <line x1={250} y1={64} x2={280} y2={64} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={280} cy={64} r={2.6} fill="#2563eb" />
              <polygon points="316,88 316,60 330,60 330,34 362,34 362,88" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={324} y1={80} x2={354} y2={44} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={354} cy={44} r={2.6} fill="#ef4444" />
              <line x1={326} y1={44} x2={352} y2={80} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={352} cy={80} r={2.6} fill="#2563eb" />
              <rect x={380} y={34} width={44} height={52} fill="none" stroke="#ef4444" strokeWidth={1.4} strokeDasharray="4 3" />
              <text x={402} y={70} fontSize={24} fill="#ef4444" textAnchor="middle">?</text>
              <text x={52} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">①</text>
              <text x={123} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">②</text>
              <text x={194} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">③</text>
              <text x={265} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">④</text>
              <text x={339} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">⑤</text>
            </svg><figcaption>图：题干每个图形里都有两条被黑点"抓住"的线（红点=线的一端）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 464 131" role="img" aria-label="例题四个选项">
      <g transform="translate(2,2)">
              <rect x={20} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <circle cx={65} cy={55} r={26} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={65} y1={30} x2={65} y2={80} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={65} cy={30} r={2.6} fill="#ef4444" />
              <line x1={42} y1={55} x2={88} y2={55} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={88} cy={55} r={2.6} fill="#2563eb" />
              <rect x={130} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <polygon points="155,55 172,40 189,55 189,72 172,72" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={160} y1={62} x2={184} y2={62} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={184} cy={62} r={2.6} fill="#2563eb" />
              <line x1={150} y1={45} x2={176} y2={45} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={150} cy={45} r={2.6} fill="#ef4444" />
              <rect x={240} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <circle cx={285} cy={55} r={25} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={266} y1={42} x2={304} y2={68} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={304} cy={68} r={2.6} fill="#2563eb" />
              <line x1={266} y1={68} x2={304} y2={42} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={266} cy={68} r={2.6} fill="#ef4444" />
              <rect x={350} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <polygon points="360,84 360,30 438,30 438,84" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={380} y1={36} x2={380} y2={78} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={380} cy={36} r={2.6} fill="#ef4444" />
              <line x1={392} y1={58} x2={424} y2={58} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={424} cy={58} r={2.6} fill="#2563eb" />
              <text x={65} y={104} fontSize={12.5} fill="#6b7280" textAnchor="middle">A</text>
              <text x={175} y={104} fontSize={12.5} fill="#6b7280" textAnchor="middle">B</text>
              <text x={285} y={104} fontSize={12.5} fill="#6b7280" textAnchor="middle">C</text>
              <text x={395} y={104} fontSize={12.5} fill="#6b7280" textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>题干每个图形里都恰好有<b>两条被黑点标记的线</b>，一横一竖，且两条线<b>相交</b>（构成"十字"）。这属于典型的"标记线"考法。<br />A、B、C 中总有标记线出现斜线 / 两线平行不相交 / 相交方式不符；<b>只有 D 的两条标记线仍是"一横一竖且相交"</b>。<br /><span className="correct">答案：D</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>补充8. "颜色变化"的复合趋势（叠加题的新变种）</BlockTitle>
        <p>加减同异 / 黑白运算本身是老考点，但近年出现了一整族<b>"颜色变化"变种</b>——不再是"黑+白=黑"这种表格运算，而是规定<b>某种区域整体变色</b>。老师把它总结成一句话："<b>颜色变化的复合是趋势</b>"。</p>
        <Callout variant="key"><b>三个必须记住的"变色规则"：</b><br />① <b>重叠部分变白</b>（25 上海）：两个图形叠加后，<b>相交的那一块</b>变成白色，其余保持原色。<br />② <b>不同部分变白 / 消失</b>（25 广东）：叠加后<b>不重合的区域</b>变白（等于"消失"），只留下重合部分。<br />③ <b>不同部分变黑 + 翻转</b>（25 北京）：不同部分变黑，同时第 2 幅图要<b>上下翻转</b>。</Callout>
        <p>而且它一定和别的东西<b>复合</b>出题：<b>20 浙江、22 上海</b>是"旋转 + 颜色变化"；<b>25 国考、25 联考事业</b>是"相邻比较 + 颜色变化"。所以判断顺序是：<b>先看有没有旋转/相邻比较，再看颜色怎么变</b>。</p>
        <figure className="fig"><svg viewBox="0 0 450.8 177" role="img" aria-label="重叠部分变白规则示意">
      <g transform="translate(0,8)">
          <text x={230} y={26} fontSize={12.5} fill="#1f2937" textAnchor="middle">规则①：两图叠加后，相交（重叠）的那一块变白</text>
          <rect x={40} y={45} width={70} height={65} fill="#1f2937" />
          <text x={75} y={128} fontSize={11.5} fill="#6b7280" textAnchor="middle">图1</text>
          <text x={120} y={84} fontSize={20} fill="#2563eb" textAnchor="middle">+</text>
          <rect x={155} y={62} width={70} height={65} fill="#1f2937" />
          <text x={190} y={145} fontSize={11.5} fill="#6b7280" textAnchor="middle">图2</text>
          <text x={238} y={102} fontSize={20} fill="#2563eb" textAnchor="middle">=</text>
          <rect x={275} y={45} width={70} height={17} fill="#1f2937" />
          <rect x={275} y={62} width={70} height={48} fill="#ffffff" stroke="#1f2937" strokeWidth={1} />
          <rect x={275} y={110} width={70} height={17} fill="#1f2937" />
          <text x={310} y={145} fontSize={11.5} fill="#ef4444" textAnchor="middle">重叠区 → 白</text>
          <text x={400} y={80} fontSize={11.5} fill="#6b7280" textAnchor="middle">答案句：</text>
          <text x={400} y={100} fontSize={11.5} fill="#6b7280" textAnchor="middle">"撞在一起"</text>
          <text x={400} y={120} fontSize={11.5} fill="#6b7280" textAnchor="middle">的那块留白</text>
        </g>
      </svg><figcaption>图："重叠部分变白"的判定示意</figcaption></figure>
        <Callout variant="key">真题锚点（同一考点 6 道）：20 浙江（旋转+颜色变化）· 22 上海（旋转+颜色变化）· 25 上海（重叠部分变白）· 25 广东（不同部分变白/消失）· 25 国考（相连比较+颜色变化）· 25 联考事业（相邻比较+颜色变化）。</Callout>
      </Block>
    </>
  )
}
