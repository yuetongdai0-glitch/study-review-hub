import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 6 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S6Part2(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>4. 公共边：两个面共用同一条边</BlockTitle>
        <p><b>什么是公共边？</b>公共边是两个图形共同拥有的边。</p>
        <Callout variant="formula"><span className="formula">口诀：构成直角的两条边是同一个边 / 一列（行）连着 4 个面，两端是同一条边 / “直角边”随便“滚”</span></Callout>
        <p><b>“公共边”快速记忆：</b></p>
        <PointList>
          <li>① <b>构成直角的两条边</b>——折起后是同一条边；</li>
          <li>② <b>一列/一行连着 4 个面的两端</b>——是同一条边；</li>
          <li>③ <b>“直角边”随便“滚”</b>（1-4-1 里，直角处的边可以沿圈滚动着找）。</li>
        </PointList>
        <Callout variant="tip">
          <b>真实测评：</b>优点——公共边周边图案，区分很快；缺点——两边的图案一样时，左右容易混淆（<b>搭配箭头法</b>可以解决）。<br />
          因此得出结论：<b>箭头法（主）+ 公共边（辅）</b>，五星推荐。
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题6 · 六面体（立→展，公共边 · 2024 四川事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左边给定的纸盒能由下列选项折叠而成的是。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 288 162" role="img" aria-label="例题6立体图：正方体三个可见面各有一条斜线">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={150} y={60} width={80} height={80} />
                <polygon points="150,60 186,32 266,32 230,60" />
                <polygon points="230,60 266,32 266,112 230,140" />
                <line x1={150} y1={60} x2={230} y2={140} />
                <line x1={186} y1={32} x2={266} y2={112} />
                <line x1={150} y1={140} x2={230} y2={60} />
              </g>
            </svg><figcaption>图：例题 6 的立体图（三个可见面各有一条对角斜线）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 448 143" role="img" aria-label="例题6四个选项：均为含斜线的展开图">
      <g transform="translate(6,4)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={16} y={48} width={30} height={30} /><rect x={46} y={48} width={30} height={30} />
                <rect x={76} y={48} width={30} height={30} /><rect x={106} y={48} width={30} height={30} />
                <rect x={76} y={18} width={30} height={30} /><rect x={76} y={78} width={30} height={30} />
                <rect x={160} y={48} width={30} height={30} /><rect x={190} y={48} width={30} height={30} />
                <rect x={220} y={48} width={30} height={30} /><rect x={250} y={48} width={30} height={30} />
                <rect x={220} y={18} width={30} height={30} /><rect x={250} y={78} width={30} height={30} />
                <rect x={300} y={48} width={30} height={30} /><rect x={330} y={48} width={30} height={30} />
                <rect x={360} y={48} width={30} height={30} /><rect x={330} y={18} width={30} height={30} />
                <rect x={390} y={48} width={30} height={30} /><rect x={390} y={78} width={30} height={30} />
                <line x1={106} y1={48} x2={136} y2={78} />
                <line x1={220} y1={48} x2={250} y2={78} /><line x1={250} y1={48} x2={220} y2={78} />
                <line x1={360} y1={48} x2={390} y2={78} /><line x1={330} y1={48} x2={360} y2={78} />
                <line x1={390} y1={108} x2={420} y2={78} />
              </g>
              <text x={76} y={114} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={220} y={114} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={345} y={114} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={400} y={114} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（斜线位置示意还原）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>三个可见面各有一条斜线。以立体图中“三条斜线共用一个顶点、其中一条在顶面”为参照，用<b>公共边</b>把展开图上的斜线“滚”到一起比对：<br />
              B、C、D 折起后斜线的走向（与公共边的尖角位置）都与立体图对不上；<br />
              A 项折起后，顶面斜线与正面斜线正好在公共边上“共点”，与立体图一致 → 正确。
              <br /><span className="correct">答案：A</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题7 · 六面体（公共边 · 2024 浙江）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左边给定的是纸盒的外表面展开图，右边哪项能够由它折叠而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 326 182" role="img" aria-label="例题7展开图十字形：顶面与中间四个面、下面一个面，各面含对角线与交叉线">
      <g transform="translate(0,12)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={120} y={10} width={46} height={46} /><rect x={120} y={56} width={46} height={46} />
                <rect x={166} y={56} width={46} height={46} /><rect x={212} y={56} width={46} height={46} />
                <rect x={258} y={56} width={46} height={46} /><rect x={212} y={102} width={46} height={46} />
                <line x1={120} y1={10} x2={166} y2={56} />
                <line x1={120} y1={56} x2={166} y2={102} /><line x1={166} y1={56} x2={120} y2={102} />
                <line x1={166} y1={56} x2={212} y2={102} /><line x1={212} y1={56} x2={166} y2={102} />
                <line x1={212} y1={56} x2={258} y2={102} />
                <line x1={212} y1={102} x2={258} y2={56} />
                <line x1={212} y1={102} x2={258} y2={148} />
                <line x1={258} y1={102} x2={212} y2={148} />
                <line x1={120} y1={56} x2={166} y2={56} />
              </g>
            </g>
      </svg><figcaption>图：例题 7 的展开图（十字形；各面为对角线与交叉线组合）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 457 135" role="img" aria-label="例题7四个选项：均为含对角线交叉线的正方体">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={26} y={46} width={46} height={46} /><polygon points="26,46 47,31 93,31 72,46" /><polygon points="72,46 93,31 93,77 72,92" />
                <rect x={140} y={46} width={46} height={46} /><polygon points="140,46 161,31 207,31 186,46" /><polygon points="186,46 207,31 207,77 186,92" />
                <rect x={254} y={46} width={46} height={46} /><polygon points="254,46 275,31 321,31 300,46" /><polygon points="300,46 321,31 321,77 300,92" />
                <rect x={368} y={46} width={46} height={46} /><polygon points="368,46 389,31 435,31 414,46" /><polygon points="414,46 435,31 435,77 414,92" />
                <line x1={26} y1={92} x2={72} y2={46} /><line x1={93} y1={31} x2={93} y2={77} strokeWidth={2} />
                <line x1={140} y1={92} x2={186} y2={46} /><line x1={186} y1={46} x2={186} y2={92} />
                <line x1={254} y1={92} x2={300} y2={46} /><line x1={300} y1={46} x2={254} y2={92} />
                <line x1={254} y1={46} x2={300} y2={92} strokeWidth={2} />
                <line x1={368} y1={92} x2={414} y2={46} /><line x1={368} y1={46} x2={414} y2={92} />
              </g>
              <text x={49} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={163} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={277} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={391} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>展开图为十字形 1-4-1，中间一行四个面绕成侧面。<b>公共边也是唯一的</b>——每一对相邻面之间的边只有一条，用它来判断线（斜线/交叉线）越过公共边后能否接上。<br />
              A、B、D 折起后，斜线与交叉线的端点落在公共边上的位置与展开图不符（线没有接上或方向反转）；<br />
              C 项三个可见面的线条走向及交点位置与折叠后完全吻合 → 正确。
              <br /><span className="correct">答案：C</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>5. 公共点：三个面交汇处的那一个点</BlockTitle>
        <PointList>
          <li><b>相邻三个面的公共点是唯一的</b>——所以它天然是一个“唯一点”；</li>
          <li><b>折叠前后相邻关系（公共点引出的线或图形）保持不变</b>。</li>
        </PointList>
        <Callout variant="tip">
          <b>真实测评：</b>优点——① 唯一性，不用纠结选哪个公共边；② 图案和线条排除快。<br />
          缺点——三个面的相对位置（顺时针还是逆时针）区分不了，需要靠箭头法/画边法补。
        </Callout>
        <p>适用信号：<b>没有“唯一”，且三个面离得很近</b> → 优先用公共点。</p>
      
        <Example>
          <ExampleHeader>📝 例题8 · 六面体（公共点 · 2025 山东事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列给定的立体图形，其外表面展开图可能是。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 292 150" role="img" aria-label="例题8立体图：正方体三面各有一条折线，三线在公共点交汇">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={160} y={52} width={76} height={76} />
                <polygon points="160,52 194,26 270,26 236,52" />
                <polygon points="236,52 270,26 270,102 236,128" />
                <line x1={160} y1={52} x2={198} y2={90} />
                <line x1={236} y1={52} x2={198} y2={90} />
                <line x1={236} y1={52} x2={252} y2={68} />
                <line x1={236} y1={52} x2={236} y2={128} />
              </g>
              <circle cx={236} cy={52} r={4} fill="#ef4444" stroke="none" />
            </svg><figcaption>图：例题 8 的立体图（红线处为三面公共点）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 452 147" role="img" aria-label="例题8四个选项：均为含三角、半圆、折线的展开图，橙色框为选定面">
      <g transform="translate(2,2)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={20} y={46} width={26} height={26} /><rect x={46} y={46} width={26} height={26} />
                <rect x={46} y={20} width={26} height={26} /><rect x={72} y={20} width={26} height={26} />
                <rect x={72} y={46} width={26} height={26} /><rect x={46} y={72} width={26} height={26} />
                <rect x={130} y={46} width={26} height={26} /><rect x={156} y={46} width={26} height={26} />
                <rect x={156} y={20} width={26} height={26} /><rect x={182} y={20} width={26} height={26} />
                <rect x={182} y={46} width={26} height={26} /><rect x={156} y={72} width={26} height={26} />
                <rect x={240} y={46} width={26} height={26} /><rect x={266} y={46} width={26} height={26} />
                <rect x={266} y={20} width={26} height={26} /><rect x={266} y={72} width={26} height={26} />
                <rect x={292} y={46} width={26} height={26} /><rect x={292} y={72} width={26} height={26} />
                <rect x={350} y={46} width={26} height={26} /><rect x={376} y={46} width={26} height={26} />
                <rect x={376} y={20} width={26} height={26} /><rect x={402} y={20} width={26} height={26} />
                <rect x={376} y={72} width={26} height={26} /><rect x={402} y={72} width={26} height={26} />
              </g>
              <g stroke="#1f2937" strokeWidth={1.6} fill="none">
                <path d="M72 46 A13 13 0 0 1 72 72" />
                <line x1={46} y1={72} x2={72} y2={46} />
                <path d="M26 46 A13 13 0 0 1 26 72" />
                <line x1={156} y1={20} x2={182} y2={46} />
                <line x1={182} y1={46} x2={156} y2={72} />
                <path d="M130 46 A13 13 0 0 1 130 72" />
                <path d="M266 20 A13 13 0 0 1 266 46" />
                <line x1={240} y1={72} x2={266} y2={46} />
                <line x1={266} y1={46} x2={292} y2={72} />
                <path d="M350 72 A13 13 0 0 1 350 46" />
                <line x1={376} y1={20} x2={402} y2={46} />
                <line x1={402} y1={46} x2={376} y2={72} />
              </g>
              <text x={59} y={120} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={169} y={120} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={279} y={120} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={389} y={120} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（三角、半圆、折线位置示意还原）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>立体图三面很近、而且没有明显“唯一”的点或边 → 用<b>公共点</b>：三个面交汇的那个点是唯一的，折叠前后“从公共点引出的线”不变。<br />
              把立体图公共点处的三条线（一条走向左前、一条走向右前、一条竖直向下）与各选项展开图对应的三面交点比对：B、C、D 在对应公共点处引出的线数目/方向都对不上；<br />
              A 项在对应公共点处的三条线方向与立体图一致 → 正确。
              <br /><span className="correct">答案：A</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题9 · 六面体（公共点 · 2025 联考事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左图为给定正方体纸盒的外表面展开图，下列选项中哪一个能由其折叠而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 324 182" role="img" aria-label="例题9展开图十字形：多面为交叉线，左侧面有黑色三角，下面有灰色三角">
      <g transform="translate(0,14)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={118} y={8} width={46} height={46} /><rect x={118} y={54} width={46} height={46} />
                <rect x={164} y={54} width={46} height={46} /><rect x={210} y={54} width={46} height={46} />
                <rect x={256} y={54} width={46} height={46} /><rect x={164} y={100} width={46} height={46} />
              </g>
              <polygon points="118,54 118,100 164,54" fill="#1f2937" />
              <polygon points="164,100 210,100 164,146" fill="#6b7280" />
              <g stroke="#1f2937" strokeWidth={1.8} fill="none">
                <line x1={118} y1={8} x2={164} y2={54} /><line x1={164} y1={8} x2={118} y2={54} />
                <line x1={164} y1={54} x2={210} y2={100} /><line x1={210} y1={54} x2={164} y2={100} />
                <line x1={210} y1={54} x2={256} y2={100} /><line x1={256} y1={54} x2={210} y2={100} />
                <line x1={118} y1={54} x2={164} y2={100} />
                <line x1={210} y1={100} x2={256} y2={54} />
              </g>
            </g>
      </svg><figcaption>图：例题 9 的展开图（黑色三角在左侧面、灰色三角在下面）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 457 135" role="img" aria-label="例题9四个选项：正方体正面、右面为含黑白三角与交叉线的图形">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={26} y={46} width={46} height={46} /><polygon points="26,46 47,31 93,31 72,46" /><polygon points="72,46 93,31 93,77 72,92" />
                <rect x={140} y={46} width={46} height={46} /><polygon points="140,46 161,31 207,31 186,46" /><polygon points="186,46 207,31 207,77 186,92" />
                <rect x={254} y={46} width={46} height={46} /><polygon points="254,46 275,31 321,31 300,46" /><polygon points="300,46 321,31 321,77 300,92" />
                <rect x={368} y={46} width={46} height={46} /><polygon points="368,46 389,31 435,31 414,46" /><polygon points="414,46 435,31 435,77 414,92" />
              </g>
              <polygon points="26,46 26,92 72,92" fill="#1f2937" />
              <polygon points="140,46 140,92 186,92" fill="#1f2937" />
              <polygon points="254,46 254,92 300,92" fill="#6b7280" />
              <polygon points="368,46 368,92 414,92" fill="#1f2937" />
              <g stroke="#1f2937" strokeWidth={1.8} fill="none">
                <line x1={26} y1={92} x2={72} y2={46} />
                <line x1={140} y1={46} x2={186} y2={92} />
                <line x1={300} y1={31} x2={300} y2={77} />
                <line x1={368} y1={46} x2={414} y2={92} />
                <line x1={72} y1={46} x2={93} y2={66} />
                <line x1={186} y1={46} x2={207} y2={66} />
              </g>
              <text x={49} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={163} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={277} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={391} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>展开图中有黑三角（左面）与灰三角（下面）“位置很近”，且面上图案多为交叉线，没有明显唯一 → 用<b>公共点</b>。<br />
              关键点：黑三角、灰三角与某一交叉面的<b>三面公共点</b>只有一个。折叠后从这个公共点引出的线（黑三角的一条边 + 交叉线的一段）必须同时出现，且方向一致。<br />
              A、C、D 在对应公共点处引出的线条数目或方向都不符（C 甚至把灰三角与交叉线的相对位置放反）；B 项黑三角的直角边、交叉线交点与公共点的位置关系与展开图完全一致 → 正确。
              <br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题10 · 六面体（6 个面都一样 → 找“特殊关系”· 2024 山东）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左图是给定纸盒的外表面展开图，下面哪一项能由它折叠而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 286 170" role="img" aria-label="例题10展开图：阶梯形，各面均为含黑白小三角与线条的面">
      <g transform="translate(0,14)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={96} y={8} width={42} height={42} /><rect x={138} y={8} width={42} height={42} />
                <rect x={138} y={50} width={42} height={42} /><rect x={180} y={50} width={42} height={42} />
                <rect x={222} y={50} width={42} height={42} /><rect x={222} y={92} width={42} height={42} />
              </g>
              <polygon points="96,8 138,8 96,50" fill="#1f2937" />
              <polygon points="180,50 222,50 222,92" fill="#1f2937" />
              <polygon points="222,92 264,92 264,134" fill="#1f2937" />
              <g stroke="#1f2937" strokeWidth={1.8} fill="none">
                <line x1={96} y1={8} x2={138} y2={50} />
                <line x1={138} y1={50} x2={180} y2={92} />
                <line x1={180} y1={8} x2={180} y2={50} />
                <line x1={222} y1={50} x2={264} y2={92} />
                <line x1={96} y1={50} x2={138} y2={50} />
                <line x1={222} y1={50} x2={222} y2={92} />
              </g>
            </g>
      </svg><figcaption>图：例题 10 的展开图（阶梯形；6 个面图案相似 → 必须找“特殊关系”）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 457 135" role="img" aria-label="例题10四个选项：正方体各面为黑白小三角与线条">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={26} y={46} width={46} height={46} /><polygon points="26,46 47,31 93,31 72,46" /><polygon points="72,46 93,31 93,77 72,92" />
                <rect x={140} y={46} width={46} height={46} /><polygon points="140,46 161,31 207,31 186,46" /><polygon points="186,46 207,31 207,77 186,92" />
                <rect x={254} y={46} width={46} height={46} /><polygon points="254,46 275,31 321,31 300,46" /><polygon points="300,46 321,31 321,77 300,92" />
                <rect x={368} y={46} width={46} height={46} /><polygon points="368,46 389,31 435,31 414,46" /><polygon points="414,46 435,31 435,77 414,92" />
              </g>
              <polygon points="26,46 72,46 72,92" fill="#1f2937" opacity="0.85" transform="translate(0,0)" />
              <polygon points="26,92 72,92 26,46" fill="#1f2937" />
              <polygon points="140,46 186,92 186,46" fill="#1f2937" />
              <polygon points="254,92 300,92 300,46" fill="#1f2937" />
              <polygon points="368,46 414,46 414,92" fill="#1f2937" />
              <g stroke="#1f2937" strokeWidth={1.8} fill="none">
                <line x1={26} y1={46} x2={72} y2={92} />
                <line x1={140} y1={46} x2={186} y2={92} />
                <line x1={254} y1={46} x2={300} y2={92} />
                <line x1={368} y1={46} x2={414} y2={92} />
                <line x1={72} y1={46} x2={93} y2={74} />
                <line x1={186} y1={46} x2={207} y2={74} />
                <line x1={300} y1={46} x2={321} y2={74} />
                <line x1={414} y1={46} x2={435} y2={74} />
              </g>
              <text x={49} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={163} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={277} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={391} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D（黑白三角位置示意还原）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>6 个面长得都差不多（都有黑三角 + 斜线）→ <b>不能看图案本身，要找“特殊关系”</b>：先定相对面，再看相邻面的<b>黑白三角朝向</b>是否与展开图一致。<br />
              A、C、D 折起后，黑三角的“尖”相对公共边的方向都反了；只有 B 项三个可见面的黑三角朝向组合与展开图相符 → 正确。
              <br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>6. 拔高：图形唯一性、外形轮廓与“特殊关系”</BlockTitle>
        <PointList>
          <li><b>利用图形的唯一性做题（箭头法）</b>：同一个立方体的不同视角题，面与面的位置关系不变，把“唯一的面”当作参照即可代入选项。</li>
          <li><b>外部轮廓定方向</b>：只能帮我们确定“哪个方向是哪个方向”，判断相邻关系时仍要回到箭头法/公共边。</li>
          <li><b>6 个面都一样 → 找“特殊关系”</b>：找那个特殊的角、特殊的尖，或者黑白块拼成的那条唯一的边。</li>
          <li><b>黑白色块粘成的长方体</b>：核心是“<b>公共边两边的颜色保持一致</b>”（两边的格子颜色必须接得上）。</li>
        </PointList>
      
        <Example>
          <ExampleHeader>📝 例题11 · 六面体（同一立方体不同视角 · 2025 上海）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>以下是同一个立方体的不同视角，则“？”处的图形是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 438 112" role="img" aria-label="例题11：四个正方体为同一立方体不同视角，第四个体为问号">
      <g transform="translate(6,0)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={16} y={46} width={44} height={44} /><polygon points="16,46 36,31 80,31 60,46" /><polygon points="60,46 80,31 80,75 60,90" />
                <rect x={126} y={46} width={44} height={44} /><polygon points="126,46 146,31 190,31 170,46" /><polygon points="170,46 190,31 190,75 170,90" />
                <rect x={236} y={46} width={44} height={44} /><polygon points="236,46 256,31 300,31 280,46" /><polygon points="280,46 300,31 300,75 280,90" />
                <rect x={346} y={46} width={44} height={44} /><polygon points="346,46 366,31 410,31 390,46" /><polygon points="390,46 410,31 410,75 390,90" />
              </g>
              <g stroke="#1f2937" strokeWidth={2.2} fill="none">
                <line x1={24} y1={52} x2={24} y2={84} /><line x1={24} y1={52} x2={52} y2={84} />
                <line x1={52} y1={82} x2={52} y2={62} />
                <line x1={134} y1={52} x2={150} y2={80} /><line x1={150} y1={80} x2={166} y2={52} />
                <line x1={174} y1={52} x2={186} y2={84} />
                <line x1={244} y1={52} x2={272} y2={84} /><line x1={272} y1={52} x2={244} y2={84} />
                <line x1={286} y1={52} x2={286} y2={84} />
                <text x={368} y={80} fill="#1f2937" fontSize={30} textAnchor="middle">?</text>
              </g>
            </g>
      </svg><figcaption>图：例题 11 的四个视角（第 4 个为“？”）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 420 111" role="img" aria-label="例题11四个选项：小于号、E、山、V">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" strokeWidth={2.2} fill="none">
                <line x1={58} y1={20} x2={34} y2={44} /><line x1={34} y1={44} x2={58} y2={68} />
                <line x1={160} y1={20} x2={160} y2={68} /><line x1={160} y1={20} x2={188} y2={20} />
                <line x1={160} y1={44} x2={186} y2={44} /><line x1={160} y1={68} x2={188} y2={68} />
                <line x1={270} y1={20} x2={270} y2={44} /><line x1={270} y1={44} x2={296} y2={44} />
                <line x1={296} y1={44} x2={296} y2={20} /><line x1={270} y1={44} x2={270} y2={68} />
                <line x1={296} y1={44} x2={296} y2={68} />
                <line x1={374} y1={20} x2={386} y2={68} /><line x1={386} y1={68} x2={398} y2={20} />
              </g>
              <text x={46} y={84} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={172} y={84} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={283} y={84} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={386} y={84} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A（&lt;） / B（E） / C（山） / D（V）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>同一个立方体的不同视角 → <b>图形位置关系不变</b>，用“<b>代入选项</b>”的办法试。<br />
              由前三个视角可以先锁定各面之间的相邻顺序（例如“N”与“V”相邻、“X”与“N”相邻，且同一个字的斜边始终朝着同一条边，“V”与“X”的开口方向也可互相印证）。<br />
              把 B、C、D 依次代入，都会在某个视角上出现相邻关系矛盾（B 的 E 朝向、C 的“山”缺口方向、D 的 V 开口方向都对不上）；只有 A 项（&lt;）代入后四个视角能同时自洽 → 正确。
              <br /><span className="correct">答案：A</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题12 · 六面体（图形唯一性 · 2024 广东事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列左边给定的是正方体表面展开图，右边哪项能由它折叠而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 228 154" role="img" aria-label="例题12展开图：多格构成，每格内有小三角和圆点">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={70} y={30} width={34} height={34} /><rect x={70} y={64} width={34} height={34} />
                <rect x={104} y={64} width={34} height={34} /><rect x={138} y={64} width={34} height={34} />
                <rect x={172} y={64} width={34} height={34} /><rect x={104} y={98} width={34} height={34} />
              </g>
              <g stroke="#1f2937" strokeWidth={1.8} fill="none">
                <polygon points="76,36 96,36 86,52" />
                <polygon points="78,72 98,72 88,88" /><circle cx={94} cy={80} r={5} fill="#1f2937" />
                <polygon points="112,70 132,70 122,86" /><polygon points="146,70 166,70 156,86" />
                <polygon points="180,70 200,70 190,86" /><circle cx={194} cy={90} r={5} fill="#1f2937" />
                <polygon points="112,104 132,104 122,120" />
                <polygon points="180,104 200,104 190,120" />
              </g>
            </svg><figcaption>图：例题 12 的展开图（各面为小三角、圆点的组合）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 460 135" role="img" aria-label="例题12四个选项：正方体每面分成四格，格内为小三角或圆点">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={26} y={44} width={48} height={48} /><polygon points="26,44 48,28 96,28 74,44" /><polygon points="74,44 96,28 96,76 74,92" />
                <rect x={140} y={44} width={48} height={48} /><polygon points="140,44 162,28 210,28 188,44" /><polygon points="188,44 210,28 210,76 188,92" />
                <rect x={254} y={44} width={48} height={48} /><polygon points="254,44 276,28 324,28 302,44" /><polygon points="302,44 324,28 324,76 302,92" />
                <rect x={368} y={44} width={48} height={48} /><polygon points="368,44 390,28 438,28 416,44" /><polygon points="416,44 438,28 438,76 416,92" />
              </g>
              <g stroke="#1f2937" strokeWidth={1.6} fill="none">
                <line x1={50} y1={44} x2={50} y2={92} /><line x1={26} y1={68} x2={74} y2={68} />
                <polygon points="33,50 43,50 38,60" fill="#1f2937" />
                <polygon points="33,74 43,74 38,84" />
                <line x1={164} y1={44} x2={164} y2={92} /><line x1={140} y1={68} x2={188} y2={68} />
                <polygon points="147,50 157,50 152,60" />
                <polygon points="147,74 157,74 152,84" />
                <line x1={278} y1={44} x2={278} y2={92} /><line x1={254} y1={68} x2={302} y2={68} />
                <polygon points="261,50 271,50 266,60" fill="#1f2937" />
                <line x1={392} y1={44} x2={392} y2={92} /><line x1={368} y1={68} x2={416} y2={68} />
              </g>
              <text x={50} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={164} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={278} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={392} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D（面内四格的小三角/圆点示意还原）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>提示——<b>利用图形的唯一性做题（箭头法）</b>，讲义把这里分成“外部”与“内部”两套标记：先看面与面之间的<b>外部轮廓</b>（哪个角是尖的、哪个方向朝外），再看面内小三角的<b>内部</b>朝向。<br />
              A、B、C 都会出现“小三角的尖朝向错误”或“圆点所在格的位置不对”；只有 D 项两个可见面的内部小三角朝向与外部轮廓方向同时吻合 → 正确。
              <br /><span className="correct">答案：D</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
