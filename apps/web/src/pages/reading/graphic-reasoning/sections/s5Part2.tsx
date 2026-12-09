import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 5 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S5Part2(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>4. 元素：种类与数量</BlockTitle>
        <p><b>什么是"元素"？独立的小图案。</b>当一幅图由多个互不相连的小图形拼成时，就是在考元素。</p>
        <PointList>
          <li><b>出题者作图特点：</b>独立（小图形彼此分开，不粘连）。</li>
          <li><b>怎么数种类？</b>颜色不同，算两种；<b>大小不同，算一种</b>（同一形状只是大小不同，仍算一种元素）。</li>
          <li><b>基础考点：</b>元素的数量、元素的种类。</li>
          <li>生活化图形（黑脚印、太极图等）→ 数<b>部分数</b>：连在一起就是一部分；提示：部分数数"黑色"，面数数"白色"。</li>
        </PointList>
        <Callout variant="key">
          <b>元素知识树（讲义原文）：</b><br />
          元素 — 基础考点：①特征—独立—种类、数量；②特征—生活化—部分数。<br />
          元素 — 细化考点：①=2种元素—先运算—后换算（换算公式：图1+图3=两倍图2）；②&gt;2种元素—找相同—先自己—后邻居；无相同—属性。
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题5 · 元素种类（2025 联考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 504 361.1" role="img" aria-label="二十五联考元素种类题干六个图形">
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
                
                <circle cx={70} cy={72} r={48} />
                <path d="M 48 48 L 68 52 L 56 66 Z" />
                <path d="M 74 52 L 94 48 L 86 66 Z" />
                <path d="M 48 90 L 68 86 L 56 74 Z" />
                <path d="M 74 86 L 94 90 L 86 74 Z" />
                
                <path d="M 240 72 L 274.0 62.6 L 274.0 81.4 Z" />
                <path d="M 237.1 79.1 L 267.7 96.5 L 254.5 109.7 Z" />
                <path d="M 230 82 L 239.4 116.0 L 220.6 116.0 Z" />
                <path d="M 222.9 79.1 L 205.5 109.7 L 192.3 96.5 Z" />
                <path d="M 220 72 L 186.0 81.4 L 186.0 62.6 Z" />
                <path d="M 222.9 64.9 L 192.3 47.5 L 205.5 34.3 Z" />
                <path d="M 230 62 L 220.6 28.0 L 239.4 28.0 Z" />
                <path d="M 237.1 64.9 L 254.5 34.3 L 267.7 47.5 Z" />
                
                <path d="M 338 52 L 366 52 L 352 28 Z" />
                <path d="M 370 52 L 398 52 L 384 28 Z" />
                <path d="M 334 92 L 360 92 L 347 116 Z" />
                <path d="M 362 92 L 388 92 L 375 116 Z" />
                <path d="M 390 92 L 416 92 L 403 116 Z" />
                
                <ellipse cx={89.8} cy={251.8} rx={26} ry={11} transform="rotate(45 89.8 251.8)" />
                <ellipse cx={50.2} cy={251.8} rx={26} ry={11} transform="rotate(-45 50.2 251.8)" />
                <ellipse cx={50.2} cy={212.2} rx={26} ry={11} transform="rotate(45 50.2 212.2)" />
                <ellipse cx={89.8} cy={212.2} rx={26} ry={11} transform="rotate(-45 89.8 212.2)" />
                <circle cx={70} cy={232} r={8} />
                
                <path d="M 210 222 A 20 20 0 0 1 250 222 Z" />
                <path d="M 205 245 L 258 245 L 248 282 L 215 282 Z" />
                
                <circle cx={390} cy={232} r={46} />
                <path d="M 344 232 C 368 204 412 260 436 232 C 412 204 368 260 344 232 Z" />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={70} y={154} fill="#6b7280">①</text><text x={230} y={154} fill="#6b7280">②</text><text x={390} y={154} fill="#6b7280">③</text>
                <text x={70} y={314} fill="#6b7280">④</text><text x={230} y={314} fill="#6b7280">⑤</text><text x={390} y={314} fill="#6b7280">⑥</text>
              </g>
            </g>
      </svg><figcaption>图：题干六个图形（讲义 p57 原题）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 408.9 115" role="img" aria-label="四个选项的文字分组">
      <g transform="translate(8,19)">
              <g fontSize={17} fill="#1f2937">
                <text x={14} y={30} fill="#1f2937">A. ①④⑤，②③⑥</text>
                <text x={250} y={30} fill="#1f2937">B. ①②⑥，③④⑤</text>
                <text x={14} y={70} fill="#1f2937">C. ②③⑤，①④⑥</text>
                <text x={250} y={70} fill="#1f2937">D. ①②⑤，③④⑥</text>
              </g>
              <text x={44.2} y={18} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：A）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>数"元素种类"（讲义标注：①2、②1、③1、④2、⑤2、⑥1）。<br />
              ①＝圆＋三角形，<b>2 种</b>；②＝8 个大小相同的花瓣形，<b>1 种</b>；③＝上下两组三角形（大小相同），<b>1 种</b>；④＝４个相同叶片＋中心小圆，<b>2 种</b>；⑤＝半圆＋梯形，<b>2 种</b>；⑥＝圆与波浪块上下同形，按"大小不同算一种"记为<b>1 种</b>。<br />
              所以 ①④⑤ 有 2 种元素、②③⑥ 只有 1 种元素。<br /><span className="correct">答案：A</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题6 · 相同元素个数（生活化 · 2023 联考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 504 361.1" role="img" aria-label="二十三联考相同元素个数题干六个生活化图形">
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
                
                <path d="M 35 115 A 40 40 0 0 1 115 115" />
                <path d="M 50 115 A 25 25 0 0 1 100 115" />
                <path d="M 35 115 L 50 115 M 100 115 L 115 115" />
                <path d="M 82 50 q 8 -9 16 0 M 98 50 q 8 -9 16 0" />
                <path d="M 104 66 q 7 -8 14 0 M 118 66 q 7 -8 14 0" />
                <path d="M 66 76 q 7 -8 14 0 M 80 76 q 7 -8 14 0" />
                
                <path d="M 190 95 L 190 62 L 262 62 L 262 72 L 286 72 L 286 95 Z" />
                <circle cx={212} cy={97} r={9} />
                <circle cx={266} cy={97} r={9} />
                
                <path d="M 390 52 L 390 112 M 368 112 L 412 112" />
                <path d="M 350 58 L 430 58" />
                <path d="M 350 58 L 350 80 M 430 58 L 430 80" />
                <path d="M 334 80 Q 350 94 366 80" />
                <path d="M 414 80 Q 430 94 446 80" />
                
                <path d="M 70 205 C 92 205 102 226 92 246 C 84 262 56 262 48 246 C 38 226 48 205 70 205 Z" />
                <path d="M 30 272 Q 42 264 54 272 T 78 272" />
                <path d="M 55 284 Q 67 276 79 284 T 103 284" />
                <path d="M 30 296 Q 42 288 54 296 T 78 296" />
                
                <path d="M 200 238 L 300 238 L 284 262 L 216 262 Z" />
                <path d="M 232 238 L 232 216 L 250 216 L 250 226 L 272 226 L 272 238" />
                <path d="M 198 272 Q 210 264 222 272 T 246 272" />
                <path d="M 248 282 Q 260 274 272 274 T 296 282" />
                <path d="M 198 292 Q 210 284 222 292 T 246 292" />
                
                <path d="M 390 250 L 390 300" />
                <circle cx={390} cy={243} r={5} />
                <path d="M 390 262 C 358 240 336 266 358 288 C 372 300 386 290 390 278 Z" />
                <path d="M 390 262 C 422 240 444 266 422 288 C 408 300 394 290 390 278 Z" />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={70} y={154} fill="#6b7280">①</text><text x={230} y={154} fill="#6b7280">②</text><text x={390} y={154} fill="#6b7280">③</text>
                <text x={70} y={314} fill="#6b7280">④</text><text x={230} y={314} fill="#6b7280">⑤</text><text x={390} y={314} fill="#6b7280">⑥</text>
              </g>
            </g>
      </svg><figcaption>图：题干六个生活化图形（讲义 p63 原题还原）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 412.9 104" role="img" aria-label="四个选项的文字分组">
      <g transform="translate(12,8)">
              <g fontSize={17} fill="#1f2937">
                <text x={14} y={30} fill="#1f2937">A. ①②④，③⑤⑥</text>
                <text x={250} y={30} fill="#1f2937">B. ①③⑥，②④⑤</text>
                <text x={14} y={70} fill="#1f2937">C. ①④⑤，②③⑥</text>
                <text x={250} y={70} fill="#1f2937">D. ①⑤⑥，②③④</text>
              </g>
              <text x={10.0} y={51.0} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：C）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>基础考点（种类、数量）都不成立，转<b>细化考法</b>：数"相同元素的个数"（讲义标注：①3、②2、③2、④3、⑤3、⑥2）。<br />
              ①桥上有 3 只相同的小鸟 → 3 个；②卡车有 2 个相同的车轮 → 2 个；③天平有 2 个相同的托盘 → 2 个；④桃形下有 3 条相同的波浪线 → 3 个；⑤船下有 3 条相同的波浪线 → 3 个；⑥蝴蝶左右 2 个相同的翅膀 → 2 个。<br />
              所以 ①④⑤ 都有 3 个相同元素，②③⑥ 都有 2 个相同元素。<br /><span className="correct">答案：C</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>5. 元素的"找相同"：先自己、后邻居</BlockTitle>
        <p>当图形里元素超过 2 种，"数量""种类"都不好用，就换一个思想——<b>找相同</b>。</p>
        <PointList>
          <li><b>&gt;2种元素 → 找相同：先自己，后邻居。</b></li>
          <li><b>"先自己"：</b>每幅图形<b>内部</b>找相同（自身）；<b>"后邻居"：</b>相邻两幅图形<b>之间</b>找相同（邻居）。</li>
          <li><b>无相同 → 属性</b>：如果既没有相同元素、也没有相邻相同，就回到属性（对称性、曲直性）去找规律。</li>
          <li>考到相同元素时，还可以进一步看<b>相同元素的位置关系</b>（相邻还是对角），这就是"细化考法"里的位置考法。</li>
        </PointList>
        <Callout variant="tip">
          <b>数种类的小提醒：</b>颜色不同，优先算两种；大小不同，优先算一种。所以"一大一小两个圆"是 1 种元素，"空心星 + 实心星"是 2 种元素。
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题7 · 相同元素的位置关系（2024 浙江选调）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 504 371.5" role="img" aria-label="二十四浙江选调相同元素位置关系题干六个图形">
      <g transform="translate(22,22)">
              <defs>
                <g id="L5-pent" stroke="#1f2937" strokeWidth={2} fill="none">
                  <polygon points="0,-12 11.4,-3.7 7.1,9.7 -7.1,9.7 -11.4,-3.7" />
                </g>
                <g id="L5-hex" stroke="#1f2937" strokeWidth={2} fill="none">
                  <polygon points="12,0 6,10.4 -6,10.4 -12,0 -6,-10.4 6,-10.4" />
                </g>
                <g id="L5-circ" stroke="#1f2937" strokeWidth={2} fill="none">
                  <circle cx={0} cy={0} r={11} />
                </g>
                <g id="L5-star5" stroke="#1f2937" strokeWidth={2} fill="none">
                  <polygon points="0,-13 3.2,-4.5 12.4,-4.0 5.2,1.7 7.6,10.5 0,5.5 -7.6,10.5 -5.2,1.7 -12.4,-4.0 -3.2,-4.5" />
                </g>
                <g id="L5-star5f" stroke="#1f2937" strokeWidth={1.5} fill="#1f2937">
                  <polygon points="0,-13 3.2,-4.5 12.4,-4.0 5.2,1.7 7.6,10.5 0,5.5 -7.6,10.5 -5.2,1.7 -12.4,-4.0 -3.2,-4.5" />
                </g>
                <g id="L5-star6" stroke="#1f2937" strokeWidth={2} fill="none">
                  <polygon points="0,-12 10.4,6 -10.4,6" />
                  <polygon points="0,12 10.4,-6 -10.4,-6" />
                </g>
                <g id="L5-sq" stroke="#1f2937" strokeWidth={2} fill="none">
                  <rect x="-11" y="-10" width={22} height={20} />
                </g>
                <g id="L5-tri" stroke="#1f2937" strokeWidth={2} fill="none">
                  <polygon points="0,-12 10.4,8 -10.4,8" />
                </g>
                <g id="L5-arr" stroke="#1f2937" strokeWidth={2} fill="none">
                  <path d="M 12 0 L -12 0 M -12 0 L -3 -5 M -12 0 L -3 5" />
                </g>
              </defs>
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={0} width={140} height={140} />
                <rect x={160} y={0} width={140} height={140} />
                <rect x={320} y={0} width={140} height={140} />
                <rect x={0} y={170} width={140} height={140} />
                <rect x={160} y={170} width={140} height={140} />
                <rect x={320} y={170} width={140} height={140} />
              </g>
              
              <use href="#L5-pent" x={30} y={45} /><use href="#L5-hex" x={70} y={45} /><use href="#L5-star6" x={110} y={45} />
              <use href="#L5-star6" x={30} y={95} /><use href="#L5-sq" x={70} y={95} /><use href="#L5-pent" x={110} y={95} />
              
              <use href="#L5-pent" x={190} y={45} /><use href="#L5-tri" x={230} y={45} /><use href="#L5-circ" x={270} y={45} />
              <use href="#L5-star5" x={190} y={95} /><use href="#L5-tri" x={230} y={95} /><use href="#L5-star6" x={270} y={95} />
              
              <use href="#L5-hex" x={350} y={45} /><use href="#L5-circ" x={390} y={45} /><use href="#L5-star5" x={430} y={45} />
              <use href="#L5-star5" x={350} y={95} /><use href="#L5-hex" x={390} y={95} /><use href="#L5-arr" x={430} y={95} />
              
              <use href="#L5-hex" x={30} y={215} /><use href="#L5-star5" x={70} y={215} /><use href="#L5-star5f" x={110} y={215} />
              <use href="#L5-sq" x={30} y={265} /><use href="#L5-arr" x={70} y={265} /><use href="#L5-hex" x={110} y={265} />
              
              <use href="#L5-star5" x={190} y={215} /><use href="#L5-circ" x={230} y={215} /><use href="#L5-circ" x={270} y={215} />
              <use href="#L5-pent" x={190} y={265} /><use href="#L5-tri" x={230} y={265} /><use href="#L5-arr" x={270} y={265} />
              
              <use href="#L5-circ" x={350} y={215} /><use href="#L5-star5" x={390} y={215} /><use href="#L5-pent" x={430} y={215} />
              <use href="#L5-arr" x={350} y={265} /><use href="#L5-sq" x={390} y={265} /><use href="#L5-sq" x={430} y={265} />
              
              <g stroke="#f59e0b" strokeWidth={2.5} fill="none">
                <circle cx={30} cy={45} r={16} /><circle cx={110} cy={95} r={16} />
                <circle cx={230} cy={45} r={16} /><circle cx={230} cy={95} r={16} />
                <circle cx={430} cy={45} r={16} /><circle cx={350} cy={95} r={16} />
                <circle cx={30} cy={215} r={16} /><circle cx={110} cy={265} r={16} />
                <circle cx={230} cy={215} r={16} /><circle cx={270} cy={215} r={16} />
                <circle cx={390} cy={265} r={17} /><circle cx={430} cy={265} r={17} />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={70} y={158} fill="#6b7280">①</text><text x={230} y={158} fill="#6b7280">②</text><text x={390} y={158} fill="#6b7280">③</text>
                <text x={70.0} y={324.4} fill="#6b7280">④</text><text x={230.0} y={324.4} fill="#6b7280">⑤</text><text x={390.0} y={324.4} fill="#6b7280">⑥</text>
              </g>
            </g>
      </svg><figcaption>图：题干六个图形（讲义 p68 原题，橙色圈为老师标注的相同元素）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 412.9 104" role="img" aria-label="四个选项的文字分组">
      <g transform="translate(12,8)">
              <g fontSize={17} fill="#1f2937">
                <text x={14} y={30} fill="#1f2937">A. ①②③，④⑤⑥</text>
                <text x={250} y={30} fill="#1f2937">B. ①③⑤，②④⑥</text>
                <text x={14} y={70} fill="#1f2937">C. ①③④，②⑤⑥</text>
                <text x={250} y={70} fill="#1f2937">D. ①②⑤，③④⑥</text>
              </g>
              <text x={10.0} y={51.0} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：C）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>每幅图里都有"两个完全相同的元素"（老师用橙圈标出），看它们的<b>位置关系</b>：<br />
              ①两个五边形分别在左上、右下 → <b>对角</b>；<br />
              ②两个三角形在同一列的上下两行 → <b>相邻</b>；<br />
              ③两个五角星分别在右上、左下 → <b>对角</b>；<br />
              ④两个六边形分别在左上、右下 → <b>对角</b>（图中星形一空一实，按"颜色不同算两种"不算相同元素）；<br />
              ⑤两个圆在同一行左右紧挨 → <b>相邻</b>；<br />
              ⑥两个方框在同一行左右紧挨 → <b>相邻</b>。<br />
              所以 ①③④ 的相同元素位置为对角，②⑤⑥ 为相邻。<br /><span className="correct">答案：C</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
