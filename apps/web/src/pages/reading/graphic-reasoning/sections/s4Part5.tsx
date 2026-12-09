import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 4 节 · 第 5 部分
 *
 * @returns 该分节正文。
 */
export default function S4Part5(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>8. 细化考点：平行线（永不相交的两条线）</BlockTitle>
      <p><strong>平行线：永不相交的两条线。</strong>命题者作图特点：大量使用<strong>“//”</strong>与<strong>相似三角形</strong>（相似三角形天然带平行边）。</p>
      <Callout variant="key">考点形式只有两种：<br />① <strong>组数</strong>——几“对”平行线（一对 2 条平行线算 1 组）；<br />② <strong>条数</strong>——超过 2 条的平行线一共几条。</Callout>
      <Callout variant="tip">看到图里有<strong>斜线成对出现</strong>、或有<strong>相似三角形</strong>，就要警觉：这是在“画平行线”。</Callout>
      
      <Example>
      <ExampleHeader>📝 例题15 · 平行线（组数·分组分类）（2024 浙江）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：<br />A. ①④⑤，②③⑥　B. ①②⑥，③④⑤　C. ①⑤⑥，②③④　D. ①③④，②⑤⑥</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 488 151.5" role="img" aria-label="六个图形及平行线组数">
      <g transform="translate(12,9.4)">
      <rect x={10} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={86} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={162} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={238} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={314} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={390} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={10} y={24} fontSize={12} fill="#ef4444">2</text>
      <text x={86} y={24} fontSize={12} fill="#ef4444">2</text>
      <text x={162} y={24} fontSize={12} fill="#ef4444">1</text>
      <text x={238} y={24} fontSize={12} fill="#ef4444">1</text>
      <text x={314} y={24} fontSize={12} fill="#ef4444">1</text>
      <text x={390} y={24} fontSize={12} fill="#ef4444">2</text>
      <text x={42} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">①</text>
      <text x={118} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">②</text>
      <text x={194} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">③</text>
      <text x={270} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">④</text>
      <text x={346} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">⑤</text>
      <text x={422} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">⑥</text>
      
      <path d="M10 70 L74 70 L60 96 L24 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={10} y1={70} x2={74} y2={70} stroke="#10b981" strokeWidth={2.5} />
      <line x1={24} y1={96} x2={60} y2={96} stroke="#10b981" strokeWidth={2.5} />
      <line x1={46} y1={70} x2={40} y2={96} stroke="#ef4444" strokeWidth={2.5} />
      <line x1={32} y1={70} x2={26} y2={96} stroke="#ef4444" strokeWidth={2.5} />
      
      <rect x={86} y={46} width={64} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={86} y1={46} x2={150} y2={46} stroke="#10b981" strokeWidth={2.5} />
      <line x1={86} y1={90} x2={150} y2={90} stroke="#10b981" strokeWidth={2.5} />
      <line x1={86} y1={46} x2={86} y2={90} stroke="#ef4444" strokeWidth={2.5} />
      <line x1={150} y1={46} x2={150} y2={90} stroke="#ef4444" strokeWidth={2.5} />
      <line x1={86} y1={46} x2={150} y2={90} stroke="#1f2937" strokeWidth={2} />
      <line x1={150} y1={46} x2={86} y2={90} stroke="#1f2937" strokeWidth={2} />
      
      <line x1={170} y1={46} x2={170} y2={94} stroke="#10b981" strokeWidth={2.5} />
      <line x1={218} y1={46} x2={218} y2={94} stroke="#10b981" strokeWidth={2.5} />
      <line x1={170} y1={46} x2={218} y2={94} stroke="#1f2937" strokeWidth={2} />
      <line x1={218} y1={46} x2={170} y2={94} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M246 92 L302 92 L246 50 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={246} y1={92} x2={246} y2={50} stroke="#10b981" strokeWidth={2.5} />
      <line x1={262} y1={92} x2={262} y2={62} stroke="#10b981" strokeWidth={2.5} />
      
      <path d="M322 74 L378 74 L366 94 L330 94 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={322} y1={74} x2={378} y2={74} stroke="#10b981" strokeWidth={2.5} />
      <line x1={330} y1={94} x2={366} y2={94} stroke="#10b981" strokeWidth={2.5} />
      <line x1={322} y1={74} x2={366} y2={94} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M392 48 L444 48 L434 92 L382 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={392} y1={48} x2={444} y2={48} stroke="#10b981" strokeWidth={2.5} />
      <line x1={382} y1={92} x2={434} y2={92} stroke="#10b981" strokeWidth={2.5} />
      <line x1={392} y1={48} x2={382} y2={92} stroke="#ef4444" strokeWidth={2.5} />
      <line x1={444} y1={48} x2={434} y2={92} stroke="#ef4444" strokeWidth={2.5} />
      </g>
      </svg><figcaption>图：六幅图（红字为平行线组数，同色线段表示同一组平行线）</figcaption></figure>
      <ExampleAnswer><b>解析：</b>逐幅找平行线、数组数：① 梯形上下底 1 组 + 与其腰平行的线 1 组 = <b>2 组</b>；② 矩形上下 1 组 + 左右 1 组 = <b>2 组</b>；③ 只有一对竖线平行 = <b>1 组</b>；④ 三角形的底边与内部一条与底边平行的线 = <b>1 组</b>；⑤ 只有上下底平行 = <b>1 组</b>；⑥ 有两组平行线 = <b>2 组</b>。<br />于是 <b>①②⑥ 都有 2 组平行线</b>，<b>③④⑤ 都只有 1 组平行线</b>。<br /><span className="correct">答案：B</span><br /><span className="source">来源：讲义例题16（24浙江-58%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      <Callout variant="key"><strong>线数量小结：</strong><br />① 怎么数线？<strong>看是否有明显的拐点（方向是否变化）</strong>；<br />② 命题者作图特点：<strong>直线数</strong>——多边形外框、单一直线；<strong>曲线数</strong>——都有曲线、单一曲线；<br />③ 基础考法：线的数量、线的运算（曲线与直线、框与框、横线与竖线）；<br />④ 细化考法：<strong>平行线</strong>——斜线、相似三角形；考点为<strong>组数（2条平行线）</strong>与<strong>条数（&gt;2条平行线）</strong>。</Callout>
      </Block>
      <Block>
      <BlockTitle>9. 考点三 · 点数量：交点、切点、框点、曲直交点</BlockTitle>
      <p><strong>什么是“点”？</strong>线与线相交的位置（即：<strong>交点</strong>）。</p>
      <Callout variant="tip">⚠️ 提示：<strong>“端点”不是“点”</strong>。一条线孤零零地结束，那个端点不计入点的数量。</Callout>
      <p>命题者作图特点：<strong>① 有“面”的特征　② 多端点</strong>。<strong>【笔画没规律，再考虑点】</strong>——数笔画发现没规律时，马上转去数点。</p>
      <Callout variant="formula"><span className="formula">图形特征优先级：线特征 &gt; 面特征 &gt; 点特征</span></Callout>
      <PointList>
      <li>基础考法：<strong>点的数量</strong>；</li>
      <li>细化考法：<strong>（1）切点　（2）框点　（3）曲直交点</strong>；</li>
      <li>命题者作图特点：细化考点里<strong>都有“曲线”</strong>——要么是圆形，要么是非圆形。</li>
      </PointList>
      <Callout variant="key"><strong>答题思路（背下来直接套）：</strong><br />图里是<strong>圆形</strong>（含圆弧）→ 先数<b>切点</b> → 再数<b>框点</b>；<br />图里是<strong>非圆</strong>（曲线与直线相交）→ 数<b>曲直交点</b>。</Callout>
      <Callout variant="tip">难点提示：命题者会<strong>利用“多边形外框”来考“框点”</strong>（难度大，属于刻意设置）。<br />易混淆：<strong>“框上点”一般指“内部线条与外框的交点”</strong>；“框内点”指完全落在外框内部的交点。</Callout>
      
      <Example>
      <ExampleHeader>📝 例题16 · 点数量（交点数）（2024 浙江选调）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 496 133.6" role="img" aria-label="题干六幅图及交点个数">
      <g transform="translate(10,9.6)">
      <rect x={12} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={88} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={164} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={240} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={316} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={392} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={36} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">4</text>
      <text x={112} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">5</text>
      <text x={188} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">6</text>
      <text x={264} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">4</text>
      <text x={340} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">5</text>
      <text x={416} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">?</text>
      
      <rect x={22} y={40} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={22} y1={40} x2={74} y2={92} stroke="#1f2937" strokeWidth={2} />
      <circle cx={22} cy={40} r={3.5} fill="#f59e0b" /><circle cx={74} cy={40} r={3.5} fill="#f59e0b" />
      <circle cx={74} cy={92} r={3.5} fill="#f59e0b" /><circle cx={22} cy={92} r={3.5} fill="#f59e0b" />
      
      <rect x={98} y={40} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={124} y1={40} x2={150} y2={92} stroke="#1f2937" strokeWidth={2} />
      <circle cx={98} cy={40} r={3.5} fill="#f59e0b" /><circle cx={150} cy={40} r={3.5} fill="#f59e0b" />
      <circle cx={150} cy={92} r={3.5} fill="#f59e0b" /><circle cx={98} cy={92} r={3.5} fill="#f59e0b" />
      <circle cx={124} cy={40} r={3.5} fill="#f59e0b" />
      
      <rect x={174} y={40} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={174} y1={40} x2={226} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={226} y1={40} x2={200} y2={92} stroke="#1f2937" strokeWidth={2} />
      <circle cx={174} cy={40} r={3.5} fill="#f59e0b" /><circle cx={226} cy={40} r={3.5} fill="#f59e0b" />
      <circle cx={226} cy={92} r={3.5} fill="#f59e0b" /><circle cx={174} cy={92} r={3.5} fill="#f59e0b" />
      <circle cx={200} cy={92} r={3.5} fill="#f59e0b" />
      <circle cx={209} cy={75} r={3.5} fill="#f59e0b" />
      
      <path d="M264 92 L316 92 L290 44 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={290} y1={44} x2={290} y2={92} stroke="#1f2937" strokeWidth={2} />
      <circle cx={264} cy={92} r={3.5} fill="#f59e0b" /><circle cx={316} cy={92} r={3.5} fill="#f59e0b" />
      <circle cx={290} cy={44} r={3.5} fill="#f59e0b" /><circle cx={290} cy={92} r={3.5} fill="#f59e0b" />
      
      <path d="M340 92 L392 92 L366 44 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={366} y1={44} x2={352} y2={92} stroke="#1f2937" strokeWidth={2} />
      <line x1={366} y1={44} x2={380} y2={92} stroke="#1f2937" strokeWidth={2} />
      <circle cx={340} cy={92} r={3.5} fill="#f59e0b" /><circle cx={392} cy={92} r={3.5} fill="#f59e0b" />
      <circle cx={366} cy={44} r={3.5} fill="#f59e0b" />
      <circle cx={352} cy={92} r={3.5} fill="#f59e0b" /><circle cx={380} cy={92} r={3.5} fill="#f59e0b" />
      
      <text x={428} y={76} textAnchor="middle" fontSize={26} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（橙点为交点，个数依次 4、5、6、4、5、?）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 153.8" role="img" aria-label="四个选项及交点个数">
      <g transform="translate(6,15.2)">
      <rect x={16} y={24} width={100} height={84} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={126} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={236} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={66} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">6 ✓</text>
      <text x={176} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">7</text>
      <text x={286} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">7</text>
      <text x={396} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">7</text>
      
      <path d="M40 96 L104 96 L72 44 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={72} y1={44} x2={54} y2={96} stroke="#1f2937" strokeWidth={2} />
      <line x1={72} y1={44} x2={72} y2={96} stroke="#1f2937" strokeWidth={2} />
      <line x1={72} y1={44} x2={90} y2={96} stroke="#1f2937" strokeWidth={2} />
      <circle cx={40} cy={96} r={3} fill="#f59e0b" /><circle cx={104} cy={96} r={3} fill="#f59e0b" /><circle cx={72} cy={44} r={3} fill="#f59e0b" />
      <circle cx={54} cy={96} r={3} fill="#f59e0b" /><circle cx={72} cy={96} r={3} fill="#f59e0b" /><circle cx={90} cy={96} r={3} fill="#f59e0b" />
      
      <rect x={140} y={44} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={166} y1={44} x2={192} y2={96} stroke="#1f2937" strokeWidth={2} />
      <line x1={192} y1={44} x2={166} y2={96} stroke="#1f2937" strokeWidth={2} />
      <circle cx={140} cy={44} r={3} fill="#f59e0b" /><circle cx={192} cy={44} r={3} fill="#f59e0b" />
      <circle cx={192} cy={96} r={3} fill="#f59e0b" /><circle cx={140} cy={96} r={3} fill="#f59e0b" />
      <circle cx={166} cy={44} r={3} fill="#f59e0b" /><circle cx={166} cy={96} r={3} fill="#f59e0b" />
      <circle cx={179} cy={70} r={3} fill="#f59e0b" />
      
      <rect x={250} y={44} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={276} y1={44} x2={302} y2={96} stroke="#1f2937" strokeWidth={2} />
      <line x1={250} y1={70} x2={302} y2={44} stroke="#1f2937" strokeWidth={2} />
      <circle cx={250} cy={44} r={3} fill="#f59e0b" /><circle cx={302} cy={44} r={3} fill="#f59e0b" />
      <circle cx={302} cy={96} r={3} fill="#f59e0b" /><circle cx={250} cy={96} r={3} fill="#f59e0b" />
      <circle cx={276} cy={44} r={3} fill="#f59e0b" /><circle cx={250} cy={70} r={3} fill="#f59e0b" />
      <circle cx={269} cy={63} r={3} fill="#f59e0b" />
      
      <rect x={360} y={44} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={360} y1={44} x2={386} y2={96} stroke="#1f2937" strokeWidth={2} />
      <line x1={360} y1={70} x2={412} y2={44} stroke="#1f2937" strokeWidth={2} />
      <circle cx={360} cy={44} r={3} fill="#f59e0b" /><circle cx={412} cy={44} r={3} fill="#f59e0b" />
      <circle cx={412} cy={96} r={3} fill="#f59e0b" /><circle cx={360} cy={96} r={3} fill="#f59e0b" />
      <circle cx={386} cy={96} r={3} fill="#f59e0b" /><circle cx={360} cy={70} r={3} fill="#f59e0b" />
      <circle cx={370} cy={65} r={3} fill="#f59e0b" />
      <text x={66.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>图形线条交叉明显、又多端点，想到“点”。题干分两组：前三幅 <b>4、5、6</b>，后三幅 <b>4、5、?</b>，同一规律，? = <b>6</b>。<br />数交点（线与线相交的位置）：A 中三角形三顶点 + 底边两端与竖线、横线的交点，共 <b>6</b> 个；B、C、D 均为 7 个。<br /><span className="correct">答案：A</span><br /><span className="source">来源：讲义例题17（24浙江选调-71%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      
      <Example>
      <ExampleHeader>📝 例题17 · 切点（分组分类）（2024 广东事业）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>把下列图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是。<br />A. ①③④，②⑤⑥　B. ①②⑤，③④⑥　C. ①②④，③⑤⑥　D. ①⑤⑥，②③④</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 488 151.5" role="img" aria-label="六个图形及切点个数">
      <g transform="translate(12,9.4)">
      <rect x={10} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={86} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={162} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={238} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={314} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={390} y={34} width={64} height={64} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={10} y={24} fontSize={12} fill="#ef4444">1</text>
      <text x={86} y={24} fontSize={12} fill="#ef4444">1</text>
      <text x={162} y={24} fontSize={12} fill="#ef4444">2</text>
      <text x={238} y={24} fontSize={12} fill="#ef4444">1</text>
      <text x={314} y={24} fontSize={12} fill="#ef4444">2</text>
      <text x={390} y={24} fontSize={12} fill="#ef4444">2</text>
      <text x={42} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">①</text>
      <text x={118} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">②</text>
      <text x={194} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">③</text>
      <text x={270} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">④</text>
      <text x={346} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">⑤</text>
      <text x={422} y={118} textAnchor="middle" fontSize={12} fill="#1f2937">⑥</text>
      
      <rect x={14} y={44} width={60} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={44} cy={60} r={16} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={44} cy={44} r={3.5} fill="#f59e0b" />
      
      <rect x={90} y={44} width={60} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={134} cy={66} r={16} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={150} cy={66} r={3.5} fill="#f59e0b" />
      
      <rect x={166} y={44} width={60} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={196} cy={69} r={25} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={196} cy={44} r={3.5} fill="#f59e0b" />
      <circle cx={196} cy={94} r={3.5} fill="#f59e0b" />
      
      <rect x={242} y={44} width={60} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={272} cy={78} r={16} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={272} cy={94} r={3.5} fill="#f59e0b" />
      
      <rect x={318} y={44} width={60} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={318} y1={74} x2={334} y2={74} stroke="#1f2937" strokeWidth={2} />
      <line x1={370} y1={74} x2={378} y2={74} stroke="#1f2937" strokeWidth={2} />
      <circle cx={352} cy={59} r={15} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={352} cy={44} r={3.5} fill="#f59e0b" />
      <circle cx={352} cy={74} r={3.5} fill="#f59e0b" />
      
      <rect x={394} y={46} width={60} height={46} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M396 90 L404 84 L396 78" fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={424} cy={69} r={23} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={424} cy={46} r={3.5} fill="#f59e0b" />
      <circle cx={424} cy={92} r={3.5} fill="#f59e0b" />
      </g>
      </svg><figcaption>图：六幅图均为“外框 + 圆/弧”（红字为切点个数，橙点为切点）</figcaption></figure>
      <ExampleAnswer><b>解析：</b>六幅图都有“曲线”，且外框内都放了一个圆（或弧）——符合“圆形 → 切点”的答题思路。逐幅数切点（圆与外框刚刚接触、只交于一点的位置）：<br />① 1 个、② 1 个、③ 2 个、④ 1 个、⑤ 2 个、⑥ 2 个。<br />于是 <b>①②④ 各有 1 个切点</b>，<b>③⑤⑥ 各有 2 个切点</b>，两类都成立。<br /><span className="correct">答案：C</span><br /><span className="source">来源：讲义例题18（24广东事业-96%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      
      <Example>
      <ExampleHeader>📝 例题18 · 曲直交点（2025 浙江）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 466.5 134" role="img" aria-label="题干五幅图及曲直交点个数">
      <g transform="translate(10,10)">
      <rect x={12} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={88} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={164} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={240} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={316} y={30} width={72} height={72} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <text x={36} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">2</text>
      <text x={112} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">2</text>
      <text x={188} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">2</text>
      <text x={264} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">2</text>
      <text x={340} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">2</text>
      <text x={416} y={24} textAnchor="middle" fontSize={12} fill="#ef4444">?</text>
      
      <line x1={26} y1={44} x2={26} y2={94} stroke="#1f2937" strokeWidth={2} />
      <path d="M26 44 A28 28 0 0 1 54 74" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M54 74 L70 44" fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={26} cy={44} r={3.5} fill="#f59e0b" />
      <circle cx={54} cy={74} r={3.5} fill="#f59e0b" />
      
      <ellipse cx={124} cy={60} rx={28} ry={14} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M112 88 L136 88 L124 70 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={120} cy={73} r={3.5} fill="#f59e0b" />
      <circle cx={128} cy={73} r={3.5} fill="#f59e0b" />
      
      <circle cx={200} cy={66} r={26} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={168} y1={86} x2={236} y2={46} stroke="#1f2937" strokeWidth={2} />
      <circle cx={174} cy={82} r={3.5} fill="#f59e0b" />
      <circle cx={217} cy={57} r={3.5} fill="#f59e0b" />
      
      <rect x={252} y={42} width={50} height={50} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M268 42 A34 34 0 0 1 302 76" fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={268} cy={42} r={3.5} fill="#f59e0b" />
      <circle cx={302} cy={76} r={3.5} fill="#f59e0b" />
      
      <path d="M328 92 L384 92 L356 44 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={356} cy={80} r={16} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={345} cy={92} r={3.5} fill="#f59e0b" />
      <circle cx={367} cy={92} r={3.5} fill="#f59e0b" />
      
      <text x={428} y={76} textAnchor="middle" fontSize={26} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（橙点为曲直交点，每幅图都是 2 个）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 474 153.8" role="img" aria-label="四个选项及曲直交点个数">
      <g transform="translate(6,15.2)">
      <rect x={16} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={126} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={236} y={24} width={100} height={84} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={346} y={24} width={100} height={84} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <text x={66} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">3</text>
      <text x={176} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">8</text>
      <text x={286} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">3</text>
      <text x={396} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">2 ✓</text>
      
      <rect x={30} y={36} width={72} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={60} cy={70} r={30} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={30} cy={70} r={3} fill="#f59e0b" />
      <circle cx={45} cy={96} r={3} fill="#f59e0b" />
      <circle cx={75} cy={96} r={3} fill="#f59e0b" />
      
      <rect x={140} y={36} width={72} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={176} cy={66} r={28} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={140} y1={48} x2={212} y2={48} stroke="#1f2937" strokeWidth={2} />
      <line x1={140} y1={60} x2={212} y2={60} stroke="#1f2937" strokeWidth={2} />
      <line x1={140} y1={72} x2={212} y2={72} stroke="#1f2937" strokeWidth={2} />
      <line x1={140} y1={84} x2={212} y2={84} stroke="#1f2937" strokeWidth={2} />
      <circle cx={155} cy={48} r={3} fill="#f59e0b" /><circle cx={197} cy={48} r={3} fill="#f59e0b" />
      <circle cx={148} cy={60} r={3} fill="#f59e0b" /><circle cx={204} cy={60} r={3} fill="#f59e0b" />
      <circle cx={148} cy={72} r={3} fill="#f59e0b" /><circle cx={204} cy={72} r={3} fill="#f59e0b" />
      <circle cx={155} cy={84} r={3} fill="#f59e0b" /><circle cx={197} cy={84} r={3} fill="#f59e0b" />
      
      <rect x={250} y={36} width={72} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={286} cy={64} r={28} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={250} y1={80} x2={322} y2={80} stroke="#1f2937" strokeWidth={2} />
      <circle cx={286} cy={36} r={3} fill="#f59e0b" />
      <circle cx={263} cy={80} r={3} fill="#f59e0b" />
      <circle cx={309} cy={80} r={3} fill="#f59e0b" />
      
      <rect x={360} y={36} width={72} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={396} cy={66} r={24} fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={360} y1={66} x2={432} y2={66} stroke="#1f2937" strokeWidth={2} />
      <circle cx={372} cy={66} r={3} fill="#f59e0b" />
      <circle cx={420} cy={66} r={3} fill="#f59e0b" />
      <text x={66.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={176.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={286.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={396.0} y={114.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>每幅图里都有“曲线”，而且<strong>不是圆、而是曲线与直线相交</strong> → 按答题思路走“非圆 → 数曲直交点”。题干五幅图的曲直交点数都是 <b>2</b>（恒定规律），故问号处也应有 <b>2</b> 个曲直交点。<br />逐项数：A 有 3 个，B 有 8 个，C 有 3 个，D 恰有 <b>2</b> 个（曲线两端分别与直线相交）。<br /><span className="correct">答案：D</span><br /><span className="source">来源：讲义例题19（25浙江-66%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      <Callout variant="tip">
      <strong>点数量 · 小结：</strong>点数量 = 交点数 + 曲直交点 + 切点 + 框内点。<br />
      命题者作图特点：<strong>面特征、多端点</strong>（<strong>笔画没规律，再考虑点</strong>）。<br />
      答题思路：<strong>圆形 → 切点 → 框点；非圆 → 曲直交点。</strong>难点是“利用多边形外框考查框点”；<strong>框上点一般指内部线条与外框的交点</strong>。
      </Callout>
      <Callout variant="key">
      <strong>第四节 · 数量规律（面、线、点）理论速记：</strong>
      <PointList>
      <li><strong>命题者作图特点：</strong>每幅图图案不一样；<strong>考点：①面 ②线 ③点 ④笔画 ⑤元素 ⑥角</strong>；</li>
      <li><strong>面：</strong>概念=白色封闭区域；特征=分割、封闭、生活化；基础=面的数量与九宫格面的运算；细化=所有面（形状·三角形高频：单数/递增/运算）、大小面（形状、属性、面积）、相同面；口诀=<strong>所有、大小、相同 ＋ 形状、属性、面积</strong>；</li>
      <li><strong>面积：</strong>特征=黑块被分割、背景有网格；考点=占比（1/2、1/3、1/4 等）与黑白面积比大小；</li>
      <li><strong>线：</strong>数线看拐点；特征=直线（多边形外框、单一直线）、曲线（都有曲线、单一曲线）；基础=线的数量与运算（曲线/直线、横线/竖线、外框/外框）；细化=平行线（斜线、相似三角形；组数、条数）；</li>
      <li><strong>点：</strong>概念=线与线相交的位置（端点不是点）；特征=面特征、多端点；基础=点的数量；细化=切点、框点、曲直交点；思路=圆形→切点→框点，非圆→曲直交点。</li>
      </PointList>
      </Callout>
      </Block>
      <Block>
        <BlockTitle>10. 拓展：线数量细化——折线"贪食蛇"与蜂窝模型</BlockTitle>
        <p>宫格折线（"贪食蛇"）与蜂窝类大区域图形底层逻辑一致，按<b>有无小球</b>分两支排查：</p>
        <DataTable>
          <thead>
            <tr><th>模型分支</th><th>优先排查维度</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="模型分支"><b>无小球（常规）</b></td><td data-label="优先排查维度">看<b>首尾线</b>的方向、平行/垂直、两线间夹的线条数；或数直角、平行线对数</td></tr>
            <tr><td data-label="模型分支"><b>有小球（升级）</b></td><td data-label="优先排查维度">内部相同则内外分开；分 2 堆/3 堆时数每堆个数，或数<b>线条穿过的小球/方块个数</b></td></tr>
          </tbody>
        </DataTable>
        <Callout variant="key">口诀：<b>无小球数线（首尾、平行、直角），有小球数堆（每堆个数、穿过个数）</b>。</Callout>
        <Example>
          <ExampleHeader>📝 例题9 · 方格网中的"贪食蛇"（24广东-57%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列选项中最符合所给图形规律的是。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 446 128" role="img" aria-label="五幅方格网，内部折线逐幅增长">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={36} y={20} width={68} height={68} /><rect x={116} y={20} width={68} height={68} /><rect x={196} y={20} width={68} height={68} /><rect x={276} y={20} width={68} height={68} /><rect x={356} y={20} width={68} height={68} />
              </g>
              <g stroke="#6b7280" fill="none" strokeWidth={0.8}>
                <line x1={49} y1={20} x2={49} y2={88} /><line x1={62} y1={20} x2={62} y2={88} /><line x1={75} y1={20} x2={75} y2={88} /><line x1={88} y1={20} x2={88} y2={88} />
                <line x1={36} y1={33} x2={104} y2={33} /><line x1={36} y1={46} x2={104} y2={46} /><line x1={36} y1={59} x2={104} y2={59} /><line x1={36} y1={72} x2={104} y2={72} />
                <line x1={129} y1={20} x2={129} y2={88} /><line x1={142} y1={20} x2={142} y2={88} /><line x1={155} y1={20} x2={155} y2={88} /><line x1={168} y1={20} x2={168} y2={88} />
                <line x1={116} y1={33} x2={184} y2={33} /><line x1={116} y1={46} x2={184} y2={46} /><line x1={116} y1={59} x2={184} y2={59} /><line x1={116} y1={72} x2={184} y2={72} />
                <line x1={209} y1={20} x2={209} y2={88} /><line x1={222} y1={20} x2={222} y2={88} /><line x1={235} y1={20} x2={235} y2={88} /><line x1={248} y1={20} x2={248} y2={88} />
                <line x1={196} y1={33} x2={264} y2={33} /><line x1={196} y1={46} x2={264} y2={46} /><line x1={196} y1={59} x2={264} y2={59} /><line x1={196} y1={72} x2={264} y2={72} />
                <line x1={289} y1={20} x2={289} y2={88} /><line x1={302} y1={20} x2={302} y2={88} /><line x1={315} y1={20} x2={315} y2={88} /><line x1={328} y1={20} x2={328} y2={88} />
                <line x1={276} y1={33} x2={344} y2={33} /><line x1={276} y1={46} x2={344} y2={46} /><line x1={276} y1={59} x2={344} y2={59} /><line x1={276} y1={72} x2={344} y2={72} />
                <line x1={369} y1={20} x2={369} y2={88} /><line x1={382} y1={20} x2={382} y2={88} /><line x1={395} y1={20} x2={395} y2={88} /><line x1={408} y1={20} x2={408} y2={88} />
                <line x1={356} y1={33} x2={424} y2={33} /><line x1={356} y1={46} x2={424} y2={46} /><line x1={356} y1={59} x2={424} y2={59} /><line x1={356} y1={72} x2={424} y2={72} />
              </g>
              <g stroke="#2563eb" fill="none" strokeWidth={1.8}>
                <polyline points="42,27 55,72 68,27" />
                <polyline points="122,27 148,27 174,72" />
                <polyline points="202,27 228,27 254,72 254,85" />
                <polyline points="282,85 282,60 308,85 334,60 334,85" />
                <polyline points="362,27 388,27 388,46 414,46 414,72 388,72" />
              </g>
              <g fontSize={10.5} fill="#6b7280" textAnchor="middle">
                <text x={70} y={102} fill="#6b7280">穿过 1 方块</text><text x={150} y={102} fill="#6b7280">2</text><text x={230} y={102} fill="#6b7280">3</text><text x={310} y={102} fill="#6b7280">4</text><text x={390} y={102} fill="#6b7280">5</text>
              </g>
            </g>
      </svg><figcaption>图：题干 5 幅（5×5 方格网 + 一条"贪食蛇"折线，长度逐幅 +1 段）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 406 130" role="img" aria-label="四个选项的方格网与折线">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={76} y={20} width={68} height={68} /><rect x={156} y={20} width={68} height={68} /><rect x={236} y={20} width={68} height={68} /><rect x={316} y={20} width={68} height={68} />
              </g>
              <g stroke="#6b7280" fill="none" strokeWidth={0.8}>
                <line x1={89} y1={20} x2={89} y2={88} /><line x1={102} y1={20} x2={102} y2={88} /><line x1={115} y1={20} x2={115} y2={88} /><line x1={128} y1={20} x2={128} y2={88} />
                <line x1={76} y1={33} x2={144} y2={33} /><line x1={76} y1={46} x2={144} y2={46} /><line x1={76} y1={59} x2={144} y2={59} /><line x1={76} y1={72} x2={144} y2={72} />
                <line x1={169} y1={20} x2={169} y2={88} /><line x1={182} y1={20} x2={182} y2={88} /><line x1={195} y1={20} x2={195} y2={88} /><line x1={208} y1={20} x2={208} y2={88} />
                <line x1={156} y1={33} x2={224} y2={33} /><line x1={156} y1={46} x2={224} y2={46} /><line x1={156} y1={59} x2={224} y2={59} /><line x1={156} y1={72} x2={224} y2={72} />
                <line x1={249} y1={20} x2={249} y2={88} /><line x1={262} y1={20} x2={262} y2={88} /><line x1={275} y1={20} x2={275} y2={88} /><line x1={288} y1={20} x2={288} y2={88} />
                <line x1={236} y1={33} x2={304} y2={33} /><line x1={236} y1={46} x2={304} y2={46} /><line x1={236} y1={59} x2={304} y2={59} /><line x1={236} y1={72} x2={304} y2={72} />
                <line x1={329} y1={20} x2={329} y2={88} /><line x1={342} y1={20} x2={342} y2={88} /><line x1={355} y1={20} x2={355} y2={88} /><line x1={368} y1={20} x2={368} y2={88} />
                <line x1={316} y1={33} x2={384} y2={33} /><line x1={316} y1={46} x2={384} y2={46} /><line x1={316} y1={59} x2={384} y2={59} /><line x1={316} y1={72} x2={384} y2={72} />
              </g>
              <g stroke="#2563eb" fill="none" strokeWidth={1.8}>
                <polyline points="82,27 108,27 108,46 134,46 134,72" />
                <polyline points="162,72 188,72 188,46 214,46 214,27" />
                <polyline points="242,27 268,27 268,72 294,72" />
                <polyline points="322,72 348,72 348,46 374,46 374,27" />
              </g>
              <g fontSize={12} fill="#1f2937" textAnchor="middle">
                <text x={110} y={103} fill="#1f2937">A</text><text x={190} y={103} fill="#1f2937">B</text><text x={270} y={103} fill="#1f2937">C</text><text x={350} y={103} fill="#1f2937">D</text>
              </g>
            </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>每幅都是 5×5 方格网 + 一条折线（"贪食蛇"）：折线<b>每幅多一段（拐点 +1）</b>，且<b>穿过的方格数逐幅 +1</b>；同时首尾方向按规律变化。据此，第 6 幅应比第 5 幅再多一段，与 C 一致。<br /><span className="correct">答案：C</span><br /><span style={{ color: '#6b7280' }}>（原图折线走向密，此处按"每幅 +1 段、穿过方块数 +1"复刻示意。）</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
