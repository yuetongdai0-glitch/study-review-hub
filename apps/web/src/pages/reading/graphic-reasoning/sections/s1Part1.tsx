import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 1 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S1Part1(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>1. 了解“出题形式”——不同形式，不同的观察角度</BlockTitle>
      
      <p>拿到一道图推题，先别急着找规律，要先看<b>题干是怎么出的</b>。不同的出题形式，有不同的观察角度，也藏着出题者不同的偏好。</p>
      <DataTable>
        <thead>
          <tr><th>出题形式</th><th>观察角度</th><th>高频偏好</th></tr>
        </thead>
        <tbody>
          <tr><td data-label="出题形式"><b>一组图</b></td><td data-label="观察角度">从头到尾顺推</td><td data-label="高频偏好">各图有共同特点，数量规律多为<b>恒定、等差、周期</b></td></tr>
          <tr><td data-label="出题形式"><b>两组图</b></td><td data-label="观察角度">左右分开看</td><td data-label="高频偏好">第一组定规律、第二组照搬；常考恒定、等差、运算</td></tr>
          <tr><td data-label="出题形式"><b>九宫格</b></td><td data-label="观察角度">先横排、再纵列</td><td data-label="高频偏好">最爱考<b>运算</b>（前两图算第三图）；斜看较少</td></tr>
          <tr><td data-label="出题形式"><b>分组分类</b></td><td data-label="观察角度">六图分两类</td><td data-label="高频偏好">① 两种规律（优先）；② 有规律 vs 无规律（属性新趋势）；<b>不出平移/相邻比较</b></td></tr>
          <tr><td data-label="出题形式"><b>空间类</b></td><td data-label="观察角度">展开/视图/截面</td><td data-label="高频偏好">六面体、四面体、三视图、截面图、立体/平面拼合</td></tr>
        </tbody>
      </DataTable>
      <p>数量规律本质上只有四种常见数列：</p>
      <DataTable>
        <thead>
          <tr><th>数字规律</th><th>示例</th><th>考频与优先级</th></tr>
        </thead>
        <tbody>
          <tr><td data-label="数字规律"><b>等差</b></td><td data-label="示例">1、2、3、4、5 或 1、2、3 / 1、2、3</td><td data-label="考频与优先级">最高频，优先验证</td></tr>
          <tr><td data-label="数字规律"><b>恒定</b></td><td data-label="示例">1、1、1、1、1</td><td data-label="考频与优先级">最常见，优先验证</td></tr>
          <tr><td data-label="数字规律"><b>周期</b></td><td data-label="示例">1、2、1、2、1</td><td data-label="考频与优先级">次优先</td></tr>
          <tr><td data-label="数字规律"><b>运算</b></td><td data-label="示例">1+5=6；5、1、6 / 2、3、5</td><td data-label="考频与优先级">顺推较少，但<b>九宫格最爱考</b>（偏难）</td></tr>
        </tbody>
      </DataTable>
      <Callout variant="key">数量规律的优先级：<b>等差 &gt; 恒定 &gt; 周期 &gt; 运算</b>。<br />但九宫格是例外——九宫格最喜欢考"<b>运算</b>"。</Callout>
      <Callout variant="tip">出题者喜好速记：<br />
      ① <b>平移、相邻比较不出"分组分类"</b>；<br />
      ② <b>样式规律以"两组图""九宫格"为主</b>；<br />
      ③ <b>九宫格喜欢"运算"</b>；<br />
      ④ 九宫格的观察方向：<b>横向为主，纵向难，交叉（斜着看）较少出现</b>。</Callout>
      <Callout variant="formula"><span className="formula">出题形式四类：一组图 / 两组图 / 九宫格 / 分组分类（另加空间类）</span></Callout>
      
      
      </Block>
      <Block>
      <BlockTitle>2. 了解“作图特点”——作图特点决定大方向（3+2 体系）</BlockTitle>
      
      <p>这一节的核心是刘义恒老师"图推 3+2"体系的判断口径：<b>先看图与图之间有没有"一样的图案"，这一步决定往哪个方向找规律。</b></p>
      <PointList>
        <li><b>有一样的图案（3 类）</b>
          <PointList>
            <li><b>完全一样</b> → 考<b>位置</b>：平移、旋转/翻转；位置里再细分出"<b>相邻比较</b>"。</li>
            <li><b>部分一样</b> → 考<b>样式（运算）</b>：黑白运算、加减同异。</li>
            <li><b>标记</b>。</li>
          </PointList>
        </li>
        <li><b>没有一样的图案（3 类）</b>
          <PointList>
            <li><b>属性</b>：对称性、曲直性、开闭性。</li>
            <li><b>数量</b>：面（所有/大小/相同，一般看内部）；笔画；点（曲直交点、切点、端点）；线（曲直、横竖、框、平行线、贪吃蛇）；元素；直角。</li>
            <li><b>图形间位置</b>。</li>
          </PointList>
        </li>
      </PointList>
      <Callout variant="key">口诀：<b>有相同 → 位置 / 样式 / 标记；无相同 → 属性 / 数量 / 图形间位置。</b></Callout>
      <Callout variant="tip">位置规律内部还有一层"看图特点"，务必分清：<br />
      · <b>图案都在动</b> → 平移、旋转翻转；<br />
      · <b>有图案不动</b> → <b>相邻比较</b>（这是本讲的第三个考点）。</Callout>
      
      
      </Block>
      <Block>
      <BlockTitle>3. 考点一：平移（基础）</BlockTitle>
      
      <p><b>命题者的作图特点：每幅图的图案完全相同。</b>一组黑点、一组小方块反复出现，只是位置在变。要特别注意一个"特殊情况"：</p>
      <Callout variant="key">图案在移动的过程中，<b>一旦发生重合，图案的数量就会减少</b>（少了不是消失了，是被盖住了）。所以"数量对不上"恰恰是平移的一个信号。</Callout>
      <p>平移看两个要素：</p>
      <PointList>
        <li><b>1. 方向</b>：① <b>直线</b>——上、下、左、右、斜对角线；② <b>绕圈</b>——顺时针 / 逆时针。</li>
        <li><b>2. 步数</b>：<b>恒定（高频）</b>、<b>递增</b>。</li>
      </PointList>
      <p><b>【出题形式】</b>除了"分组分类"以外，一组图、两组图、九宫格都可以出。</p>
      <p>出题者的"小心思"就是<b>加密</b>：把同一道题换成九宫格黑点、16 宫格、蜂窝、内外圆环……本质都是"图案在动"。破解靠<b>"解密"</b>：</p>
      <PointList>
        <li><b>拆分思维</b>：先把图拆成几个部分（内部 / 外部、这个图案 / 那个图案），分开看。</li>
        <li><b>就近假设</b>：判断某个图案上一步在哪，优先假设"离它最近的那个位置"——因为出题者不会让它一步跳很远。</li>
      </PointList>
      <Callout variant="formula"><span className="formula">平移三问：谁在动？往哪走（直线 / 绕圈）？走几步（恒定 / 递增）？</span></Callout>
      
      <Example>
        <ExampleHeader>📝 例题1 · 平移（步长恒定 · 分开看 · 2025 国考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 451.7 102" role="img" aria-label="题干图形：一组正方形，内含小圆与缺口">
      <g transform="translate(6,12)">
      <rect x={16} y={10} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={45} cy={17.54} r={6.67} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={60.08} y={54.08} width={11.6} height={11.6} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={90} y={10} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={139.88} cy={59.88} r={6.67} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={113.2} y={11.74} width={11.6} height={11.6} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={164} y={10} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={171.54} cy={39} r={6.67} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={166.32} y={54.08} width={11.6} height={11.6} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={238} y={10} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={287.88} cy={18.12} r={6.67} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={282.66} y={33.2} width={11.6} height={11.6} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={312} y={10} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={341} cy={60.46} r={6.67} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={314.32} y={12.32} width={11.6} height={11.6} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <text x={415} y={41} fontSize={32} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 436.4 102" role="img" aria-label="题干图形：一组正方形，内含小圆与缺口">
      <g transform="translate(0,12)">
      <rect x={45.6} y={10} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={95.48} cy={18.12} r={6.67} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={68.8} y={54.66} width={11.6} height={11.6} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={149.2} y={10} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={199.08} cy={18.12} r={6.67} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={193.86} y={33.2} width={11.6} height={11.6} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={252.8} y={10} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={260.92} cy={18.12} r={6.67} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={297.46} y={33.2} width={11.6} height={11.6} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={356.4} y={10} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={364.52} cy={18.12} r={6.67} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={379.6} y={54.66} width={11.6} height={11.6} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      </g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>每幅图都是"一个大正方形 + 一个小圆 + 一个缺口（小方块）"，两个图案都在沿正方形的边框移动。边框上一共有 8 个位置：四个角 + 四条边的中点。把两个图案<b>分开看</b>：<br />① <b>小圆</b>：每次沿边框<b>顺时针走 3 步</b>。图1在上边中点 → 图2在右下角 → 图3在左边中点 → 图4在右上角 → 图5在下边中点。所以第 6 幅，小圆应该落在<b>左上角</b>。<br />② <b>缺口（小方块）</b>：每次沿边框<b>逆时针走 3 步</b>。图1在右下角 → 图2在上边中点 → 图3在左下角 → 图4在右边中点 → 图5在左上角。所以第 6 幅，缺口应该落在<b>下边中点</b>。<br />对照四个选项：A 是"圆在右上角、缺口在下边"，B 是"圆在右上角、缺口在右边"，C 是"圆在左上角、缺口在右边"，只有 <b>D（圆在左上角、缺口在下边中点）</b>同时满足两条。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      </Block>
      <Callout variant="tip"><b>易错提醒：</b>两个图案一个顺时针、一个逆时针，千万别当成"整体一起动"。另外，数步数时不要只盯着"相邻两幅"硬数——像这道题，圆的步长是 3 步，如果只按"每次挪一格"去试，很容易被绕晕；此时用<b>"跳着看"</b>（隔一幅看）反而更快。</Callout>
      <Example>
        <ExampleHeader>📝 例题2 · 平移（16 宫格 · 内外分开看 · 2025 广东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 449.9 122" role="img" aria-label="题干图形：一组四乘四方格，方格内分布黑色方块">
      <g transform="translate(10.3,12)">
      <rect x={11.6667} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={31.6667} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={51.6667} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={71.6667} y={10} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={11.6667} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={31.6667} y={30} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={51.6667} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={71.6667} y={30} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={11.6667} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={31.6667} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={51.6667} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={71.6667} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={11.6667} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={31.6667} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={51.6667} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={71.6667} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={101.333} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={121.333} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={141.333} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={161.333} y={10} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={101.333} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={121.333} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={141.333} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={161.333} y={30} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={101.333} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={121.333} y={50} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={141.333} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={161.333} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={101.333} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={121.333} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={141.333} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={161.333} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={191} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={211} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={231} y={10} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={251} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={191} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={211} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={231} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={251} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={191} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={211} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={231} y={50} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={251} y={50} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={191} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={211} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={231} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={251} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={280.667} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={300.667} y={10} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={320.667} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={340.667} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={280.667} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={300.667} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={320.667} y={30} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={340.667} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={280.667} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={300.667} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={320.667} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={340.667} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={280.667} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={300.667} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={320.667} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={340.667} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <text x={409.333} y={57} fontSize={30} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 475.2 141" role="img" aria-label="题干图形：一组四乘四方格，方格内分布黑色方块">
      <g transform="translate(7.6,12)">
      <rect x={14.4} y={10} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={39.4} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={64.4} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={89.4} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={14.4} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={39.4} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={64.4} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={89.4} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={14.4} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={39.4} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={64.4} y={60} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={89.4} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={14.4} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={39.4} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={64.4} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={89.4} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={125.8} y={10} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={150.8} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={175.8} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200.8} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={125.8} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={150.8} y={35} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={175.8} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200.8} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={125.8} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={150.8} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={175.8} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200.8} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={125.8} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={150.8} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={175.8} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200.8} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={237.2} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={262.2} y={10} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={287.2} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={312.2} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={237.2} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={262.2} y={35} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={287.2} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={312.2} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={237.2} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={262.2} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={287.2} y={60} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={312.2} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={237.2} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={262.2} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={287.2} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={312.2} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={348.6} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={373.6} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={398.6} y={10} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={423.6} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={348.6} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={373.6} y={35} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={398.6} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={423.6} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={348.6} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={373.6} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={398.6} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={423.6} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={348.6} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={373.6} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={398.6} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={423.6} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      </g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>16 宫格里只有黑块在动，直接数步数看不出规律。此时按"<b>先看内部</b>"的顺序：把中间 2×2 的四格看成"<b>内部</b>"，外面一圈 12 格看成"<b>外部</b>"，<b>内外分开看</b>。<br />① <b>内部黑块</b>：每次<b>逆时针走 1 步</b>——(2,2)→(3,2)→(3,3)→(2,3)，所以第 5 幅回到 (2,2)；<br />② <b>外部黑块有两个</b>：一个沿右边外框<b>顺时针</b>每次走 1 步——(1,4)→(2,4)→(3,4)→(4,4)，下一步走到 (4,3)；另一个沿上边外框<b>逆时针</b>每次走 1 步——(2,4)→(1,4)→(1,3)→(1,2)，下一步走到 (1,1)。<br />所以第 5 幅的三个黑块应该在 <b>(1,1)、(2,2)、(4,3)</b>，对照选项选 <b>B</b>。<br /><span className="correct">答案：B</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      <Callout variant="tip"><b>易错提醒：</b>"内外分开看"是 16 宫格和蜂窝类的"第一反应"。内部那 2×2 一般是绕圈走（顺/逆时针），外部那一圈也是绕圈走，但<b>内外方向可以相反</b>；判断方向时用"就近原则"，别把内部的顺时针当成外部的顺时针。</Callout>
      <Callout variant="key">小结：16 宫格的标准流程是——<b>① 先看内部 2×2；② 有规律就内外分开；③ 内部没规律再按常规平移（直线、斜线，方向可变）。</b></Callout>
    </>
  )
}
