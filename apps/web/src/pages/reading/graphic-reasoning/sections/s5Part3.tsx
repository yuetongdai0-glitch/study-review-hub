import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 5 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S5Part3(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>6. 两种元素：先运算，后换算</BlockTitle>
        <p>如果每幅图都只有 <b>2 种元素</b>，那就走"细化考法"的两条路：<b>先运算</b>，<b>后换算</b>。</p>
        <PointList>
          <li><b>①运算：</b>两种元素个数之间做<b>相减、倍数、相加</b>（如"圆－方＝1"或"圆＋方＝定值"）。</li>
          <li><b>②换算：</b>把一个元素<b>转换成另外一个</b>元素，算出"等价个数"。</li>
          <li><b>换算公式（背）：图1＋图3＝2倍图2。</b>（也可以设"较大的数"，先给一种元素定个大数，再解出另一种元素等于几个。）</li>
          <li>换算出"等价个数"后，数列往往是 1、2、3、4、5、6 这样的等差，问号处取 6。</li>
        </PointList>
        <Callout variant="formula"><span className="formula">换算公式：图1 ＋ 图3 ＝ 2 × 图2</span></Callout>
      
        <Example>
          <ExampleHeader>📝 例题8 · 元素运算（相减 · 2023 国考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 504 391.5" role="img" aria-label="二十三国考元素运算题干六个九宫格">
      <g transform="translate(22,12)">
              <defs>
                <g id="L5-cellc" stroke="#1f2937" strokeWidth={2} fill="none">
                  <circle cx={0} cy={0} r={14} />
                </g>
                <g id="L5-cells" stroke="#1f2937" strokeWidth={2} fill="none">
                  <rect x="-12" y="-12" width={24} height={24} />
                </g>
              </defs>
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                
                <g>
                  <rect x={0} y={10} width={44} height={44} /><rect x={52} y={10} width={44} height={44} /><rect x={104} y={10} width={44} height={44} />
                  <rect x={0} y={62} width={44} height={44} /><rect x={52} y={62} width={44} height={44} /><rect x={104} y={62} width={44} height={44} />
                  <rect x={0} y={114} width={44} height={44} /><rect x={52} y={114} width={44} height={44} /><rect x={104} y={114} width={44} height={44} />
                </g>
                <g>
                  <rect x={156} y={10} width={44} height={44} /><rect x={208} y={10} width={44} height={44} /><rect x={260} y={10} width={44} height={44} />
                  <rect x={156} y={62} width={44} height={44} /><rect x={208} y={62} width={44} height={44} /><rect x={260} y={62} width={44} height={44} />
                  <rect x={156} y={114} width={44} height={44} /><rect x={208} y={114} width={44} height={44} /><rect x={260} y={114} width={44} height={44} />
                </g>
                <g>
                  <rect x={312} y={10} width={44} height={44} /><rect x={364} y={10} width={44} height={44} /><rect x={416} y={10} width={44} height={44} />
                  <rect x={312} y={62} width={44} height={44} /><rect x={364} y={62} width={44} height={44} /><rect x={416} y={62} width={44} height={44} />
                  <rect x={312} y={114} width={44} height={44} /><rect x={364} y={114} width={44} height={44} /><rect x={416} y={114} width={44} height={44} />
                </g>
                <g>
                  <rect x={0} y={200} width={44} height={44} /><rect x={52} y={200} width={44} height={44} /><rect x={104} y={200} width={44} height={44} />
                  <rect x={0} y={252} width={44} height={44} /><rect x={52} y={252} width={44} height={44} /><rect x={104} y={252} width={44} height={44} />
                  <rect x={0} y={304} width={44} height={44} /><rect x={52} y={304} width={44} height={44} /><rect x={104} y={304} width={44} height={44} />
                </g>
                <g>
                  <rect x={156} y={200} width={44} height={44} /><rect x={208} y={200} width={44} height={44} /><rect x={260} y={200} width={44} height={44} />
                  <rect x={156} y={252} width={44} height={44} /><rect x={208} y={252} width={44} height={44} /><rect x={260} y={252} width={44} height={44} />
                  <rect x={156} y={304} width={44} height={44} /><rect x={208} y={304} width={44} height={44} /><rect x={260} y={304} width={44} height={44} />
                </g>
                <g>
                  <rect x={312} y={200} width={44} height={44} /><rect x={364} y={200} width={44} height={44} /><rect x={416} y={200} width={44} height={44} />
                  <rect x={312} y={252} width={44} height={44} /><rect x={364} y={252} width={44} height={44} /><rect x={416} y={252} width={44} height={44} />
                  <rect x={312} y={304} width={44} height={44} /><rect x={364} y={304} width={44} height={44} /><rect x={416} y={304} width={44} height={44} />
                </g>
              </g>
              
              <use href="#L5-cellc" x={22} y={32} /><use href="#L5-cellc" x={74} y={32} /><use href="#L5-cellc" x={126} y={32} />
              <use href="#L5-cellc" x={22} y={84} /><use href="#L5-cells" x={74} y={84} /><use href="#L5-cells" x={126} y={84} />
              <use href="#L5-cellc" x={22} y={136} /><use href="#L5-cells" x={74} y={136} /><use href="#L5-cells" x={126} y={136} />
              
              <use href="#L5-cells" x={230} y={84} />
              
              <use href="#L5-cellc" x={334} y={32} /><use href="#L5-cells" x={438} y={32} />
              <use href="#L5-cells" x={334} y={136} />
              
              <use href="#L5-cellc" x={22} y={222} /><use href="#L5-cellc" x={74} y={222} />
              <use href="#L5-cells" x={74} y={274} /><use href="#L5-cells" x={126} y={274} />
              <use href="#L5-cellc" x={74} y={326} />
              
              <use href="#L5-cells" x={178} y={222} /><use href="#L5-cellc" x={230} y={222} /><use href="#L5-cellc" x={282} y={222} />
              <use href="#L5-cells" x={178} y={274} /><use href="#L5-cells" x={230} y={274} />
              <use href="#L5-cellc" x={230} y={326} /><use href="#L5-cellc" x={282} y={326} />
              
              <use href="#L5-cells" x={334} y={222} /><use href="#L5-cellc" x={386} y={222} />
              <use href="#L5-cells" x={334} y={274} />
              <use href="#L5-cells" x={334} y={326} /><use href="#L5-cellc" x={438} y={326} />
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={74} y={180} fill="#6b7280">①</text><text x={230} y={180} fill="#6b7280">②</text><text x={386} y={180} fill="#6b7280">③</text>
                <text x={74.0} y={354.4} fill="#6b7280">④</text><text x={230.0} y={354.4} fill="#6b7280">⑤</text><text x={386.0} y={354.4} fill="#6b7280">⑥</text>
              </g>
            </g>
      </svg><figcaption>图：题干六个"九宫格"（讲义 p84 原题：格内为圆或方框）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 412.9 104" role="img" aria-label="四个选项的文字分组">
      <g transform="translate(12,8)">
              <g fontSize={17} fill="#1f2937">
                <text x={14} y={30} fill="#1f2937">A. ①②⑤，③④⑥</text>
                <text x={250} y={30} fill="#1f2937">B. ①②④，③⑤⑥</text>
                <text x={14} y={70} fill="#1f2937">C. ①④⑤，②③⑥</text>
                <text x={250} y={70} fill="#1f2937">D. ①③⑤，②④⑥</text>
              </g>
              <text x={10.0} y={51.0} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：C）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>只有 2 种元素（圆、方框）→ 先<b>运算</b>（两图组常考相减、倍数、相加）。数一数每幅图里两种元素各几个（讲义标注：圆形/正方形）——①5 圆 4 方、②0 圆 1 方、③1 圆 2 方、④3 圆 2 方、⑤4 圆 3 方、⑥2 圆 3 方。<br />
              ①④⑤：圆比方框多 1 个；②③⑥：方框比圆多 1 个（两数相减为 ±1）。<br /><span className="correct">答案：C</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题9 · 元素换算（巩固练习 · 配套 2023 四川真题）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 494 142" role="img" aria-label="元素换算巩固练习题干五个图形与问号">
      <g transform="translate(22,14)">
              <defs>
                <g id="L5-triS" stroke="#1f2937" strokeWidth={2} fill="none">
                  <polygon points="0,-11 9.5,7 -9.5,7" />
                </g>
                <g id="L5-cirS" stroke="#1f2937" strokeWidth={2} fill="none">
                  <circle cx={0} cy={0} r={9} />
                </g>
              </defs>
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={8} width={70} height={98} />
                <rect x={76} y={8} width={70} height={98} />
                <rect x={152} y={8} width={70} height={98} />
                <rect x={228} y={8} width={70} height={98} />
                <rect x={304} y={8} width={70} height={98} />
                <rect x={380} y={8} width={70} height={98} />
              </g>
              
              <use href="#L5-triS" x={22} y={42} /><use href="#L5-triS" x={48} y={42} />
              <use href="#L5-triS" x={22} y={78} /><use href="#L5-cirS" x={48} y={78} />
              
              <use href="#L5-cirS" x={98} y={42} /><use href="#L5-triS" x={124} y={42} />
              <use href="#L5-cirS" x={98} y={78} />
              
              <use href="#L5-triS" x={174} y={42} /><use href="#L5-triS" x={200} y={42} />
              <use href="#L5-cirS" x={174} y={78} /><use href="#L5-cirS" x={200} y={78} />
              
              <use href="#L5-triS" x={250} y={30} /><use href="#L5-cirS" x={276} y={30} />
              <use href="#L5-triS" x={250} y={60} /><use href="#L5-cirS" x={276} y={60} />
              <use href="#L5-triS" x={250} y={90} />
              
              <use href="#L5-cirS" x={326} y={42} /><use href="#L5-triS" x={352} y={42} />
              <use href="#L5-cirS" x={326} y={78} /><use href="#L5-cirS" x={352} y={78} />
              <text x={415} y={70} fontSize={30} fill="#1f2937" textAnchor="middle">?</text>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={415} y={100} fill="#6b7280">问号</text>
              </g>
            </g>
      </svg><figcaption>图：题干（讲义【巩固练习】；△＝三角、○＝圆）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 342 167.4" role="img" aria-label="四个选项的三角形与圆排布">
      <g transform="translate(22,18)">
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={4} width={70} height={104} />
                <rect x={76} y={4} width={70} height={104} />
                <rect x={152} y={4} width={70} height={104} />
                <rect x={228} y={4} width={70} height={104} />
              </g>
              
              <use href="#L5-cirS" x={22} y={28} /><use href="#L5-cirS" x={48} y={28} />
              <use href="#L5-triS" x={22} y={58} /><use href="#L5-triS" x={48} y={58} />
              <use href="#L5-cirS" x={22} y={88} /><use href="#L5-cirS" x={48} y={88} />
              
              <use href="#L5-cirS" x={98} y={28} /><use href="#L5-triS" x={124} y={28} />
              <use href="#L5-cirS" x={98} y={58} /><use href="#L5-triS" x={124} y={58} />
              <use href="#L5-cirS" x={98} y={88} />
              
              <use href="#L5-triS" x={174} y={28} /><use href="#L5-triS" x={200} y={28} />
              <use href="#L5-triS" x={174} y={58} /><use href="#L5-cirS" x={200} y={58} />
              <use href="#L5-triS" x={174} y={88} /><use href="#L5-triS" x={200} y={88} />
              
              <use href="#L5-cirS" x={250} y={43} /><use href="#L5-cirS" x={276} y={43} />
              <use href="#L5-cirS" x={250} y={73} /><use href="#L5-cirS" x={276} y={73} />
              <g fontSize={14} fill="#6b7280" textAnchor="middle">
                <text x={35.0} y={124.4} fill="#6b7280">A</text><text x={111.0} y={124.4} fill="#6b7280">B</text><text x={187.0} y={124.4} fill="#6b7280">C</text><text x={263.0} y={124.4} fill="#6b7280">D</text>
              </g>
              <text x={122.0} y={124.1} fontSize={14} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：B）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>只有 2 种元素（△、○）→ 先运算、后<b>换算</b>。<br />
              按换算公式：图1＋图3＝2 倍图2。图1＝3△＋1○，图3＝2△＋2○，图2＝1△＋2○，代入得 (3△＋1○)＋(2△＋2○)＝2×(1△＋2○)，即 5△＋3○＝2△＋4○，移项得 <b>1 个○＝3 个△</b>。<br />
              再算"等价成几个△"：图1＝3＋3＝6，图2＝1＋6＝7，图3＝2＋6＝8，图4＝3＋6＝9，图5＝1＋9＝10 → 问号处应为 <b>11</b>。<br />
              四个选项：A＝2△＋4○＝14；<b>B＝2△＋3○＝2＋9＝11 ✔</b>；C＝5△＋1○＝8；D＝4○＝12。<br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>7. 部分数与"黑白块"分堆</BlockTitle>
        <p>生活化图形、黑白点图形，数量规律里的"常规项"（面、线、点、笔画）常常都不管用，这时考的是<b>部分数</b>。</p>
        <PointList>
          <li><b>部分数概念：连在一起就是一部分。</b>命题者作图特点：生活化。</li>
          <li><b>怎么数部分数？</b><b>边与边相连算一部分，角与角相连（只顶点相接）算两部分。</b></li>
          <li><b>为什么数部分数？</b>生活化图形（黑脚印、太极图……）；提示：部分数数"黑色"，面数数"白色"。</li>
          <li><b>黑白块：分堆且堆数较少 → 部分数。</b>出题者的"小心思"：先是"随意的分布"，再加"加密"（把点堆成几个块），于是本题从数个数变成数部分数。</li>
          <li><b>=2 堆 → 每堆个数的变化</b>（黑色一堆、白色一堆，看两堆各自的数量变化）；<b>&gt;2 堆 → 黑色部分数、白色部分数、黑色与白色的运算</b>（相加、相减、倍数）。</li>
          <li><b>部分数没有规律，就考虑黑球个数</b>（黑球个数往往是"最后一道保险"）。</li>
        </PointList>
        <Callout variant="key">
          <b>理论速记（部分数·黑白块）：</b><br />
          ① 命题者作图特点：分堆且堆数较少；<br />
          ② 怎么数部分数：边与边相连算一部分，角与角相连算两部分；<br />
          ③ 考点：=2 堆 → 每堆个数的变化；&gt;2 堆 → 黑色部分数、白色部分数、黑色与白色的运算；<br />
          ④ 部分数没有规律，考虑黑球个数。
        </Callout>
        <Callout variant="tip">
          <b>难度演进（黑白块"小心思"）：</b>24 国考【2 堆黑色】→ 25 四川【2 堆白色】→ 25 山东事业【上下 2 堆】→ 25 湖北选调【2 堆白色＋2 堆黑色】。也就是"堆"越来越多、黑白色都要数。
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题10 · 部分数（生活化图形 · 2024 广东事业单位）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下列图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 504 361.1" role="img" aria-label="二十四广东事业单位部分数题干六个生活化图形">
      <g transform="translate(22,22)">
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={0} width={140} height={140} />
                <rect x={160} y={0} width={140} height={140} />
                <rect x={320} y={0} width={140} height={140} />
                <rect x={0} y={160} width={140} height={140} />
                <rect x={160} y={160} width={140} height={140} />
                <rect x={320} y={160} width={140} height={140} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none" strokeLinecap="round">
                
                <path d="M 35 35 L 105 35 L 105 92 L 35 92 Z" />
                <path d="M 45 92 L 42 118 M 95 92 L 98 118 M 40 118 L 100 118" />
                <path d="M 62 52 L 88 72 L 62 92 Z" />
                
                <circle cx={75} cy={58} r={34} />
                <path d="M 99 82 L 118 101" />
                <path d="M 56 84 L 66 48 L 76 84 M 60 70 L 72 70" />
                <path d="M 90 84 L 90 52 M 90 52 L 84 62 M 90 52 L 96 62" />
                
                <circle cx={76} cy={70} r={34} />
                <path d="M 76 70 L 76 36 M 76 70 L 106 88" />
                <path d="M 34 34 L 34 106" />
                
                <circle cx={70} cy={230} r={34} />
                <path d="M 80 204 Q 94 230 80 256" />
                
                <path d="M 58 200 C 38 216 42 258 72 258 C 102 258 106 216 86 200 Z" />
                <path d="M 62 196 Q 72 184 82 196" />
                <path d="M 64 220 L 72 234 M 80 220 L 72 234 M 72 234 L 72 246 M 64 230 L 80 230 M 64 239 L 80 239" />
                
                <circle cx={390} cy={230} r={38} />
                <circle cx={390} cy={230} r={27} />
                <path d="M 398 206 Q 410 230 398 254" />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={70} y={154} fill="#6b7280">①</text><text x={230} y={154} fill="#6b7280">②</text><text x={390} y={154} fill="#6b7280">③</text>
                <text x={70} y={314} fill="#6b7280">④</text><text x={230} y={314} fill="#6b7280">⑤</text><text x={390} y={314} fill="#6b7280">⑥</text>
              </g>
            </g>
      </svg><figcaption>图：题干六个图形（讲义 p97 原题还原：投影架、放大镜、饼图、圆与弧、钱袋、同心圆）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 406.2 102" role="img" aria-label="四个选项的文字分组">
      <g transform="translate(12,7)">
              <g fontSize={16} fill="#1f2937">
                <text x={14} y={30} fill="#1f2937">A. ①②③，④⑤⑥</text>
                <text x={250} y={30} fill="#1f2937">B. ①③⑤，②④⑥</text>
                <text x={14} y={70} fill="#1f2937">C. ①④⑥，②③⑤</text>
                <text x={250} y={70} fill="#1f2937">D. ①③④，②⑤⑥</text>
              </g>
              <text x={10.0} y={51.0} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：D）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>数<b>部分数</b>（连在一起就是一部分，只顶点相接算两部分），讲义标注部分数 ①2、②3、③2、④2、⑤3、⑥3。<br />
              ①投影架：外框与支架相连算 1 部分，内部三角形独立算 1 部分 → <b>2 部分</b>；<br />
              ②放大镜：镜框与手柄相连算 1 部分，镜内"A"与"↑"各自独立 → <b>3 部分</b>；<br />
              ③饼图本身就连通算 1 部分，旁边独立竖线 1 部分 → <b>2 部分</b>；<br />
              ④圆 1 部分，圆内弧线与圆分开 → <b>2 部分</b>；<br />
              ⑤钱袋袋身 1 部分，绳结、"¥"各 1 部分 → <b>3 部分</b>；<br />
              ⑥外圆、内圆（不相接）各 1 部分，内部弧线 1 部分 → <b>3 部分</b>。<br />
              所以 ①③④ 都是 2 部分，②⑤⑥ 都是 3 部分。<br /><span className="correct">答案：D</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
