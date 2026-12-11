import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'
import { IrregularCommonEdgeBoard } from '../components/VisualBoards'

/**
 * 第 9 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S9Part1(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 不规则图形（多面体展开图）：先看选项差异，再抓题干特殊</BlockTitle>
        <IrregularCommonEdgeBoard />
        <p>“不规则”指的是：题干给一个<strong>不规则立体图形</strong>（长方体、多面体、带缺口的立体），要求选它的<strong>外表面展开图</strong>；或者反过来给展开图，问能折成哪个立体。广东、山东、江苏、联考、浙江、四川、上海等地的事业单位和公务员考试都在考，是必须拿分的"技巧题"。</p>
        <p>老师的核心提醒：这类题<strong>别在脑子里把整个立体折一遍</strong>。命题人只在"某一条公共边"或"某一个特殊面"上动手脚，所以只需抓住这两个突破口。</p>
        <Callout variant="key">
          <p><b>技巧一：</b>对比选项找差异，用<strong>公共边</strong>做排除（公共边长度相等）。</p>
          <p><b>技巧二：</b>题干找<strong>特殊</strong>（最大的面、标记物），看它周边。</p>
        </Callout>
        <PointList>
          <li><b>公共边法：</b>立体折好后，相邻两个面共用同一条棱，这条棱在两个面上必须<strong>一样长</strong>。选项之间往往只差"某个面接在哪条棱上"，直接比公共边长度就能排除。</li>
          <li><b>找特殊法：</b>题干立面上必有一块<strong>最大的面</strong>或<strong>带标记的面</strong>（黑块、斜线阴影、记号），它在立体中的位置以及周围四个面的<strong>顺序、朝向</strong>是唯一确定的。</li>
          <li><b>易错点：</b>（1）只看单个面像不像就选；（2）忘了公共边长度必须等于那条棱；（3）只核对一个面，不"看周边"。</li>
        </PointList>
        <Callout variant="tip">考场顺序：① 先横看四个选项，找出差异（通常只有 1～2 处不同）；② 回题干找最大面／标记物；③ 用公共边长度复核一遍。整套流程不需要想象完整的三维折叠。</Callout>
      </Block>
      <Block>
        <BlockTitle>2. 不规则 · 用公共边做排除</BlockTitle>
        <p>这一类题型的选项长得都很像，差异集中在"某一块面接在横排的第几格""接着的面边长是多少"。<strong>把相邻两面的公共边长度逐一核对</strong>，不等长的直接排除。</p>
      
        <Example>
          <ExampleHeader>📝 例题1 · 不规则（公共边 · 2023 广东）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>以下平面图形最可能折叠成左图所示长方体的是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 212 149.6" role="img" aria-label="题干左图为长方体">
      <g transform="translate(8,0)">
              <polygon points="34,62 134,62 134,112 34,112" fill="none" stroke="#1f2937" strokeWidth={2} />
              <polygon points="34,62 62,36 162,36 134,62" fill="none" stroke="#1f2937" strokeWidth={2} />
              <polygon points="134,62 162,36 162,86 134,112" fill="none" stroke="#1f2937" strokeWidth={2} />
              <text x={98.0} y={124.6} fill="#6b7280" fontSize={12} textAnchor="middle">长方体（长、宽、高互不相等）</text>
            </g>
      </svg><figcaption>图：题干左图</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 472 153" role="img" aria-label="四个展开图选项">
      <g transform="translate(2,0)">
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={20} y={55} width={26} height={22} /><rect x={46} y={55} width={18} height={22} />
                <rect x={64} y={55} width={26} height={22} /><rect x={90} y={55} width={18} height={22} />
                <rect x={46} y={33} width={18} height={22} /><rect x={90} y={77} width={18} height={22} />
              </g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}>
                <line x1={20} y1={55} x2={64} y2={55} /><line x1={46} y1={33} x2={46} y2={55} />
                <line x1={64} y1={33} x2={64} y2={55} /><line x1={90} y1={77} x2={108} y2={77} />
              </g>
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={140} y={55} width={26} height={22} /><rect x={166} y={55} width={18} height={22} />
                <rect x={184} y={55} width={26} height={22} /><rect x={210} y={55} width={18} height={22} />
                <rect x={184} y={29} width={26} height={26} /><rect x={166} y={77} width={18} height={22} />
              </g>
              <g fill="none" stroke="#10b981" strokeWidth={3}>
                <line x1={140} y1={55} x2={166} y2={55} /><line x1={166} y1={77} x2={184} y2={77} />
                <line x1={166} y1={77} x2={166} y2={99} /><polyline points="184,55 184,29 210,29 210,55" />
              </g>
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={250} y={55} width={26} height={22} /><rect x={276} y={55} width={18} height={22} />
                <rect x={294} y={55} width={26} height={22} /><rect x={320} y={55} width={18} height={22} />
                <rect x={250} y={22} width={22} height={33} /><rect x={294} y={77} width={26} height={22} />
              </g>
              <g fill="none" stroke="#ef4444" strokeWidth={3}>
                <line x1={250} y1={55} x2={272} y2={55} /><line x1={250} y1={22} x2={272} y2={22} />
              </g>
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={360} y={55} width={26} height={22} /><rect x={386} y={55} width={18} height={22} />
                <rect x={404} y={55} width={26} height={22} /><rect x={430} y={55} width={18} height={22} />
                <rect x={386} y={33} width={18} height={22} /><rect x={404} y={77} width={26} height={22} />
              </g>
              <g fill="none" stroke="#7c3aed" strokeWidth={3}>
                <line x1={386} y1={55} x2={404} y2={55} /><line x1={404} y1={77} x2={430} y2={77} />
              </g>
              <text x={64} y={122} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={184} y={122} fill="#ef4444" fontSize={13} textAnchor="middle">B</text>
              <text x={294} y={122} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={404} y={122} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="176,126 181,131 194,116" fill="none" stroke="#ef4444" strokeWidth={3} />
            </g>
      </svg><figcaption>图：四个展开图选项</figcaption></figure>
            <ExampleAnswer><b>解析：</b>题干的立体是长方体，三个方向的棱长互不相等，所以展开图里<strong>任意相邻两个面的公共边长度必须与长方体对应的棱长一致</strong>。<br />
            A：竖着接在横排上的那个小面与横排共用的边长度不对（把面接到了不同长度的棱上）；C：左边竖面与横排面的公共边长度不符；D：上下两个小面所接的位置和公共边长度都对不上。<br />
            B：横排四个面依次是"长×高、宽×高、长×高、宽×高"，上下两块是"长×宽"，每一对相邻面的公共边长度都与长方体的棱长一一相等 ⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题2 · 不规则（公共边 · 2022 山东）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下面哪一项是给定立体图形的外表面展开图？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 430 122" role="img" aria-label="题干立体图形：带缺口与斜切面的多面体">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="60,46 100,46 100,100 60,100" />
                <polygon points="60,46 78,32 118,32 100,46" />
                <polygon points="100,46 118,32 118,86 100,100" />
                <polygon points="100,72 200,72 200,100 100,100" />
                <polygon points="100,72 118,58 218,58 200,72" />
                <polygon points="200,72 218,58 218,86 200,100" />
              </g>
              <g fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 4">
                <line x1={100} y1={46} x2={100} y2={72} />
                <line x1={100} y1={72} x2={118} y2={58} />
              </g>
              <text x={240} y={70} fill="#6b7280" fontSize={12}>带缺口的立体：左侧一块斜切面</text>
            </svg><figcaption>图：题干立体图形</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 488 143" role="img" aria-label="四个展开图选项">
      <g transform="translate(12,0)">
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={26} y={52} width={24} height={16} /><rect x={50} y={52} width={24} height={16} /><rect x={74} y={52} width={24} height={16} />
                <rect x={98} y={68} width={24} height={16} />
                <polygon points="26,52 10,44 24,36 40,44" />
                <polygon points="98,68 114,60 128,68 114,76" />
              </g>
              <g fill="none" stroke="#ef4444" strokeWidth={3}><polygon points="26,52 10,44 24,36 40,44" /></g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><line x1={50} y1={52} x2={98} y2={52} /></g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><polyline points="110,42 128,50" /></g>
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={146} y={52} width={24} height={16} /><rect x={170} y={52} width={24} height={16} /><rect x={194} y={52} width={24} height={16} />
                <rect x={218} y={68} width={24} height={16} />
                <polygon points="146,52 130,44 144,36 160,44" />
                <polygon points="218,68 234,60 248,68 234,76" />
              </g>
              <g fill="none" stroke="#ef4444" strokeWidth={3}><polygon points="146,52 130,44 144,36 160,44" /></g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><line x1={170} y1={52} x2={218} y2={52} /></g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><polyline points="230,42 248,50" /></g>
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={266} y={42} width={24} height={16} /><rect x={266} y={58} width={24} height={16} />
                <rect x={290} y={58} width={24} height={16} /><rect x={314} y={58} width={24} height={16} />
                <polygon points="314,42 330,34 344,42 330,50" />
                <polygon points="266,58 250,50 264,42 280,50" />
              </g>
              <g fill="none" stroke="#ef4444" strokeWidth={3}><polygon points="266,58 250,50 264,42 280,50" /></g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><polyline points="266,58 314,58" /></g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><polyline points="326,34 344,42" /></g>
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={376} y={52} width={24} height={16} /><rect x={400} y={52} width={24} height={16} /><rect x={424} y={52} width={24} height={16} />
                <rect x={376} y={68} width={24} height={16} />
                <polygon points="376,52 360,44 374,36 390,44" />
                <polygon points="424,36 440,28 454,36 440,44" />
              </g>
              <g fill="none" stroke="#ef4444" strokeWidth={3}><polygon points="376,52 360,44 374,36 390,44" /></g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><line x1={400} y1={52} x2={448} y2={52} /></g>
              <text x={62} y={112} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={182} y={112} fill="#ef4444" fontSize={13} textAnchor="middle">B</text>
              <text x={302} y={112} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={412} y={112} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="174,116 179,121 192,106" fill="none" stroke="#ef4444" strokeWidth={3} />
            </g>
      </svg><figcaption>图：四个展开图选项（示意）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>题干立体的左侧有一块<strong>斜切面（三角形面）</strong>，还横着一条最长的棱，展开图中必须有一块对应的斜切面与它共用等长的边。<br />
            A、C、D：红色标出的斜切面、橙色标出的长棱，二者相接位置或共边长度与题干立体对不上（面被接到了长度不同的棱上）；<br />
            B：红色斜切面 + 橙色长棱 + 绿色小面，三者的公共边长度与题干一一对应 ⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Callout variant="tip"><b>“公共边”小结：</b>做这类题只问一句话——<strong>"这两个面共用的那条边，在立体上到底是多长？"</strong>。选项里把面接在同一条棱上、但边长不等，就是命题人埋的坑。</Callout>
      </Block>
      <Block>
        <BlockTitle>3. 不规则 · 题干找特殊，看周边</BlockTitle>
        <p>当选项差异不明显（每张展开图都"看起来能折"）时，换第二个突破口：<strong>在题干里找那个最特殊的面</strong>——往往是最大的面、或带黑块/阴影标记的面，然后只看它周围四个面的顺序和朝向。</p>
        <PointList>
          <li><b>最大的面：</b>最大的面折好后周围紧挨着哪四个面，顺序、朝向唯一，选项里对不上的排除。</li>
          <li><b>标记物：</b>带黑块、斜线、记号的面是"身份证"，先定位它在立体上的位置，再看它的邻居。</li>
        </PointList>
      
        <Example>
          <ExampleHeader>📝 例题3 · 不规则（找最大的面 · 2022 联考事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>将下面的图形折叠后，将获得的图形是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 330 152" role="img" aria-label="题干展开图，最大面用橙色标出">
      <g transform="translate(16,0)">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={150} y={42} width={34} height={34} />
                <rect x={184} y={56} width={16} height={20} />
                <rect x={200} y={42} width={58} height={34} />
                <rect x={258} y={42} width={34} height={34} />
                <rect x={120} y={76} width={30} height={34} />
                <rect x={150} y={76} width={50} height={34} />
                <rect x={200} y={76} width={58} height={34} />
                <rect x={100} y={76} width={20} height={34} />
                <rect x={184} y={110} width={16} height={20} />
                <rect x={150} y={110} width={34} height={18} />
              </g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><rect x={150} y={76} width={50} height={34} /></g>
              <g fill="none" stroke="#ef4444" strokeWidth={3}><rect x={100} y={76} width={20} height={34} /></g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><line x1={258} y1={76} x2={258} y2={110} /></g>
              <text x={6} y={98.0} fill="#2563eb" fontSize={12} textAnchor="start">最大的面（看它的周边）</text>
            </g>
      </svg><figcaption>图：题干展开图（最大面用橙色标出）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 480 140" role="img" aria-label="四个选项，都是带台阶的立体图形">
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="26,60 66,60 66,96 26,96" /><polygon points="26,60 38,50 78,50 66,60" />
                <polygon points="66,60 78,50 78,86 66,96" />
                <polygon points="66,44 96,44 96,96 66,96" /><polygon points="66,44 78,34 108,34 96,44" />
                <polygon points="96,44 108,34 108,86 96,96" />
              </g>
              <g fill="none" stroke="#ef4444" strokeWidth={3}><polyline points="66,44 96,44 96,96 66,96" /></g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><line x1={96} y1={44} x2={96} y2={96} /><line x1={66} y1={44} x2={66} y2={96} /></g>
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="146,62 186,62 186,96 146,96" /><polygon points="146,62 158,52 198,52 186,62" />
                <polygon points="186,62 198,52 198,86 186,96" />
                <polygon points="186,76 216,76 216,96 186,96" /><polygon points="186,76 198,66 228,66 216,76" />
                <polygon points="216,76 228,66 228,86 216,96" />
              </g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><polygon points="186,76 216,76 216,96 186,96" /></g>
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="266,62 306,62 306,96 266,96" /><polygon points="266,62 278,52 318,52 306,62" />
                <polygon points="306,62 318,52 318,86 306,96" />
                <polygon points="306,82 336,82 336,96 306,96" /><polygon points="306,82 318,72 348,72 336,82" />
                <polygon points="336,82 348,72 348,86 336,96" />
              </g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><polygon points="306,82 336,82 336,96 306,96" /></g>
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="386,66 426,66 426,96 386,96" /><polygon points="386,66 398,56 438,56 426,66" />
                <polygon points="426,66 438,56 438,86 426,96" />
                <polygon points="426,36 446,36 446,96 426,96" /><polygon points="426,36 438,26 458,26 446,36" />
              </g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><line x1={426} y1={36} x2={426} y2={96} /></g>
              <text x={60} y={115} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={180} y={115} fill="#ef4444" fontSize={13} textAnchor="middle">B</text>
              <text x={300} y={115} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={410} y={115} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="172,112 177,117 190,102" fill="none" stroke="#ef4444" strokeWidth={3} />
            </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>先在展开图里锁定<strong>最大的面</strong>（橙色），它的四周紧挨着哪几块面、每块面的长宽是多少，是唯一的。<br />
            折好后这个最大的面就是立体底部那一大块底面，再看台阶（小方块）在底面的哪一侧：B 中底面周围四面的顺序与展开图完全对应；A 把高出来的那一块接在了侧面（红色面方向错了）；C、D 台阶的位置／高度与"最大面的周边"不符 ⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题4 · 不规则（找标记物 · 2024 联考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列两图分别是从正面和后面观察某个多面体所得的立体图形，下列哪项是其正确的外表面展开图？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 454 137" role="img" aria-label="从正面和后面观察的立体图形，带1、2、3号标记面">
      <g transform="translate(16,13)">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="40,58 70,58 70,102 40,102" /><polygon points="40,58 56,46 86,46 70,58" />
                <polygon points="70,58 86,46 86,90 70,102" />
                <polygon points="86,74 146,74 146,102 86,102" /><polygon points="86,74 102,62 162,62 146,74" />
                <polygon points="146,74 162,62 162,90 146,102" />
                <polygon points="146,40 186,40 186,102 146,102" /><polygon points="146,40 162,28 202,28 186,40" />
                <polygon points="186,40 202,28 202,90 186,102" />
              </g>
              <path d="M146,40 L186,40 L202,28 L162,28 Z" fill="#4b5563" fillOpacity="0.85" stroke="#1f2937" strokeWidth={2} />
              <path d="M86,74 L102,62 L118,62 L102,74 Z" fill="#9ca3af" stroke="#1f2937" strokeWidth={1.6} />
              <g fill="none" stroke="#10b981" strokeWidth={3}><polygon points="86,74 146,74 146,102 86,102" /></g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><polyline points="40,102 70,102 86,90 202,90" /></g>
              <text x={160} y={22} fill="#ef4444" fontSize={13}>1</text>
              <text x={94} y={66} fill="#ef4444" fontSize={13}>2</text>
              <text x={108} y={94} fill="#10b981" fontSize={13}>3</text>
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="270,58 320,58 320,102 270,102" /><polygon points="270,58 286,46 336,46 320,58" />
                <polygon points="320,58 336,46 336,90 320,102" />
                <polygon points="320,78 350,78 350,102 320,102" /><polygon points="320,78 336,66 366,66 350,78" />
                <polygon points="350,78 366,66 366,90 350,102" />
                <polygon points="350,40 400,40 400,102 350,102" /><polygon points="350,40 366,28 416,28 400,40" />
                <polygon points="400,40 416,28 416,90 400,102" />
              </g>
              <path d="M270,58 L320,58 L336,46 L286,46 Z" fill="#4b5563" fillOpacity="0.85" stroke="#1f2937" strokeWidth={2} />
              <path d="M320,78 L336,66 L352,66 L336,78 Z" fill="#9ca3af" stroke="#1f2937" strokeWidth={1.6} />
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><polyline points="270,102 320,102 336,90 416,90" /></g>
              <text x={286} y={40} fill="#ef4444" fontSize={13}>1</text>
              <text x={328} y={70} fill="#ef4444" fontSize={13}>2</text>
              <text x={342} y={94} fill="#ef4444" fontSize={13}>3</text>
              <text x={6} y={60.0} fill="#f59e0b" fontSize={12} textAnchor="start">标记物</text>
              <text x={6} y={78.0} fill="#2563eb" fontSize={12} textAnchor="start">最大的面</text>
            </g>
      </svg><figcaption>图：题干的两个观察图（1、2、3 为标记面）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 482 137" role="img" aria-label="四个展开图选项">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={40} y={40} width={30} height={22} /><rect x={70} y={40} width={22} height={22} />
                <rect x={92} y={40} width={30} height={22} />
                <rect x={70} y={62} width={22} height={18} /><rect x={70} y={80} width={22} height={24} />
                <rect x={92} y={62} width={30} height={18} />
                <rect x={122} y={62} width={22} height={18} />
              </g>
              <rect x={70} y={62} width={22} height={18} fill="#111827" />
              <rect x={122} y={62} width={22} height={18} fill="#111827" />
              <rect x={70} y={40} width={22} height={22} fill="#9ca3af" />
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={180} y={36} width={26} height={20} /><rect x={206} y={36} width={20} height={20} />
                <rect x={226} y={36} width={26} height={20} />
                <rect x={206} y={56} width={20} height={16} /><rect x={206} y={72} width={20} height={26} />
                <rect x={226} y={56} width={26} height={16} />
                <rect x={252} y={56} width={20} height={16} />
              </g>
              <rect x={206} y={56} width={20} height={16} fill="#111827" />
              <rect x={226} y={36} width={26} height={20} fill="#111827" />
              <rect x={180} y={36} width={26} height={20} fill="#9ca3af" />
              <rect x={206} y={36} width={20} height={20} fill="#9ca3af" />
              <rect x={206} y={36} width={20} height={20} fill="none" stroke="#f59e0b" strokeWidth={3} />
              <polyline points="212,108 217,113 230,98" fill="none" stroke="#ef4444" strokeWidth={3} />
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={310} y={36} width={26} height={20} /><rect x={336} y={36} width={20} height={20} />
                <rect x={356} y={36} width={26} height={20} />
                <rect x={336} y={56} width={20} height={16} /><rect x={336} y={72} width={20} height={26} />
                <rect x={356} y={56} width={26} height={16} />
              </g>
              <rect x={310} y={36} width={26} height={20} fill="#111827" />
              <rect x={336} y={72} width={20} height={26} fill="#111827" />
              <rect x={356} y={56} width={26} height={16} fill="#9ca3af" />
              
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={400} y={36} width={24} height={20} /><rect x={424} y={36} width={18} height={20} />
                <rect x={442} y={36} width={18} height={20} />
                <rect x={424} y={56} width={18} height={16} /><rect x={424} y={72} width={18} height={26} />
                <rect x={404} y={56} width={20} height={16} />
              </g>
              <rect x={400} y={36} width={24} height={20} fill="#9ca3af" />
              <rect x={424} y={56} width={18} height={16} fill="#111827" />
              <rect x={426} y={30} width={20} height={20} fill="none" stroke="#2563eb" strokeWidth={3} />
              <text x={80} y={112} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={220} y={112} fill="#1f2937" fontSize={13} textAnchor="middle">B</text>
              <text x={345} y={112} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={425} y={112} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
            </svg><figcaption>图：选项 A / B / C / D（黑块为标记面）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>题干两个视图里，<strong>1 号（阴影顶面）是标记物，3 号（绿色面）与它相邻</strong>，橙色标出的是"最大的面"（底面）。<br />
            把标记面与其邻居的<strong>相对位置、朝向</strong>拿到四个选项中比对：A 中黑块（1、2 号面）位置与题干相反；C 中黑块换到了另一侧；D 中黑块的方向错误（2、3 号面上下颠倒）。<br />
            B 中"阴影面 + 黑块面 + 相邻的两块窄面"的排列与题干两视图完全一致 ⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Callout variant="tip"><b>“找特殊”小结：</b>题干给你的"最大面""黑块""阴影面"就是路标——先把它按回立体里，再看它周边四块的顺序，选项里位置／朝向不对的直接排除。</Callout>
      </Block>
    </>
  )
}
