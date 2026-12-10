import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 5 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S5Part1(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 数量规律总纲：先看属性，再数数量</BlockTitle>
        <p>刘义恒“图推命题思维”第五节讲<b>数量规律</b>，本节落到三个高频考点：<b>笔画</b>、<b>元素</b>、<b>直角</b>（考点体系：①面 ②线 ③点 ④笔画 ⑤元素 ⑥角）。</p>
        <PointList>
          <li><b>命题者作图特点：每幅图图案不同。</b>图案不一样，说明它在"换样子"，这时优先想<b>属性</b>。</li>
          <li><b>解题思路：</b>每幅图图案不同 → 先看属性（对称性（规则）、曲直性（曲线））→ 属性无规律再转<b>数量</b>（线条数量、笔画、元素、直角）。</li>
          <li><b>宏观思维：</b>①先属性、后数量，且属性规律中的对称性优先最高；②背诵数量规律中图形特征，直接定位；③极端情况，优先考虑"图形关系"。</li>
          <li><b>什么是"笔画"？</b>在<b>不能重复</b>的情况下，能够一笔画成（提示："点"可以重复"走"）。</li>
        </PointList>
        <Callout variant="key">
          <b>图推不是"越多越好"，一定要学会"减法""区分"。</b>数量规律的第一步不是数，而是判断"这道题该数什么"——图案不同看属性，属性无解才回数量。
        </Callout>
        <Callout variant="tip">
          基础考点：识别<b>一笔画、两笔画、三笔画</b>。老版本靠"日、田、五角星、圆相交"认脸；新趋势靠"多端点、面特征、生活化"认脸。
        </Callout>
      </Block>
      <Block>
        <BlockTitle>2. 奇点数：一笔画与多笔画的判定</BlockTitle>
        <p>判断笔画只认两件事：<b>连通</b>和<b>奇点</b>。这是本节最核心的口诀。</p>
        <PointList>
          <li><b>（1）线条之间连通</b>——图形必须是连在一起的一整块（不连通时要分开算）。</li>
          <li><b>（2）奇点数为 0 或 2</b>——奇点数为 0 或 2 个时，才能一笔画成。</li>
          <li><b>什么是奇点？</b>以一个点为中心，<b>发射出奇数条线</b>，这个点就是奇点。</li>
          <li><b>端点也是奇点，不要忘记数！</b>凡是"线头"（只连 1 条线的点）都是奇点。</li>
          <li><b>多笔画：</b>笔画数 = 奇点数 ÷ 2（奇点数一定是偶数，不可能是奇数）。</li>
          <li><b>不连在一起的，记得相加</b>——分成几块就连几笔相加。</li>
        </PointList>
        <Callout variant="formula"><span className="formula">笔画数 = 奇点数 ÷ 2</span></Callout>
        <Callout variant="key">
          <b>经典例图记忆（理论速记·笔画）：</b><br />
          ① 笔画概念：在不能重复的情况下，能够一笔画成；<br />
          ② "一笔画"需要同时满足两个条件：1. 线条之间全部连通；2. 奇点数为 0 或 2 个；<br />
          ③ 多笔画：连通图笔画数 = 奇点数 ÷ 2（任何图形的奇点总数一定是偶数）；<br />
          ④ 命题者作图特点——旧版本：五角星、日、田、圆相交；新版本：多端点、面、生活化。
        </Callout>
        <Callout variant="tip">
          <b>口算示范：</b>"日"字——上下两条横线把竖直边框分成 4 段，中间横线与左右竖边相交处各为 3 度（奇点），共 2 个奇点 → 一笔画；"田"字——4 条边的中点都是 3 度 → 4 个奇点 → 两笔画；五角星外轮廓（不加内线）0 个奇点 → 一笔画。
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题1 · 一笔画分类（奇点数 · 2025 国考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 504 361.1" role="img" aria-label="二十五国考一笔画分类题题干六个图形">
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
                
                <path d="M 50 32 L 108 32 L 79 72 Z" />
                <path d="M 50 112 L 108 112 L 79 72 Z" />
                <circle cx={36} cy={45} r={19} />
                
                <rect x={188} y={40} width={84} height={60} />
                <path d="M 188 40 L 272 100 M 272 40 L 188 100" />
                
                <rect x={360} y={30} width={68} height={68} />
                <path d="M 428 30 L 360 98" />
                <circle cx={346} cy={104} r={15} />
                
                <circle cx={74} cy={234} r={48} />
                <path d="M 50 192 L 118 217 M 50 192 L 76 282 M 28 247 L 118 217 M 28 247 L 76 282" />
                
                <circle cx={234} cy={234} r={48} />
                <rect x={201} y={199} width={66} height={70} />
                <path d="M 201 199 L 267 269 M 267 199 L 201 269" />
                
                <rect x={340} y={180} width={100} height={100} />
                <path d="M 390 180 L 440 230 L 390 280 L 340 230 Z" />
                <path d="M 390 180 L 390 280 M 340 230 L 440 230" />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={70} y={154} fill="#6b7280">①</text><text x={230} y={154} fill="#6b7280">②</text><text x={390} y={154} fill="#6b7280">③</text>
                <text x={70} y={314} fill="#6b7280">④</text><text x={230} y={314} fill="#6b7280">⑤</text><text x={390} y={314} fill="#6b7280">⑥</text>
              </g>
            </g>
      </svg><figcaption>图：题干六个图形（讲义 p35 原题还原）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 408.9 107" role="img" aria-label="四个选项的文字分组">
      <g transform="translate(8,11)">
              <g fontSize={17} fill="#1f2937">
                <text x={14} y={30} fill="#1f2937">A. ①②④，③⑤⑥</text>
                <text x={250} y={30} fill="#1f2937">B. ①③④，②⑤⑥</text>
                <text x={14} y={70} fill="#1f2937">C. ①②⑤，③④⑥</text>
                <text x={250} y={70} fill="#1f2937">D. ①④⑤，②③⑥</text>
              </g>
              <g stroke="#ef4444" strokeWidth={2.5} fill="none">
                <circle cx={238} cy={24} r={13} />
              </g>
              <text x={222} y={30} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：B）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>数奇点。<br />
              ①小圆与"蝴蝶结"只在内侧一点相接，该点 4 条线（偶点），其余顶点均为 2 条线（偶点）→ <b>0 个奇点 → 一笔画</b>；<br />
              ②矩形四个角各有 2 条边 + 1 条对角线 = 3 条线 → <b>4 个奇点 → 两笔画</b>；<br />
              ③对角线使右上、左下两个角变成 3 条线，小圆在与左下角相接处再加 2 条线（共 5 条，仍是奇点）→ <b>2 个奇点 → 一笔画</b>；<br />
              ④圆上的四个接点各有 2 条弧 + 2 条弦 = 4 条线，中间两弦交点 4 条线 → <b>0 个奇点 → 一笔画</b>；<br />
              ⑤圆上四个接点各为 2 弧 + 2 边 + 1 斜线 = 5 条线 → <b>4 个奇点 → 两笔画</b>（"田"字形特征）；<br />
              ⑥正方形四边中点各有 2 边 + 2 条菱形边 + 1 条中线 = 5 条线 → <b>4 个奇点 → 两笔画</b>。<br />
              所以 ①③④ 一笔画、②⑤⑥ 两笔画。<br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>3. 笔画的"小心思"与"去外框法"</BlockTitle>
        <p>笔画题看着复杂，是因为出题人给图形加了个"外框"。加外框不改变笔画数，只让图形变复杂——这就是"小心思"。</p>
        <PointList>
          <li><b>旧版本质特征：</b>五角星、日、田、圆相交——看到这些"脸熟"的图形，先想笔画。</li>
          <li><b>最新趋势：</b>多端点、面特征、生活化（生活化图形难度升级，会考 2 笔画 / 3 笔画）。</li>
          <li><b>"加外框"陷阱：</b>"外框"不影响笔画数，却让图形复杂。</li>
          <li><b>"解密"办法：可以尝试"去外框"看。</b></li>
        </PointList>
        <Callout variant="key">
          <b>去外框法（理论速记·新增）：</b><br />
          ① 外框：从一个点出发，回到原点，路径不唯一；<br />
          ② 优先去最外面的框，再去剩下的，更清晰；<br />
          ③ 去完后没有图案，还是一笔画；<br />
          ④ <b>没有连在一起的外框，不能去</b>，算独立的一笔（做标记）。
        </Callout>
        <Callout variant="tip">
          <b>出题者"小心思"的难度升级：</b>24 联考·生活化 → 1 笔画 / 2 笔画（146）；25 联考·生活化 → 2 笔画 / 3 笔画（126）。也就是说，现在给的图形"去完外框"也还要数到两笔、三笔。
        </Callout>
      
        <Example>
          <ExampleHeader>📝 例题2 · 笔画分类（生活化图形 · 2 笔画 / 3 笔画 · 2025 联考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 504 371.1" role="img" aria-label="二十五联考生活化图形笔画分类题干">
      <g transform="translate(22,22)">
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={0} width={140} height={140} />
                <rect x={160} y={0} width={140} height={140} />
                <rect x={320} y={0} width={140} height={140} />
                <rect x={0} y={170} width={140} height={140} />
                <rect x={160} y={170} width={140} height={140} />
                <rect x={320} y={170} width={140} height={140} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none" strokeLinecap="round">
                
                <path d="M 30 72 L 70 32 L 110 72" />
                <path d="M 30 72 L 110 72 L 110 122 L 30 122 Z" />
                <path d="M 60 122 L 60 105 Q 70 93 80 105 L 80 122" />
                
                <path d="M 200 50 L 260 50 L 274 80 L 186 80 Z" />
                <path d="M 230 50 L 230 80" />
                <path d="M 186 80 L 230 120 L 274 80" />
                
                <path d="M 360 60 L 415 60 L 415 122 L 360 122 Z" />
                <path d="M 415 74 Q 435 86 415 100" />
                <path d="M 375 48 Q 368 38 378 28 M 398 48 Q 391 38 401 28" />
                
                <path d="M 35 70 L 105 95 L 35 120 Z" />
                <path d="M 35 95 L 12 75 M 35 95 L 12 115" />
                <circle cx={58} cy={95} r={6} />
                <path d="M 105 95 L 118 95" />
                
                <path d="M 190 250 Q 230 300 270 250 Q 230 276 190 250 Z" />
                <path d="M 208 240 q 4 -8 0 -14 q -4 6 0 14" />
                <path d="M 248 240 q 4 -8 0 -14 q -4 6 0 14" />
                
                <ellipse cx={390} cy={222} rx={28} ry={10} />
                <path d="M 362 222 L 362 278 Q 390 296 418 278 L 418 222" />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={70} y={154} fill="#6b7280">①</text><text x={230} y={154} fill="#6b7280">②</text><text x={390} y={154} fill="#6b7280">③</text>
                <text x={70} y={324} fill="#6b7280">④</text><text x={230} y={324} fill="#6b7280">⑤</text><text x={390} y={324} fill="#6b7280">⑥</text>
              </g>
            </g>
      </svg><figcaption>图：题干六个生活化图形（讲义 p48 原题还原）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 408.9 104" role="img" aria-label="四个选项的文字分组">
      <g transform="translate(8,8)">
              <g fontSize={17} fill="#1f2937">
                <text x={14} y={30} fill="#1f2937">A. ①③④，②⑤⑥</text>
                <text x={250} y={30} fill="#1f2937">B. ①②⑥，③④⑤</text>
                <text x={14} y={70} fill="#1f2937">C. ①③⑤，②④⑥</text>
                <text x={250} y={70} fill="#1f2937">D. ①④⑥，②③⑤</text>
              </g>
              <text x={222} y={30} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：B）</figcaption></figure>
            <ExampleAnswer><b>解析：</b><b>去外框</b>后数笔画（笔画拔高：2 笔画 / 3 笔画）。<br />
              ①房子：屋顶与墙共边，2 个墙角与 2 个门脚各是 3 条线 → 4 个奇点 → <b>2 笔画</b>；<br />
              ②钻石：中间横线两端、上边中点（竖刻面线交于横线）各为 3 条线 → 4 个奇点 → <b>2 笔画</b>；<br />
              ③杯子：杯身连着把手（2 个奇点）算 1 笔，加上两条各成 1 笔的热气 → <b>3 笔画</b>；<br />
              ④鱼：鱼身与尾巴相连为 1 笔，鱼眼（独立小圆）、鳍线各 1 笔 → <b>3 笔画</b>；<br />
              ⑤碗：碗壁是闭合图形算 1 笔，两滴水各 1 笔 → <b>3 笔画</b>；<br />
              ⑥圆柱：上椭圆 1 笔，筒身（两条竖线 + 下弧）1 笔 → <b>2 笔画</b>。<br />
              所以 ①②⑥ 两笔画，③④⑤ 三笔画。<br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题3 · 笔画分类（"田/面"特征 · 一笔画 / 两笔画 · 2025 联考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 504 371.1" role="img" aria-label="二十五联考笔画分类题干六个图形">
      <g transform="translate(22,22)">
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={0} width={140} height={140} />
                <rect x={160} y={0} width={140} height={140} />
                <rect x={320} y={0} width={140} height={140} />
                <rect x={0} y={170} width={140} height={140} />
                <rect x={160} y={170} width={140} height={140} />
                <rect x={320} y={170} width={140} height={140} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none" strokeLinecap="round">
                
                <rect x={25} y={25} width={90} height={90} />
                <path d="M 25 25 L 115 65" />
                <rect x={40} y={75} width={45} height={35} />
                
                <rect x={185} y={25} width={90} height={90} />
                <path d="M 185 25 L 275 115" />
                <path d="M 185 70 L 275 70" />
                
                <rect x={345} y={25} width={90} height={90} />
                <path d="M 345 25 L 435 115" />
                <path d="M 390 70 L 430 70 L 430 105 L 390 105 Z" />
                
                <rect x={25} y={195} width={90} height={90} />
                <path d="M 45 230 L 70 265 L 95 225" />
                
                <rect x={185} y={195} width={90} height={90} />
                <path d="M 185 240 L 275 240 M 230 195 L 230 285" />
                
                <rect x={345} y={195} width={90} height={90} />
                <path d="M 345 195 L 390 240 L 435 240" />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={70} y={154} fill="#6b7280">①</text><text x={230} y={154} fill="#6b7280">②</text><text x={390} y={154} fill="#6b7280">③</text>
                <text x={70} y={324} fill="#6b7280">④</text><text x={230} y={324} fill="#6b7280">⑤</text><text x={390} y={324} fill="#6b7280">⑥</text>
              </g>
            </g>
      </svg><figcaption>图：题干六个图形（按讲义 p39 原题简化还原，笔画数与原图一致）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 412.9 104" role="img" aria-label="四个选项的文字分组">
      <g transform="translate(12,8)">
              <g fontSize={17} fill="#1f2937">
                <text x={14} y={30} fill="#1f2937">A. ①③④，②⑤⑥</text>
                <text x={250} y={30} fill="#1f2937">B. ①②④，③⑤⑥</text>
                <text x={14} y={70} fill="#1f2937">C. ①②⑤，③④⑥</text>
                <text x={250} y={70} fill="#1f2937">D. ①④⑥，②③⑤</text>
              </g>
              <text x={10.0} y={51.0} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：C）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>逐图数奇点（讲义标注：①2、②2、③1、④2、⑤2、⑥1）。<br />
              ①外框加斜线后只有左上角、右边交点 2 个奇点 → 1 笔；内部小矩形独立成 1 笔 → <b>共 2 笔画</b>；<br />
              ②对角线 + 水平中线让四个交点都变成 3 条线 → 4 个奇点 → <b>2 笔画</b>；<br />
              ③对角线两端 2 个奇点，小方框挂在对角线上（交点 4 条线为偶点）→ <b>1 笔画</b>；<br />
              ④正方形 0 个奇点算 1 笔，独立折线 1 笔 → <b>2 笔画</b>；<br />
              ⑤"田"字形：四个边中点为奇点 → <b>2 笔画</b>；<br />
              ⑥折线只在外框上留下 2 个奇点（左上角、右边中点）→ <b>1 笔画</b>。<br />
              所以 ①②⑤ 两笔画，③④⑥ 一笔画。<br /><span className="correct">答案：C</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题4 · 笔画分类（去外框 · 一笔画 / 两笔画 · 2025 国考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 504 371.1" role="img" aria-label="二十五国考笔画分类题干六个图形">
      <g transform="translate(22,22)">
              <g stroke="#1f2937" strokeWidth={1.5} fill="#ffffff">
                <rect x={0} y={0} width={140} height={140} />
                <rect x={160} y={0} width={140} height={140} />
                <rect x={320} y={0} width={140} height={140} />
                <rect x={0} y={170} width={140} height={140} />
                <rect x={160} y={170} width={140} height={140} />
                <rect x={320} y={170} width={140} height={140} />
              </g>
              <g stroke="#1f2937" strokeWidth={2} fill="none" strokeLinecap="round">
                
                <path d="M 25 25 L 115 25 L 115 115 L 25 115 Z" />
                <path d="M 25 25 L 115 70" />
                
                <path d="M 195 35 L 275 30 L 275 115 L 195 120 Z" />
                <path d="M 205 95 L 230 50 L 255 95" />
                
                <path d="M 355 100 L 355 35 L 425 35 L 425 100" />
                <path d="M 355 35 L 425 100" />
                
                <path d="M 30 200 L 110 200 L 110 280 L 30 280 Z" />
                <path d="M 110 200 L 70 240 L 110 280" />
                
                <path d="M 195 200 L 265 200 L 265 240" />
                <path d="M 200 275 L 260 275" />
                
                <path d="M 355 195 L 435 195 L 435 275 L 355 275 Z" />
                <path d="M 355 195 L 435 275 M 435 195 L 355 275" />
              </g>
              <g fontSize={13} fill="#6b7280" textAnchor="middle">
                <text x={70} y={154} fill="#6b7280">①</text><text x={230} y={154} fill="#6b7280">②</text><text x={390} y={154} fill="#6b7280">③</text>
                <text x={70} y={324} fill="#6b7280">④</text><text x={230} y={324} fill="#6b7280">⑤</text><text x={390} y={324} fill="#6b7280">⑥</text>
              </g>
            </g>
      </svg><figcaption>图：题干六个图形（按讲义 p43 原题简化还原，笔画数与原图一致）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 408.9 104" role="img" aria-label="四个选项的文字分组">
      <g transform="translate(8,8)">
              <g fontSize={17} fill="#1f2937">
                <text x={14} y={30} fill="#1f2937">A. ①②⑥，③④⑤</text>
                <text x={250} y={30} fill="#1f2937">B. ①③④，②⑤⑥</text>
                <text x={14} y={70} fill="#1f2937">C. ①③⑤，②④⑥</text>
                <text x={250} y={70} fill="#1f2937">D. ①④⑥，②③⑤</text>
              </g>
              <text x={222} y={30} fontSize={15} fill="#10b981">✔</text>
            </g>
      </svg><figcaption>选项 A / B / C / D（讲义答案：B）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>讲义标注笔画数为 ①1、②2、③1、④1、⑤2、⑥2，<b>用"去外框法"</b>逐图验证：<br />
              ①外框加一条斜线，只有左上角与外框上的交点 2 个奇点 → <b>1 笔画</b>；<br />
              ②平行四边形的"框"完整（0 奇点，1 笔），内部折线是独立的一笔 → <b>2 笔画</b>；<br />
              ③开口外框与斜线连通，端点/交点共 2 个奇点 → <b>1 笔画</b>；<br />
              ④外框与内部折线相连，仅折线两个端点为奇点 → <b>1 笔画</b>；<br />
              ⑤开口折线 1 笔 + 独立横线 1 笔 → <b>2 笔画</b>；<br />
              ⑥外框加两条对角线，四个角都成 3 条线 → 4 个奇点 → <b>2 笔画</b>。<br />
              所以 ①③④ 一笔画，②⑤⑥ 两笔画。（讲义提示：去外框后可优先看剩下的图形，去完没有图案仍是一笔画；没连在一起的外框不能去。）<br /><span className="correct">答案：B</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
