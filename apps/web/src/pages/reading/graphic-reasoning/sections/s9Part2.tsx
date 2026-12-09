import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 9 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S9Part2(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>4. 平面拼合（平移型）：出题人怎么画，我们就怎么拆</BlockTitle>
        <p><b>出题者怎么出"平面拼合"？</b>先画好一个图形，把它<strong>复制粘贴</strong>，再<strong>切割</strong>成几块。所以反过来做题：就是把几块"拼回去"。</p>
        <Callout variant="key">
          <p><b>基本原则：</b>图形只能通过<strong>上、下、左、右平移</strong>，不能旋转、翻转（多数考试都这么限定，题干里一定会写明）。</p>
          <p><b>解密：</b>① 特殊线条（唯一的长线或横竖线）② 等长的线 ③ 拆分选项</p>
        </Callout>
        <PointList>
          <li><b>特殊线条：</b>四块小图里如果只有一块含"最长的直线段"，选项里也必须出现一条等长的直线段，否则排除。</li>
          <li><b>等长的线：</b>两块的边要拼在一起，必须有一条等长的边；题干中的长边长度在选项里要能一一对上。</li>
          <li><b>拆分选项：</b>反过来把选项按缺口拆成几块，看能不能与题干四块一一对应（题目问"哪个能拼成"时好用）。</li>
          <li><b>易错点：</b>忘了题干"只能平移"的条件，选了需要旋转／翻转才能拼出来的选项。</li>
        </PointList>
      
        <Example>
          <ExampleHeader>📝 例题5 · 平面拼合（平移 · 2022 江苏）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下边四个图形中，只有一个是由上边的四个图形拼合（只能通过上、下、左、右平移）而成的，请把它找出来。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 474 144" role="img" aria-label="上边四个待拼合的小图形">
      <g transform="translate(12,12)">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={10} y={10} width={100} height={100} stroke="#9ca3af" strokeWidth={1} />
                <polygon points="35,35 68,42 62,72 32,64 28,48" />
              </g>
              <g fill="none" stroke="#2563eb" strokeWidth={3}><polygon points="35,35 68,42 62,72 32,64 28,48" /></g>
              <text x={22} y={24} fill="#2563eb" fontSize={12}>①</text>
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={120} y={10} width={100} height={100} stroke="#9ca3af" strokeWidth={1} />
                <polygon points="182,40 208,58 190,80 152,62" />
              </g>
              <g fill="none" stroke="#7c3aed" strokeWidth={3}><polygon points="182,40 208,58 190,80 152,62" /></g>
              <text x={132} y={24} fill="#7c3aed" fontSize={12}>②</text>
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={230} y={10} width={100} height={100} stroke="#9ca3af" strokeWidth={1} />
                <polygon points="268,44 292,40 300,60 282,76 262,68" />
              </g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><polygon points="268,44 292,40 300,60 282,76 262,68" /></g>
              <text x={242} y={24} fill="#10b981" fontSize={12}>③</text>
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={340} y={10} width={100} height={100} stroke="#9ca3af" strokeWidth={1} />
                <polygon points="372,38 428,44 424,74 376,72" />
              </g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><line x1={376} y1={72} x2={424} y2={74} /></g>
              <text x={352} y={24} fill="#f59e0b" fontSize={12}>④</text>
            </g>
      </svg><figcaption>图：题干四个小图形（④ 有一条唯一的长直边）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 440 159" role="img" aria-label="四个拼合选项">
      <g transform="translate(1,0)">
              <polygon points="66,60 52,42 21,30 34,58 54,72 36,86 24,117 52,104 66,84 80,102 108,117 98,86 78,72 96,58 111,30 80,42" fill="none" stroke="#1f2937" strokeWidth={2} />
              <polygon points="168,60 154,42 123,30 136,58 156,72 138,86 126,117 154,104 168,84 182,102 210,117 200,86 180,72 198,58 213,30 182,42" fill="none" stroke="#1f2937" strokeWidth={2} />
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><line x1={123} y1={30} x2={196} y2={64} /></g>
              <polygon points="270,60 256,42 240,34 246,58 258,72 240,86 228,117 256,104 270,84 284,102 312,117 302,86 282,72 300,58 315,30 284,42" fill="none" stroke="#1f2937" strokeWidth={2} />
              <polygon points="372,60 358,42 327,30 340,58 360,72 352,78 368,86 358,104 372,84 386,102 414,117 404,86 384,72 402,58 417,30 386,42" fill="none" stroke="#1f2937" strokeWidth={2} />
              <text x={66.0} y={124.4} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={168.0} y={124.4} fill="#ef4444" fontSize={13} textAnchor="middle">B</text>
              <text x={270.0} y={124.4} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={372.0} y={124.4} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="160,132 165,137 178,122" fill="none" stroke="#ef4444" strokeWidth={3} />
            </g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>四个小图里，<strong>④ 是唯一含"最长直线段"（橙色）的一块</strong>，而题干又限定只能平移、不能旋转，所以这条长直边在正确选项里必须<strong>原方向、原长度</strong>地出现。<br />
            横看选项：A、C、D 的轮廓里都找不到这样一条长直的边（外轮廓全是折线、缺口），只有 <b>B</b> 中保留了这条长直边，其余三块的尖角、等长边也能一一对应 ⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题6 · 平面拼合（平移 · 2024 江苏）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下边四个图形中，只有一个是由上边的四个图形拼合（只能通过上、下、左、右平移）而成的，请把它找出来。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 474 144" role="img" aria-label="上边四个曲线轮廓的小图形">
      <g transform="translate(12,12)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={10} y={10} width={100} height={100} /></g>
              <path d="M56,44 L64,74 L46,86 L38,66 L44,48 Z" fill="#fff" stroke="#ef4444" strokeWidth={3} />
              <text x={22} y={24} fill="#ef4444" fontSize={12}>①</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={120} y={10} width={100} height={100} /></g>
              <path d="M158,70 Q152,44 176,42 Q200,44 196,68 Q176,78 158,70 Z" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <text x={132} y={24} fill="#1f2937" fontSize={12}>②</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={230} y={10} width={100} height={100} /></g>
              <path d="M268,36 Q288,42 284,62 Q296,72 288,86 Q272,80 266,72 Q256,58 268,36 Z" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <text x={242} y={24} fill="#1f2937" fontSize={12}>③</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={340} y={10} width={100} height={100} /></g>
              <path d="M362,44 Q396,32 412,48 Q420,72 404,88 Q376,92 362,74 L358,58 Z" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><path d="M358,58 L362,74" /></g>
              <text x={352} y={24} fill="#f59e0b" fontSize={12}>④</text>
            </g>
      </svg><figcaption>图：题干四个小图形（④ 的直边为特殊线条）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 406.0 157" role="img" aria-label="四个拼合选项">
              <path d="M30,44 Q42,32 52,44 Q66,40 66,62 Q78,72 70,88 Q54,96 48,84 Q36,80 34,64 Q26,56 30,44 Z" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <path d="M100,60 Q122,40 142,52 Q158,46 162,70 Q150,80 138,92 Q120,96 106,84 Q94,76 100,60 Z" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <g fill="none" stroke="#ef4444" strokeWidth={3}><path d="M118,54 Q132,48 142,52" /></g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><path d="M120,96 Q134,94 146,86" /></g>
              <path d="M230,44 Q248,32 264,44 Q280,40 288,58 Q296,76 284,92 Q262,98 248,88 Q234,80 232,62 Q226,52 230,44 Z" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <g fill="none" stroke="#ef4444" strokeWidth={3}><path d="M258,34 Q274,34 288,58" /></g>
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><path d="M232,62 Q234,80 248,88" /></g>
              <path d="M330,40 Q352,30 368,44 Q382,42 384,60 Q374,74 360,88 Q344,92 336,80 Q322,74 326,56 Z" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><path d="M336,80 Q344,92 360,88" /></g>
              <text x={52.0} y={124.4} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={132.0} y={124.4} fill="#ef4444" fontSize={13} textAnchor="middle">B</text>
              <text x={262.0} y={124.4} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={356.0} y={124.4} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="124,130 129,135 142,120" fill="none" stroke="#ef4444" strokeWidth={3} />
            </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>思路同上题：先找<strong>特殊线条</strong>——④ 那块有一条直边，② 那块有一个圆顶，③ 那块有一个向内凹的缺口。<br />
            只有 B 中同时出现了"圆顶（红）＋直边（橙）＋凹口"这三处特征，且方向与题干一致（只能平移）；A、C、D 的圆弧方向、凹口位置对不上（都需要翻转才拼得出）⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题7 · 平面拼合（平移 · 2025 四川）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下边四个图形，可以拼合（只能通过上、下、左、右平移）成选项中的哪一个图形？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 474 144" role="img" aria-label="上边四个待拼合的小图形">
      <g transform="translate(12,12)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={10} y={10} width={100} height={100} /></g>
              <polygon points="40,34 70,32 74,62 44,64" fill="none" stroke="#ef4444" strokeWidth={3} />
              <text x={22} y={24} fill="#ef4444" fontSize={12}>①</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={120} y={10} width={100} height={100} /></g>
              <polygon points="164,38 194,38 204,64 156,64" fill="none" stroke="#10b981" strokeWidth={3} />
              <text x={132} y={24} fill="#10b981" fontSize={12}>②</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={230} y={10} width={100} height={100} /></g>
              <polygon points="272,40 322,38 314,70 278,68" fill="none" stroke="#2563eb" strokeWidth={3} />
              <text x={242} y={24} fill="#2563eb" fontSize={12}>③</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={340} y={10} width={100} height={100} /></g>
              <polygon points="376,34 416,36 412,74 372,72" fill="none" stroke="#1f2937" strokeWidth={2} />
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><line x1={372} y1={72} x2={412} y2={74} /></g>
              <text x={352} y={24} fill="#f59e0b" fontSize={12}>④</text>
            </g>
      </svg><figcaption>图：题干四个小图形</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 470 145" role="img" aria-label="四个选项">
              <polygon points="26,22 106,22 106,96" fill="none" stroke="#1f2937" strokeWidth={2} />
              <polygon points="140,22 196,22 250,58 250,96 196,96 140,96" fill="none" stroke="#1f2937" strokeWidth={2} />
              <polygon points="276,22 366,22 400,52 400,96 276,96" fill="none" stroke="#1f2937" strokeWidth={2} />
              <g fill="none" stroke="#ef4444" strokeWidth={2}>
                <line x1={276} y1={52} x2={336} y2={52} /><line x1={336} y1={22} x2={336} y2={52} />
                <line x1={276} y1={52} x2={276} y2={86} />
              </g>
              <g fill="none" stroke="#10b981" strokeWidth={2}>
                <line x1={362} y1={22} x2={400} y2={47} /><line x1={276} y1={86} x2={362} y2={86} />
              </g>
              <g fill="none" stroke="#2563eb" strokeWidth={2}><line x1={276} y1={86} x2={276} y2={52} /></g>
              <polygon points="416,26 448,26 448,96 390,96" fill="none" stroke="#1f2937" strokeWidth={2} />
              <text x={60} y={114} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={196} y={114} fill="#1f2937" fontSize={13} textAnchor="middle">B</text>
              <text x={338} y={114} fill="#ef4444" fontSize={13} textAnchor="middle">C</text>
              <text x={418} y={114} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="330,118 335,123 348,108" fill="none" stroke="#ef4444" strokeWidth={3} />
            </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>先看哪个"特殊"：<strong>③ 是四块里最宽的一块</strong>（蓝色），<strong>④ 有一条最长的直边</strong>（橙色）。<br />
            选项 C 中正好有一条等长的长直边（底部），且 ① 的正方形、② 的梯形、③ 的宽梯形都能严丝合缝地贴进 C 的右上缺角（红、绿、蓝线示出了拆分位置）——即"把选项按缺口拆开，能与题干四块一一对应"。<br />
            A、B、D 的外轮廓缺角形状／长度与四块对不上（拼不成或需旋转）⇒ 选 C。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题8 · 平面拼合（平移 · 2025 江苏）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>左边给定的图形是由右边哪些图形拼合（只可平移，不可旋转和翻转）而成的？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 259 149" role="img" aria-label="左边给定图形，内部用颜色标出四块的拆分">
      <g transform="translate(0,4)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={40} y={18} width={140} height={105} /></g>
              <polygon points="60,30 150,30 150,105 60,105" fill="none" stroke="#1f2937" strokeWidth={2} />
              <g fill="none" stroke="#f59e0b" strokeWidth={3}><polyline points="60,30 150,30 150,68 60,68" /></g>
              <g fill="none" stroke="#ef4444" strokeWidth={3}><polygon points="60,30 60,105 150,105" /></g>
              <g fill="none" stroke="#2563eb" strokeWidth={3}><rect x={150} y={68} width={40} height={37} /></g>
              <g fill="none" stroke="#10b981" strokeWidth={3}><polyline points="150,30 150,68 108,105" /></g>
              <text x={196} y={46} fill="#f59e0b" fontSize={12}>①</text>
              <text x={196} y={66} fill="#2563eb" fontSize={12}>②</text>
              <text x={196} y={86} fill="#10b981" fontSize={12}>③</text>
              <text x={196} y={106} fill="#ef4444" fontSize={12}>④ 或 ⑤</text>
            </g>
      </svg><figcaption>图：题干图形（颜色为四块的位置）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 484 138" role="img" aria-label="右边五个小图形">
      <g transform="translate(16,10)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={6} y={12} width={80} height={86} /></g>
              <polygon points="34,36 56,28 58,60 44,76 30,60" fill="none" stroke="#10b981" strokeWidth={3} />
              <text x={46} y={104} fill="#1f2937" fontSize={12} textAnchor="middle">①</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={96} y={12} width={80} height={86} /></g>
              <rect x={126} y={32} width={26} height={46} fill="none" stroke="#2563eb" strokeWidth={3} />
              <text x={136} y={104} fill="#1f2937" fontSize={12} textAnchor="middle">②</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={186} y={12} width={80} height={86} /></g>
              <polygon points="196,32 250,32 250,50 216,78 196,50" fill="none" stroke="#f59e0b" strokeWidth={3} />
              <text x={226} y={104} fill="#1f2937" fontSize={12} textAnchor="middle">③</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={276} y={12} width={80} height={86} /></g>
              <polygon points="286,74 300,40 342,74" fill="none" stroke="#ef4444" strokeWidth={3} />
              <text x={316} y={104} fill="#1f2937" fontSize={12} textAnchor="middle">④</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={366} y={12} width={80} height={86} /></g>
              <polygon points="376,72 392,36 446,72" fill="none" stroke="#ef4444" strokeWidth={3} />
              <text x={406} y={104} fill="#1f2937" fontSize={12} textAnchor="middle">⑤</text>
            </g>
      </svg><figcaption>图：右边 ①～⑤ 五个小图形</figcaption></figure>
            <ExampleAnswer><b>解析：</b>按颜色把题干图形拆开：① 是上面那条"横条"、② 是右侧的竖长方形、③ 是中间的"V 形"、剩下左下大块是一个直角三角形。<br />
            因此只需要一个<strong>直角三角形</strong>。<strong>关注长度问题</strong>：④ 的两条直角边明显比题干左下那块三角形的边短（长度不匹配），只有 ⑤ 的直角边长与题干吻合。<br />
            故 ①②③⑤ 能拼成 ⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Callout variant="tip"><b>「平面拼合」小结：</b>解密三件套——①特殊线条（唯一的长线或横竖线）②等长的线 ③拆分选项。记住题干条件（能不能旋转、翻转），这是最容易掉的分。</Callout>
      </Block>
      <Block>
        <BlockTitle>5. 平面拼合 · 黑白面：本质是"区分旋转与翻转"</BlockTitle>
        <p><b>出题者怎么出"黑白面"？</b>四张纸片，每张纸片<strong>一面是黑色，另一面是白色</strong>。所以拼合的时候，"翻面"会把颜色翻过来——这就是命题人专门留的判断点。</p>
        <Callout variant="key">
          <p><b>基本原则：</b>可以平移、旋转、翻转（多数考试）。</p>
          <p><b>解密：</b>旋转 → 颜色一致；翻转 → 颜色变化。<strong>本质就是区分旋转和翻转。</strong></p>
        </Callout>
        <p><b>方法回顾 · 时针法：</b>找一块有特征的图形（黑块、尖角、缺口），从"同一起点"沿"同一路径"走到"同一终点"，看三个点在题干和选项中的<strong>顺时针／逆时针方向</strong>是否一致：方向一致 = 只旋转；方向相反 = 被翻转过。</p>
        <Callout variant="tip">注意"三个同一"：<strong>同一起点、同一路径、同一终点</strong>。三个点一旦变了，时针方向就没有可比性。</Callout>
      
        <Example>
          <ExampleHeader>📝 例题9 · 平面拼合·黑白面（时针法 · 2023 江苏 · 选非题）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>上边四张纸片，都是一面为白色、一面为黑色，在允许平移、旋转和翻转的条件下可以拼合成多种图形。下边哪项<b>不能</b>由其拼合而成？</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 474 134" role="img" aria-label="上边四张纸片">
      <g transform="translate(12,12)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={10} y={10} width={100} height={90} /></g>
              <polygon points="42,36 74,30 76,64 44,66" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <text x={22} y={26} fill="#6b7280" fontSize={12}>①</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={120} y={10} width={100} height={90} /></g>
              <path d="M148,32 L176,44 L166,74 L142,58 Z" fill="#111827" stroke="#1f2937" strokeWidth={2} />
              <path d="M148,32 Q136,42 142,58" fill="none" stroke="#ef4444" strokeWidth={3} />
              <text x={132} y={26} fill="#ef4444" fontSize={12}>②</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={230} y={10} width={100} height={90} /></g>
              <polygon points="262,34 288,30 296,52 278,72 258,58" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <text x={242} y={26} fill="#6b7280" fontSize={12}>③</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={340} y={10} width={100} height={90} /></g>
              <polygon points="372,38 414,50 380,72" fill="#111827" stroke="#1f2937" strokeWidth={2} />
              <text x={352} y={26} fill="#6b7280" fontSize={12}>④</text>
            </g>
      </svg><figcaption>图：上边四张纸片（①③为白色面，②④为黑色面）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 476 143" role="img" aria-label="四个拼合选项">
              
              <polygon points="60,24 68,48 94,49 73,64 81,89 60,74 39,89 47,64 26,49 52,49" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <polygon points="46,64 60,74 39,89 26,49" fill="#111827" />
              <polygon points="73,64 94,49 81,89 60,74" fill="#111827" />
              <path d="M70,30 Q88,36 84,52" fill="none" stroke="#ef4444" strokeWidth={2.5} />
              <polyline points="84,50 78,50 84,44" fill="none" stroke="#ef4444" strokeWidth={2.5} />
              
              <polygon points="180,24 188,48 214,49 193,64 201,89 180,74 159,89 167,64 146,49 172,49" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <polygon points="167,64 180,74 159,89 146,49" fill="#111827" />
              <polygon points="146,49 167,64 180,24 172,49" fill="#111827" />
              <path d="M170,80 Q186,72 190,56" fill="none" stroke="#ef4444" strokeWidth={2.5} />
              <polyline points="188,58 190,64 184,62" fill="none" stroke="#ef4444" strokeWidth={2.5} />
              <polyline points="172,94 177,99 190,84" fill="none" stroke="#ef4444" strokeWidth={3} />
              
              <polygon points="300,24 308,48 334,49 313,64 321,89 300,74 279,89 287,64 266,49 292,49" fill="#111827" stroke="#1f2937" strokeWidth={2} />
              
              <polygon points="420,24 428,48 454,49 433,64 441,89 420,74 399,89 407,64 386,49 412,49" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <polygon points="412,49 433,64 441,89 420,74" fill="#111827" />
              <polygon points="399,89 420,74 441,89" fill="#111827" />
              <path d="M410,30 Q394,38 398,54" fill="none" stroke="#ef4444" strokeWidth={2.5} />
              <text x={60} y={118} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={180} y={118} fill="#ef4444" fontSize={13} textAnchor="middle">B</text>
              <text x={300} y={118} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={420} y={118} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
            </svg><figcaption>图：选项 A / B / C / D（红色弧线为时针方向示意）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>这是<strong>选非题</strong>（找"不能"的），先注意审题。<br />
            <b>考场思维：</b>先看其他选项——B、C 两个选项里"2、3 号纸片"的结构是一样的（同构），不可能出现"一个能拼、一个不能"，所以答案只能在 A、D 中。<br />
            再用<strong>时针法</strong>核对 A、D 中黑块与白块的<strong>时针方向</strong>：A 与题干一致（只经过旋转）；D 中黑块的时针方向与题干相反，属于必须"翻转"才能得到的情形，与黑白面的颜色关系矛盾（题干的纸片翻面后颜色要变，D 中颜色没有相应变化）⇒ D 不能拼成。<br /><span className="correct">答案：D</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题10 · 平面拼合·黑白面（2025 江苏）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>上边四张纸片，每张纸片一面是黑色、另一面是白色，下边仅有一项能由它们拼合（可以平移、旋转、翻转）而成，请把它找出来。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 474 134" role="img" aria-label="上边四张纸片">
      <g transform="translate(12,12)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={10} y={10} width={100} height={90} /></g>
              <path d="M36,40 L74,44 L52,74 L28,54 Z" fill="#111827" stroke="#1f2937" strokeWidth={2} />
              <path d="M36,40 Q40,52 28,54" fill="none" stroke="#ef4444" strokeWidth={3} />
              <text x={22} y={26} fill="#ef4444" fontSize={12}>①</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={120} y={10} width={100} height={90} /></g>
              <polygon points="152,34 178,26 182,52 158,66" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <text x={132} y={26} fill="#6b7280" fontSize={12}>②</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={230} y={10} width={100} height={90} /></g>
              <polygon points="262,32 288,68 256,70" fill="#111827" stroke="#1f2937" strokeWidth={2} />
              <text x={242} y={26} fill="#6b7280" fontSize={12}>③</text>
              <g fill="none" stroke="#9ca3af" strokeWidth={1}><rect x={340} y={10} width={100} height={90} /></g>
              <polygon points="378,34 400,32 384,70" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <text x={352} y={26} fill="#6b7280" fontSize={12}>④</text>
            </g>
      </svg><figcaption>图：上边四张纸片</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 476 143" role="img" aria-label="四个五角星选项">
              <polygon points="60,24 68.2,48.7 94.2,48.9 73.3,64.3 81.2,89.1 60,74 38.8,89.1 46.7,64.3 25.8,48.9 51.8,48.7" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <polygon points="51.8,48.7 60,24 68.2,48.7 46.7,64.3" fill="#111827" />
              <polygon points="73.3,64.3 94.2,48.9 81.2,89.1" fill="#111827" />
              <path d="M62,30 Q44,40 50,56" fill="none" stroke="#ef4444" strokeWidth={2.5} />
              <polygon points="180,24 188.2,48.7 214.2,48.9 193.3,64.3 201.2,89.1 180,74 158.8,89.1 166.7,64.3 145.8,48.9 171.8,48.7" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <polygon points="166.7,64.3 158.8,89.1 180,74 171.8,48.7" fill="#111827" />
              <polygon points="145.8,48.9 166.7,64.3 180,74 158.8,89.1" fill="#111827" />
              <path d="M182,80 Q200,72 202,56" fill="none" stroke="#ef4444" strokeWidth={2.5} />
              <polyline points="172,94 177,99 190,84" fill="none" stroke="#ef4444" strokeWidth={3} />
              <polygon points="300,24 308.2,48.7 334.2,48.9 313.3,64.3 321.2,89.1 300,74 278.8,89.1 286.7,64.3 265.8,48.9 291.8,48.7" fill="#111827" stroke="#1f2937" strokeWidth={2} />
              <polygon points="420,24 428.2,48.7 454.2,48.9 433.3,64.3 441.2,89.1 420,74 398.8,89.1 406.7,64.3 385.8,48.9 411.8,48.7" fill="#fff" stroke="#1f2937" strokeWidth={2} />
              <polygon points="411.8,48.7 433.3,64.3 441.2,89.1 420,74" fill="#111827" />
              <polygon points="398.8,89.1 420,74 441.2,89.1" fill="#111827" />
              <path d="M414,30 Q396,40 402,56" fill="none" stroke="#ef4444" strokeWidth={2.5} />
              <text x={60} y={118} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={180} y={118} fill="#ef4444" fontSize={13} textAnchor="middle">B</text>
              <text x={300} y={118} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={420} y={118} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
            </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>选项是一枚五角星："黑色部分"由 ①（黑色燕形）和 ③（黑色小三角形）拼成，"白色轮廓部分"由 ②、④ 拼成。<br />
            用<strong>时针法</strong>定起点→路径→终点，比较黑块在题干与选项中的旋转方向：<br />
            A、D 的黑块方向与题干<strong>相反</strong>（是被"翻转"过去的，但翻转后该块应变白，颜色不符）；C 整颗星几乎全黑，黑白比例与题干（只两块黑）不符。<br />
            只有 B 的黑块方向、位置与题干一致（旋转即可得到），黑白比例也吻合 ⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Callout variant="tip"><b>「黑白面」小结：</b>解密就一句话——<strong>时针法</strong>。三块"同一"（同一起点、同一路径、同一终点）定下来以后，方向一致就是旋转、方向相反就是翻转。</Callout>
      </Block>
    </>
  )
}
