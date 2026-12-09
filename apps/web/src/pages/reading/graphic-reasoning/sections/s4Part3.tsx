import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 4 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S4Part3(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>4. 细化考点（1）所有面：分割后每个面的形状（三角形高频）</BlockTitle>
      <p>数完面的数量还没规律，就进入“细化”：<strong>看每一个面的形状</strong>（整体思想）。</p>
      <PointList>
      <li><strong>所有面同一种形状</strong>：每个面的形状一样（如全是三角形、全是四边形、全是五边形）；</li>
      <li><strong>只有两种形状的面 → 运算</strong>：整幅图只由三角形与四边形构成，就把“三角形个数”与“四边形个数”拿出来做运算（<strong>相减、倍数、相加</strong>）；</li>
      <li><strong>部分面：只数三角形（拆分思想）</strong>：不管四边形，只数图中共有几个三角形。</li>
      </PointList>
      <Callout variant="key"><strong>三角形 = 高频中的高频</strong>。看到“图形被分割、线条交叉”，先把三角形数一遍。三角形的考查方式：<strong>单数（恒定）、递增、运算</strong>。</Callout>
      <Callout variant="formula"><span className="formula">所有面 · 大小面 · 相同面 ＋ 形状 · 属性 · 面积（刘义恒“记忆口诀”）</span></Callout>
      
      <Example>
      <ExampleHeader>📝 例题6 · 只数三角形（三角形个数递增）（2024 江苏事业）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>请从所给的四个选项中，选出最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 454.5 144" role="img" aria-label="题干五个正方形分割图形及三角形个数">
      <g transform="translate(0,18)">
      <text x={56} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">1</text>
      <text x={136} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">2</text>
      <text x={216} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">3</text>
      <text x={296} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">4</text>
      <text x={376} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">5</text>
      <rect x={26} y={24} width={60} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={106} y={24} width={60} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={186} y={24} width={60} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={266} y={24} width={60} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={24} width={60} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M40 40 L76 40 L76 88 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <rect x={116} y={44} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={116} y1={44} x2={160} y2={88} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={196} y={46} width={42} height={42} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={196} y1={46} x2={238} y2={88} stroke="#1f2937" strokeWidth={2} />
      <line x1={196} y1={46} x2={232} y2={67} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={276} y={46} width={42} height={42} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={276} y1={46} x2={318} y2={88} stroke="#1f2937" strokeWidth={2} />
      <line x1={276} y1={46} x2={312} y2={67} stroke="#1f2937" strokeWidth={2} />
      <line x1={276} y1={46} x2={291} y2={88} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={356} y={46} width={42} height={42} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={356} y1={46} x2={398} y2={88} stroke="#1f2937" strokeWidth={2} />
      <line x1={356} y1={46} x2={392} y2={67} stroke="#1f2937" strokeWidth={2} />
      <line x1={356} y1={46} x2={371} y2={88} stroke="#1f2937" strokeWidth={2} />
      <line x1={356} y1={46} x2={376} y2={88} stroke="#1f2937" strokeWidth={2} />
      <text x={426} y={70} textAnchor="middle" fontSize={26} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（三角形个数依次为 1、2、3、4、5）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 155.8" role="img" aria-label="四个选项及三角形个数">
      <g transform="translate(6,17.2)">
      <text x={66} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">4</text>
      <text x={176} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">6 ✓</text>
      <text x={286} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">7</text>
      <text x={396} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">6</text>
      <rect x={16} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={126} y={24} width={100} height={84} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={236} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <rect x={38} y={36} width={56} height={56} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={38} y1={36} x2={94} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={94} y1={36} x2={38} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={66} y1={36} x2={66} y2={64} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={148} y={36} width={56} height={56} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={148} y1={36} x2={204} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={204} y1={36} x2={148} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={176} y1={36} x2={176} y2={64} stroke="#1f2937" strokeWidth={2} />
      <line x1={176} y1={64} x2={204} y2={64} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={258} y={36} width={56} height={56} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={258} y1={36} x2={314} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={314} y1={36} x2={258} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={286} y1={36} x2={286} y2={64} stroke="#1f2937" strokeWidth={2} />
      <line x1={286} y1={64} x2={314} y2={64} stroke="#1f2937" strokeWidth={2} />
      <line x1={258} y1={64} x2={286} y2={64} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={368} y={36} width={56} height={56} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={368} y1={36} x2={424} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={424} y1={36} x2={368} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={424} y1={36} x2={368} y2={64} stroke="#1f2937" strokeWidth={2} />
      <line x1={368} y1={64} x2={424} y2={92} stroke="#1f2937" strokeWidth={2} />
      <text x={66.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>图形被分割 → 先数面，面数无规律；转“细化：只数三角形”。题干三角形个数依次为 <b>1、2、3、4、5</b>，等差数列，问号处应为 <b>6</b> 个三角形。<br />选项 A 为 4 个、C 为 7 个；B、D 都是 6 个。此时用<strong>“相邻比较”</strong>排除 D——题干中后一幅图都是在前一幅图的基础上“多切一刀、多出一个三角形”，保留上一幅的线条结构；只有 B 沿用了这一“同源叠加”的画法。<br /><span className="correct">答案：B</span><br /><span className="source">来源：讲义例题5（24江苏事业-91%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      <Callout variant="key">
      <strong>“相邻比较”怎么出？</strong><br />
      ① 核心：<strong>相邻两幅图之间“有一样的部分”</strong>（后一幅图保留了前一幅图的某几笔）；<br />
      ② 易错：“不一样的部分”可以有规律，也可以<strong>没有规律</strong>——别去硬找它的规律。
      </Callout>
      
      <Example>
      <ExampleHeader>📝 例题7 · 所有面（每个面的边长数相同）（2025 联考）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 456.5 156" role="img" aria-label="题干五幅图及每个面的边数">
      <g transform="translate(2,18)">
      <text x={56} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">8</text>
      <text x={136} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">7</text>
      <text x={216} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">6</text>
      <text x={296} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">5</text>
      <text x={376} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">4</text>
      <rect x={20} y={24} width={72} height={92} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={100} y={24} width={72} height={92} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={180} y={24} width={72} height={92} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={260} y={24} width={72} height={92} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={340} y={24} width={72} height={92} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M44 58 L66 48 L88 58 L88 78 L66 88 L44 78 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M50 61 L66 54 L82 61 L82 75 L66 82 L50 75 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M112 62 L132 52 L152 60 L148 76 L124 82 L108 72 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M112 92 L132 82 L158 88 L152 100 L124 104 L106 98 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={108} y1={72} x2={106} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={148} y1={76} x2={152} y2={100} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M208 70 L222 58 L236 70 L236 86 L222 98 L208 86 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M240 60 L254 48 L268 60 L268 76 L254 88 L240 76 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <path d="M296 74 L310 64 L324 74 L319 90 L303 90 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={296} y1={74} x2={286} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={310} y1={64} x2={310} y2={50} stroke="#1f2937" strokeWidth={2} />
      <line x1={324} y1={74} x2={336} y2={64} stroke="#1f2937" strokeWidth={2} />
      <line x1={319} y1={90} x2={330} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={303} y1={90} x2={294} y2={100} stroke="#1f2937" strokeWidth={2} />
      <path d="M286 62 L310 50 L336 64 L330 98 L294 100 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <rect x={360} y={56} width={40} height={40} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M360 56 L376 42 L416 42 L400 56" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={416} y1={42} x2={416} y2={82} stroke="#1f2937" strokeWidth={2} />
      <line x1={400} y1={56} x2={400} y2={96} stroke="#1f2937" strokeWidth={2} />
      <text x={426} y={80} textAnchor="middle" fontSize={26} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（红字为“每个面的边数”）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 165.8" role="img" aria-label="四个选项">
      <g transform="translate(6,17.2)">
      <text x={66} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">3 ✓</text>
      <text x={176} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">8</text>
      <text x={286} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">每个面的边数不同</text>
      <text x={396} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">每个面的边数不同</text>
      <rect x={16} y={24} width={100} height={92} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={126} y={24} width={100} height={92} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={236} y={24} width={100} height={92} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={24} width={100} height={92} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M46 96 L96 96 L71 84 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M66 42 L46 96 L96 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={66} y1={42} x2={71} y2={84} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={80} y1={96} x2={71} y2={84} stroke="#1f2937" strokeWidth={1.2} />
      
      <path d="M156 62 L176 48 L202 54 L212 78 L196 98 L170 100 L150 84 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={156} y1={62} x2={212} y2={78} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={150} y1={84} x2={202} y2={54} stroke="#1f2937" strokeWidth={1.5} />
      
      <rect x={256} y={56} width={60} height={40} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={272} y={66} width={28} height={20} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={256} y1={56} x2={272} y2={66} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={316} y1={56} x2={300} y2={66} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={256} y1={96} x2={272} y2={86} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={316} y1={96} x2={300} y2={86} stroke="#1f2937" strokeWidth={1.5} />
      
      <path d="M396 54 L420 68 L420 88 L396 100 L372 88 L372 68 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={372} y1={68} x2={420} y2={88} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={420} y1={68} x2={372} y2={88} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={396} y1={54} x2={396} y2={100} stroke="#1f2937" strokeWidth={1.5} />
      <text x={66.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>图形被分割 → 先数面，面数 2、2、2、6、3 无规律；转“细化：所有面的形状”。观察发现每一幅图里<strong>所有面的边数都相同</strong>：①都是八边形（8边），②都是七边形（7边），③都是六边形（6边），④都是五边形（5边，中心五边形 + 5 个外圈五边形），⑤正方体三个面都是四边形（4边）。边数依次 8、7、6、5、4，问号处应为“所有面都是 <b>3</b> 边形（三角形）”。<br />A 是四面体线框，4 个面全是三角形，符合；B 的各个面边数不同；C、D 各面边数也不相同。<br /><span className="correct">答案：A</span><br /><span className="source">来源：讲义例题6（25联考-59%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      
      <Example>
      <ExampleHeader>📝 例题8 · 反推“只数三角形”（从 0 开始是难点）（2024 联考）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定规律性：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 454.5 148" role="img" aria-label="题干五个分割正方形及三角形个数">
      <g transform="translate(0,18)">
      <text x={56} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">0</text>
      <text x={136} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">1</text>
      <text x={216} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">2</text>
      <text x={296} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">3</text>
      <text x={376} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">4</text>
      <rect x={26} y={24} width={60} height={84} fill="none" stroke="#10b981" strokeWidth={2.5} />
      <rect x={106} y={24} width={60} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={186} y={24} width={60} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={266} y={24} width={60} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={24} width={60} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <rect x={34} y={32} width={44} height={68} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={34} y1={54} x2={78} y2={54} stroke="#1f2937" strokeWidth={2} />
      <line x1={56} y1={54} x2={56} y2={100} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={116} y={44} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={116} y1={44} x2={143} y2={88} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={196} y={44} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={196} y1={44} x2={240} y2={88} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={276} y={44} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={276} y1={44} x2={320} y2={88} stroke="#1f2937" strokeWidth={2} />
      <line x1={320} y1={44} x2={298} y2={66} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={356} y={44} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={356} y1={44} x2={400} y2={88} stroke="#1f2937" strokeWidth={2} />
      <line x1={400} y1={44} x2={378} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={356} y1={88} x2={378} y2={66} stroke="#1f2937" strokeWidth={2} />
      <text x={426} y={70} textAnchor="middle" fontSize={26} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（三角形个数为 0、1、2、3、4，注意第一幅是 0）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 155.8" role="img" aria-label="四个选项及三角形个数">
      <g transform="translate(6,17.2)">
      <text x={66} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">4</text>
      <text x={176} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">5 ✓</text>
      <text x={286} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">3</text>
      <text x={396} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">6</text>
      <rect x={16} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={126} y={24} width={100} height={84} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={236} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <rect x={38} y={40} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={38} y1={40} x2={90} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={90} y1={40} x2={38} y2={92} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={148} y={40} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={148} y1={40} x2={200} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={200} y1={40} x2={174} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={148} y1={92} x2={174} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={148} y1={40} x2={187} y2={53} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={258} y={40} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={258} y1={40} x2={310} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={310} y1={40} x2={284} y2={66} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={368} y={40} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={368} y1={40} x2={420} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={420} y1={40} x2={368} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={394} y1={40} x2={394} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={394} y1={66} x2={420} y2={66} stroke="#1f2937" strokeWidth={2} />
      <text x={66.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>图形被分割，先数面（无规律），转“只数三角形”。题干三角形个数依次为 <b>0、1、2、3、4</b>，问号处应为 <b>5</b> 个三角形。<br />逐项数三角形：A 为 4 个，B 为 5 个，C 为 3 个，D 为 6 个。<br /><span className="correct">答案：B</span><br /><span className="source">来源：讲义例题7（24联考-62%）</span></ExampleAnswer>
      </ExampleBody>
      <Callout variant="tip">⚠️ <strong>易错：从 0 开始是难点。</strong>很多同学默认“第一幅至少有一个三角形”，看到第一幅图没有三角形就否定“数三角形”这条路。数三角形时，<strong>0 也是合法的取值</strong>。</Callout>
      </Example>
      
      <Example>
      <ExampleHeader>📝 例题9 · 两种面（三角形与四边形）的运算 · 分组分类（2022 国考）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：<br />A. ①②③，④⑤⑥　B. ①④⑤，②③⑥　C. ①②④，③⑤⑥　D. ①③⑥，②④⑤</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 488 159.5" role="img" aria-label="六个分割正方形及三角形四边形个数">
      <g transform="translate(12,13.4)">
      <rect x={10} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={86} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={162} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={238} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={314} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={390} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={10} y={20} fontSize={12} fill="#ef4444">4</text>
      <text x={86} y={20} fontSize={12} fill="#ef4444">3</text>
      <text x={162} y={20} fontSize={12} fill="#ef4444">4</text>
      <text x={238} y={20} fontSize={12} fill="#ef4444">3</text>
      <text x={314} y={20} fontSize={12} fill="#ef4444">3</text>
      <text x={390} y={20} fontSize={12} fill="#ef4444">4</text>
      <text x={10} y={122} fontSize={12} fill="#2563eb">3</text>
      <text x={86} y={122} fontSize={12} fill="#2563eb">4</text>
      <text x={162} y={122} fontSize={12} fill="#2563eb">3</text>
      <text x={238} y={122} fontSize={12} fill="#2563eb">4</text>
      <text x={314} y={122} fontSize={12} fill="#2563eb">4</text>
      <text x={390} y={122} fontSize={12} fill="#2563eb">3</text>
      <text x={42} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">①</text>
      <text x={118} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">②</text>
      <text x={194} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">③</text>
      <text x={270} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">④</text>
      <text x={346} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">⑤</text>
      <text x={422} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">⑥</text>
      
      <rect x={10} y={34} width={64} height={64} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={10} y1={34} x2={74} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={74} y1={34} x2={10} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={34} y1={34} x2={18} y2={42} stroke="#1f2937" strokeWidth={2} />
      <line x1={58} y1={50} x2={58} y2={82} stroke="#1f2937" strokeWidth={2} />
      <line x1={26} y1={50} x2={26} y2={82} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={86} y={34} width={64} height={64} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={86} y1={66} x2={150} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={118} y1={34} x2={118} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={102} y1={34} x2={118} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={86} y1={82} x2={118} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={134} y1={66} x2={118} y2={98} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={162} y={34} width={64} height={64} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={162} y1={34} x2={226} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={226} y1={34} x2={162} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={186} y1={34} x2={170} y2={42} stroke="#1f2937" strokeWidth={2} />
      <line x1={210} y1={50} x2={210} y2={82} stroke="#1f2937" strokeWidth={2} />
      <line x1={178} y1={50} x2={178} y2={82} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={238} y={34} width={64} height={64} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={238} y1={66} x2={302} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={270} y1={34} x2={270} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={254} y1={34} x2={270} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={238} y1={82} x2={270} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={286} y1={66} x2={270} y2={98} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={314} y={34} width={64} height={64} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={314} y1={66} x2={378} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={346} y1={34} x2={346} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={330} y1={34} x2={346} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={314} y1={82} x2={346} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={362} y1={66} x2={346} y2={98} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={390} y={34} width={64} height={64} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={390} y1={34} x2={454} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={454} y1={34} x2={390} y2={98} stroke="#1f2937" strokeWidth={2} />
      <line x1={414} y1={34} x2={398} y2={42} stroke="#1f2937" strokeWidth={2} />
      <line x1={438} y1={50} x2={438} y2={82} stroke="#1f2937" strokeWidth={2} />
      <line x1={406} y1={50} x2={406} y2={82} stroke="#1f2937" strokeWidth={2} />
      </g>
      </svg><figcaption>图：六幅图均为正方形分割（上行红字=三角形个数，下行蓝字=四边形个数）</figcaption></figure>
      <ExampleAnswer><b>解析：</b>六幅图都是“正方形被线条分割”，面数不统一，但每一幅都<strong>只有两种形状的面：三角形和四边形</strong>——这就是“两种面 → 做运算”的信号。分别数出：<br />① 三角形4、四边形3；② 三角形3、四边形4；③ 三角形4、四边形3；④ 三角形3、四边形4；⑤ 三角形3、四边形4；⑥ 三角形4、四边形3。<br />于是 <b>①③⑥ 中三角形比四边形多 1 个（4-3=1）</b>，<b>②④⑤ 中四边形比三角形多 1 个（3-4=-1）</b>，恰好分为两类。<br /><span className="correct">答案：D</span><br /><span className="source">来源：讲义例题8（22国考-59%）</span></ExampleAnswer>
      </ExampleBody>
      <Callout variant="key">思维：<strong>两种面 → 运算</strong>。常用三种：<strong>相减</strong>（三角形数−四边形数）、<strong>相加</strong>、<strong>倍数</strong>。</Callout>
      </Example>
      </Block>
    </>
  )
}
