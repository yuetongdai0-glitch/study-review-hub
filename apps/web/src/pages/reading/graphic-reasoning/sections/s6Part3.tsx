import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 6 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S6Part3(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>7. 画边法 与「1-4-1」变形（2-3-1 / 3-3 / 2-2）</BlockTitle>
        <p><b>什么是画边法？</b>（专治方向问题）</p>
        <PointList>
          <li>① 结合选项，找一个唯一点或唯一边；</li>
          <li>② <b>顺时针方向描边标号</b>（描同一个面）；</li>
          <li>③ 题干与选项对应面不一致 → 排除。</li>
        </PointList>
        <Callout variant="tip">
          注意：必须是<b>同一个面、同一个点（或同一条边）、同一方向</b>。<br />
          <b>真实测评：</b>优点——能解决方向问题、细节问题（既可以看点，也可以看边）；缺点——① 速度偏慢；② 左右细节问题需要关注。
        </Callout>
        <p><b>「1-4-1」变形怎么办？</b>先把变形图「滚」回 1-4-1 再判断。四种基础模型：</p>
        <Callout variant="formula"><span className="formula">1-4-1 ｜ 2-3-1 ｜ 3-3 ｜ 2-2</span></Callout>
        <PointList>
          <li><b>2-3-1 模型</b>：上排 2 格、中排 3 格、下排 1 格，逐排错位（由 1-4-1「平移 1 格」变形而来）；</li>
          <li><b>3-3 模型</b>：两排各 3 格，错开 2 格（只共用 1 列）；</li>
          <li><b>2-2 模型</b>：2 格 + 2 格（+2 格）阶梯状，一格一格往上爬；</li>
          <li>变形图判断的核心仍是：<b>相对面（同行/同列隔一个、Z 字两端）+ 公共边（直角边、一列四面的两端）</b>。</li>
        </PointList>
      
        <Example>
          <ExampleHeader>📝 例题13 · 六面体（除哪一项外 · 2025 湖北选调）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>以下除哪一项外，均为同一正方体纸盒的外表面展开图？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 474 137" role="img" aria-label="例题13四个展开图A到D，均由黑白小块拼成">
      <g transform="translate(8,2)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={14} y={20} width={26} height={26} /><rect x={14} y={46} width={26} height={26} />
                <rect x={40} y={46} width={26} height={26} /><rect x={66} y={46} width={26} height={26} />
                <rect x={92} y={46} width={26} height={26} /><rect x={92} y={20} width={26} height={26} />
                <rect x={128} y={30} width={26} height={26} /><rect x={154} y={30} width={26} height={26} />
                <rect x={180} y={30} width={26} height={26} /><rect x={128} y={56} width={26} height={26} />
                <rect x={154} y={56} width={26} height={26} /><rect x={180} y={56} width={26} height={26} />
                <rect x={222} y={20} width={26} height={26} /><rect x={248} y={20} width={26} height={26} />
                <rect x={248} y={46} width={26} height={26} /><rect x={274} y={46} width={26} height={26} />
                <rect x={274} y={72} width={26} height={26} /><rect x={300} y={72} width={26} height={26} />
                <rect x={340} y={46} width={26} height={26} /><rect x={366} y={46} width={26} height={26} />
                <rect x={366} y={20} width={26} height={26} /><rect x={392} y={20} width={26} height={26} />
                <rect x={392} y={46} width={26} height={26} /><rect x={418} y={46} width={26} height={26} />
              </g>
              <g fill="#1f2937" stroke="none">
                <rect x={14} y={20} width={26} height={26} />
                <rect x={66} y={46} width={26} height={26} />
                <rect x={128} y={30} width={26} height={26} />
                <rect x={154} y={56} width={26} height={26} />
                <rect x={248} y={20} width={26} height={26} /><rect x={274} y={46} width={26} height={26} />
                <rect x={366} y={20} width={26} height={26} /><rect x={418} y={46} width={26} height={26} />
                <rect x={392} y={46} width={26} height={26} />
                <rect x={274} y={72} width={13} height={13} /><rect x={378} y={20} width={13} height={13} />
              </g>
              <text x={66} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={167} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={274} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={379} y={110} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </g>
      </svg><figcaption>图：例题 13 的四个展开图 A / B / C / D（黑白块位置示意还原，D 项为答案）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>「除哪一项外」型，题干的四张图其实是同一个纸盒的不同展开图，规律就是——<b>把每张图都「滚」回 1-4-1</b>，看黑白块的相对位置是否一致。<br />
              A、B、C 三张「滚」回去后黑白块关系和公共边上「颜色一致」都成立；只有 <b>D 项</b>的黑块位置与另外三张不同（黑块与白块的相邻关系发生错位）→ 不是同一纸盒。
              <br /><span className="correct">答案：D</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题14 · 六面体（两块组合成长方体 · 2025 联考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左下图为两个正方体组合而成的长方体，这两个正方体的外表面展开图分别可能是：<br />A.①和②　B.③和④　C.①和④　D.②和③</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 342 134" role="img" aria-label="例题14立体图：两个正方体拼成的长方体，上面与右面有黑块和黑圆">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={150} y={56} width={56} height={56} /><rect x={206} y={56} width={56} height={56} />
                <polygon points="150,56 176,34 288,34 262,56" />
                <polygon points="262,56 288,34 288,90 262,112" />
              </g>
              <polygon points="150,56 206,34 234,34 178,56" fill="#1f2937" />
              <polygon points="188,56 214,45 214,67 188,78" fill="#1f2937" />
              <circle cx={196} cy={92} r={14} fill="#1f2937" />
              <polygon points="290,40 320,40 320,66 300,52" fill="#1f2937" opacity="0.0" />
              <line x1={262} y1={112} x2={288} y2={90} stroke="#1f2937" strokeWidth={2} />
              <path d="M262 78 L288 78 L288 90 L262 90 Z" fill="#1f2937" />
            </svg><figcaption>图：例题 14 的立体图（黑块在「上面」，黑圆在「正面」，黑块在「右面」）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 446 133" role="img" aria-label="例题14四个展开图：2-2阶梯形带黑白块">
      <g transform="translate(2,6)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={20} y={16} width={24} height={24} /><rect x={20} y={40} width={24} height={24} />
                <rect x={44} y={40} width={24} height={24} /><rect x={68} y={40} width={24} height={24} />
                <rect x={68} y={64} width={24} height={24} /><rect x={44} y={64} width={24} height={24} />
                <rect x={130} y={16} width={24} height={24} /><rect x={130} y={40} width={24} height={24} />
                <rect x={154} y={40} width={24} height={24} /><rect x={178} y={40} width={24} height={24} />
                <rect x={178} y={64} width={24} height={24} /><rect x={154} y={64} width={24} height={24} />
                <rect x={240} y={16} width={24} height={24} /><rect x={240} y={40} width={24} height={24} />
                <rect x={264} y={40} width={24} height={24} /><rect x={288} y={40} width={24} height={24} />
                <rect x={288} y={64} width={24} height={24} /><rect x={264} y={64} width={24} height={24} />
                <rect x={350} y={16} width={24} height={24} /><rect x={350} y={40} width={24} height={24} />
                <rect x={374} y={40} width={24} height={24} /><rect x={398} y={40} width={24} height={24} />
                <rect x={398} y={64} width={24} height={24} /><rect x={374} y={64} width={24} height={24} />
              </g>
              <g fill="#1f2937" stroke="none">
                <rect x={20} y={40} width={24} height={12} />
                <path d="M68 40 L92 40 L68 64 Z" />
                <circle cx={80} cy={76} r={8} />
                <path d="M130 16 L154 16 L130 40 Z" />
                <path d="M130 40 L154 64 L130 64 Z" />
                <circle cx={166} cy={76} r={8} />
                <path d="M240 16 L252 16 L240 28 Z" />
                <path d="M288 40 L288 64 L264 64 Z" />
                <circle cx={300} cy={76} r={8} />
                <path d="M350 16 L362 16 L350 28 Z" />
                <path d="M398 40 L374 64 L398 64 Z" />
                <circle cx={386} cy={76} r={8} />
              </g>
              <text x={55} y={102} fill="#1f2937" fontSize={14} textAnchor="middle">①</text>
              <text x={165} y={102} fill="#1f2937" fontSize={14} textAnchor="middle">②</text>
              <text x={275} y={102} fill="#1f2937" fontSize={14} textAnchor="middle">③</text>
              <text x={385} y={102} fill="#1f2937" fontSize={14} textAnchor="middle">④</text>
            </g>
      </svg><figcaption>图：例题 14 的四个展开图 ①②③④（2-2 阶梯形，黑白块示意还原）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>立体图是「<b>1：上面</b>」的黑块 + 黑圆，「<b>2：右边</b>」的黑块。<b>组合题的关键：一定要有「1：上面」</b>——即展开图中必须能折出「黑块在上、黑圆在右」这个面组。<br />
              逐个把 ①②③④ 滚回 1-4-1 检验：① 能折出「上面黑块 + 右边黑圆」，② 能折出「右面黑块」，③、④ 的黑块方向或位置对不上；故两块分别是 ① 和 ②。
              <br /><span className="correct">答案：A（①和②）</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题15 · 六面体（1-4-1 变形，5 个相同纸盒 · 2025 浙江）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>已知 5 个完全相同的纸盒依次摆在一起如下图所示。则与纸盒的面①<b>相对</b>的面为：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 342 190" role="img" aria-label="例题15：五个纸盒依次摆放组成长条，最左侧面①为倒三角图形">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={60} y={60} width={46} height={46} /><rect x={106} y={60} width={46} height={46} />
                <rect x={152} y={60} width={46} height={46} /><rect x={198} y={60} width={46} height={46} />
                <rect x={244} y={60} width={46} height={46} />
                <polygon points="60,60 82,42 320,42 298,60" />
                <polygon points="290,60 312,42 312,88 290,106" />
              </g>
              <polygon points="60,60 106,60 106,106 60,106" fill="#1f2937" opacity="0.0" />
              <line x1={106} y1={60} x2={60} y2={106} stroke="#1f2937" strokeWidth={2} />
              <line x1={106} y1={60} x2={152} y2={106} stroke="#1f2937" strokeWidth={2} />
              <line x1={152} y1={60} x2={198} y2={106} stroke="#1f2937" strokeWidth={2} />
              <line x1={198} y1={60} x2={244} y2={106} stroke="#1f2937" strokeWidth={2} />
              <line x1={244} y1={60} x2={244} y2={106} stroke="#1f2937" strokeWidth={2} />
              <polygon points="70,42 92,42 81,58" fill="#1f2937" />
              <polygon points="162,42 184,42 173,58" fill="#1f2937" />
              <polygon points="254,42 276,42 265,58" fill="#1f2937" />
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={150} y={126} width={42} height={42} />
                <polygon points="152,128 190,128 171,166" fill="#1f2937" />
              </g>
              <text x={171} y={152} fill="#ffffff" fontSize={14} textAnchor="middle" stroke="none">①</text>
            </svg><figcaption>图：例题 15 的五个纸盒（最左侧的面①为「倒三角」）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 458 117" role="img" aria-label="例题15四个选项：黑色三角、小三角、横线、折线">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={30} y={24} width={46} height={46} />
                <rect x={150} y={24} width={46} height={46} />
                <rect x={270} y={24} width={46} height={46} />
                <rect x={390} y={24} width={46} height={46} />
              </g>
              <polygon points="42,30 76,30 42,64" fill="#1f2937" />
              <polygon points="160,30 182,30 160,52" fill="#1f2937" />
              <line x1={160} y1={64} x2={196} y2={30} stroke="#1f2937" strokeWidth={2} />
              <line x1={270} y1={48} x2={316} y2={48} stroke="#1f2937" strokeWidth={2} />
              <polyline points="396,30 418,46 396,62" stroke="#1f2937" strokeWidth={2} fill="none" />
              <text x={53} y={92} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={173} y={92} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={293} y={92} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={413} y={92} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>思维：<b>斜线与①相邻，且出现多次</b>——也就是说，①（倒三角面）在长条上会反复出现，只要找到与它相邻的、并且重复出现的那条斜线面，就能锁定它的相邻顺序。<br />
              沿长条依次「滚动」：① 与「斜线面」相邻，「斜线面」与「另一斜线面」相邻……滚动一圈回到起点，即可发现与 ① 相对的是<b>小三角（B 项图形）</b>。
              <br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题16 · 六面体（两个部分组合成展开图 · 2025 联考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左图为正方体纸盒的外表面展开图，以下 4 个部分中，哪两个可以组合成同样正方体的外表面展开图？<br />A.①和②　B.③和④　C.①和④　D.②和③</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 446 164" role="img" aria-label="例题16展开图：由黑白方块组成的展开图，旁边是被切掉的部分">
      <g transform="translate(2,8)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={20} y={14} width={24} height={24} /><rect x={20} y={38} width={24} height={24} />
                <rect x={20} y={62} width={24} height={24} /><rect x={20} y={86} width={24} height={24} />
                <rect x={44} y={38} width={24} height={24} /><rect x={68} y={38} width={24} height={24} />
                <rect x={92} y={38} width={24} height={24} /><rect x={116} y={38} width={24} height={24} />
                <rect x={44} y={62} width={24} height={24} /><rect x={68} y={62} width={24} height={24} />
                <rect x={92} y={62} width={24} height={24} /><rect x={116} y={62} width={24} height={24} />
              </g>
              <g fill="#1f2937" stroke="none">
                <rect x={20} y={14} width={24} height={12} />
                <rect x={44} y={38} width={24} height={24} />
                <rect x={92} y={38} width={24} height={24} />
                <rect x={44} y={62} width={24} height={24} />
                <rect x={116} y={62} width={12} height={24} />
              </g>
              <g stroke="#ef4444" strokeWidth={2} fill="none">
                <rect x={20} y={38} width={24} height={24} />
                <rect x={68} y={62} width={24} height={24} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={190} y={24} width={34} height={34} /><rect x={224} y={24} width={34} height={34} />
                <rect x={224} y={58} width={34} height={34} /><rect x={258} y={58} width={34} height={34} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={320} y={24} width={34} height={34} /><rect x={354} y={24} width={34} height={34} />
                <rect x={354} y={58} width={34} height={34} /><rect x={388} y={58} width={34} height={34} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={190} y={104} width={30} height={30} /><rect x={220} y={104} width={30} height={30} />
                <rect x={250} y={104} width={30} height={30} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <rect x={330} y={104} width={30} height={30} /><rect x={360} y={104} width={30} height={30} />
                <rect x={390} y={104} width={30} height={30} />
              </g>
            </g>
      </svg><figcaption>图：例题 16 的展开图（左）与四个部分 ①②③④（示意还原，黑块为拼合位置，答案 ③和④）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>先<b>找「唯一」</b>：展开图里那块「特殊形状的黑块」（黑块只有一格半黑，其余都是整格）是唯一的，抓住它，就能判断两个部分能否拼回原图。<br />
              把 ①②③④ 分别拿去与展开图的空缺处比对：① 拼上后黑白接不上（公共边两边颜色不一致）；② 缺的格子形状与空缺处不吻合，无法补齐六面；③ 与 ④ 拼上后，黑块的位置、黑白相接的公共边颜色都完全吻合 → 只有 ③ 和 ④ 能组合成同一纸盒的展开图。
              <br /><span className="correct">答案：B（③和④）</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
      </Block>
      <Block>
        <BlockTitle>8. 四面体：只有 4 个面，比六面体更好「一眼看穿」</BlockTitle>
        <Callout variant="key">
          <p><b>答题思路（两步）</b></p>
          <p>第一步：有「唯一边或点」，优先用「<b>箭头法</b>」解题（备选「画边法」）；</p>
          <p>第二步：没有「唯一边或点」，优先用「<b>公共边</b>」。</p>
        </Callout>
        <PointList>
          <li><b>箭头法（口诀：找唯一，定方向）</b>：① 结合选项找唯一点/唯一边；② 以它作参照物画箭头。</li>
          <li><b>左右混淆怎么办？</b>——四面体最容易出「左右镜像」陷阱，用箭头法/画边法就能区分（画边法：① 找唯一点或唯一边；② 顺时针描边标号（描同一个面）；③ 对应面不一致 → 排除）。</li>
          <li><b>公共边</b>：① <b>展开图中构成一条直线的两条边，折合之后是同一条边</b>；② <b>平行四边形两端的两条边是同一条边</b>。</li>
        </PointList>
        <Callout variant="tip">
          最后回到全课结论：<b>箭头法（主）+ 公共边（辅）</b>，五星推荐——「单一技巧有缺陷」。「箭头法」熟悉之后 = 有了「想象力」。
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题17 · 四面体（箭头法 + 公共边 · 2024 联考事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左图为给定四面体的外表面展开图，以下哪项可以由它折叠而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 242 134" role="img" aria-label="例题18四面体展开图：平行四边形由四个三角形组成，其中两个为黑色三角形">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <polygon points="100,20 220,20 220,110 100,110" />
                <rect x={100} y={20} width={120} height={90} stroke="none" />
                <line x1={100} y1={20} x2={160} y2={65} />
                <line x1={160} y1={65} x2={100} y2={110} />
                <line x1={160} y1={65} x2={220} y2={110} />
                <line x1={220} y1={20} x2={160} y2={65} />
              </g>
              <polygon points="100,20 160,20 160,65" fill="#1f2937" opacity="0" />
              <polygon points="100,110 130,65 160,110" fill="#1f2937" opacity="0" />
              <polygon points="100,20 130,65 100,110" fill="#1f2937" />
              <polygon points="160,65 190,110 220,110" fill="#1f2937" />
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <line x1={160} y1={20} x2={160} y2={65} />
              </g>
            </g>
      </svg><figcaption>图：例题 17 的四面体展开图（平行四边形两端的两条边是同一条边）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 446 133" role="img" aria-label="例题18四个选项：四面体立体图，两个可见面含黑三角与线条">
      <g transform="translate(6,0)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <polygon points="46,26 16,88 76,88" />
                <line x1={46} y1={26} x2={46} y2={88} />
                <polygon points="160,26 130,88 190,88" />
                <line x1={160} y1={26} x2={160} y2={88} />
                <polygon points="274,26 244,88 304,88" />
                <line x1={274} y1={26} x2={274} y2={88} />
                <polygon points="388,26 358,88 418,88" />
                <line x1={388} y1={26} x2={388} y2={88} />
              </g>
              <polygon points="46,26 46,88 76,88" fill="#1f2937" />
              <polygon points="130,88 160,26 160,88" fill="#1f2937" />
              <polygon points="274,26 304,88 274,88" fill="#1f2937" />
              <polygon points="358,88 388,26 388,88" fill="#1f2937" />
              <text x={46} y={108} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={160} y={108} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={274} y={108} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={388} y={108} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（例题 17：黑色三角形位置示意还原）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>先用<b>公共边</b>把展开图折起来：展开图中<b>构成一条直线的两条边折合后是同一条边</b>，<b>平行四边形两端的两条边是同一条边</b>——凭这两条就能定出四个面的相邻顺序（两块黑三角面在折叠后成为相邻面，且黑三角共用同一条公共边）。<br />
              再用<b>箭头法</b>：以黑三角的「尖」为唯一点画箭头，比对左右。<br />
              A、C、D 中黑三角的相对朝向都出现了左右互换；只有 B 项两个可见面上黑三角的位置与朝向与折起的四面体一致 → 正确。
              <br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题18 · 四面体（公共边 · 2024 联考事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左边给定的是纸盒外表面的展开图，右边哪一项能由它折叠而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 352 134" role="img" aria-label="例题19四面体展开图：大三角形分成四个小三角形，上方两个小三角形为灰黑色">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <polygon points="230,20 130,110 330,110" />
                <line x1={230} y1={20} x2={230} y2={110} />
                <line x1={130} y1={110} x2={280} y2={65} />
                <line x1={330} y1={110} x2={180} y2={65} />
              </g>
              <polygon points="230,20 180,65 205,42" fill="#1f2937" />
              <polygon points="205,42 230,20 245,42" fill="#6b7280" />
              <line x1={180} y1={65} x2={280} y2={65} stroke="#1f2937" strokeWidth={2} />
            </g>
      </svg><figcaption>图：例题 18 的四面体展开图（大三角形四个小面，上方有黑/灰小三角）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 458 145" role="img" aria-label="例题19四个选项：四面体立体图，两个可见面含黑白小三角">
      <g transform="translate(12,2)">
              <g stroke="#1f2937" strokeWidth={2} fill="none">
                <polygon points="46,20 10,96 82,96" />
                <line x1={46} y1={20} x2={46} y2={96} />
                <polygon points="160,20 124,96 196,96" />
                <line x1={160} y1={20} x2={160} y2={96} />
                <polygon points="274,20 238,96 310,96" />
                <line x1={274} y1={20} x2={274} y2={96} />
                <polygon points="388,20 352,96 424,96" />
                <line x1={388} y1={20} x2={388} y2={96} />
              </g>
              <polygon points="46,20 46,96 82,96" fill="#1f2937" />
              <polygon points="160,20 196,96 160,96" fill="#1f2937" />
              <polygon points="274,20 274,96 238,96" fill="#1f2937" />
              <polygon points="388,20 388,96 352,96" fill="#1f2937" />
              <text x={46} y={118} fill="#1f2937" fontSize={14} textAnchor="middle">A</text>
              <text x={160} y={118} fill="#1f2937" fontSize={14} textAnchor="middle">B</text>
              <text x={274} y={118} fill="#1f2937" fontSize={14} textAnchor="middle">C</text>
              <text x={388} y={118} fill="#1f2937" fontSize={14} textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（例题 18：黑白三角位置示意还原）</figcaption></figure>
            <ExampleAnswer>
              <b>解析：</b>展开图是「大三角形」（中间 1 个正立小三角 + 周围 3 个倒立小三角），折起后中间那个面与周围三个面分别相邻。<br />
              用<b>公共边</b>：图中<b>构成一条直线的两条边折合后是同一条边</b>，据此把黑三角与灰三角的位置对应到立体图的两个可见面上。<br />
              A、C、D 折起后黑三角与灰三角的相对位置（谁在左、尖朝哪）都与展开图不符；B 项两个可见面上黑/灰三角的位置与朝向完全吻合 → 正确。
              <br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>补充5. 六面体新解法——最大信息法（同一立方体三视图）</BlockTitle>
        <p>夸夸刷（四）第 117 页：给三个"同一立方体"的不同视角，求第四个视角。页面上给的六面体方法都是"相对面 / 箭头法 / 公共边 / 公共点 / 画边法"，而这里的解法是<b>最大信息法</b>——</p>
        <p>① 先数每个数字（或每个图案）<b>出现的次数</b>，挑那个出现次数最多的面；<br />② 把它在三个视角里"看到过"的邻居全部收集起来，这些邻居的<b>对面就是没出现过的那个</b>；<br />③ 用"相对面不能同时出现"秒排选项。</p>
        <Callout variant="key">口诀：<b>谁出现最多，谁就是突破口</b>。<br />出现最多的面 → 找出它的所有邻居 → 剩下的那个就是它的对面。三个视角里各出现 2 次的面最好用。</Callout>
        <Example>
          <ExampleHeader>📝 例题1 · 三个视角判同一立方体（四 · 22广东-73%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>如图所给的 3 个立方体为同一立方体，若不考虑立方体表面数字的大小、方向，下列选项中，最有可能是该立方体的是。</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 413.5 107" role="img" aria-label="题干三个立方体视角">
                <g stroke="#1f2937" strokeWidth={1.5} fill="#fff">
                  <rect x={55} y={55} width={30} height={30} />
                  <polygon points="55,55 70,40 100,40 85,55" />
                  <polygon points="85,55 100,40 100,70 85,85" />
                  <rect x={170} y={55} width={30} height={30} />
                  <polygon points="170,55 185,40 215,40 200,55" />
                  <polygon points="200,55 215,40 215,70 200,85" />
                  <rect x={285} y={55} width={30} height={30} />
                  <polygon points="285,55 300,40 330,40 315,55" />
                  <polygon points="315,55 330,40 330,70 315,85" />
                </g>
                <g fontSize={11} textAnchor="middle" fill="#1f2937">
                  <text fill="#1f2937" x={77.5} y={51}>3</text><text fill="#1f2937" x={70} y={74}>5</text><text fill="#1f2937" x={92} y={66}>1</text>
                  <text fill="#1f2937" x={192.5} y={51}>3</text><text fill="#1f2937" x={185} y={74}>2</text><text fill="#1f2937" x={207} y={66}>4</text>
                  <text fill="#1f2937" x={307.5} y={51}>4</text><text fill="#1f2937" x={300} y={74}>6</text><text fill="#1f2937" x={322} y={66}>5</text>
                </g>
                <text x={385} y={72} fontSize={24} fontWeight="bold" textAnchor="middle" fill="#2563eb">?</text>
              </svg>
              <figcaption>图：题干——三个视角分别为 (上3/前5/右1)、(上3/前2/右4)、(上4/前6/右5)</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 376 131" role="img" aria-label="四个选项立方体">
                <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
                  <rect x={45} y={55} width={26} height={26} />
                  <polygon points="45,55 58,42 84,42 71,55" />
                  <polygon points="71,55 84,42 84,68 71,81" />
                  <rect x={135} y={55} width={26} height={26} />
                  <polygon points="135,55 148,42 174,42 161,55" />
                  <polygon points="161,55 174,42 174,68 161,81" />
                  <rect x={225} y={55} width={26} height={26} />
                  <polygon points="225,55 238,42 264,42 251,55" />
                  <polygon points="251,55 264,42 264,68 251,81" />
                  <rect x={315} y={55} width={26} height={26} />
                  <polygon points="315,55 328,42 354,42 341,55" />
                  <polygon points="341,55 354,42 354,68 341,81" />
                </g>
                <g fontSize={10.5} textAnchor="middle" fill="#1f2937">
                  <text fill="#1f2937" x={64} y={49}>5</text><text fill="#1f2937" x={58} y={72}>4</text><text fill="#1f2937" x={77} y={64}>1</text>
                  <text fill="#1f2937" x={154} y={49}>3</text><text fill="#1f2937" x={148} y={72}>1</text><text fill="#1f2937" x={167} y={64}>4</text>
                  <text fill="#1f2937" x={244} y={49}>2</text><text fill="#1f2937" x={238} y={72}>3</text><text fill="#1f2937" x={257} y={64}>1</text>
                  <text fill="#1f2937" x={334} y={49}>6</text><text fill="#1f2937" x={328} y={72}>2</text><text fill="#1f2937" x={347} y={64}>3</text>
                </g>
                <g fontSize={12.5} textAnchor="middle" fill="#2563eb">
                  <text fill="#2563eb" x={71} y={106}>A</text><text fill="#2563eb" x={161} y={106}>B</text><text fill="#2563eb" x={251} y={106}>C</text><text fill="#2563eb" x={341} y={106}>D</text>
                </g>
              </svg>
              <figcaption>选项 A / B / C / D（上/前/右 的数字各不相同）</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>3 出现于视角①②，5 出现于视角①③，4 出现于视角②③，出现次数并列最多。由视角①（3 邻 5、1）与②（3 邻 2、4）知 3 的四个邻居是 5、1、2、4，故 <b>3 的对面是 6</b>；同理 5 的对面是 2，4 的对面是 1。A 中 4 与 1 相对、B 中 1 与 4 相对、D 中 6 与 3 相对，均不能同时出现，排除，只剩 C。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
