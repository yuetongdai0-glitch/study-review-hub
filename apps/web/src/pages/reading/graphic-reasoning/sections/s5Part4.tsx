import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 5 节 · 第 4 部分
 *
 * @returns 该分节正文。
 */
export default function S5Part4(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>8. 直角：个数、混淆与易错点</BlockTitle>
        <p>数量规律最后一个高频考点是<b>直角</b>——它长得最"规矩"，也最容易被数错。</p>
        <PointList>
          <li><b>出题者作图：直角三角形、十字架、矩形（外框）。</b>看到这三种东西，先想直角个数。</li>
          <li><b>基础考点：直角个数。</b>出题形式：全部题型均可（分类、九宫格、顺推都考）。</li>
          <li><b>"三角形＋十字架"混淆：</b>同样是"十字架 + 田"这种图形，笔画题数的是奇点，直角题数的是直角，别数错对象。</li>
          <li><b>"多边形外框"混淆：</b>多边形外框里可以考 ①对称轴 ②曲线关系（相交线、数量）③数量关系（直角）④数量关系（线）——必须先把"数什么"认准。</li>
        </PointList>
        <Callout variant="key">
          <b>直角易错点：</b>①<b>白色框 → 数外直角</b>（图形外轮廓上朝外的直角也要数）；②<b>黑色框（黑块） → 不数外直角</b>（只数黑块内部形成的直角）。<br />
          <b>理论速记：【直角】</b>①考点：考查直角为主；②命题者作图特点：直角三角形，十字架，矩形（外框）；易错提示：外直角别忘数记！
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题11 · 直角个数（"十字架"与"田"混淆 · 讲义 p146 对比例题）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 425.5 143.4" role="img" aria-label="直角个数规律题干五个图形">
      <g transform="translate(22,14)">
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={8} width={70} height={90} />
                <rect x={76} y={8} width={70} height={90} />
                <rect x={152} y={8} width={70} height={90} />
                <rect x={228} y={8} width={70} height={90} />
                <rect x={304} y={8} width={70} height={90} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none" strokeLinecap="round">
                
                <path d="M 15 25 L 15 70 L 55 70 Z" />
                
                <path d="M 111 20 L 91 75 L 131 75 Z" />
                <path d="M 111 20 L 111 75" />
                
                <path d="M 167 20 L 207 20 L 167 75 Z" />
                <path d="M 167 46 L 187 46" />
                
                <path d="M 273 18 L 273 88 M 238 53 L 308 53" />
              </g>
              <text x={374} y={62} fontSize={30} fill="#1f2937" textAnchor="middle">?</text>
              
              <g stroke="#f59e0b" strokeWidth={3} fill="none" strokeLinecap="square">
                <path d="M 15 58 L 27 58 L 27 70" />
                <path d="M 111 63 L 99 63 L 99 75" /><path d="M 111 63 L 123 63 L 123 75" />
                <path d="M 179 20 L 179 32 L 167 32" />
                <path d="M 167 34 L 179 34 L 179 46" /><path d="M 167 58 L 179 58 L 179 46" />
                <path d="M 273 41 L 265 41 L 265 53" /><path d="M 273 41 L 281 41 L 281 53" />
                <path d="M 273 65 L 265 65 L 265 53" /><path d="M 273 65 L 281 65 L 281 53" />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={35.0} y={104.4} fill="#6b7280">1 个直角</text><text x={111.0} y={104.4} fill="#6b7280">2 个</text><text x={187.0} y={104.4} fill="#6b7280">3 个</text><text x={263.0} y={104.4} fill="#6b7280">4 个</text>
              </g>
            </g>
      </svg><figcaption>图：题干（讲义 p146 原图还原，橙色为直角标记）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 342 147.4" role="img" aria-label="四个选项的直角个数">
      <g transform="translate(22,18)">
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={4} width={70} height={94} />
                <rect x={76} y={4} width={70} height={94} />
                <rect x={152} y={4} width={70} height={94} />
                <rect x={228} y={4} width={70} height={94} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none" strokeLinecap="round">
                
                <path d="M 15 20 L 55 20 L 55 74 L 15 74 Z" />
                <path d="M 15 47 L 55 47" />
                
                <path d="M 111 18 L 91 74 L 131 74 Z" />
                <path d="M 111 18 L 111 84" />
                
                <path d="M 167 18 L 207 18 L 167 74 Z" />
                <path d="M 167 36 L 187 36 L 187 54 L 167 54 Z" />
                
                <path d="M 248 18 L 248 74" />
                <path d="M 248 32 L 288 32 M 248 49 L 280 49 M 248 74 L 288 74" />
              </g>
              <g stroke="#f59e0b" strokeWidth={3} fill="none" strokeLinecap="square">
                
                <path d="M 27 20 L 27 32 L 15 32" />
                <path d="M 43 20 L 43 32 L 55 32" />
                <path d="M 27 74 L 27 62 L 15 62" />
                <path d="M 43 74 L 43 62 L 55 62" />
                <path d="M 15 35 L 27 35 L 27 47" />
                <path d="M 15 59 L 27 59 L 27 47" />
                <path d="M 55 35 L 43 35 L 43 47" />
                <path d="M 55 59 L 43 59 L 43 47" />
                
                <path d="M 111 62 L 99 62 L 99 74" />
                <path d="M 111 62 L 123 62 L 123 74" />
                <path d="M 111 82 L 103 82 L 103 74" />
                <path d="M 111 82 L 119 82 L 119 74" />
                
                <path d="M 179 18 L 179 30 L 167 30" />
                <path d="M 167 24 L 179 24 L 179 36" />
                <path d="M 167 48 L 179 48 L 179 36" />
                <path d="M 167 42 L 179 42 L 179 54" />
                <path d="M 167 66 L 179 66 L 179 54" />
                <path d="M 175 36 L 175 48 L 187 48" />
                <path d="M 175 54 L 175 42 L 187 42" />
                
                <path d="M 248 20 L 260 20 L 260 32" />
                <path d="M 248 44 L 260 44 L 260 32" />
                <path d="M 248 37 L 260 37 L 260 49" />
                <path d="M 248 61 L 260 61 L 260 49" />
                <path d="M 248 62 L 260 62 L 260 74" />
              </g>
              <g fontSize={15} fill="#6b7280" textAnchor="middle">
                <text x={35.0} y={104.4} fill="#6b7280">A</text><text x={111.0} y={104.4} fill="#6b7280">B</text><text x={187.0} y={104.4} fill="#6b7280">C</text><text x={263.0} y={104.4} fill="#6b7280">D</text>
              </g>
              <text x={263.0} y={78.0} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：D，橙色为直角标记）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>数<b>直角个数</b>。题干依次为：①直角三角形 1 个直角；②三角形内竖线垂直底边，交点是 2 个直角；③直角三角形内水平线交于左直角边，共 3 个直角（左上角 1 + 交点 2）；④十字架 4 个直角 → 直角数 <b>1、2、3、4</b> 递增，问号处应为 5 个直角。<br />
              对比选项：A 矩形加中线共 8 个直角；B 竖线与底边十字相交共 4 个直角；C 直角三角形加内部小矩形共 7 个直角；<b>D 竖线顶端出头（1 个）＋中横线十字相交（2 个）＋底端（1 个）×2 组，共 5 个直角 ✔</b>。<br />
              这就是讲义强调的"'十字架'与'田'混淆"：同一个十字架图形，笔画题数奇点、直角题数直角。<br /><span className="correct">答案：D</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题12 · 直角个数递增（2025 四川）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给四个选项中，选择最合适的一个填入问号处，使之呈现一定规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 425.5 153.4" role="img" aria-label="二十五四川直角个数题干五个图形与问号">
      <g transform="translate(22,14)">
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={8} width={70} height={98} />
                <rect x={76} y={8} width={70} height={98} />
                <rect x={152} y={8} width={70} height={98} />
                <rect x={228} y={8} width={70} height={98} />
                <rect x={304} y={8} width={70} height={98} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none" strokeLinecap="round">
                
                <path d="M 15 22 L 15 70 L 58 70 Z" />
                <path d="M 15 70 A 21 21 0 0 1 57 70" />
                
                <circle cx={111} cy={52} r={24} />
                <path d="M 87 52 L 135 52 M 87 52 L 87 36 M 135 52 L 135 36" />
                
                <path d="M 167 20 L 167 70 L 197 70 L 197 48 L 212 48" />
                <path d="M 167 70 A 15 15 0 0 0 197 70" />
                
                <path d="M 243 22 L 283 22 L 283 62 L 243 62 Z" />
                <circle cx={263} cy={42} r={20} />
                <path d="M 250 26 L 276 58 M 254 24 L 280 56 M 246 30 L 272 62" />
                
                <path d="M 319 22 L 359 22 L 359 70 Z" />
                <path d="M 341 47 L 359 47" />
                <path d="M 339 44 L 339 70" />
              </g>
              <text x={374} y={60} fontSize={30} fill="#1f2937" textAnchor="middle">?</text>
              <g stroke="#f59e0b" strokeWidth={3} fill="none" strokeLinecap="square">
                <path d="M 15 58 L 27 58 L 27 70" />
                <path d="M 87 40 L 99 40 L 99 52" />
                <path d="M 135 40 L 123 40 L 123 52" />
                <path d="M 167 58 L 179 58 L 179 70" />
                <path d="M 197 58 L 185 58 L 185 70" />
                <path d="M 197 60 L 209 60 L 209 48" />
                <path d="M 243 34 L 255 34 L 255 22" />
                <path d="M 283 34 L 271 34 L 271 22" />
                <path d="M 243 50 L 255 50 L 255 62" />
                <path d="M 283 50 L 271 50 L 271 62" />
                <path d="M 359 34 L 347 34 L 347 22" />
                <path d="M 359 35 L 347 35 L 347 47" />
                <path d="M 359 59 L 347 59 L 347 47" />
                <path d="M 339 58 L 327 58 L 327 70" />
                <path d="M 339 58 L 351 58 L 351 70" />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={35.0} y={114.4} fill="#6b7280">1</text><text x={111.0} y={114.4} fill="#6b7280">2</text><text x={187.0} y={114.4} fill="#6b7280">3</text><text x={263.0} y={114.4} fill="#6b7280">4</text><text x={339.0} y={114.4} fill="#6b7280">5</text>
              </g>
            </g>
      </svg><figcaption>图：题干五个图形（讲义 p151 原图还原，橙色为直角标记）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 342 157.4" role="img" aria-label="四个选项的直角个数">
      <g transform="translate(22,18)">
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={4} width={70} height={104} />
                <rect x={76} y={4} width={70} height={104} />
                <rect x={152} y={4} width={70} height={104} />
                <rect x={228} y={4} width={70} height={104} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none" strokeLinecap="round">
                
                <path d="M 15 20 L 55 20 L 55 64 L 15 64 Z" />
                <circle cx={35} cy={42} r={21} />
                <path d="M 22 24 L 48 60 M 28 22 L 52 56" />
                
                <path d="M 91 20 L 131 20 L 131 64 L 91 64 Z" />
                <path d="M 111 26 L 128 42 L 111 58 L 94 42 Z" />
                <path d="M 91 42 L 111 42" />
                
                <path d="M 182 20 L 182 70" />
                <path d="M 162 45 L 182 45 M 162 45 L 172 39 M 162 45 L 172 51" />
                <path d="M 182 27 A 18 18 0 0 1 182 63" />
                
                <circle cx={263} cy={42} r={24} />
                <path d="M 263 18 L 287 42 L 263 66 L 239 42 Z" />
              </g>
              <g stroke="#f59e0b" strokeWidth={3} fill="none" strokeLinecap="square">
                
                <path d="M 27 20 L 27 32 L 15 32" />
                <path d="M 43 20 L 43 32 L 55 32" />
                <path d="M 27 64 L 27 52 L 15 52" />
                <path d="M 43 64 L 43 52 L 55 52" />
                
                <path d="M 103 20 L 103 32 L 91 32" />
                <path d="M 119 20 L 119 32 L 131 32" />
                <path d="M 103 64 L 103 52 L 91 52" />
                <path d="M 119 64 L 119 52 L 131 52" />
                <path d="M 91 30 L 103 30 L 103 42" />
                <path d="M 91 54 L 103 54 L 103 42" />
                
                <path d="M 182 33 L 170 33 L 170 45" />
                <path d="M 182 57 L 170 57 L 170 45" />
                
                <path d="M 273 28 L 263 32 L 253 28" />
                <path d="M 277 32 L 273 42 L 277 52" />
                <path d="M 273 56 L 263 52 L 253 56" />
                <path d="M 249 32 L 253 42 L 249 52" />
              </g>
              <g fontSize={15} fill="#6b7280" textAnchor="middle">
                <text x={35.0} y={114.4} fill="#6b7280">A</text><text x={111.0} y={114.4} fill="#6b7280">B</text><text x={187.0} y={114.4} fill="#6b7280">C</text><text x={263.0} y={114.4} fill="#6b7280">D</text>
              </g>
              <text x={111.0} y={86.0} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：B）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>数<b>直角个数</b>（讲义用橙色小方块标出）：①直角三角形 1 个；②圆内水平线两端小竖线各 1 个，共 2 个；③阶梯折线与下方半圆，折点处共 3 个；④正方形（内接圆相切不产生直角）四角共 4 个；⑤直角三角形底角 1 个＋内部横线交于右边 2 个＋内部竖线交于底边 2 个，共 5 个 → 直角数 1、2、3、4、5 递增，问号处应为 <b>6 个直角</b>。<br />
              对比选项：A 正方形四角 = 4 个；<b>B 正方形四角 4 个＋水平线与左边相交 2 个 = 6 个 ✔</b>；C 竖线与水平线 T 形相交 = 2 个；D 圆内接正方形四角 = 4 个。<br />
              <span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Callout variant="key">
          <b>本节收束（讲义小结）：</b>笔画——特征"五角星、日、田、圆相交"（旧）与"面、多端点、生活化"（新），工具是"奇点数 ÷ 2"和"去外框法"；元素——先看种类数量，&gt;2 种找相同（先自己后邻居），=2 种先运算后换算（图1＋图3＝2 倍图2）；部分数/黑白块——分堆且堆数少，2 堆看每堆个数变化、&gt;2 堆看黑色白色部分数及运算；直角——直角三角形、十字架、矩形外框，外直角别忘数记。
        </Callout>
      </Block>
            <Block>
        <BlockTitle>9. 拓展：元素换算实战（图 1 + 图 3 = 2 × 图 2）</BlockTitle>
        <p>夸夸刷"元素细化"里给了两条并列通道（（三）P125/P100、（一）P132）：</p>
        <p>· <b>只有 2 种元素</b> → <b>先运算、后换算</b>，换算公式：<b>图 1 + 图 3 = 2 × 图 2</b>（即三幅图换算成同一元素后成等差数列）；<br />· <b>多于 2 种元素</b> → <b>找相同</b>（自己和自己比 / 和邻居比）；<b>完全无相同</b> → 转"属性"。</p>
        <Callout variant="key">口诀：<b>两种元素 → 列等式"图1+图3=2×图2"解出换算比</b>（如 1 圆 = 2 三角），再把每幅换算成同一种元素，看等差（差几）；<b>三种以上元素 → 找相同</b>。</Callout>
        <Example>
          <ExampleHeader>📝 例题8 · 圆与三角的元素换算（22江苏事业-60%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>请从所给的四个选项中，选出最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 446 128" role="img" aria-label="五幅图由圆和三角组成，数量逐幅增加">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={36} y={20} width={68} height={68} /><rect x={116} y={20} width={68} height={68} /><rect x={196} y={20} width={68} height={68} /><rect x={276} y={20} width={68} height={68} /><rect x={356} y={20} width={68} height={68} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <circle cx={70} cy={54} r={8} />
                <circle cx={136} cy={34} r={6} />
                <polygon points="152,39 166,39 159,28" />
                <polygon points="129,55 143,55 136,44" />
                <polygon points="145,55 159,55 152,44" />
                <polygon points="214,34 226,34 220,25" />
                <circle cx={240} cy={30} r={6} />
                <polygon points="207,55 219,55 213,46" />
                <circle cx={233} cy={50} r={6} />
                <circle cx={255} cy={50} r={6} />
                <polygon points="297,34 309,34 303,25" />
                <circle cx={323} cy={30} r={6} />
                <circle cx={345} cy={30} r={6} />
                <polygon points="290,55 302,55 296,46" />
                <circle cx={316} cy={50} r={6} />
                <polygon points="334,55 346,55 340,46" />
                <polygon points="290,76 302,76 296,67" />
                <polygon points="312,76 324,76 318,67" />
              </g>
              <text x={390} y={60} fontSize={28} fill="#6b7280" textAnchor="middle">?</text>
              <g fontSize={10.5} fill="#6b7280" textAnchor="middle">
                <text x={70} y={102} fill="#6b7280">○=1</text><text x={150} y={102} fill="#6b7280">○1 △3</text><text x={230} y={102} fill="#6b7280">△2 ○3</text><text x={310} y={102} fill="#6b7280">△5 ○3</text>
              </g>
            </g>
      </svg><figcaption>图：题干 5 幅（元素只有"圆、三角"两种）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 406 130" role="img" aria-label="四个选项：九个元素由圆和三角组成">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={76} y={20} width={68} height={68} /><rect x={156} y={20} width={68} height={68} /><rect x={236} y={20} width={68} height={68} /><rect x={316} y={20} width={68} height={68} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <circle cx={90} cy={34} r={6} /><polygon points="101,39 113,39 107,28" /><circle cx={126} cy={34} r={6} />
                <circle cx={90} cy={54} r={6} /><polygon points="101,59 113,59 107,48" /><circle cx={126} cy={54} r={6} />
                <circle cx={90} cy={74} r={6} /><polygon points="101,79 113,79 107,68" /><polygon points="123,79 135,79 129,68" />
      
                <circle cx={170} cy={34} r={6} /><polygon points="181,39 193,39 187,28" /><circle cx={206} cy={34} r={6} />
                <circle cx={170} cy={54} r={6} /><polygon points="181,59 193,59 187,48" /><circle cx={206} cy={54} r={6} />
                <circle cx={170} cy={74} r={6} /><circle cx={192} cy={74} r={6} /><polygon points="203,79 215,79 209,68" />
      
                <polygon points="245,39 257,39 251,28" /><circle cx={270} cy={34} r={6} /><circle cx={290} cy={34} r={6} />
                <circle cx={250} cy={54} r={6} /><polygon points="261,59 273,59 267,48" /><circle cx={286} cy={54} r={6} />
                <circle cx={250} cy={74} r={6} /><circle cx={270} cy={74} r={6} /><circle cx={290} cy={74} r={6} />
      
                <polygon points="325,39 337,39 331,28" /><polygon points="343,39 355,39 349,28" /><polygon points="361,39 373,39 367,28" />
                <polygon points="325,59 337,59 331,48" /><circle cx={352} cy={54} r={6} /><circle cx={372} cy={54} r={6} />
                <polygon points="325,79 337,79 331,68" /><circle cx={352} cy={74} r={6} /><circle cx={372} cy={74} r={6} />
              </g>
              <g fontSize={12} fill="#1f2937" textAnchor="middle">
                <text x={110} y={103} fill="#1f2937">A</text><text x={190} y={103} fill="#1f2937">B</text><text x={270} y={103} fill="#1f2937">C</text><text x={350} y={103} fill="#1f2937">D</text>
              </g>
            </g>
      </svg><figcaption>选项 A / B / C / D（每项 9 个元素，圆、三角数量不同）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>只有两种元素 → 列等式算换算比。把 1 圆记作 x 个三角：1 幅＝x，2 幅＝x+3，3 幅＝3x+2，4 幅＝3x+5。由"图1+图3＝2×图2"得 2(x+3)=x+3x+2，解得 <b>x=2（1 圆＝2 三角）</b>。换算后依次为 2、5、8、11 → 等差 +3，第 5 幅＝14＝<b>5 圆 + 4 三角</b>，只有 A（5 圆 4 三角）符合。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>10. 拓展：黑面与外框（碰不碰、碰几条）</BlockTitle>
        <p>黑面与外框的关系是高频题族：<b>不管黑面是矩形、菱形还是五边形，只看它和外面那个框"碰不碰、碰几条边"</b>。</p>
        <p>进一步细分四种情况：<br />① <b>局部出头</b>：黑块有一截伸到外框之外；<br />② <b>全部里面</b>：黑块完全被包在外框内部；<br />③ <b>= 1/2 相交面</b>：黑块贴住外框的那条边，恰好占外框边长的 1/2；<br />④ <b>&gt; 1/2 相交面</b>：贴住的边长超过外框边长的 1/2。</p>
        <Callout variant="key">口诀：<b>碰不碰？碰几条？</b><br />看黑面与外框重叠的<b>边数（0 / 1 / 2 / …）</b>，其次看重叠边的<b>长度占比</b>（1/2、&gt;1/2）。这两个量足够区分四星题。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 463.5 169" role="img" aria-label="黑面与外框四种关系示意">
      <g transform="translate(0,2)"><g transform="translate(0,1)">
            <g stroke="#1f2937" strokeWidth={2.2} fill="none">
              <rect x={30} y={35} width={70} height={70} />
              <rect x={140} y={35} width={70} height={70} />
              <rect x={250} y={35} width={70} height={70} />
              <rect x={360} y={35} width={70} height={70} />
            </g>
            <rect x={46} y={19} width={36} height={52} fill="#1f2937" />
            <rect x={158} y={53} width={34} height={34} fill="#1f2937" />
            <rect x={250} y={35} width={35} height={40} fill="#1f2937" />
            <rect x={360} y={35} width={55} height={40} fill="#1f2937" />
            <g fontSize={12} textAnchor="middle">
              <text x={65} y={126} fill="#7c3aed">局部出头</text>
              <text x={175} y={126} fill="#2563eb">全部里面</text>
              <text x={285} y={126} fill="#10b981">= 1/2 相交面</text>
              <text x={395} y={126} fill="#f59e0b">&gt; 1/2 相交面</text>
            </g>
            <g fontSize={11} textAnchor="middle" fill="#6b7280">
              <text fill="#6b7280" x={65} y={142}>黑块穿出外框</text>
              <text fill="#6b7280" x={175} y={142}>四边都不碰</text>
              <text fill="#6b7280" x={285} y={142}>贴边 = 35（半条）</text>
              <text fill="#6b7280" x={395} y={142}>贴边 = 55（过半）</text>
            </g>
          </g></g>
      </svg>
          <figcaption>图：黑面与外框关系四分类（局部出头 / 全部里面 / =1/2 / &gt;1/2 相交面）</figcaption>
        </figure>
      </Block>
            <Block>
        <BlockTitle>11. 混淆辨析：直角 vs 所有面</BlockTitle>
        <p>以下两个极易混淆的考点需直接区分：</p>
        <DataTable>
          <thead>
            <tr><th>易混考点</th><th>数什么</th><th>高频特征图</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="易混考点"><b>所有面</b></td><td data-label="数什么">每个封闭面的形状（是否相同、全三角形、仅 2 种形状）</td><td data-label="高频特征图">多边形被内部线条切分</td></tr>
            <tr><td data-label="易混考点"><b>直角</b></td><td data-label="数什么">直接扫图数 90° 直角个数（白框别漏外直角）</td><td data-label="高频特征图">直角三角形、十字架、矩形外框、日/田字</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="key">判据：<b>问的是"每个面长什么样"还是"有几个直角"</b>。<br />"所有面"要先数清封闭面再比形状；"直角"只需扫图数 90°，与面数无关。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 457 170" role="img" aria-label="所有面与直角对比示意">
      <g transform="translate(0,6)">
            <g stroke="#2563eb" strokeWidth={1.5} fill="none">
              <rect x={50} y={40} width={80} height={60} /><line x1={50} y1={40} x2={130} y2={100} /><line x1={130} y1={40} x2={50} y2={100} />
            </g>
            <text x={90} y={28} fontSize={12} textAnchor="middle" fill="#2563eb">所有面</text>
            <text x={90} y={118} fontSize={11.5} textAnchor="middle" fill="#2563eb">四个面都是三角形</text>
            <g stroke="#f59e0b" strokeWidth={1.6} fill="none">
              <path d="M250 60 h30 v-20 h30 v20 h30 v30 h-30 v20 h-30 v-20 h-30 z" />
            </g>
            <circle cx={265} cy={60} r={0} fill="#f59e0b" />
            <text x={295} y={28} fontSize={12} textAnchor="middle" fill="#f59e0b">直角</text>
            <text x={295} y={140} fontSize={11.5} textAnchor="middle" fill="#f59e0b">十字形：数 12 个直角</text>
            <text x={410} y={76} fontSize={12.5} textAnchor="middle" fill="#1f2937">各数各的</text>
          </g>
      </svg>
          <figcaption>图：左"所有面"看每个面的形状，右"直角"只数 90°</figcaption>
        </figure>
      </Block>
            <Block>
        <BlockTitle>12. 混淆辨析：笔画 vs 平行线</BlockTitle>
        <p>"笔画"和"平行线"是图推里最容易打架的一对。因为它们长得像：图形里都是"一堆同方向的斜线"。核心判断标准：</p>
        <Callout variant="key"><b>相同方向的线条超过 2 条 → 考"平行线"的概率极低，优先数笔画（一笔画）。</b><br />反过来，只有当"同方向线控制在 2 条左右、且线条整体规整"时，才去数平行线的组数。</Callout>
        <p>背后的道理：命题人出"平行线"题时，必须有意识地控制同方向线条数量，否则会干扰自己；而"一笔画"题（凌乱图形）恰恰不需要控制方向。所以——<b>越凌乱、同方向线越多 → 越是一笔画；越规整、线越少 → 才是平行线</b>。</p>
        <Example>
          <ExampleHeader>📝 例题2 · 凌乱图形优先数笔画（24 联考事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 462 148" role="img" aria-label="例题题干五个画形">
              <polygon points="75,55 57.8,62.8 50,80 42.2,62.8 25,55 42.2,47.2 50,30 57.8,47.2" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={75} y1={55} x2={75} y2={35} stroke="#ef4444" strokeWidth={1.4} />
              <polygon points="147,55 129.8,62.8 122,80 114.2,62.8 97,55 114.2,47.2 122,30 129.8,47.2" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={147} y1={55} x2={147} y2={35} stroke="#ef4444" strokeWidth={1.4} />
              <polygon points="219,55 201.8,62.8 194,80 186.2,62.8 169,55 186.2,47.2 194,30 201.8,47.2" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={219} y1={55} x2={219} y2={35} stroke="#ef4444" strokeWidth={1.4} />
              <polygon points="291,55 273.8,62.8 266,80 258.2,62.8 241,55 258.2,47.2 266,30 273.8,47.2" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={291} y1={55} x2={291} y2={35} stroke="#ef4444" strokeWidth={1.4} />
              <polygon points="363,55 345.8,62.8 338,80 330.2,62.8 313,55 330.2,47.2 338,30 345.8,47.2" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={363} y1={55} x2={363} y2={35} stroke="#ef4444" strokeWidth={1.4} />
              <rect x={380} y={25} width={60} height={60} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <text x={410} y={64} fontSize={26} fill="#6b7280" textAnchor="middle">?</text>
              <text x={50} y={105} fontSize={12} fill="#6b7280" textAnchor="middle">①</text>
              <text x={122} y={105} fontSize={12} fill="#6b7280" textAnchor="middle">②</text>
              <text x={194} y={105} fontSize={12} fill="#6b7280" textAnchor="middle">③</text>
              <text x={266} y={105} fontSize={12} fill="#6b7280" textAnchor="middle">④</text>
              <text x={338} y={105} fontSize={12} fill="#6b7280" textAnchor="middle">⑤</text>
              <text x={230} y={124} fontSize={11.5} fill="#ef4444" textAnchor="middle">每个图形都只有 2 个奇点（红点处）→ 均为一笔画</text>
            </svg><figcaption>图：题干图形（示意，均为"一笔画"）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 464 132" role="img" aria-label="例题四个选项">
      <g transform="translate(2,2)">
              <rect x={20} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <rect x={32} y={34} width={30} height={42} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <rect x={68} y={34} width={30} height={42} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <rect x={130} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <rect x={142} y={32} width={26} height={46} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <polygon points="190,78 204,32 218,78" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <rect x={240} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <rect x={250} y={30} width={70} height={50} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <polygon points="285,44 293,58 277,50 293,50 277,58" fill="none" stroke="#7c3aed" strokeWidth={1.3} />
              <rect x={350} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <polygon points="423,55 403.5,63.5 395,83 386.5,63.5 367,55 386.5,46.5 395,27 403.5,46.5" fill="none" stroke="#1f2937" strokeWidth={1.5} />
              <line x1={423} y1={55} x2={423} y2={33} stroke="#1f2937" strokeWidth={1.5} />
              <text x={65} y={105} fontSize={12.5} fill="#6b7280" textAnchor="middle">A</text>
              <text x={175} y={105} fontSize={12.5} fill="#6b7280" textAnchor="middle">B</text>
              <text x={285} y={105} fontSize={12.5} fill="#6b7280" textAnchor="middle">C</text>
              <text x={395} y={105} fontSize={12.5} fill="#6b7280" textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（只有 D 是"2 个奇点"的一笔画图形）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>图形非常凌乱、同方向线条超过 2 条——按考情提示，先不想平行线，<b>直接数奇点</b>。题干 5 个图形奇点数全为 2，均为<b>一笔画</b>，所以问号处也要一笔画。<br />A、B、C 都由两个互相分离的封闭图形构成（属于两笔画），<b>只有 D 是连通、且只有 2 个奇点的一笔画图形</b>。<br /><span className="correct">答案：D</span></ExampleAnswer>
          </ExampleBody>
        </Example>
        <p>同页还给了三个"反例"——2019 青海、2019 四川、2019 联考，那三道才是真正考"<b>平行线</b>"的题：图形很规整、同方向线条恰好控制在 2 条。两种题放在一起看，手感就出来了。</p>
      </Block>
    </>
  )
}
