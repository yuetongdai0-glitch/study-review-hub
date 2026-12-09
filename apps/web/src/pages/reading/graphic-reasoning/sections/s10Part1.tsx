import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, PointList } from '@/components/content'

/**
 * 第 10 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S10Part1(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 3+3 体系总纲：一句话记住图推</BlockTitle>
        <Callout variant="key">
          <b>总口诀：</b>拿到一道图推，先问自己一句——<b>“图形像不像？”</b><br />
          · <b>像（有一样的图案）</b> → 看 <span style={{ color: '#2563eb' }}><b>位置 / 样式 / 标记</b></span>（3 类）<br />
          · <b>不像（没有一样的图案）</b> → 看 <span style={{ color: '#f59e0b' }}><b>属性 / 数量 / 图形间位置</b></span>（3 类）<br />
          <b>“3+3”= 两条大道，六个路口，三十多个考点。</b>
        </Callout>
      
        <figure className="fig">
          <svg viewBox="0 0 704 472" role="img" aria-label="刘义恒图推3+3体系树状结构图">
      <g transform="translate(16,14)">
            
            <line x1={118} y1={225} x2={134} y2={225} stroke="#6b7280" strokeWidth={2} />
            <line x1={134} y1={58} x2={134} y2={374} stroke="#6b7280" strokeWidth={2} />
            <line x1={134} y1={58} x2={150} y2={58} stroke="#f59e0b" strokeWidth={2} />
            <line x1={134} y1={374} x2={150} y2={374} stroke="#2563eb" strokeWidth={2} />
      
            
            <rect x={6} y={196} width={112} height={58} rx={6} fill="#fef3c7" stroke="#f59e0b" strokeWidth={2} />
            <text x={62} y={219} textAnchor="middle" fontSize={13} fontWeight="700" fill="#1f2937">刘义恒图推</text>
            <text x={62} y={238} textAnchor="middle" fontSize={13} fontWeight="700" fill="#1f2937">“3+3”背诵版</text>
      
            
            <rect x={150} y={40} width={152} height={36} rx={6} fill="#fff7ed" stroke="#f59e0b" strokeWidth={2} />
            <text x={226} y={63} textAnchor="middle" fontSize={13} fontWeight="700" fill="#b45309">有一样的图案（3类）</text>
            <rect x={150} y={356} width={166} height={36} rx={6} fill="#eff6ff" stroke="#2563eb" strokeWidth={2} />
            <text x={233} y={379} textAnchor="middle" fontSize={13} fontWeight="700" fill="#1d4ed8">没有一样的图案（3类）</text>
      
            
            <line x1={302} y1={58} x2={318} y2={58} stroke="#f59e0b" strokeWidth={2} />
            <line x1={318} y1={30} x2={318} y2={154} stroke="#f59e0b" strokeWidth={2} />
            <rect x={318} y={14} width={110} height={32} rx={6} fill="#ffffff" stroke="#6b7280" strokeWidth={2} />
            <text x={373} y={35} textAnchor="middle" fontSize={12} fontWeight="700" fill="#1f2937">【1】位置</text>
            <rect x={318} y={76} width={132} height={32} rx={6} fill="#ffffff" stroke="#6b7280" strokeWidth={2} />
            <text x={384} y={97} textAnchor="middle" fontSize={12} fontWeight="700" fill="#1f2937">【2】样式（运算）</text>
            <rect x={318} y={138} width={110} height={32} rx={6} fill="#ffffff" stroke="#6b7280" strokeWidth={2} />
            <text x={373} y={159} textAnchor="middle" fontSize={12} fontWeight="700" fill="#1f2937">【3】标记</text>
      
            
            <line x1={428} y1={30} x2={452} y2={30} stroke="#9ca3af" strokeWidth={2} />
            <line x1={452} y1={21} x2={452} y2={53} stroke="#9ca3af" strokeWidth={2} />
            <rect x={452} y={8} width={72} height={26} rx={4} fill="#ffffff" stroke="#9ca3af" strokeWidth={1.6} />
            <text x={488} y={26} textAnchor="middle" fontSize={12} fill="#1f2937">平移</text>
            <rect x={452} y={40} width={84} height={26} rx={4} fill="#ffffff" stroke="#9ca3af" strokeWidth={1.6} />
            <text x={494} y={58} textAnchor="middle" fontSize={12} fill="#1f2937">旋转/翻转</text>
            <line x1={536} y1={21} x2={552} y2={21} stroke="#9ca3af" strokeWidth={2} />
            <line x1={552} y1={21} x2={552} y2={40} stroke="#9ca3af" strokeWidth={2} />
            <line x1={552} y1={40} x2={552} y2={40} stroke="#9ca3af" strokeWidth={2} />
            <rect x={552} y={27} width={86} height={28} rx={4} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.8} />
            <text x={595} y={46} textAnchor="middle" fontSize={12} fontWeight="700" fill="#047857">相邻比较</text>
      
            <line x1={450} y1={92} x2={462} y2={92} stroke="#9ca3af" strokeWidth={2} />
            <line x1={462} y1={83} x2={462} y2={115} stroke="#9ca3af" strokeWidth={2} />
            <rect x={462} y={70} width={84} height={26} rx={4} fill="#ffffff" stroke="#9ca3af" strokeWidth={1.6} />
            <text x={504} y={88} textAnchor="middle" fontSize={12} fill="#1f2937">黑白运算</text>
            <rect x={462} y={102} width={84} height={26} rx={4} fill="#ffffff" stroke="#9ca3af" strokeWidth={1.6} />
            <text x={504} y={120} textAnchor="middle" fontSize={12} fill="#1f2937">加减同异</text>
      
            <line x1={428} y1={154} x2={446} y2={154} stroke="#9ca3af" strokeWidth={2} />
            <rect x={446} y={140} width={212} height={30} rx={4} fill="#ffffff" stroke="#9ca3af" strokeWidth={1.6} />
            <text x={552} y={160} textAnchor="middle" fontSize={11} fill="#1f2937">位置→点→线→图形→面→多个标记</text>
      
            
            <line x1={316} y1={374} x2={330} y2={374} stroke="#2563eb" strokeWidth={2} />
            <line x1={330} y1={316} x2={330} y2={420} stroke="#2563eb" strokeWidth={2} />
      
            <rect x={330} y={300} width={110} height={32} rx={6} fill="#ffffff" stroke="#6b7280" strokeWidth={2} />
            <text x={385} y={321} textAnchor="middle" fontSize={12} fontWeight="700" fill="#1f2937">【1】属性</text>
            <rect x={330} y={352} width={110} height={32} rx={6} fill="#ffffff" stroke="#6b7280" strokeWidth={2} />
            <text x={385} y={373} textAnchor="middle" fontSize={12} fontWeight="700" fill="#1f2937">【2】数量</text>
            <rect x={330} y={404} width={128} height={32} rx={6} fill="#ffffff" stroke="#6b7280" strokeWidth={2} />
            <text x={394} y={425} textAnchor="middle" fontSize={12} fontWeight="700" fill="#1f2937">【3】图形间位置</text>
      
            
            <line x1={440} y1={316} x2={455} y2={316} stroke="#9ca3af" strokeWidth={2} />
            <line x1={455} y1={296} x2={455} y2={352} stroke="#9ca3af" strokeWidth={2} />
            <rect x={455} y={284} width={80} height={24} rx={4} fill="#ffffff" stroke="#9ca3af" strokeWidth={1.6} />
            <text x={495} y={301} textAnchor="middle" fontSize={12} fill="#1f2937">对称性</text>
            <rect x={455} y={310} width={80} height={24} rx={4} fill="#ffffff" stroke="#9ca3af" strokeWidth={1.6} />
            <text x={495} y={327} textAnchor="middle" fontSize={12} fill="#1f2937">曲直性</text>
            <rect x={455} y={336} width={80} height={24} rx={4} fill="#ffffff" stroke="#9ca3af" strokeWidth={1.6} />
            <text x={495} y={353} textAnchor="middle" fontSize={12} fill="#1f2937">开闭性</text>
            <line x1={535} y1={316} x2={556} y2={316} stroke="#9ca3af" strokeWidth={2} />
            <text x={562} y={320} fontSize={11} fill="#6b7280">先识别 → 后细化</text>
      
            <line x1={440} y1={368} x2={455} y2={368} stroke="#9ca3af" strokeWidth={2} />
            <rect x={455} y={353} width={196} height={30} rx={4} fill="#fffbeb" stroke="#f59e0b" strokeWidth={1.8} />
            <text x={553} y={373} textAnchor="middle" fontSize={11} fill="#1f2937">面·笔画·点·线·元素·直角</text>
      
            <line x1={458} y1={420} x2={470} y2={420} stroke="#9ca3af" strokeWidth={2} />
            <rect x={470} y={405} width={196} height={30} rx={4} fill="#eff6ff" stroke="#2563eb" strokeWidth={1.8} />
            <text x={568} y={425} textAnchor="middle" fontSize={11} fill="#1f2937">相离/包含·相交（点·线·面）</text>
          </g>
      </svg>
          <figcaption>图：刘义恒图推“3+3”体系树状结构（据讲义第12页思维导图重绘）</figcaption>
        </figure>
      
        <PointList>
          <li><b>有一样的图案（3类）</b>：<span style={{ color: '#2563eb' }}>完全一样</span> → <b>【1】位置</b>（平移 / 旋转·翻转）；<span style={{ color: '#2563eb' }}>部分一样</span> → <b>【2】样式（运算）</b>（黑白运算 / 加减同异）；<b>【3】标记</b>。</li>
          <li><b>没有一样的图案（3类）</b>：<b>【1】属性</b>（对称性 / 曲直性 / 开闭性）；<b>【2】数量</b>（面 / 笔画 / 点 / 线 / 元素 / 直角）；<b>【3】图形间位置</b>。</li>
          <li><b>两条分支的“分水岭”只有一个动作</b>：<b>先比</b>——相邻两图有没有“一样的图案”。有 → 走左边；没有 → 走右边。</li>
        </PointList>
      </Block>
      <Block>
        <BlockTitle>2. 分支速查表 ①：位置（“完全一样”走这里）</BlockTitle>
        <DataTable>
          <thead><tr><th>规律</th><th>什么题眼</th><th>优先看什么</th><th>易错点</th></tr></thead>
          <tbody>
          <tr>
            <td data-label="规律"><b>平移</b></td>
            <td data-label="什么题眼">图形完全一样；宫格类黑块/元素个数一样</td>
            <td data-label="优先看什么">内部有规律 → <b>内外分开看</b>（如 16 宫格“内部相等”）<br />内部无规律 → <b>常规平移</b>：上下左右、斜线移动（方向可变）</td>
            <td data-label="易错点">步长会变（±2 步长）；方向会变；非缺黑平移要“16 宫格横分 2 部分”</td>
          </tr>
          <tr>
            <td data-label="规律"><b>旋转 / 翻转</b></td>
            <td data-label="什么题眼">图形完全一样，但朝向变了</td>
            <td data-label="优先看什么">技巧：①特殊图案（大区域）②<b>对折法、箭头法</b></td>
            <td data-label="易错点">旋转 ≠ 翻转，翻转会“镜像”；方向与度数要看准</td>
          </tr>
          <tr>
            <td data-label="规律"><b>非宫格类（隐藏线条）</b></td>
            <td data-label="什么题眼">线条藏在图里；“离形”：三角形、正方形、菱形</td>
            <td data-label="优先看什么">思维：<b>就近原则 + 找特殊</b>（先找隐藏线条/隐藏图形）</td>
            <td data-label="易错点">只顾找线条，忘了找“特殊的那个图形”</td>
          </tr>
          <tr>
            <td data-label="规律"><b>相邻比较</b></td>
            <td data-label="什么题眼">相邻两幅图长得很像</td>
            <td data-label="优先看什么">黑块-相邻比较 / 矩形-相邻比较 / 小球-相邻比较</td>
            <td data-label="易错点">必须与<b>相邻</b>图比，不能跳着看（跳着看是另一条规律）</td>
          </tr>
          <tr>
            <td data-label="规律"><b>宫格拆分</b></td>
            <td data-label="什么题眼">16 宫格一格一格看不出规律</td>
            <td data-label="优先看什么">拆成 2 部分：①分割 2 部分 ②大面积图案</td>
            <td data-label="易错点">拆错就全错；16/25 宫格与蜂窝类的运动方向要分清</td>
          </tr>
          <tr>
            <td data-label="规律"><b>主流宫格类型</b></td>
            <td data-label="什么题眼">16 宫格 / 25 宫格 / 蜂窝类</td>
            <td data-label="优先看什么">先看运动方向，再看是“整体走”还是“内外分开走”</td>
            <td data-label="易错点">蜂窝类方向容易看反</td>
          </tr>
          </tbody>
        </DataTable>
      </Block>
      <Block>
        <BlockTitle>3. 分支速查表 ②：样式（运算）与标记（“部分一样”走这里）</BlockTitle>
        <DataTable>
          <thead><tr><th>规律</th><th>什么题眼</th><th>优先看什么</th><th>易错点</th></tr></thead>
          <tbody>
          <tr>
            <td data-label="规律"><b>黑白运算</b></td>
            <td data-label="什么题眼">①两明图 ②九宫格 ③相同区域</td>
            <td data-label="优先看什么">技巧：<b>相同区域 / 对比选项</b>——先把“相同的区域”找出来，再看颜色怎么变</td>
            <td data-label="易错点">相同区域判断错；题型创新（颜色创新、位置对应）</td>
          </tr>
          <tr>
            <td data-label="规律"><b>加减同异</b></td>
            <td data-label="什么题眼">图形部分一样；先看第 1 组与第 2 组之间的线条</td>
            <td data-label="优先看什么"><b>有相同 → 先运算</b>（可能图3动）<br /><b>无相同 → 先旋转</b>：1-2 样 → 图2动；2-3 样 → 图1动</td>
            <td data-label="易错点">难点在<b>拆分思维</b>；搞不清到底谁在动（图1/图2/图3）；九宫格还有“纵向”规律</td>
          </tr>
          <tr>
            <td data-label="规律"><b>标记（小圆圈/小图案）</b></td>
            <td data-label="什么题眼">图上有小圆圈、小图案标记</td>
            <td data-label="优先看什么">固定顺序：<b>位置</b>（上、下、左、右、内、外）→ <b>点</b>（曲直性、引发的线条数量）→ <b>线</b>（直线/曲线、最长线/最短线、线的位置）→ <b>图形</b>（直角/锐角/钝角、最大角/最小角）→ <b>面</b>（单独面/相交面、相同区域/不同区域、形状、属性、面积）→ <b>多个标记</b></td>
            <td data-label="易错点">多个标记时，要看“标记物<b>之间</b>的比较”，或“连线后与原图的关系”</td>
          </tr>
          </tbody>
        </DataTable>
        <Callout variant="key">
          <b>样式的一个高价值结论：</b>“<b>图形由线条组成</b>”的题，先看“<b>第 1 组和第 2 组之间的线条像不像</b>”——像就先运算，不像就先旋转。
        </Callout>
      </Block>
      <Block>
        <BlockTitle>4. 分支速查表 ③：属性与数量（“没有一样的图案”走这里）</BlockTitle>
        <DataTable>
          <thead><tr><th>规律</th><th>什么题眼</th><th>优先看什么</th><th>易错点</th></tr></thead>
          <tbody>
          <tr>
            <td data-label="规律"><b>对称性</b></td>
            <td data-label="什么题眼">图形规整、美观（规律、美观 → 对称性）</td>
            <td data-label="优先看什么"><b>先识别</b>（轴对称？中心对称？）→ <b>后细化</b>：1 条轴对称 → 看<b>方向</b>；2 条相交 → 看与图形间的<b>位置</b>；多条对称 → 数<b>数量</b></td>
            <td data-label="易错点">“细节挖坑”：对称轴穿过几个点/几个小球；多个规则图形还要“内外拆分-识别”</td>
          </tr>
          <tr>
            <td data-label="规律"><b>曲直性</b></td>
            <td data-label="什么题眼">1/2、2/3 是曲线</td>
            <td data-label="优先看什么">整幅图是曲线、直线，还是曲线+直线（复合）</td>
            <td data-label="易错点">曲线占多少比例；曲直与“开闭”混</td>
          </tr>
          <tr>
            <td data-label="规律"><b>开闭性</b></td>
            <td data-label="什么题眼">生活化图形</td>
            <td data-label="优先看什么">全封闭 / 半封闭<br />拓展【生活化思维】：面、部分数、属性、笔画</td>
            <td data-label="易错点">生活化图形上来就数面，忘了先想开闭性、部分数</td>
          </tr>
          <tr>
            <td data-label="规律"><b>面</b></td>
            <td data-label="什么题眼">封闭区域明显；框内面</td>
            <td data-label="优先看什么">面数量 → 细化：<b>形状</b>（每个面形状一样）、<b>三角形</b>（图形由三角形/矩形组成）、<b>大小</b>（明显大面/小面 → 形状、属性、面积）、<b>相同面</b>（有一样的面）</td>
            <td data-label="易错点">框内面 vs 框外面；面数量与笔画混</td>
          </tr>
          <tr>
            <td data-label="规律"><b>笔画</b></td>
            <td data-label="什么题眼">强特征：<b>五角星、日、田、圆相交</b>；多端点</td>
            <td data-label="优先看什么">数奇点：0 或 2 个奇点 = 一笔画；去外框后再数</td>
            <td data-label="易错点">外框要去掉；多个独立图形要分开算再加</td>
          </tr>
          <tr>
            <td data-label="规律"><b>点</b></td>
            <td data-label="什么题眼">线条交叉多；都有曲线</td>
            <td data-label="优先看什么">曲直交点、切点、框点（多边形）、框内面/线<br />【特殊】圆形相交 → 笔画 → 点</td>
            <td data-label="易错点">框上点（3 或 4）vs 框内点；切点别漏数</td>
          </tr>
          <tr>
            <td data-label="规律"><b>线</b></td>
            <td data-label="什么题眼">大量线条；斜线、相似三角形</td>
            <td data-label="优先看什么">曲直、横竖、框；平行线；<b>贪吃蛇</b>：无小球 → 首尾（方向、平行/垂直、之间的线条数）+ 数量（直角、平行线）；有小球 → 内部相同则内外分开、分 2 堆显则看每堆个数 → 穿过小球个数<br />内外分图：内外分离/部分/个数</td>
            <td data-label="易错点">首尾线方向看反；2 种线要运算（曲线/直线、横线/竖线）</td>
          </tr>
          <tr>
            <td data-label="规律"><b>元素</b></td>
            <td data-label="什么题眼">多个独立小图形；强特征“独立”</td>
            <td data-label="优先看什么">=2 种元素 → 先运算后换算（公式：<b>图1 + 图3 = 两倍图2</b>）<br />&gt;2 种元素 → 找相同（自己 / 邻居）；无相同 → 看属性</td>
            <td data-label="易错点">元素相同看相邻比较；元素不同看位置/运算，别混</td>
          </tr>
          <tr>
            <td data-label="规律"><b>直角</b></td>
            <td data-label="什么题眼">强特征：<b>五角星或三角形、十字架、矩形（外框）</b></td>
            <td data-label="优先看什么">数直角个数（常递增/递减）；再看<b>直角的位置变化</b></td>
            <td data-label="易错点">直角数完了忘了看位置；外框直角要算进去</td>
          </tr>
          </tbody>
        </DataTable>
      </Block>
      <Block>
        <BlockTitle>5. 分支速查表 ④：图形间位置 & 黑白块专项</BlockTitle>
        <DataTable>
          <thead><tr><th>规律</th><th>什么题眼</th><th>优先看什么</th><th>易错点</th></tr></thead>
          <tbody>
          <tr>
            <td data-label="规律"><b>图形间位置</b></td>
            <td data-label="什么题眼"><b>高频：图形都是 2 个</b>；简单题为 2~4 个图案</td>
            <td data-label="优先看什么"><b>相离/包含</b>：点 — 切点/交点、曲直性；线 — 数量、长短、整体/局部、曲线/直线、线的位置；面 — 形状、属性、面积<br /><b>相交</b>：同上（相交面-形状、相交线-数量、相交线的位置）</td>
            <td data-label="易错点">复杂题（共同图案 + 复杂图案）一定要看“<b>两者之间的位置关系</b>”，不能只看单个图形</td>
          </tr>
          <tr>
            <td data-label="规律"><b>黑白块·对称</b></td>
            <td data-label="什么题眼">特征：<b>黑块分布规则</b></td>
            <td data-label="优先看什么"><b>先识别</b>：整体对称 / 仅黑色对称 / 仅白色对称（常<b>交替出现</b>）<br /><b>后细化</b>：一条对称轴 → 方向、黑块个数（整体个数 / 穿过个数）；多个规则图形 → 对称轴之间的关系（平行、垂直、相交）</td>
            <td data-label="易错点">黑/白对称分不清；交替出现容易漏</td>
          </tr>
          <tr>
            <td data-label="规律"><b>黑白块·非对称（3 高频）</b></td>
            <td data-label="什么题眼">①个数一样 ②内部相等 ③大面积区域；①两明图 ②九宫格 ③相同区域；分堆且数量少</td>
            <td data-label="优先看什么"><b>位置</b>（内部有规律 → 内外分开看；内部无规律 → 常规平移，上下左右、斜着运动）<br /><b>黑白运算</b><br /><b>部分数</b>（=2 堆 → 看每堆个数变化；&gt;2 堆 → 黑色、白色、运算）</td>
            <td data-label="易错点">忘了数“黑块个数”；部分数要分清“分几堆”</td>
          </tr>
          <tr>
            <td data-label="规律"><b>黑白块·相似</b></td>
            <td data-label="什么题眼">①简单 ②复杂 ③1 黑 + 多白；①黑块被分割 ②有网格；图案很像、小黑块不动；连在一起</td>
            <td data-label="优先看什么"><b>图形关系</b>：①黑面与外框的关系（相交于几条线）②白面之间的位置关系 ③黑面与白面（有几个白面跟黑面连一起、相交于几条线）<br /><b>面积</b>：占比（1/2、1/3、1/4……）、比大小（黑面积 vs 白面积）<br /><b>相邻比较</b><br /><b>笔画-周长</b>（黑块周长常见 10 / 12）</td>
            <td data-label="易错点">面积占比算错；周长与笔画混</td>
          </tr>
          </tbody>
        </DataTable>
      </Block>
      <Block>
        <BlockTitle>6. 解题决策流程：拿到一道题按这个顺序试</BlockTitle>
        <Callout variant="key">
          <b>核心心法：</b>先<b>分类</b>（像不像），后<b>排序</b>（先属性后数量），最后<b>验证</b>（相同区域 + 对比选项）。
        </Callout>
        <ol className="step-list">
          <li><b>第 1 步｜整体扫一眼，问“像不像”。</b>把题干相邻两图比一比：有没有“一样的图案”。</li>
          <li><b>第 2 步｜完全一样 → 位置。</b>先数个数、看黑块/元素是否一样 → <b>平移</b>（找方向、步长）→ 不行再<b>旋转/翻转</b>（对折法、箭头法）。宫格类记得“内外分开看”。</li>
          <li><b>第 3 步｜部分一样 → 样式（运算）或标记。</b>先看“第 1 组与第 2 组之间的线条”：有相同先运算，无相同先旋转；有标记就先按“位置→点→线→图形→面→多个标记”过一遍。</li>
          <li><b>第 4 步｜不一样 → 先属性。</b>对称性 → 曲直性 → 开闭性。约 30 秒没有结果，立即转数量。</li>
          <li><b>第 5 步｜数量按固定顺序数：面 → 笔画 → 点 → 线 → 元素 → 直角。</b>每个考点都要带上“细化考点”（面看形状/大小/相同；点看切点/框点/框内面；线看首尾、贪吃蛇、平行线）。</li>
          <li><b>第 6 步｜图形都是 2 个 → 图形间位置。</b>相离/包含/相交，再看“点—线—面”三个层次；复杂题找“共同图案”。</li>
          <li><b>第 7 步｜黑白块/黑白球 → 走专项五连：</b>对称 → 位置 → 黑白运算 → 部分数 → 图形关系/面积/相邻比较/笔画-周长。</li>
          <li><b>第 8 步｜锁定后必验证。</b>用“<b>相同区域</b>”快速排除，用“<b>对比选项</b>”找差异——选项之间往往只差一个细节，那就是考点。</li>
        </ol>
      </Block>
      <Block>
        <BlockTitle>7. 高频考点 TOP 榜 & 口诀总表</BlockTitle>
        <DataTable>
          <thead><tr><th>序</th><th>口诀 / 结论</th><th>命中场景</th></tr></thead>
          <tbody>
          <tr><td data-label="序">1</td><td data-label="口诀 / 结论">有一样看<b>位置、样式、标记</b>；没一样看<b>属性、数量、图形间</b></td><td data-label="命中场景">拿到题的第一判断</td></tr>
          <tr><td data-label="序">2</td><td data-label="口诀 / 结论">完全一样 → 位置；部分一样 → 样式（运算）/ 标记</td><td data-label="命中场景">图形重复度高</td></tr>
          <tr><td data-label="序">3</td><td data-label="口诀 / 结论">平移：<b>内部有规律 → 内外分开看；内部无规律 → 常规平移</b>（上下左右、斜线，方向可变）</td><td data-label="命中场景">16/25 宫格、蜂窝类</td></tr>
          <tr><td data-label="序">4</td><td data-label="口诀 / 结论"><b>相邻比较</b>：图案很像、小黑块不动</td><td data-label="命中场景">相邻两图高度相似</td></tr>
          <tr><td data-label="序">5</td><td data-label="口诀 / 结论">加减同异：<b>有相同先运算，无相同先旋转</b>（1-2 样 → 图2动，2-3 样 → 图1动）</td><td data-label="命中场景">线条类样式题</td></tr>
          <tr><td data-label="序">6</td><td data-label="口诀 / 结论">标记顺序：<b>位置 → 点 → 线 → 图形 → 面 → 多个标记</b></td><td data-label="命中场景">图上有小圆圈/小图案</td></tr>
          <tr><td data-label="序">7</td><td data-label="口诀 / 结论">对称性：<b>先识别，后细化</b>；1 条轴看方向，2 条轴看位置，多条轴看数量</td><td data-label="命中场景">图形规整、美观</td></tr>
          <tr><td data-label="序">8</td><td data-label="口诀 / 结论"><b>生活化图形 → 开闭性、面、部分数、笔画</b></td><td data-label="命中场景">简笔画式的生活图形</td></tr>
          <tr><td data-label="序">9</td><td data-label="口诀 / 结论">数量顺序：<b>面 → 笔画 → 点 → 线 → 元素 → 直角</b></td><td data-label="命中场景">无属性可看时</td></tr>
          <tr><td data-label="序">10</td><td data-label="口诀 / 结论">笔画强特征：<b>五角星、日、田、圆相交</b>（0 或 2 个奇点 = 一笔画）</td><td data-label="命中场景">线条绕来绕去</td></tr>
          <tr><td data-label="序">11</td><td data-label="口诀 / 结论">直角强特征：<b>五角星或三角形、十字架、矩形（外框）</b></td><td data-label="命中场景">方正图形多</td></tr>
          <tr><td data-label="序">12</td><td data-label="口诀 / 结论">贪吃蛇：<b>无小球看首尾</b>（方向/平行垂直/线条数）；<b>有小球看内外</b>（内外分开/每堆个数/穿过小球个数）</td><td data-label="命中场景">折线穿过小球阵</td></tr>
          <tr><td data-label="序">13</td><td data-label="口诀 / 结论">2 种元素：<b>先运算、后换算</b>，图1 + 图3 = 两倍图2</td><td data-label="命中场景">元素运算题</td></tr>
          <tr><td data-label="序">14</td><td data-label="口诀 / 结论">“<b>特殊图案（大区域）、对折法、箭头法</b>”是旋转/翻转的三把钥匙</td><td data-label="命中场景">图形完全一样但朝向变了</td></tr>
          <tr><td data-label="序">15</td><td data-label="口诀 / 结论">图形关系：简单题看“相离/包含/相交”的<b>点—线—面</b>；复杂题看“<b>共同图案</b>”与两者的位置关系</td><td data-label="命中场景">图形都是 2 个</td></tr>
          <tr><td data-label="序">16</td><td data-label="口诀 / 结论">黑白块五连：<b>对称 → 位置 → 黑白运算 → 部分数 → 图形关系/面积/相邻比较/笔画周长</b>；面积占比常见 1/2、1/3、1/4</td><td data-label="命中场景">黑白格 / 黑白球</td></tr>
          <tr><td data-label="序">17</td><td data-label="口诀 / 结论">选项用法：<b>相同区域 + 对比选项</b>，两两找差异</td><td data-label="命中场景">所有题的收尾验证</td></tr>
          <tr><td data-label="序">18</td><td data-label="口诀 / 结论"><b>别着急，慢就是快</b></td><td data-label="命中场景">讲义第 78 页寄语</td></tr>
          </tbody>
        </DataTable>
      </Block>
    </>
  )
}
