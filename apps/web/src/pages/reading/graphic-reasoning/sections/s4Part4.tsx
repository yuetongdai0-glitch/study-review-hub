import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 4 节 · 第 4 部分
 *
 * @returns 该分节正文。
 */
export default function S4Part4(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>5. 细化考点（2）大小面：最大的面、最小的面</BlockTitle>
      <p>命题者作图特点：图中有<strong>明显的大面或小面</strong>。难点在于“大小面”会与<strong>形状、属性、面积</strong>结合出题：</p>
      <PointList>
      <li><strong>形状：</strong>最大/最小面是三角形还是四边形；</li>
      <li><strong>形状：与外框的关系</strong>（最大面是“自己”还是“邻居”）——高频；</li>
      <li><strong>属性：最大/最小面的对称性</strong>（轴对称/中心对称）——高频；</li>
      <li><strong>属性：最大/最小面的曲直性</strong>——高频；</li>
      <li><strong>面积：</strong>最大/最小面占原图形的 1/2 等。</li>
      </PointList>
      <Callout variant="tip">实战思维：这一页的图形特征要“背诵后直接定位”——看到“图形被分割，且其中一块明显比别人大（或小）”，立刻逐个盯着“最大面（最小面）”看它的形状与属性。</Callout>
      
      <Example>
      <ExampleHeader>📝 例题10 · 大小面（最大面是三角形）（2024 浙江事业）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 488 128" role="img" aria-label="题干五幅图，最大面均为三角形">
      <g transform="translate(8,0)">
      <rect x={14} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={104} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={194} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={284} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={374} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M26 44 L90 44 L78 96 L38 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M26 44 L90 44 L78 96 Z" fill="#f59e0b" fillOpacity="0.28" stroke="none" />
      <line x1={26} y1={44} x2={78} y2={96} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M116 94 L158 94 L158 34 Z" fill="#f59e0b" fillOpacity="0.28" stroke="none" />
      <path d="M116 94 L158 94 L158 34 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={140} y1={94} x2={158} y2={34} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M206 34 L230 74 L266 64 L262 94 L210 94 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M206 34 L266 64 L210 94 Z" fill="#f59e0b" fillOpacity="0.28" stroke="none" />
      <line x1={206} y1={34} x2={266} y2={64} stroke="#1f2937" strokeWidth={2} />
      <line x1={266} y1={64} x2={210} y2={94} stroke="#1f2937" strokeWidth={2} />
      <line x1={230} y1={74} x2={266} y2={64} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M296 34 L368 34 L368 94 L296 94 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M296 34 L368 94 L296 94 Z" fill="#f59e0b" fillOpacity="0.28" stroke="none" />
      <line x1={296} y1={34} x2={368} y2={94} stroke="#1f2937" strokeWidth={2} />
      <line x1={340} y1={34} x2={368} y2={46} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M392 40 L444 40 L432 92 L404 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M392 40 L444 40 L432 92 Z" fill="#f59e0b" fillOpacity="0.28" stroke="none" />
      <line x1={392} y1={40} x2={432} y2={92} stroke="#1f2937" strokeWidth={2} />
      <text x={444} y={70} textAnchor="start" fontSize={26} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（橙色区域为“最大面”，均为三角形）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 138.6" role="img" aria-label="四个选项">
      <g transform="translate(6,0)">
      <rect x={16} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={126} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={236} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={22} width={100} height={84} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      
      <path d="M32 44 L100 44 L86 94 L46 94 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={52} y1={44} x2={52} y2={94} stroke="#1f2937" strokeWidth={2} />
      <line x1={52} y1={44} x2={86} y2={94} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M176 34 L216 66 L176 98 L136 66 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={136} y1={66} x2={216} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={176} y1={34} x2={176} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={156} y1={50} x2={196} y2={82} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M286 34 L336 46 L322 94 L262 94 L252 52 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={286} y1={34} x2={288} y2={94} stroke="#1f2937" strokeWidth={2} />
      <line x1={286} y1={34} x2={320} y2={94} stroke="#1f2937" strokeWidth={2} />
      <line x1={286} y1={34} x2={252} y2={52} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M376 94 L446 94 L446 34 Z" fill="#2563eb" fillOpacity="0.2" stroke="#1f2937" strokeWidth={2} />
      <text x={66.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>五幅图都是“被分割、且有明显大面”的图形，锁定“大小面”。观察每幅图里<strong>面积最大的那个面，形状都是三角形</strong>（橙色区域）。<br />A 的最大面是四边形、B 与 C 的最大面也不是三角形；<strong>D 只有一个面，整体就是一个三角形</strong>，其“最大面”仍是三角形，符合规律。<br /><span className="correct">答案：D</span><br /><span className="source">来源：讲义例题9（24浙江事业-72%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      
      <Example>
      <ExampleHeader>📝 例题11 · 大小面（最小面是下一幅图的外轮廓）（2024 广东事业）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一项填入问号处，使之呈现一定规律性。</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 488 134" role="img" aria-label="题干五幅图，最小面依次成为下一幅图的外轮廓">
      <g transform="translate(8,0)">
      <rect x={14} y={26} width={84} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={104} y={26} width={84} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={194} y={26} width={84} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={284} y={26} width={84} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={374} y={26} width={84} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M28 94 L28 52 L56 36 L84 52 L84 94 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M56 36 L84 52 L84 70 L66 60 Z" fill="none" stroke="#10b981" strokeWidth={2.5} />
      
      <path d="M118 40 L174 56 L166 96 L110 88 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M118 40 L146 60 L120 74 Z" fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <line x1={118} y1={40} x2={146} y2={60} stroke="#1f2937" strokeWidth={2} />
      <line x1={146} y1={60} x2={120} y2={74} stroke="#1f2937" strokeWidth={2} />
      <line x1={146} y1={60} x2={166} y2={96} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M208 40 L254 96 L196 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M208 40 L226 62 L210 80 L196 62 Z" fill="none" stroke="#f59e0b" strokeWidth={2.5} />
      <line x1={208} y1={40} x2={226} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={226} y1={62} x2={210} y2={80} stroke="#1f2937" strokeWidth={2} />
      <line x1={210} y1={80} x2={196} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={196} y1={62} x2={208} y2={40} stroke="#1f2937" strokeWidth={2} />
      <line x1={226} y1={62} x2={254} y2={96} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M298 94 L368 94 L298 40 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M306 88 L322 88 L322 76 L306 76 Z" fill="none" stroke="#ef4444" strokeWidth={2.5} />
      <line x1={306} y1={88} x2={306} y2={76} stroke="#1f2937" strokeWidth={2} />
      <line x1={322} y1={88} x2={322} y2={76} stroke="#1f2937" strokeWidth={2} />
      <line x1={306} y1={76} x2={322} y2={76} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={398} y={42} width={46} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={398} y1={42} x2={444} y2={88} stroke="#1f2937" strokeWidth={2} />
      <text x={452} y={80} textAnchor="middle" fontSize={24} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（彩色小区域为“最小面”）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 148.6" role="img" aria-label="四个选项均为正方形与各种内接形状">
      <g transform="translate(6,0)">
      <rect x={16} y={24} width={100} height={86} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={126} y={24} width={100} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={236} y={24} width={100} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={24} width={100} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <rect x={26} y={34} width={80} height={66} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M26 50 L66 34 L106 60 L66 100 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M176 30 L216 64 L176 104 L136 64 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={176} y1={30} x2={176} y2={104} stroke="#1f2937" strokeWidth={2} />
      <line x1={136} y1={64} x2={216} y2={64} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M256 104 L346 104 L256 34 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={256} y1={34} x2={290} y2={70} stroke="#1f2937" strokeWidth={2} />
      <line x1={290} y1={70} x2={256} y2={70} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M396 30 L446 50 L434 100 L358 100 L346 50 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={396} y1={30} x2={396} y2={100} stroke="#1f2937" strokeWidth={2} />
      <line x1={396} y1={30} x2={346} y2={50} stroke="#1f2937" strokeWidth={2} />
      <text x={66.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>图形被分割且有一块明显很小的面 → 看“最小面”。把每幅图的<strong>最小面单独拿出来看</strong>，会发现它<strong>就是下一幅图的外轮廓</strong>：<br />图①的最小面是四边形 → 图②的外框是四边形；图②的最小面是三角形 → 图③的外框是三角形；图③的最小面是四边形 → 图④的外框是四边形；图④的最小面是<strong>正方形</strong> → 图⑤的外轮廓应是<strong>正方形</strong>。<br />只有 A 的外轮廓是正方形，符合“最小面是下一幅图的外轮廓”的链条。<br /><span className="correct">答案：A</span><br /><span className="source">来源：讲义例题10（24广东事业-57%）</span></ExampleAnswer>
      </ExampleBody>
      <Callout variant="tip">这一题的“小心思”在于<strong>用颜色/放大把最小面标出来</strong>，提醒你去盯最小面。看到题目图形中有一块“被特别标注的小面”，第一反应就是“最小面”。</Callout>
      </Example>
      </Block>
      <Block>
      <BlockTitle>6. 细化考点（3）相同面 与 面与面积</BlockTitle>
      <p><strong>相同面：</strong>大小、形状都一样的面（数<strong>个数</strong>、数<strong>组数</strong>）。命题者作图特点：图中有<strong>“明显的一样的面”</strong>（例如正方形内接一个圆，四角形成 4 个一模一样的面）。</p>
      <Callout variant="key">记忆口诀：<strong>所有、大小、相同 ＋ 形状、属性、面积</strong>——先看所有面，再看大小面，再看相同面；每一类都可以结合形状、属性、面积三个维度考。</Callout>
      <p><strong>面与面积：</strong>命题者作图特点是<strong>“黑块被分割，背景有网格”</strong>。考点两条：</p>
      <PointList>
      <li><strong>占比：</strong>黑色（白色）面积占整个图形的 1/2、1/3、1/4、1/5、1/6 等；</li>
      <li><strong>比大小：</strong>黑色面积与白色面积比较（大于、等于、小于）。</li>
      </PointList>
      <Callout variant="tip">⚠️ 易混点区分——“黑块被分割”时怎么选：<br />① 若有<strong>相同部分</strong>、图形能一一对应 → 优先<strong>黑白运算</strong>；<br />② 若背景<strong>有明显网格</strong>、黑白面积占比一眼可估 → 优先<strong>面积</strong>；<br />③ 若<strong>只有 1 个黑块（个数少）</strong> → 也是考<strong>面积</strong>。</Callout>
      
      <Example>
      <ExampleHeader>📝 例题12 · 相同面（4 个相同面）（2024 内蒙古事业）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 488 128" role="img" aria-label="题干五幅图均含四个相同的面">
      <g transform="translate(8,0)">
      <rect x={14} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={104} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={194} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={284} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={374} y={22} width={84} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <rect x={26} y={32} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={56} cy={62} r={30} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M26 32 L86 32 L86 92 L26 92 Z" fill="#f59e0b" fillOpacity="0.12" stroke="none" />
      
      <rect x={116} y={32} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={126} y={42} width={40} height={40} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={116} y1={32} x2={126} y2={42} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={176} y1={32} x2={166} y2={42} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={116} y1={92} x2={126} y2={82} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={176} y1={92} x2={166} y2={82} stroke="#1f2937" strokeWidth={1.5} />
      
      <path d="M206 32 L266 32 L266 92 L206 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M206 62 L236 32 L266 62 L236 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M300 32 A30 30 0 0 0 300 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={270} y1={62} x2={300} y2={62} stroke="#1f2937" strokeWidth={2} />
      <path d="M312 32 A30 30 0 0 1 312 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={342} y1={62} x2={312} y2={62} stroke="#1f2937" strokeWidth={2} />
      
      <text x={416} y={70} textAnchor="middle" fontSize={26} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（每幅图中都有 4 个“大小、形状都一样”的面）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 138.6" role="img" aria-label="四个选项">
      <g transform="translate(6,0)">
      <rect x={16} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={126} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={236} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={22} width={100} height={84} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      
      <rect x={26} y={32} width={80} height={64} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M50 42 L66 56 L52 72 L36 58 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={72} y={66} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M156 40 L196 40 L212 66 L196 92 L156 92 L140 66 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={140} y1={66} x2={212} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={156} y1={40} x2={156} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={196} y1={40} x2={196} y2={92} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={246} y={36} width={72} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M246 66 L282 36 L318 66 L282 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M358 62 L406 32 L406 92 Z" fill="#f59e0b" fillOpacity="0.15" stroke="none" />
      <path d="M434 62 L386 32 L386 92 Z" fill="#f59e0b" fillOpacity="0.15" stroke="none" />
      <path d="M358 62 L406 32 L406 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M434 62 L386 32 L386 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={396} y1={32} x2={396} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={358} y1={62} x2={434} y2={62} stroke="#1f2937" strokeWidth={2} />
      <text x={66.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>题干每幅图都被分割，且都能找到<strong>“明显一样的几个面”</strong>，锁定“相同面”，数个数：<br />①正方形内切圆 → 四角 4 个相同面；②正方形内套错位正方形 → 4 个相同梯形；③正方形内接菱形 → 4 个相同三角形；④两个半圆各被平分 → 4 个相同面。规律：<strong>每幅图都有 4 个相同面</strong>。<br />A 内部两个小图形大小不同、B 各面形状不同、C 不足 4 个相同面；D 由两个三角形拼成、被竖线与横线分成 <strong>4 个相同的三角形</strong>，符合。<br /><span className="correct">答案：D</span><br /><span className="source">来源：讲义例题12（24内蒙古事业-58%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      
      <Example>
      <ExampleHeader>📝 例题13 · 面积占比（黑块被分割 + 背景有网格）（2025 山东事业）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>请从所给的四个选项中选择最合适的一个填入问号处，使之呈现一定的规律。</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 480 153.3" role="img" aria-label="题干四幅黑白图及黑色面积占比">
      <g transform="translate(6,17.3)">
      <text x={56} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">1/6</text>
      <text x={156} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">1/5</text>
      <text x={256} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">1/4</text>
      <text x={356} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">1/3</text>
      <text x={426} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">1/2</text>
      <rect x={16} y={24} width={80} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={116} y={24} width={80} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={216} y={24} width={80} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={316} y={24} width={80} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={396} y={24} width={56} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M36 50 L46 38 L56 50 L46 62 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <path d="M56 50 L66 38 L76 50 L66 62 Z" fill="#1f2937" stroke="#1f2937" strokeWidth={1.5} />
      <path d="M36 74 L46 62 L56 74 L46 86 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <path d="M56 74 L66 62 L76 74 L66 86 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <path d="M36 98 L46 86 L56 98 L46 110 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <path d="M56 98 L66 86 L76 98 L66 110 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      
      <path d="M156 96 L124 62 L152 44 L180 62 L168 96 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <path d="M152 66 L152 44 L180 62 Z" fill="#1f2937" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={124} y1={62} x2={152} y2={66} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={180} y1={62} x2={152} y2={66} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={168} y1={96} x2={152} y2={66} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={156} y1={96} x2={152} y2={66} stroke="#1f2937" strokeWidth={1.5} />
      
      <circle cx={256} cy={68} r={30} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <path d="M256 68 L256 38 A30 30 0 0 0 226 68 Z" fill="#1f2937" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={226} y1={68} x2={286} y2={68} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={256} y1={38} x2={256} y2={98} stroke="#1f2937" strokeWidth={1.5} />
      
      <rect x={330} y={52} width={52} height={34} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={330} y1={69} x2={382} y2={69} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={347} y1={52} x2={347} y2={86} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={364} y1={52} x2={364} y2={86} stroke="#1f2937" strokeWidth={1.5} />
      <rect x={364} y={52} width={18} height={17} fill="#1f2937" />
      <rect x={330} y={69} width={17} height={17} fill="#1f2937" />
      
      <text x={424} y={72} textAnchor="middle" fontSize={26} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（红字为黑色部分所占面积比：1/6、1/5、1/4、1/3、?）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 153.8" role="img" aria-label="四个选项">
      <g transform="translate(6,15.2)">
      <rect x={16} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={126} y={22} width={100} height={84} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={236} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={176} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">1/2 ✓</text>
      <text x={286} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">1/3</text>
      <text x={396} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">2/3</text>
      
      <rect x={30} y={34} width={72} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={42} y={44} width={48} height={40} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30 34 L42 44 L90 44 L102 34 Z" fill="#1f2937" />
      
      <path d="M146 40 L206 40 L226 64 L206 88 L146 88 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M146 40 L206 40 L226 64 L146 64 Z" fill="#1f2937" />
      
      <circle cx={286} cy={64} r={28} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M286 64 L286 36 A28 28 0 0 1 310 78 Z" fill="#1f2937" stroke="#1f2937" strokeWidth={2} />
      <line x1={286} y1={36} x2={286} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={286} y1={92} x2={310} y2={78} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={360} y={36} width={72} height={56} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={360} y={36} width={72} height={19} fill="#1f2937" />
      <rect x={360} y={74} width={72} height={18} fill="#1f2937" />
      <text x={66.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>黑块被分割、背景有网格 → 考<strong>面积占比</strong>。题干黑色部分占整体的比例依次为 <b>1/6、1/5、1/4、1/3</b>，分子恒为 1、分母依次递减，问号处应为 <b>1/2</b>。<br />A 黑色是边框，占比很小；B 正好是“一半黑一半白”，黑色占 <b>1/2</b>，符合；C 占 1/3；D 两条横带全黑，占 2/3。<br /><span className="correct">答案：B</span><br /><span className="source">来源：讲义例题13（25山东事业-71%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      </Block>
      <Block>
      <BlockTitle>7. 考点二 · 线数量：直线、曲线与线的运算</BlockTitle>
      <p><strong>什么是直线？</strong>直线是由无数个点构成、向两端无限延长的线。<strong>什么是曲线？</strong>曲线是动点运动时，方向连续变化所成的线。</p>
      <Callout variant="tip">怎么数线？<strong>看是否有明显的拐点（方向是否变化）</strong>。一条线从拐点处断开就应分成两条线；“一条直线被折一下”就变成两条。</Callout>
      <PointList>
      <li>命题者作图特点：<strong>① 单一线条　② 都有曲线　③ 多边形（外框）</strong>；</li>
      <li>解题思路：图案不同 → 属性（对称、曲直、开闭）→ 数量 → <strong>线</strong>；</li>
      <li>基础考点：<strong>线的数量、线的运算</strong>（相减、倍数、相加）。</li>
      </PointList>
      <Callout variant="formula"><span className="formula">图形特征：线特征 &gt; 面特征</span></Callout>
      <p>“线的运算”主要从这几组特征里做文章：<strong>曲线 / 直线、横线 / 竖线、外框 / 外框</strong>；命题者还会用<strong>曲直、内外、横竖、黑白、外框</strong>来作图。</p>
      <Callout variant="tip">实战思维：看到“单一线条、都有曲线、多边形外框”，背诵后<strong>直接定位“线数量”</strong>。特别是图形里有<strong>明显外框（多边形轮廓）</strong>时，马上想“外框与内部线条的运算”。</Callout>
      
      <Example>
      <ExampleHeader>📝 例题14 · 线数量（两个外框的线条数相等）（2024 国考）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一项填入问号处，使之呈现一定的规律性：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 488 151.6" role="img" aria-label="题干五幅图，外框与内轮廓线条数相等">
      <g transform="translate(8,1.5)">
      <rect x={14} y={40} width={84} height={66} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={104} y={40} width={84} height={66} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={194} y={40} width={84} height={66} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={284} y={40} width={84} height={66} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={374} y={40} width={84} height={66} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={14} y={32} fontSize={12} fill="#f59e0b">外框①</text>
      <text x={56} y={32} fontSize={12} fill="#ef4444">6</text>
      <text x={146} y={32} fontSize={12} fill="#ef4444">4</text>
      <text x={236} y={32} fontSize={12} fill="#ef4444">5</text>
      <text x={326} y={32} fontSize={12} fill="#ef4444">3</text>
      <text x={416} y={32} fontSize={12} fill="#ef4444">5</text>
      <text x={14} y={126} fontSize={12} fill="#f59e0b">外框②</text>
      <text x={56} y={126} fontSize={12} fill="#2563eb">6</text>
      <text x={146} y={126} fontSize={12} fill="#2563eb">4</text>
      <text x={236} y={126} fontSize={12} fill="#2563eb">5</text>
      <text x={326} y={126} fontSize={12} fill="#2563eb">3</text>
      <text x={416} y={126} fontSize={12} fill="#2563eb">5</text>
      
      <path d="M28 96 L28 66 L42 54 L60 54 L76 66 L76 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M34 96 L34 70 L45 60 L58 60 L70 70 L70 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M118 60 L184 60 L184 92 L118 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M122 66 L178 66 L178 86 L122 86 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M206 58 L250 58 L268 74 L268 96 L206 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M212 64 L246 64 L260 77 L260 90 L212 90 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M296 94 L354 94 L296 60 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M303 89 L342 89 L303 68 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M388 58 L432 58 L444 74 L444 96 L388 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M394 64 L428 64 L438 78 L438 90 L394 90 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <text x={444} y={82} textAnchor="start" fontSize={26} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（每幅图的两个轮廓“外框①/外框②”线条数相等）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 148" role="img" aria-label="四个选项">
      <g transform="translate(6,0)">
      <rect x={16} y={22} width={100} height={84} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={126} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={236} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={22} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M30 40 L104 40 L104 92 L30 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M44 50 L92 50 L92 84 L44 84 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M140 40 L214 40 L214 92 L140 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M156 52 L198 52 L210 66 L210 80 L156 80 L148 66 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M250 40 L314 40 L328 58 L328 92 L250 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M272 90 L306 90 L272 62 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M360 40 L434 40 L434 92 L360 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M382 90 L416 90 L382 62 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <text x={66} y={124} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176} y={124} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286} y={124} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396} y={124} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg>
      <figcaption>选项 A / B / C / D（A 外框4边、内轮廓4边）</figcaption></figure>
      <ExampleAnswer><b>解析：</b>每幅图都是“一个外轮廓 + 一个内轮廓”（框套框），属于典型的<strong>“外框 / 外框”线运算</strong>。逐幅数两个轮廓的线条数（线段数）：<br />图① 6/6、图② 4/4、图③ 5/5、图④ 3/3、图⑤ 5/5——规律是<strong>两个外框的线条数相等</strong>。<br />A 为正方形外套正方形，外框 4 条、内轮廓也 4 条，相等，符合；B 为外 4 内 6；C 为外 5 内 3；D 为外 4 内 3，均不相等。<br /><span className="correct">答案：A</span><br /><span className="source">来源：讲义例题14（24国考-57%）</span></ExampleAnswer>
      </ExampleBody>
      <Callout variant="tip">⚠️ 此题的两个“坑”：<br />① 有同学去数<strong>面</strong>或找<strong>对称轴</strong>，都是错误思路——本题是“多边形外框”混淆，考点在<strong>线数量</strong>；<br />② 还有同学去找“图形关系（相交线数量）”，先要<strong>排除图形关系</strong>这一干扰项。</Callout>
      </Example>
      </Block>
    </>
  )
}
