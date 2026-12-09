import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 4 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S4Part1(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>1. 数量规律总纲：图案不同 → 先属性，后数量</BlockTitle>
      <p>本节的命题者作图特点是<strong>“每幅图图案不同”</strong>。看到一组图案各不相同的图形，方向就只有三条：<strong>属性 → 数量 → 图形关系</strong>。刘义恒老师的宏观思维是：</p>
      <PointList>
      <li><strong>先属性，后数量</strong>，而属性规律中<strong>对称性优先级最高</strong>；</li>
      <li>背诵数量规律中的“图形特征”，看到特征<strong>直接定位</strong>考点；</li>
      <li>遇到极端情况（如六幅图分两类、图形关系明显），优先考虑<strong>“图形关系”</strong>。</li>
      </PointList>
      <Callout variant="key">
      属性三条线：<strong>对称性</strong>（图形规则）→ <strong>曲直性</strong>（有曲线）→ <strong>开闭性</strong>（生活化）。属性没规律，立刻转数量。
      </Callout>
      <p>数量规律的六大考点依次是：<strong>①面 ②线 ③点 ④笔画 ⑤元素 ⑥角</strong>。本节解决前三个：面、线、点。</p>
      <Callout variant="formula"><span className="formula">图形特征优先级：线特征 &gt; 面特征 &gt; 点特征</span></Callout>
      <p>什么是“面”？——<strong>白色的、封闭的区域</strong>。</p>
      <Callout variant="tip">⚠️ 提示：<strong>黑色不是面</strong>。全黑块、粗实心图形里面的黑色区域，一律不算面。</Callout>
      <figure className="fig"><svg viewBox="0 0 488 178" role="img" aria-label="数量规律解题思路与考点结构">
      <g transform="translate(14,14)">
      <rect x={8} y={10} width={150} height={46} rx={6} fill="#eff6ff" stroke="#2563eb" strokeWidth={2} />
      <text x={83} y={30} textAnchor="middle" fontSize={13} fill="#1f2937">每幅图图案不同</text>
      <text x={83} y={48} textAnchor="middle" fontSize={12} fill="#2563eb">（命题者作图特点）</text>
      <line x1={158} y1={33} x2={188} y2={33} stroke="#1f2937" strokeWidth={2} />
      <path d="M188 33 L182 29 L182 37 Z" fill="#1f2937" />
      <rect x={192} y={8} width={118} height={50} rx={6} fill="#fff7ed" stroke="#f59e0b" strokeWidth={2} />
      <text x={251} y={28} textAnchor="middle" fontSize={13} fill="#1f2937">属性</text>
      <text x={251} y={46} textAnchor="middle" fontSize={11} fill="#f59e0b">对称/曲直/开闭</text>
      <line x1={310} y1={33} x2={340} y2={33} stroke="#1f2937" strokeWidth={2} />
      <path d="M340 33 L334 29 L334 37 Z" fill="#1f2937" />
      <rect x={344} y={8} width={108} height={50} rx={6} fill="#ecfdf5" stroke="#10b981" strokeWidth={2} />
      <text x={398} y={28} textAnchor="middle" fontSize={13} fill="#1f2937">数量</text>
      <text x={398} y={46} textAnchor="middle" fontSize={11} fill="#10b981">面/线/点</text>
      <rect x={8} y={80} width={444} height={62} rx={6} fill="#f9fafb" stroke="#6b7280" strokeWidth={1.5} />
      <text x={20} y={100} fontSize={12} fill="#6b7280">数量六大考点：</text>
      <text x={112} y={100} fontSize={12} fill="#1f2937">①面（分割、封闭、生活化）　②线（单一、曲线、多边形）</text>
      <text x={20} y={126} fontSize={12} fill="#1f2937">③点（面特征、多端点）</text>
      <text x={180} y={126} fontSize={12} fill="#7c3aed">④笔画　⑤元素　⑥角</text>
      </g>
      </svg><figcaption>图：数量规律解题思路——图案不同先走属性，再走数量</figcaption></figure>
      <Callout variant="tip">易错提醒：属性里的<strong>对称性优先级最高</strong>，很多同学一看到“图形被分割”就冲去数面，结果丢了对称分。记住顺序：<strong>先属性，后数量</strong>。</Callout>
      </Block>
      <Block>
      <BlockTitle>2. 考点一 · 面数量：基础考法（面的数量、九宫格面的运算）</BlockTitle>
      <p>命题者作图特点（看到这些特征，直接锁定“面”）：</p>
      <PointList>
      <li><strong>① 图形被分割</strong>（外框被内部线条切成多块）；</li>
      <li><strong>② 封闭面明显</strong>（一块一块的封闭区域很扎眼）；</li>
      <li><strong>③ 生活化</strong>（图标、汉字、字母、数字）。</li>
      </PointList>
      <p>解题路径：图案不同 → 属性 → 数量 → <strong>面</strong>。基础考点只有两个：<strong>面的数量</strong> 与 <strong>面的运算</strong>。</p>
      <Callout variant="key">
      生活化图形 → 优先数面；<br />
      生活化（汉字、字母、数字）→ 优先数面（数封闭区域，不是笔画数！）；<br />
      九宫格 → 优先想“面运算”。
      </Callout>
      <Callout variant="formula"><span className="formula">九宫格运算思维：① 两数相加得第三个数（2+3=5）　② 三数之和为定值（2+3+5=10 或 每行/列/对角线和相等）</span></Callout>
      <Callout variant="tip">“面的数量”是数量规律里最基础、出场率最高的一个考点。数面时一条铁律：<strong>闭合区域要封口才算一个面</strong>，虚线、开口区域、黑色块都不算。</Callout>
      
      <Example>
      <ExampleHeader>📝 例题1 · 面数量（生活化图形）（2025 江苏）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>请从四个选项中选出最恰当的一项填入问号处，使题干图形呈现一定的规律性。</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 484 167.2" role="img" aria-label="题干五幅生活化图形及面数">
      <g transform="translate(16,15.2)">
      <text x={36} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">3</text>
      <text x={112} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">4</text>
      <text x={188} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">5</text>
      <text x={264} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">6</text>
      <text x={340} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">7</text>
      <text x={416} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">?</text>
      <rect x={6} y={24} width={60} height={106} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={82} y={24} width={60} height={106} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={158} y={24} width={60} height={106} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={234} y={24} width={60} height={106} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={310} y={24} width={60} height={106} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={386} y={24} width={60} height={106} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <rect x={25} y={70} width={22} height={52} rx={2} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={30} y={78} width={12} height={16} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={28} y={58} width={16} height={12} fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <circle cx={112} cy={86} r={30} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M112 66 L124 84 L100 84 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M96 96 L112 90 L108 106 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M128 96 L116 90 L120 106 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <rect x={170} y={62} width={36} height={60} rx={5} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={175} y={68} width={11} height={12} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={190} y={68} width={11} height={12} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={181} y={86} width={13} height={32} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={200} cy={106} r={4.5} fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <ellipse cx={264} cy={92} rx={20} ry={26} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={257} y={60} width={14} height={10} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={252} y={78} width={8} height={26} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={262} y={78} width={8} height={26} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={272} y={78} width={8} height={26} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={252} y={108} width={28} height={9} fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <circle cx={340} cy={88} r={30} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={340} cy={88} r={14} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={340} cy={66} r={7} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={321} cy={99} r={7} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={359} cy={99} r={7} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={316} cy={74} r={5} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={364} cy={74} r={5} fill="none" stroke="#1f2937" strokeWidth={2} />
      
      <text x={416} y={92} textAnchor="middle" fontSize={34} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（红字为面数：3、4、5、6、7）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 147.1" role="img" aria-label="四个选项及面数">
      <g transform="translate(10,15.1)">
      <text x={62} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">8</text>
      <text x={172} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">7</text>
      <text x={282} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">7</text>
      <text x={392} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">11</text>
      <rect x={12} y={24} width={100} height={86} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={122} y={24} width={100} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={232} y={24} width={100} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={342} y={24} width={100} height={86} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <circle cx={37} cy={86} r={15} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={86} cy={86} r={15} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M37 86 L57 60 L86 86 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={52} y={50} width={14} height={7} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={78} y={52} width={12} height={6} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <circle cx={57} cy={86} r={6} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={60} y={76} width={14} height={8} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={34} y={54} width={9} height={6} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <text x={62} y={105} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      
      <circle cx={172} cy={68} r={8} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M172 68 L150 42 A34 34 0 0 1 194 42 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M172 68 L138 80 A34 34 0 0 0 150 100 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M172 68 L206 80 A34 34 0 0 1 194 100 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M144 44 L152 50 L140 54 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <path d="M130 88 L140 90 L132 98 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <path d="M214 88 L204 90 L212 98 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <text x={172} y={105} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      
      <circle cx={272} cy={62} r={24} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={248} y1={62} x2={296} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={272} y1={38} x2={272} y2={86} stroke="#1f2937" strokeWidth={2} />
      <line x1={255} y1={45} x2={289} y2={79} stroke="#1f2937" strokeWidth={2} />
      <rect x={288} y={78} width={10} height={22} rx={3} fill="none" stroke="#1f2937" strokeWidth={2} />
      <text x={282} y={105} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      
      <circle cx={392} cy={66} r={26} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={368} y1={50} x2={416} y2={82} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={368} y1={82} x2={416} y2={50} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={366} y1={66} x2={418} y2={66} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={392} y1={40} x2={392} y2={92} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={372} y1={58} x2={412} y2={74} stroke="#1f2937" strokeWidth={1.5} />
      <text x={392} y={105} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D（灰字为各选项面数）</figcaption></figure>
      <ExampleAnswer><b>解析：</b>五幅图都是“生活化”图标，属性无规律（不对称、开闭一致），转数量、优先数面。依次为 <b>3、4、5、6、7</b>，等差数列，问号处应为 <b>8</b> 个面。逐项验证：A 自行车 <b>8</b> 面；B 辐射标志 7 面；C 放大镜 7 面；D 毛线球 11 面。<br /><span className="correct">答案：A</span><br /><span className="source">来源：讲义例题1（25江苏-75%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      
      <Example>
      <ExampleHeader>📝 例题2 · 面数量（汉字生活化）（2024 山东）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 468 143.2" role="img" aria-label="题干四个汉字与问号">
      <g transform="translate(0,15.2)">
      <text x={86} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">1</text>
      <text x={166} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">2</text>
      <text x={246} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">3</text>
      <text x={326} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">4</text>
      <text x={406} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">5</text>
      <rect x={46} y={26} width={80} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={126} y={26} width={80} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={206} y={26} width={80} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={286} y={26} width={80} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={366} y={26} width={80} height={80} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={86} y={84} textAnchor="middle" fontSize={56} fill="#1f2937" fontFamily="KaiTi,STKaiti,serif">齐</text>
      <text x={166} y={84} textAnchor="middle" fontSize={56} fill="#1f2937" fontFamily="KaiTi,STKaiti,serif">蹴</text>
      <text x={246} y={84} textAnchor="middle" fontSize={56} fill="#1f2937" fontFamily="KaiTi,STKaiti,serif">鞠</text>
      <text x={326} y={84} textAnchor="middle" fontSize={56} fill="#1f2937" fontFamily="KaiTi,STKaiti,serif">溜</text>
      <text x={406} y={84} textAnchor="middle" fontSize={56} fill="#1f2937" fontFamily="KaiTi,STKaiti,serif">?</text>
      </g>
      </svg><figcaption>图：题干图形（红字为封闭区域数）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 434 147" role="img" aria-label="四个选项汉字与封闭区域数">
      <g transform="translate(0,18)">
      <text x={77} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">1</text>
      <text x={177} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">2</text>
      <text x={277} y={16} textAnchor="middle" fontSize={12} fill="#ef4444">5 ✓</text>
      <text x={377} y={16} textAnchor="middle" fontSize={12} fill="#6b7280">4</text>
      <rect x={42} y={22} width={70} height={70} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={142} y={22} width={70} height={70} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={242} y={22} width={70} height={70} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={342} y={22} width={70} height={70} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={77} y={72} textAnchor="middle" fontSize={50} fill="#1f2937" fontFamily="KaiTi,STKaiti,serif">国</text>
      <text x={177} y={72} textAnchor="middle" fontSize={50} fill="#1f2937" fontFamily="KaiTi,STKaiti,serif">桓</text>
      <text x={277} y={72} textAnchor="middle" fontSize={50} fill="#1f2937" fontFamily="KaiTi,STKaiti,serif">稷</text>
      <text x={377} y={72} textAnchor="middle" fontSize={50} fill="#1f2937" fontFamily="KaiTi,STKaiti,serif">博</text>
      <text x={77} y={104} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={177} y={104} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={277} y={104} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={377} y={104} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>汉字属于“生活化”，优先数封闭区域：齐=1、蹴=2、鞠=3、溜=4，依次递增，问号处应填 <b>5</b> 个封闭区域的字。选项封闭区域数：国 1、桓 2、稷 5、博 4，只有 C 项“稷”为 5。<br /><span className="correct">答案：C</span><br /><span className="source">来源：讲义例题2（24山东-95%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      
      <Example>
      <ExampleHeader>📝 例题3 · 面数量（九宫格面的运算）（2024 山东）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 243.6 230" role="img" aria-label="九宫格及其面数与行和">
      <rect x={40} y={60} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={92} y={60} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={144} y={60} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={40} y={112} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={92} y={112} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={144} y={112} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={40} y={164} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={92} y={164} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={144} y={164} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <text x={40} y={54} fontSize={12} fill="#ef4444">4</text>
      <text x={92} y={54} fontSize={12} fill="#ef4444">9</text>
      <text x={144} y={54} fontSize={12} fill="#ef4444">2</text>
      <text x={40} y={106} fontSize={12} fill="#ef4444">3</text>
      <text x={92} y={106} fontSize={12} fill="#ef4444">5</text>
      <text x={144} y={106} fontSize={12} fill="#ef4444">7</text>
      <text x={40} y={158} fontSize={12} fill="#ef4444">8</text>
      <text x={92} y={158} fontSize={12} fill="#ef4444">1</text>
      <text x={196} y={88} fontSize={13} fill="#2563eb">= 15</text>
      <text x={196} y={140} fontSize={13} fill="#2563eb">= 15</text>
      <text x={196} y={192} fontSize={13} fill="#2563eb">= 15</text>
      
      <circle cx={62} cy={82} r={18} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <ellipse cx={62} cy={82} rx={16} ry={7} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <circle cx={55} cy={82} r={4} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <circle cx={69} cy={82} r={4} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      
      <ellipse cx={114} cy={82} rx={18} ry={14} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={101} y1={72} x2={101} y2={92} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={105} y1={70} x2={105} y2={94} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={109} y1={69} x2={109} y2={95} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={113} y1={68} x2={113} y2={96} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={117} y1={68} x2={117} y2={96} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={121} y1={69} x2={121} y2={95} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={125} y1={71} x2={125} y2={93} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={129} y1={74} x2={129} y2={90} stroke="#1f2937" strokeWidth={1.2} />
      
      <rect x={152} y={70} width={28} height={24} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={160} y={76} width={12} height={12} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      
      <rect x={48} y={120} width={28} height={28} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={53} y={125} width={18} height={18} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={58} y={130} width={8} height={8} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      
      <circle cx={114} cy={134} r={18} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={96} y1={134} x2={132} y2={134} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={114} y1={116} x2={114} y2={152} stroke="#1f2937" strokeWidth={1.5} />
      <circle cx={123} cy={125} r={5} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      
      <path d="M166 116 L178 122 L178 146 L166 152 L154 146 L154 122 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={166} y1={134} x2={166} y2={116} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={166} y1={134} x2={178} y2={122} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={166} y1={134} x2={178} y2={146} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={166} y1={134} x2={166} y2={152} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={166} y1={134} x2={154} y2={146} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={166} y1={134} x2={154} y2={122} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={166} y1={134} x2={178} y2={134} stroke="#1f2937" strokeWidth={1.2} />
      
      <circle cx={62} cy={186} r={18} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={44} y1={186} x2={80} y2={186} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={62} y1={168} x2={62} y2={204} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={49} y1={173} x2={75} y2={199} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={49} y1={199} x2={75} y2={173} stroke="#1f2937" strokeWidth={1.2} />
      
      <circle cx={114} cy={186} r={16} fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={104} y1={180} x2={96} y2={168} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={126} y1={180} x2={134} y2={170} stroke="#1f2937" strokeWidth={1.5} />
      
      <text x={166} y={196} textAnchor="middle" fontSize={26} fill="#1f2937">?</text>
      </svg><figcaption>图：题干九宫格（红字为每个格子的面数）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 464 139.1" role="img" aria-label="四个选项及面数">
      <g transform="translate(2,20.1)">
      <rect x={20} y={20} width={90} height={60} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={130} y={20} width={90} height={60} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={240} y={20} width={90} height={60} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={350} y={20} width={90} height={60} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={65} y={14} textAnchor="middle" fontSize={12} fill="#ef4444">6 ✓</text>
      <text x={175} y={14} textAnchor="middle" fontSize={12} fill="#6b7280">2</text>
      <text x={285} y={14} textAnchor="middle" fontSize={12} fill="#6b7280">4</text>
      <text x={395} y={14} textAnchor="middle" fontSize={12} fill="#6b7280">3</text>
      
      <rect x={45} y={28} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={45} y1={28} x2={89} y2={72} stroke="#1f2937" strokeWidth={2} />
      <line x1={89} y1={28} x2={45} y2={72} stroke="#1f2937" strokeWidth={2} />
      <line x1={45} y1={50} x2={89} y2={50} stroke="#1f2937" strokeWidth={2} />
      
      <circle cx={175} cy={50} r={22} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={155} y1={58} x2={195} y2={42} stroke="#1f2937" strokeWidth={2} />
      
      <rect x={258} y={28} width={54} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={258} y1={50} x2={312} y2={50} stroke="#1f2937" strokeWidth={2} />
      <line x1={285} y1={28} x2={285} y2={72} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M370 28 L410 42 L395 72 L345 72 L330 42 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={370} y1={28} x2={360} y2={72} stroke="#1f2937" strokeWidth={2} />
      <line x1={370} y1={28} x2={382} y2={72} stroke="#1f2937" strokeWidth={2} />
      <text x={65} y={94} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={175} y={94} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={285} y={94} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={395} y={94} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>九宫格、图形被分割 → 先数面。逐格面数：第一行 4、9、2；第二行 3、5、7；第三行 8、1、? 。发现 <b>每行三个数之和都是 15</b>（列与对角线同样成立，4+3+8=15、9+5+1=15），故 8+1+?=15，?= <b>6</b>。<br />选项面数：A 为正方形被两条对角线加一条横线分成 6 块（6 面）；B 为 2 面；C 为 4 面；D 为 3 面。<br /><span className="correct">答案：A</span><br /><span className="source">来源：讲义例题4（24山东-50%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      <Callout variant="key">
      <strong>面数量基础小结（4 类特征各不相同，但都指向“面”）：</strong>
      <PointList>
      <li><strong>生活化 → 面</strong>（例题1 加油站、自行车等图标）；</li>
      <li><strong>生活化（汉字、字母、数字）→ 面</strong>（例题2 齐蹴鞠溜）；</li>
      <li><strong>立体考查平面 → 面、点</strong>（把立体图形当平面图数面/数点）；</li>
      <li><strong>九宫格 → 面运算</strong>（例题4 每行相加为定值）。</li>
      </PointList>
      </Callout>
      </Block>
    </>
  )
}
