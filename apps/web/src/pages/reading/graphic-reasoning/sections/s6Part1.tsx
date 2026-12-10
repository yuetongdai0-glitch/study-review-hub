import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 6 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S6Part1(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 六面体总览：先记住“答题思路三步”</BlockTitle>
        <p>六面体（正方体纸盒）问题，本质是“把展开图折起来，再和选项对照”。老师开篇就强调两条底层原则：</p>
        <PointList>
          <li><b>如果靠想象力</b>：注意折叠方向（相对位置易搞反）。</li>
          <li><b>如果靠技巧</b>：所有的方法都是<b>排除错误选项</b>用的——单一技巧都有缺点。</li>
          <li>技巧不是越多越好，而是<b>越熟悉越好、适用范围越大越好</b>。</li>
        </PointList>
        <Callout variant="key">
          <p><b>答题思路（三步）</b></p>
          <p>第一步：观察题干与选项，出现“<b>相对面</b>”直接排除；</p>
          <p>第二步：有“<b>唯一边或点</b>”，优先用“<b>箭头法</b>”解题（备选“画边法”）；</p>
          <p>第三步：没有“唯一边或点”时——（1）2 个面近、1 个面远，优先用“<b>公共边</b>”；（2）3 个面近，优先用“<b>公共点</b>”。</p>
        </Callout>
        <Callout variant="tip">
          讲义中的技巧排序（含适用边界）：相对面 → 箭头法 → 公共边 → 公共点 → 画边法 → “1-4-1”变形（2-3-1 / 3-3 / 2-2）。“相邻比较”贯穿始终；立体的“外部轮廓”只用于定方向，判断仍要靠相邻关系。
        </Callout>
      </Block>
      <Block>
        <BlockTitle>2. 相对面：最快的一招，也是最容易漏的一招</BlockTitle>
        <p><b>什么是相对面？</b>折叠成正方体后<b>面对面（不能同时被看见）</b>的两个面，出现即排除。</p>
        <p>基础模型：<b>“1-4-1”展开图</b>。中间一行 4 个面绕一圈围成侧面，上、下各 1 个面分别是“上面”和“下面”。</p>
        <Callout variant="formula"><span className="formula">1-4-1 展开图：同列相隔一个面 → 相对面</span></Callout>
        <p><b>“相对面”快速记忆</b>（讲义原话）：</p>
        <PointList>
          <li>① <b>同行或同列相隔一个面</b>——是相对面；</li>
          <li>② <b>“Z 字形”两端</b>（紧邻 Z 字中线的面）——是相对面。</li>
          <li>速记：<b>中间隔 1 个，或隔 1 列，都是相对面。</b></li>
        </PointList>
        <Callout variant="tip">
          <b>真实测评：</b>优点——很快、不用动脑；缺点——实战出现少，只能排除个别选项（所以只能当第一步）。
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题1 · 六面体（相对面 · 2025 天津事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左边给定的是正方体的外表面展开图，下面哪一项<b>不能</b>由它折叠而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 348 176" role="img" aria-label="例题1展开图：1-4-1变形，左上角面与中间行第1面被一条长线贯穿，第2面有斜线，第3面空白，第4面有竖线，第4面下方为十字面">
      <g transform="translate(0,12)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={150} y={10} width={44} height={44} />
                <rect x={150} y={54} width={44} height={44} />
                <rect x={194} y={54} width={44} height={44} />
                <rect x={238} y={54} width={44} height={44} />
                <rect x={282} y={54} width={44} height={44} />
                <rect x={282} y={98} width={44} height={44} />
                <line x1={194} y1={10} x2={150} y2={98} />
                <line x1={194} y1={54} x2={238} y2={98} />
                <line x1={304} y1={54} x2={304} y2={98} />
                <line x1={304} y1={98} x2={304} y2={142} />
                <line x1={282} y1={120} x2={326} y2={120} />
              </g>
              <text x={172} y={34} fill="#ef4444" fontSize={13} textAnchor="middle">1</text>
              <text x={172} y={78} fill="#ef4444" fontSize={13} textAnchor="middle">2</text>
              <text x={216} y={78} fill="#ef4444" fontSize={13} textAnchor="middle">3</text>
              <text x={260} y={78} fill="#ef4444" fontSize={13} textAnchor="middle">4</text>
              <text x={304} y={78} fill="#ef4444" fontSize={13} textAnchor="middle">5</text>
              <text x={304} y={122} fill="#ef4444" fontSize={13} textAnchor="middle">6</text>
            </g>
      </svg><figcaption>图：例题 1 的展开图（“1-4-1”变形；面 1、2 被一条直线贯穿）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 447 129" role="img" aria-label="例题1四个选项：A正面为十字面、右面横线；B正面斜线接顶面斜线、右面斜线；C顶面有线、正面斜线；D正面横线、右面斜线">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={25} y={45} width={42} height={42} />
                <polygon points="25,45 44,31 86,31 67,45" />
                <polygon points="67,45 86,31 86,73 67,87" />
                <line x1={46} y1={45} x2={46} y2={87} />
                <line x1={25} y1={66} x2={67} y2={66} />
                <line x1={67} y1={66} x2={86} y2={52} />
                <rect x={138} y={45} width={42} height={42} />
                <polygon points="138,45 157,31 199,31 180,45" />
                <polygon points="180,45 199,31 199,73 180,87" />
                <line x1={138} y1={87} x2={159} y2={45} />
                <line x1={159} y1={45} x2={199} y2={31} />
                <line x1={180} y1={45} x2={199} y2={73} />
                <rect x={251} y={45} width={42} height={42} />
                <polygon points="251,45 270,31 312,31 293,45" />
                <polygon points="293,45 312,31 312,73 293,87" />
                <line x1={293} y1={45} x2={251} y2={87} />
                <line x1={256} y1={31} x2={300} y2={31} />
                <rect x={364} y={45} width={42} height={42} />
                <polygon points="364,45 383,31 425,31 406,45" />
                <polygon points="406,45 425,31 425,73 406,87" />
                <line x1={364} y1={66} x2={406} y2={66} />
                <line x1={364} y1={31} x2={425} y2={31} />
              </g>
              <text x={46} y={104} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={159} y={104} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={272} y={104} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={385} y={104} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>先定相对面。中间一行 4 个面（2、3、4、5）围成一圈，<b>同行隔一个</b>即为相对面 → <b>2 与 4 相对</b>、<b>3 与 5 相对</b>；上、下两个“1”分处第 1 列与第 4 列，折起后分别是上面与下面 → <b>1 与 6 相对</b>。<br />
              选项 C：顶面为 5（只有一条线）、正面为 3（斜线），3 与 5 是相对面，不可能同时被看见 → <b>C 不能折叠而成</b>。<br />
              其余各项用“箭头法”验算均成立（A：顶 4、正 6、右 5，其中 6 的十字线与其“6—5”公共边垂直，5 的线正好接上成一条直线；B：顶 1、正 2、右 3，面 1 与面 2 的长线越过公共边中点后，正好到 1 的“上右角”即顶—后—右公共点，与图中一致；D：顶 4、正 5、右 1，1 的线由“1—2”边中点连到顶—后—右公共点，也吻合）。
              <br /><span className="correct">答案：C</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题2 · 六面体（相对面 · 2024 广西事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>在右面的 4 个图形中，只有一个是由左面的纸板折叠而成的。你需要选出正确的一个。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 230 170" role="img" aria-label="例题2展开图十字形：上面为带黑点的面，中间行依次是空白、斜线、黑色三角、黑色圆面，下面为小黑三角面">
      <g transform="translate(0,12)">
              <defs><pattern id="L6-h2" width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={7} stroke="#6b7280" strokeWidth={1.4} /></pattern></defs>
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={166} y={10} width={42} height={42} />
                <rect x={40} y={52} width={42} height={42} />
                <rect x={82} y={52} width={42} height={42} />
                <rect x={124} y={52} width={42} height={42} />
                <rect x={166} y={52} width={42} height={42} />
                <rect x={166} y={94} width={42} height={42} />
              </g>
              <rect x={82} y={52} width={42} height={42} fill="url(#L6-h2)" stroke="none" />
              <polygon points="124,52 166,94 124,94" fill="#1f2937" />
              <circle cx={187} cy={73} r={16} fill="#1f2937" />
              <circle cx={187} cy={31} r={8} fill="#1f2937" />
              <line x1={187} y1={10} x2={187} y2={23} stroke="#1f2937" strokeWidth={2} />
              <polygon points="178,129 196,129 187,115" fill="#1f2937" />
              <g stroke="#1f2937" strokeWidth={1.6} fill="none">
                <rect x={166} y={10} width={42} height={42} />
                <rect x={40} y={52} width={42} height={42} />
                <rect x={82} y={52} width={42} height={42} />
                <rect x={124} y={52} width={42} height={42} />
                <rect x={166} y={52} width={42} height={42} />
                <rect x={166} y={94} width={42} height={42} />
              </g>
              <text x={61} y={78} fill="#2563eb" fontSize={13} textAnchor="middle">2</text>
              <text x={103} y={78} fill="#2563eb" fontSize={13} textAnchor="middle">3</text>
              <text x={145} y={78} fill="#2563eb" fontSize={13} textAnchor="middle">4</text>
              <text x={187} y={78} fill="#2563eb" fontSize={13} textAnchor="middle">5</text>
              <text x={187} y={34} fill="#2563eb" fontSize={13} textAnchor="middle">1</text>
              <text x={187} y={120} fill="#2563eb" fontSize={13} textAnchor="middle">6</text>
            </g>
      </svg><figcaption>图：例题 2 的展开图（1-4-1 十字形；面 1 黑点、面 2 空白、面 3 斜线、面 4 黑三角、面 5 黑圆、面 6 小三角）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 444 133" role="img" aria-label="例题2四个选项：A顶面斜线、正面空白、右面黑圆；B顶面白点、正面斜线、右面黑三角；C顶面黑块、正面小三角、右面空白；D顶面黑块、正面空白、右面小三角">
              <defs><pattern id="L6-h3" width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={6} stroke="#6b7280" strokeWidth={1.3} /></pattern></defs>
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={28} y={48} width={40} height={40} />
                <polygon points="28,48 46,34 86,34 68,48" />
                <polygon points="68,48 86,34 86,74 68,88" />
                <rect x={140} y={48} width={40} height={40} />
                <polygon points="140,48 158,34 198,34 180,48" />
                <polygon points="180,48 198,34 198,74 180,88" />
                <rect x={252} y={48} width={40} height={40} />
                <polygon points="252,48 270,34 310,34 292,48" />
                <polygon points="292,48 310,34 310,74 292,88" />
                <rect x={364} y={48} width={40} height={40} />
                <polygon points="364,48 382,34 422,34 404,48" />
                <polygon points="404,48 422,34 422,74 404,88" />
              </g>
              <polygon points="28,48 68,48 68,74 46,34" fill="url(#L6-h3)" stroke="none" />
              <ellipse cx={74} cy={66} rx={8} ry={13} fill="#1f2937" />
              <polygon points="180,48 180,88 198,74" fill="#1f2937" />
              <circle cx={170} cy={42} r={5} fill="#1f2937" />
              <polygon points="252,48 292,34 292,48" fill="#1f2937" />
              <polygon points="272,80 282,68 292,80" fill="#1f2937" />
              <polygon points="364,48 404,34 404,48" fill="#1f2937" />
              <polygon points="412,62 404,72 412,82" fill="#1f2937" />
              <text x={48} y={108} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={160} y={108} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={272} y={108} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={384} y={108} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>展开图是 1-4-1。中间行 4 个面为 2（空白）、3（斜线）、4（黑三角）、5（黑圆），<b>2 与 4 相对、3 与 5 相对</b>；上、下同在第 4 列 → <b>1（黑点）与 6（小三角）相对</b>。<br />
              A 项同时出现 3 与 5（相对面）→ 排除；C 项同时出现 2 与 4（相对面）→ 排除；<br />
              D 项出现 2、5、6：三面互邻没问题，但用箭头法定方向可发现面 6 的小三角指向错误（展开图中 ▲ 尖指向面 5，折起后应指向“5—6”公共边即右上，而 D 中尖背向 5）→ 排除；<br />
              B 项为 1、3、4 三个互邻面：顶面黑点（1）、正面斜线（3）、右面黑三角（4）——黑点、斜线、黑三角之间的相对方向与展开图折起后一致（1 在 3 的正上方，4 在 3 的右侧）→ 正确。
              <br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>3. 箭头法：<span>找唯一，定方向</span></BlockTitle>
        <Callout variant="formula"><span className="formula">口诀：找唯一，定方向</span></Callout>
        <PointList>
          <li>① 结合选项，找一个<b>唯一点或唯一边</b>；</li>
          <li>② 以唯一点或唯一边作为参照物，<b>画出箭头方向</b>。</li>
        </PointList>
        <p><b>怎么找“唯一”？</b>（都是针对选项里的面去找）</p>
        <PointList>
          <li><b>唯一点</b>：某个面上有独一无二的点/角（如黑三角的尖、直角交点）；</li>
          <li><b>唯一边</b>：某个面上有独一无二的边（如唯一的斜边）；</li>
          <li><b>理解升级</b>：公共边 → 唯一边；两个面各自都有图案时可用“<b>双箭头</b>”（同时画两个箭头，一次锁定两个面）。</li>
        </PointList>
        <Callout variant="tip">
          <PointList>
            <li>可以<b>转动讲义（试卷）</b>，让箭头正上方，更好对比；</li>
            <li>思维：<b>优先看直接靠在一起的</b>面（好画、好看）；</li>
            <li>思维：<b>位置居中的面优先</b>——周边更好看、难度更低。</li>
          </PointList>
          <p><b>真实测评：</b>优点——上下左右大致方位，区分很快；缺点 1——图案都在右边时容易忽略细节（用“双箭头”解决）；缺点 2——没有直接靠着时需要移动（用“公共边”解决）。</p>
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题3 · 六面体（箭头法 · 2024 江苏）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左边给定的是六面体的外表面展开图，右边哪一项能由它折叠而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 322 116" role="img" aria-label="例题3展开图：上排E、F、T三个面，下排Y、L、V三个面，下排整体右移两格与T同列">
      <g transform="translate(0,6)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={120} y={16} width={36} height={36} />
                <rect x={156} y={16} width={36} height={36} />
                <rect x={192} y={16} width={36} height={36} />
                <rect x={192} y={52} width={36} height={36} />
                <rect x={228} y={52} width={36} height={36} />
                <rect x={264} y={52} width={36} height={36} />
              </g>
              <g fontSize={18} textAnchor="middle" fontFamily="Georgia, serif">
                <text x={138} y={42} fill="#1f2937">E</text><text x={174} y={42} fill="#1f2937">F</text><text x={210} y={42} fill="#1f2937">T</text>
                <text x={210} y={78} fill="#1f2937">Y</text><text x={246} y={78} fill="#1f2937">L</text><text x={282} y={78} fill="#1f2937">V</text>
              </g>
            </g>
      </svg><figcaption>图：例题 3 的展开图（3-3 模型：E F T / Y L V）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 457 135" role="img" aria-label="例题3四个选项：A顶面E、正面倒V、右面T；B顶面L、正面倒E、右面Y；C顶面倒E、正面L形、右面Y；D顶面V形、正面F、右面T">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={26} y={46} width={46} height={46} />
                <polygon points="26,46 47,31 93,31 72,46" />
                <polygon points="72,46 93,31 93,77 72,92" />
                <rect x={140} y={46} width={46} height={46} />
                <polygon points="140,46 161,31 207,31 186,46" />
                <polygon points="186,46 207,31 207,77 186,92" />
                <rect x={254} y={46} width={46} height={46} />
                <polygon points="254,46 275,31 321,31 300,46" />
                <polygon points="300,46 321,31 321,77 300,92" />
                <rect x={368} y={46} width={46} height={46} />
                <polygon points="368,46 389,31 435,31 414,46" />
                <polygon points="414,46 435,31 435,77 414,92" />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <line x1={42} y1={80} x2={56} y2={56} /><line x1={56} y1={56} x2={70} y2={80} />
                <line x1={83} y1={40} x2={83} y2={70} /><line x1={83} y1={40} x2={90} y2={40} />
                <line x1={150} y1={56} x2={176} y2={56} /><line x1={150} y1={74} x2={176} y2={74} /><line x1={150} y1={56} x2={150} y2={80} />
                <line x1={176} y1={46} x2={176} y2={72} /><line x1={176} y1={46} x2={183} y2={46} /><line x1={176} y1={59} x2={184} y2={59} />
                <line x1={200} y1={62} x2={214} y2={62} /><line x1={207} y1={62} x2={207} y2={76} />
                <line x1={264} y1={52} x2={290} y2={52} /><line x1={264} y1={68} x2={290} y2={68} /><line x1={290} y1={52} x2={290} y2={76} />
                <line x1={264} y1={84} x2={288} y2={84} /><line x1={284} y1={60} x2={284} y2={84} />
                <line x1={312} y1={38} x2={328} y2={38} /><line x1={320} y1={38} x2={320} y2={60} />
                <line x1={382} y1={56} x2={382} y2={82} /><line x1={382} y1={56} x2={400} y2={56} /><line x1={382} y1={69} x2={396} y2={69} />
                <line x1={378} y1={40} x2={392} y2={30} /><line x1={392} y1={30} x2={406} y2={40} />
                <line x1={422} y1={42} x2={422} y2={70} /><line x1={422} y1={42} x2={430} y2={42} />
              </g>
              <text x={49} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={163} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={277} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={391} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D（各面字母按折叠后的方向旋转）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>先找相对面。上排 E F T 三格中 <b>E 与 T 相隔一个面 → 相对</b>；下排 Y L V 三格中 <b>Y 与 V 相对</b>；余下 <b>F 与 L</b>（构成 Z 字两端）相对。<br />
              六个字面各不相同 → 用<b>箭头法</b>：以某个唯一的面（或某个字的唯一笔画）作参照画箭头，比对上下左右方位。<br />
              A 项顶面为 E、右面为 T，二者是相对面，不可能同时出现 → 排除；<br />
              B、D 项的三面组合虽不违反相对面，但用箭头法（以“E”或“F”的横竖笔画为唯一边/唯一点画箭头）比对后，对应面的旋转方向与展开图不一致 → 排除；<br />
              C 项顶面、正面、右面的三个字及其旋转方向与展开图折起后完全一致 → 正确。
              <br /><span className="correct">答案：C</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题4 · 六面体（箭头法 · 2024 江苏）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左边给定的是六面体的外表面展开图，右边哪一项能由它折叠而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 302 158" role="img" aria-label="例题4展开图2-3-1模型：上排廿、甘；中排古、占、旦；下排由">
      <g transform="translate(0,12)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={128} y={10} width={38} height={38} />
                <rect x={166} y={10} width={38} height={38} />
                <rect x={166} y={48} width={38} height={38} />
                <rect x={204} y={48} width={38} height={38} />
                <rect x={242} y={48} width={38} height={38} />
                <rect x={242} y={86} width={38} height={38} />
              </g>
              <g fontSize={17} textAnchor="middle">
                <text x={147} y={36} fill="#1f2937">廿</text><text x={185} y={36} fill="#1f2937">甘</text>
                <text x={185} y={74} fill="#1f2937">古</text><text x={223} y={74} fill="#1f2937">占</text><text x={261} y={74} fill="#1f2937">旦</text>
                <text x={261.0} y={104.4} fill="#1f2937">由</text>
              </g>
            </g>
      </svg><figcaption>图：例题 4 的展开图（2-3-1 模型）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 457 135" role="img" aria-label="例题4四个选项：A、B、C、D均为带横竖线格纹的正方体">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={26} y={44} width={46} height={46} />
                <polygon points="26,44 47,29 93,29 72,44" />
                <polygon points="72,44 93,29 93,75 72,90" />
                <rect x={140} y={44} width={46} height={46} />
                <polygon points="140,44 161,29 207,29 186,44" />
                <polygon points="186,44 207,29 207,75 186,90" />
                <rect x={254} y={44} width={46} height={46} />
                <polygon points="254,44 275,29 321,29 300,44" />
                <polygon points="300,44 321,29 321,75 300,90" />
                <rect x={368} y={44} width={46} height={46} />
                <polygon points="368,44 389,29 435,29 414,44" />
                <polygon points="414,44 435,29 435,75 414,90" />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <line x1={42} y1={29} x2={42} y2={44} /><line x1={60} y1={37} x2={60} y2={52} />
                <line x1={26} y1={58} x2={72} y2={58} /><line x1={38} y1={44} x2={38} y2={90} /><line x1={58} y1={44} x2={58} y2={90} />
                <line x1={80} y1={52} x2={80} y2={66} /><line x1={84} y1={58} x2={93} y2={58} />
                <line x1={156} y1={29} x2={156} y2={44} /><line x1={174} y1={37} x2={174} y2={52} />
                <line x1={140} y1={58} x2={186} y2={58} /><line x1={152} y1={44} x2={152} y2={90} /><line x1={172} y1={44} x2={172} y2={90} />
                <line x1={194} y1={58} x2={207} y2={58} /><line x1={200} y1={44} x2={200} y2={58} />
                <line x1={270} y1={29} x2={270} y2={44} /><line x1={288} y1={37} x2={288} y2={52} />
                <line x1={254} y1={58} x2={300} y2={58} /><line x1={266} y1={44} x2={266} y2={90} /><line x1={286} y1={44} x2={286} y2={90} />
                <line x1={278} y1={44} x2={278} y2={90} />
                <line x1={384} y1={37} x2={384} y2={52} /><line x1={402} y1={37} x2={402} y2={52} />
                <line x1={368} y1={66} x2={414} y2={66} /><line x1={381} y1={44} x2={381} y2={90} /><line x1={401} y1={44} x2={401} y2={90} />
                <line x1={422} y1={58} x2={435} y2={58} /><line x1={434} y1={58} x2={434} y2={72} />
              </g>
              <text x={49} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={163} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={277} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={391} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D（“廿/甘/古/占/旦/由”的不同方向组合）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>展开图为 2-3-1：上排 廿、甘；中排 古、占、旦；下排 由。<br />
              找相对面：中排 古—占—旦 三格 → <b>古 与 旦 相对</b>；<b>廿 与 占 相对</b>（廿 与 占 构成 Z 字两端）；<b>甘 与 由 相对</b>。<br />
              看选项：B、C、D 三个面里都出现了相对面（如出现“廿、占”或“古、旦”同时可见），直接排除；A 项只出现 廿、甘、由 中互邻的三个面，且各字的横竖笔画方向与折叠后一致 → 正确。
              <br /><span className="correct">答案：A</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题5 · 六面体（立→展，箭头法 · 2025 江苏）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左边给定的是一个立方体，右边哪一项可能是它的外表面展开图？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 288 172" role="img" aria-label="例题5立体图：正方体顶面、正面、右面各有一个黑色箭头">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={150} y={70} width={80} height={80} />
                <polygon points="150,70 186,42 266,42 230,70" />
                <polygon points="230,70 266,42 266,122 230,150" />
              </g>
              <g stroke="#1f2937" strokeWidth={6} fill="none" strokeLinecap="round">
                <line x1={246} y1={56} x2={192} y2={58} />
                <line x1={192} y1={58} x2={204} y2={52} />
                <line x1={192} y1={58} x2={202} y2={64} />
                <line x1={190} y1={82} x2={190} y2={128} />
                <line x1={190} y1={128} x2={184} y2={116} />
                <line x1={190} y1={128} x2={196} y2={116} />
                <line x1={188} y1={100} x2={214} y2={86} />
              </g>
              <g stroke="#1f2937" strokeWidth={6} fill="none" strokeLinecap="round">
                <line x1={192} y1={76} x2={214} y2={76} />
              </g>
              <g stroke="#1f2937" strokeWidth={6} fill="none" strokeLinecap="round">
                <line x1={248} y1={78} x2={248} y2={126} />
                <line x1={248} y1={126} x2={242} y2={114} />
                <line x1={248} y1={126} x2={254} y2={114} />
              </g>
            </svg><figcaption>图：例题 5 的立体图（三个可见面各有一个黑色箭头）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 494 145.2" role="img" aria-label="例题5四个选项：均为带箭头图案的141展开图">
      <g transform="translate(2,8)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={20} y={14} width={30} height={30} /><rect x={20} y={44} width={30} height={30} />
                <rect x={50} y={44} width={30} height={30} /><rect x={80} y={44} width={30} height={30} />
                <rect x={110} y={44} width={30} height={30} /><rect x={110} y={74} width={30} height={30} />
                <rect x={140} y={14} width={30} height={30} /><rect x={140} y={44} width={30} height={30} />
                <rect x={170} y={44} width={30} height={30} /><rect x={200} y={44} width={30} height={30} />
                <rect x={230} y={44} width={30} height={30} /><rect x={230} y={74} width={30} height={30} />
                <rect x={260} y={14} width={30} height={30} /><rect x={260} y={44} width={30} height={30} />
                <rect x={290} y={44} width={30} height={30} /><rect x={320} y={44} width={30} height={30} />
                <rect x={350} y={44} width={30} height={30} /><rect x={350} y={74} width={30} height={30} />
                <rect x={380} y={14} width={30} height={30} /><rect x={380} y={44} width={30} height={30} />
                <rect x={410} y={44} width={30} height={30} /><rect x={440} y={44} width={30} height={30} />
              </g>
              <g stroke="#1f2937" strokeWidth={2.4} fill="none" strokeLinecap="round">
                <line x1={35} y1={20} x2={35} y2={38} /><line x1={35} y1={38} x2={31} y2={31} /><line x1={35} y1={38} x2={39} y2={31} />
                <line x1={27} y1={59} x2={43} y2={59} /><line x1={27} y1={59} x2={33} y2={54} /><line x1={27} y1={59} x2={33} y2={64} />
                <line x1={65} y1={52} x2={65} y2={66} /><line x1={57} y1={59} x2={73} y2={59} />
                <line x1={88} y1={59} x2={102} y2={59} /><line x1={102} y1={59} x2={95} y2={54} /><line x1={102} y1={59} x2={95} y2={64} />
                <line x1={125} y1={59} x2={125} y2={45} /><line x1={125} y1={45} x2={120} y2={51} /><line x1={125} y1={45} x2={130} y2={51} />
                <line x1={125} y1={66} x2={125} y2={88} /><line x1={125} y1={88} x2={120} y2={81} /><line x1={125} y1={88} x2={130} y2={81} />
              </g>
              <text x={35} y={112} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={155} y={112} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={275} y={112} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={395} y={112} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（箭头方向为示意还原）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>立体图三个可见面各有一个箭头：“上面”的箭头指向左后，“正面”的箭头向下，“右面”的箭头向下。折成平面展开图后，<b>三个箭头之间的方向关系不能变</b>。<br />
              用箭头法：以“正面（向下箭头）”为唯一参照，沿公共边平移，看另外两个箭头应指向哪里。A、B、C 的箭头排布在平移后都会出现反转或错位；只有 D 中三箭头的相对方向与立体图一致（长条中箭头首尾呼应，折起后正好构成“上左后、正下、右下”）→ 正确。
              <br /><span className="correct">答案：D</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
