import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 3 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S3Part3(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>8. 图形间关系·进阶：从"相接"往下钻</BlockTitle>
      <p>把上面的基础关系再往下细分，就是图形间关系的<b>进阶考法</b>：</p>
      <Callout variant="key">
      <b>简单：2~4 个图案</b>
      <PointList>
      <li><b>相离 / 包含</b>——直接看位置；</li>
      <li><b>相交于【点】</b>——区分切点/交点，以及连接处的曲直性；</li>
      <li><b>相交于【线】</b>——数量、长/短、整体/局部、曲线/直线、线的位置；</li>
      <li><b>相交于【面】</b>——形状（自身、外框）、属性（对称、曲直）、面积（1/2）。</li>
      </PointList>
      <b>复杂：共同图案 + 复杂图案</b> → 考虑<b>两者之间的位置关系</b>（局部出头、全部里面、=1/2 相交面、&gt;1/2 相交面）。
      </Callout>
      <p><b>黑白块专题</b>（与前面"对称性·拔高"配套记）：</p>
      <PointList>
      <li><b>加密</b>：把黑块分散成"随意的分布"；<b>解密</b>看作图复杂度——</li>
      <li>作图<b>简单（个数较少）</b> → 刻意排的"<b>对角、边边、隔 n 个</b>"；</li>
      <li>作图<b>复杂（个数较多）</b> → 考虑跟"<b>外框</b>"的关系（如相交 2 条边、相交 1 条边）；</li>
      <li><b>1 黑 + 多白</b>：① <b>黑面</b>与<b>外框</b>的关系（相交于几条线）；② <b>白面</b>与白面之间的位置关系；③ <b>黑面与白面</b>——有几个白面跟黑面连在一起、相交于几条线。</li>
      </PointList>
      
      <Example>
        <ExampleHeader>📝 例题11 · 相交于面·相交面的形状（2025 浙江）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 451 320.7" role="img" aria-label="六个图形，每幅由两个多边形相交，橙色为相交面，①②④的相交面是四边形，③⑤⑥是五边形">
      <g transform="translate(0,3.7)">
            <g transform="translate(20.0,18.0)">
            <path d="M10.0,30.0 L112.0,16.0 L70.0,112.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M10.0,41.0 L56.0,37.0 L88.0,64.0 L55.0,102.0 L14.0,89.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M59.2,97.2 L17.6,40.3 L56.0,37.0 L88.0,64.0 Z" fill="#f59e0b" fillOpacity="0.55" stroke="#f59e0b" strokeWidth={2} />
            <text x={65.0} y={12.3} fontSize={12} fill="#6b7280" textAnchor="middle">①</text>
            <text x={65} y={124} fontSize={12} fill="#f59e0b" textAnchor="middle">相交面：4 边形</text>
            </g>
            <g transform="translate(166.0,18.0)">
            <path d="M8.0,20.0 L60.0,20.0 L60.0,54.0 L112.0,54.0 L112.0,104.0 L8.0,104.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M68.0,17.0 L104.0,53.0 L62.0,92.0 L23.0,66.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M60.0,25.7 L60.0,54.0 L102.9,54.0 L62.0,92.0 L23.0,66.0 Z" fill="#f59e0b" fillOpacity="0.55" stroke="#f59e0b" strokeWidth={2} />
            <text x={65.0} y={12.3} fontSize={12} fill="#6b7280" textAnchor="middle">②</text>
            <text x={65} y={124} fontSize={12} fill="#f59e0b" textAnchor="middle">相交面：5 边形</text>
            </g>
            <g transform="translate(312.0,18.0)">
            <path d="M30.0,8.0 L100.0,34.0 L84.0,104.0 L20.0,110.0 L4.0,52.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M49.0,14.0 L86.0,4.0 L117.0,41.0 L83.0,75.0 L47.0,53.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M48.9,15.0 L100.0,34.0 L92.9,65.1 L83.0,75.0 L47.0,53.0 Z" fill="#f59e0b" fillOpacity="0.55" stroke="#f59e0b" strokeWidth={2} />
            <text x={65.0} y={12.3} fontSize={12} fill="#6b7280" textAnchor="middle">③</text>
            <text x={65} y={124} fontSize={12} fill="#f59e0b" textAnchor="middle">相交面：5 边形</text>
            </g>
            <g transform="translate(20.0,168.0)">
            <path d="M8.0,24.0 L108.0,24.0 L108.0,104.0 L8.0,104.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M109.0,8.0 L99.0,123.0 L22.0,22.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M23.5,24.0 L107.6,24.0 L100.7,104.0 L84.5,104.0 Z" fill="#f59e0b" fillOpacity="0.55" stroke="#f59e0b" strokeWidth={2} />
            <text x={65.0} y={12.3} fontSize={12} fill="#6b7280" textAnchor="middle">④</text>
            <text x={65} y={124} fontSize={12} fill="#f59e0b" textAnchor="middle">相交面：4 边形</text>
            </g>
            <g transform="translate(166.0,168.0)">
            <path d="M26.0,10.0 L66.0,10.0 L66.0,30.0 L100.0,30.0 L100.0,110.0 L26.0,110.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M1.0,38.0 L46.0,30.0 L76.0,66.0 L43.0,100.0 L6.0,87.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M26.0,94.0 L26.0,33.6 L46.0,30.0 L76.0,66.0 L43.0,100.0 Z" fill="#f59e0b" fillOpacity="0.55" stroke="#f59e0b" strokeWidth={2} />
            <text x={65.0} y={12.3} fontSize={12} fill="#6b7280" textAnchor="middle">⑤</text>
            <text x={65} y={124} fontSize={12} fill="#f59e0b" textAnchor="middle">相交面：5 边形</text>
            </g>
            <g transform="translate(312.0,168.0)">
            <path d="M16.0,96.0 L44.0,14.0 L112.0,72.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M45.0,0.0 L99.0,44.0 L67.0,82.0 L20.0,63.0 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
            <path d="M26.4,65.6 L44.0,14.0 L90.7,53.8 L67.0,82.0 Z" fill="#f59e0b" fillOpacity="0.55" stroke="#f59e0b" strokeWidth={2} />
            <text x={65.0} y={12.3} fontSize={12} fill="#6b7280" textAnchor="middle">⑥</text>
            <text x={65} y={124} fontSize={12} fill="#f59e0b" textAnchor="middle">相交面：4 边形</text>
            </g>
          </g>
      </svg><figcaption>图：题干六个图形（橙色区域为两个图形的相交面）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 327.0 132" role="img" aria-label="选项分组文字">
      <g transform="translate(0,13)">
            <text x={230} y={24} fontSize={15} fill="#1f2937" textAnchor="middle">A．①②③，④⑤⑥</text>
            <text x={230} y={46} fontSize={15} fill="#1f2937" textAnchor="middle">B．①②⑥，③④⑤</text>
            <text x={230} y={68} fontSize={15} fill="#10b981" textAnchor="middle">C．①④⑥，②③⑤　✓</text>
            <text x={230} y={94} fontSize={15} fill="#1f2937" textAnchor="middle">D．①⑤⑥，②③④</text>
          </g>
      </svg><figcaption>选项 A / B / C / D（分组分类题选项为文字）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>每幅图都是两个多边形相交，属于"图形间关系——相交于面"。此时优先看<b>相交面的形状</b>：<br />①、④、⑥ 的相交面是<b>四边形</b>（4 条边）；②、③、⑤ 的相交面是<b>五边形</b>（5 条边）。<br />即 <b>①④⑥ 相交面为四边形，②③⑤ 相交面为五边形</b>。<br /><span className="correct">答案：C</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      </Block>
      <Block>
        <BlockTitle>9. 拓展：生活化图形定位法（弱特征四问）</BlockTitle>
        <p>题干出现信封、杯子、动物、字母、货币符号等<b>生活化图案</b>时，不要把它当成实物发散联想，直接当作"线和面"处理。生活化属于<b>弱特征</b>（若同时存在强曲线/对称特征，先让位给强特征），常规按固定顺序排查：</p>
        <Callout variant="key">口诀：<b>生活化四问 = 开闭性 → 面数量 → 部分数 → 笔画数</b>（再看对称、曲直）。<br />常见真题规律：22 广东符号考封闭面 1/0 交替，24 联考日用品考开闭性，25 联考考数量类。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 464 146" role="img" aria-label="生活化特征四种思路示意">
      <g transform="translate(4,0)">
            <rect x={45} y={50} width={70} height={48} rx={3} fill="#fff" stroke="#1f2937" strokeWidth={1.5} />
            <path d="M45 52 L80 78 L115 52" stroke="#1f2937" strokeWidth={1.5} fill="none" />
            <text x={60} y={122} fontSize={10.5} textAnchor="middle" fill="#2563eb">开闭性（全封闭）</text>
            <circle cx={185} cy={74} r={26} fill="#fff" stroke="#1f2937" strokeWidth={1.5} />
            <path d="M170 60 Q185 74 200 60" stroke="#1f2937" strokeWidth={1.3} fill="none" />
            <text x={172} y={122} fontSize={10.5} textAnchor="middle" fill="#f59e0b">面数量</text>
            <path d="M270 50 Q290 34 310 50 L300 68 Q290 76 280 68 Z" fill="#fff" stroke="#1f2937" strokeWidth={1.5} />
            <line x1={290} y1={74} x2={290} y2={98} stroke="#6b7280" strokeWidth={1.2} />
            <text x={284} y={122} fontSize={10.5} textAnchor="middle" fill="#10b981">部分数</text>
            <circle cx={385} cy={70} r={26} fill="#fff" stroke="#1f2937" strokeWidth={1.5} />
            <circle cx={377} cy={64} r={2.6} fill="#1f2937" /><circle cx={393} cy={64} r={2.6} fill="#1f2937" />
            <path d="M376 80 Q385 88 394 80" stroke="#1f2937" strokeWidth={1.4} fill="none" />
            <text x={396} y={122} fontSize={10.5} textAnchor="middle" fill="#7c3aed">笔画数（一笔画）</text>
          </g>
      </svg>
          <figcaption>图：生活化图案的四条优先思路</figcaption>
        </figure>
        <Example>
          <ExampleHeader>📝 例题3 · 符号类生活化图形（22 广东，78%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列选项中最符合所给图形规律的是。（题干依次为：ʁ、ψ、ö、ħ、？）</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 426.0 122" role="img" aria-label="例题题干五个符号">
              <text x={86} y={62} fontSize={30} fill="#1f2937" textAnchor="middle">ʁ</text>
              <text x={158} y={62} fontSize={30} fill="#1f2937" textAnchor="middle">ψ</text>
              <text x={230} y={62} fontSize={30} fill="#1f2937" textAnchor="middle">ö</text>
              <text x={302} y={62} fontSize={30} fill="#1f2937" textAnchor="middle">ħ</text>
              <rect x={344} y={30} width={60} height={46} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <text x={374} y={62} fontSize={26} fill="#6b7280" textAnchor="middle">?</text>
              <text x={86} y={98} fontSize={11.5} fill="#6b7280" textAnchor="middle">1 个封闭区</text>
              <text x={158} y={98} fontSize={11.5} fill="#6b7280" textAnchor="middle">0 个</text>
              <text x={230} y={98} fontSize={11.5} fill="#6b7280" textAnchor="middle">1 个</text>
              <text x={302} y={98} fontSize={11.5} fill="#6b7280" textAnchor="middle">0 个</text>
              <text x={374} y={98} fontSize={11.5} fill="#ef4444" textAnchor="middle">应 1 个</text>
            </svg><figcaption>图：题干图形（符号，封闭区域数 1、0、1、0、？）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 464 120" role="img" aria-label="例题四个选项">
      <g transform="translate(2,0)">
              <rect x={20} y={22} width={90} height={50} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <text x={65} y={58} fontSize={28} fill="#1f2937" textAnchor="middle">#</text>
              <rect x={130} y={22} width={90} height={50} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <text x={175} y={58} fontSize={28} fill="#1f2937" textAnchor="middle">€</text>
              <rect x={240} y={22} width={90} height={50} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <text x={285} y={58} fontSize={28} fill="#1f2937" textAnchor="middle">ℏ</text>
              <rect x={350} y={22} width={90} height={50} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <text x={395} y={58} fontSize={28} fill="#1f2937" textAnchor="middle">Ā</text>
              <text x={65} y={95} fontSize={12.5} fill="#6b7280" textAnchor="middle">A</text>
              <text x={175} y={95} fontSize={12.5} fill="#6b7280" textAnchor="middle">B</text>
              <text x={285} y={95} fontSize={12.5} fill="#6b7280" textAnchor="middle">C</text>
              <text x={395} y={95} fontSize={12.5} fill="#6b7280" textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>字母/符号属于典型的"生活化图形"，按固定顺序先看<b>开闭性 → 封闭区域数</b>。题干的封闭区域依次是 <b>1、0、1、0</b> 交替，问号处应为 <b>1 个封闭区域</b>。<br />A（#）、B（€）、C（ℏ）都没有封闭区域；<b>D（Ā）中间的 A 自带 1 个封闭区域</b>。<br /><span className="correct">答案：D</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>10. 拓展：轴对称反向问法（补线成轴对称）</BlockTitle>
        <p>部分新题给出非对称图形，要求<b>任选两点连一条直线</b>使其变为轴对称，并问"有几个能成功"。</p>
        <Callout variant="key">口诀：<b>先找"缺口"，再定中轴</b>——补上的直线要么本身就是对称轴（平分两侧轮廓），要么补齐缺口使整体关于完整一侧的中轴线对称。</Callout>
        <Example>
          <ExampleHeader>📝 例题1 · 添一条线后能成轴对称的有几个（22 联考事业 · 原题选项漏印数字，见补充1勘误一）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>以下 4 个图形中，在图中选择两个点并用直线连接后，能成为轴对称图形的有几个？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 452 147" role="img" aria-label="例题题干四个图形">
              <polygon points="30,25 100,25 100,62 62,95 44,78 30,95" fill="none" stroke="#1f2937" strokeWidth={1.8} />
              <line x1={30} y1={62} x2={74} y2={25} stroke="#2563eb" strokeWidth={1.5} />
              <line x1={48} y1={88} x2={100} y2={52} stroke="#2563eb" strokeWidth={1.5} />
              <rect x={140} y={25} width={70} height={70} fill="none" stroke="#1f2937" strokeWidth={1.8} />
              <line x1={140} y1={95} x2={210} y2={25} stroke="#2563eb" strokeWidth={1.5} />
              <rect x={172} y={25} width={38} height={25} fill="none" stroke="#1f2937" strokeWidth={1.4} />
              <line x1={140} y1={60} x2={172} y2={60} stroke="#1f2937" strokeWidth={1.4} />
              <line x1={172} y1={60} x2={140} y2={95} stroke="#1f2937" strokeWidth={1.4} />
              <polygon points="250,95 250,30 266,30 266,48 286,48 286,30 302,30 302,95" fill="none" stroke="#1f2937" strokeWidth={1.8} />
              <line x1={250} y1={62} x2={302} y2={95} stroke="#2563eb" strokeWidth={1.5} />
              <line x1={302} y1={62} x2={250} y2={95} stroke="#2563eb" strokeWidth={1.5} />
              <polygon points="276,60 288,74 276,88 264,74" fill="none" stroke="#7c3aed" strokeWidth={1.5} />
              <rect x={360} y={25} width={70} height={70} fill="none" stroke="#1f2937" strokeWidth={1.8} />
              <line x1={360} y1={25} x2={395} y2={60} stroke="#2563eb" strokeWidth={1.5} />
              <line x1={395} y1={25} x2={360} y2={60} stroke="#1f2937" strokeWidth={1.4} />
              <rect x={400} y={65} width={30} height={30} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <text x={65} y={122} fontSize={12} fill="#6b7280" textAnchor="middle">①</text>
              <text x={175} y={122} fontSize={12} fill="#6b7280" textAnchor="middle">②</text>
              <text x={285} y={122} fontSize={12} fill="#6b7280" textAnchor="middle">③</text>
              <text x={395} y={122} fontSize={12} fill="#6b7280" textAnchor="middle">④</text>
            </svg><figcaption>图：题干 4 个图形（示意）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 422 79" role="img" aria-label="例题四个选项">
              <rect x={60} y={23} width={70} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={95} y={45} fontSize={12.5} fill="#1f2937" textAnchor="middle">A.1</text>
              <rect x={150} y={23} width={70} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={185} y={45} fontSize={12.5} fill="#1f2937" textAnchor="middle">B.2</text>
              <rect x={240} y={23} width={70} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={275} y={45} fontSize={12.5} fill="#1f2937" textAnchor="middle">C.3</text>
              <rect x={330} y={23} width={70} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={365} y={45} fontSize={12.5} fill="#1f2937" textAnchor="middle">D.4</text>
            </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>逐个"补线试对称"。①③④ 都能找到一条直线，补上之后整个图形关于该直线轴对称；②补线后左右仍不对称。<br />所以能成为轴对称图形的有 <b>3 个</b>。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>11. 拓展："都有曲线"三分法（圆 vs 非圆）</BlockTitle>
        <p>看到每幅图都有曲线时，不要盲目直接数曲直交点，先按<b>圆 / 非圆</b>分流：</p>
        <DataTable>
          <thead>
            <tr><th>曲线类型</th><th>优先排查路径</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="曲线类型"><b>圆（弧）类</b></td><td data-label="优先排查路径">先看<b>切点</b> → 抓<b>框点</b>（圆与多边形接触点）→ 看<b>框内面 / 框内线</b></td></tr>
            <tr><td data-label="曲线类型"><b>非圆类</b>（心形/水滴/弧）</td><td data-label="优先排查路径">数<b>曲直交点</b>，或与直线数做<b>运算</b>（差/和/交替）</td></tr>
            <tr><td data-label="曲线类型"><b>圆与圆相交</b></td><td data-label="优先排查路径">无曲直交点，改看<b>一笔画 + 交点个数</b></td></tr>
          </tbody>
        </DataTable>
        <figure className="fig"><svg viewBox="0 0 464 197.1" role="img" aria-label="都有曲线三分法决策树">
      <g transform="translate(2,7.1)">
          <text x={230} y={28} fontSize={13} fill="#1f2937" textAnchor="middle">看到"曲线"，先分圆 / 非圆</text>
          <rect x={150} y={42} width={160} height={30} rx={6} fill="none" stroke="#2563eb" strokeWidth={1.5} />
          <text x={230} y={62} fontSize={12.5} fill="#2563eb" textAnchor="middle">都有曲线</text>
          <line x1={200} y1={72} x2={90} y2={100} stroke="#6b7280" strokeWidth={1.2} />
          <line x1={260} y1={72} x2={370} y2={100} stroke="#6b7280" strokeWidth={1.2} />
          <rect x={20} y={100} width={140} height={26} rx={6} fill="none" stroke="#10b981" strokeWidth={1.4} />
          <text x={90} y={118} fontSize={12} fill="#10b981" textAnchor="middle">圆形 / 弧</text>
          <rect x={300} y={100} width={140} height={26} rx={6} fill="none" stroke="#f59e0b" strokeWidth={1.4} />
          <text x={370} y={118} fontSize={12} fill="#f59e0b" textAnchor="middle">非圆</text>
          <text x={90} y={146} fontSize={11} fill="#6b7280" textAnchor="middle">切点 → 框点（多边形）</text>
          <text x={90} y={164} fontSize={11} fill="#6b7280" textAnchor="middle">→ 框内的面 / 框内的线</text>
          <text x={370} y={146} fontSize={11} fill="#6b7280" textAnchor="middle">曲直交点 → 与直线做运算</text>
          <text x={370} y={164} fontSize={11} fill="#6b7280" textAnchor="middle">（曲线数 / 直线数）</text>
          <text x={230} y={148} fontSize={11} fill="#ef4444" textAnchor="middle">【特殊】圆与圆相交</text>
          <text x={230} y={166} fontSize={11} fill="#ef4444" textAnchor="middle">→ 一笔画 + 交点个数</text>
        </g>
      </svg><figcaption>图：「都有曲线」三分法决策树</figcaption></figure>
      </Block>
      <Block>
        <BlockTitle>12. 拓展：复杂图案 + 共同图案（露出比例与相切/相交）</BlockTitle>
        <p>当题干由"一个复杂主图 + 一个共同小图案（如圆、三角）"组成时，除上节列出的<b>露出比例四分类（局部出头 / 全部里面 / =1/2 相交面 / &gt;1/2 相交面）</b>外，还高频考查共同图案与复杂线条的<b>相切 vs 相交</b>关系。</p>
        <Example>
          <ExampleHeader>📝 例题7 · 六个图形分为两类（22 联考事业，28%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 456 148" role="img" aria-label="例题题干六个图形">
              <rect x={25} y={34} width={54} height={52} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <circle cx={52} cy={60} r={20} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <polygon points="30,50 40,50 35,40" fill="none" stroke="#7c3aed" strokeWidth={1.3} />
              <circle cx={52} cy={40} r={2.6} fill="#ef4444" /><circle cx={52} cy={80} r={2.6} fill="#ef4444" />
              <polygon points="123,34 146,46 146,74 123,86 100,74 100,46" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <circle cx={123} cy={60} r={26} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <circle cx={105} cy={45} r={2.6} fill="#10b981" /><circle cx={141} cy={45} r={2.6} fill="#10b981" />
              <polygon points="194,32 215,50 207,84 181,84 173,50" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <circle cx={194} cy={62} r={19} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <circle cx={194} cy={81} r={2.6} fill="#ef4444" />
              <rect x={238} y={34} width={54} height={52} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <circle cx={265} cy={60} r={18} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <polygon points="248,50 258,50 253,40" fill="none" stroke="#7c3aed" strokeWidth={1.3} />
              <circle cx={265} cy={42} r={2.6} fill="#ef4444" />
              <polygon points="336,34 356,60 336,60 336,86 316,86 316,60 296,60" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <circle cx={336} cy={60} r={22} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <circle cx={318} cy={50} r={2.6} fill="#10b981" /><circle cx={354} cy={50} r={2.6} fill="#10b981" />
              <rect x={380} y={34} width={54} height={52} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <circle cx={407} cy={60} r={18} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <line x1={380} y1={34} x2={434} y2={86} stroke="#1f2937" strokeWidth={1.3} />
              <line x1={434} y1={34} x2={380} y2={86} stroke="#1f2937" strokeWidth={1.3} />
              <circle cx={420} cy={46} r={2.6} fill="#10b981" /><circle cx={394} cy={74} r={2.6} fill="#10b981" />
              <text x={52} y={108} fontSize={12} fill="#6b7280" textAnchor="middle">①</text>
              <text x={123} y={108} fontSize={12} fill="#6b7280" textAnchor="middle">②</text>
              <text x={194} y={108} fontSize={12} fill="#6b7280" textAnchor="middle">③</text>
              <text x={265} y={108} fontSize={12} fill="#6b7280" textAnchor="middle">④</text>
              <text x={336} y={108} fontSize={12} fill="#6b7280" textAnchor="middle">⑤</text>
              <text x={407} y={108} fontSize={12} fill="#6b7280" textAnchor="middle">⑥</text>
              <text x={230} y={124} fontSize={11} fill="#6b7280" textAnchor="middle">红点＝圆与直线"相切"；绿点＝圆与直线"相交"</text>
            </svg><figcaption>图：题干六个图形（都含一个圆，与其余直线的关系不同）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 428 120" role="img" aria-label="例题四个选项">
      <g transform="translate(2,0)">
              <rect x={20} y={22} width={120} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={80} y={44} fontSize={12.5} fill="#1f2937" textAnchor="middle">A.①③④，②⑤⑥</text>
              <rect x={152} y={22} width={120} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={212} y={44} fontSize={12.5} fill="#1f2937" textAnchor="middle">B.①③⑤，②④⑥</text>
              <rect x={284} y={22} width={120} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={344} y={44} fontSize={12.5} fill="#1f2937" textAnchor="middle">C.①②⑥，③④⑤</text>
              <rect x={86} y={64} width={120} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={146} y={86} fontSize={12.5} fill="#1f2937" textAnchor="middle">D.①④⑥，②③⑤</text>
            </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>六个图形都含<b>一个圆</b>，属于"圆形 + 多边形"的组合 → 走"都有曲线"三分法：看圆与其余直线的<b>相接方式</b>。<br />①③④ 中圆与直线是<b>相切（切点）</b>；②⑤⑥ 中圆与直线是<b>相交（交点）</b>。<br />所以分组为 ①③④ / ②⑤⑥。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
