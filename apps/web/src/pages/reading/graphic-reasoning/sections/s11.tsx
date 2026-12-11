import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第十一章：夸夸刷 8 讲 · 进阶新考点、混淆辨析与高频母题精选
 *
 * 完整提炼刘义恒 8 讲梯度刷题与第 9 讲串讲中的新增命题趋势、易混优先级与代表母题（不重复堆砌 3+2 基础题）。
 */
export default function S11(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 考场 15 秒定位：5 大防混淆铁律（夸夸刷 8 讲高频失分复盘）</BlockTitle>
        <Callout variant="key">
          刘义恒反复强调：<b>图推不是学得越多越好，真正拉开分差的是“在 15 秒内精准区分混淆考点”</b>。80% 以上的考题都是高频考点，先吃透高频优先级，再用 20% 精力攻克最新变式。
        </Callout>
        <DataTable>
          <thead>
            <tr>
              <th>易混场景</th>
              <th>常见错法</th>
              <th>刘义恒正解优先级</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="易混场景"><b>黑白块 / 规则生活图</b></td>
              <td data-label="常见错法">一上来就数个数、看开闭或套位置</td>
              <td data-label="刘义恒正解优先级"><b>对称轴是大哥</b>！只要黑块/白块分布规则或生活图规整，<b>最先看对称</b>；生活化是弱特征，遇规则必须让步</td>
            </tr>
            <tr>
              <td data-label="易混场景"><b>图形里出现曲线</b></td>
              <td data-label="常见错法">不管比例直接乱数点、线、面</td>
              <td data-label="刘义恒正解优先级"><b>曲线是二哥</b>：约 <b>1/2 或 2/3</b> 图有曲线→考<b>曲直性</b>；<b>全都有曲线</b>→分“圆（切点/框点/笔画）”与“非圆（<b>曲直交点优先于曲直运算</b>）”</td>
            </tr>
            <tr>
              <td data-label="易混场景"><b>图形关系 vs 数量</b></td>
              <td data-label="常见错法">先硬数面线点浪费 1 分钟</td>
              <td data-label="刘义恒正解优先级"><b>图形间关系前置到数量前</b>（好数、排错快）：极简（2~4 个元素）、极繁、或“1 黑 + 多白”先查 A 与外框 / A 与 B 的关系</td>
            </tr>
            <tr>
              <td data-label="易混场景"><b>只有面特征 / 田字十字架</b></td>
              <td data-label="常见错法">口诀背错（走投无路一笔画）或直角和线乱序</td>
              <td data-label="刘义恒正解优先级">只有面特征无其他特征→固定套 <b>“面 → 笔画 → 点”</b>；田字/十字架 <b>少考虑直角、多考虑笔画</b>（第 4 图出现十字架/正方形才高概率考直角）；<b>先数直角再数线</b></td>
            </tr>
            <tr>
              <td data-label="易混场景"><b>样式 vs 对称 vs 元素</b></td>
              <td data-label="常见错法">看到相似线条直接套求异却位置对不上</td>
              <td data-label="刘义恒正解优先级">样式规律要求<b>同位置保留/消去</b>（若位置根本对不上→果断排掉样式，转看对称轴→再转元素）；标记最多 1~3 个，太多直接排标记</td>
            </tr>
          </tbody>
        </DataTable>
      </Block>

      <Block>
        <BlockTitle>2. 位置新模型：个数递增（蜗牛 vs 贪吃蛇）、大图案定方向与相邻比较</BlockTitle>
        <p>过去认为“个数完全相同才能看位置规律”，但 2023—2025 年国省考与联考连续出现<b>个数有规律递增（1→2→3→4→5）仍考位置规律</b>的新模型，以及黑块较多时的“大图案定方向”与“相邻比较先找不动”。</p>

        {/* 一屏四组 SVG 对比：蜗牛 vs 贪吃蛇 vs 大图案斜移 vs 相邻比较 */}
        <div className="gr-board">
          <div className="gr-board-head">
            <span className="gr-board-badge gr-badge-red">一屏对比</span>
            <span className="gr-board-title">位置规律 4 大进阶模型速判图</span>
          </div>
          <div className="gr-grid-4">
            <div className="gr-compare-card">
              <div className="gr-card-top">
                <span className="gr-pill gr-pill-blue">蜗牛模型</span>
                <span className="gr-card-sub">尾不动留迹</span>
              </div>
              <svg viewBox="0 0 110 86" className="gr-mini-svg" role="img" aria-label="蜗牛模型：起点1不动，顺时针拉长1、2、3">
                <rect x={14} y={10} width={82} height={54} rx={4} fill="none" stroke="currentColor" strokeWidth={1.5} />
                <rect x={18} y={14} width={16} height={16} fill="#1f2937" />
                <rect x={36} y={14} width={16} height={16} fill="#4b5563" />
                <rect x={54} y={14} width={16} height={16} fill="#9ca3af" />
                <text x={26} y={26} fontSize={10} fill="#ffffff" fontWeight={700} textAnchor="middle">1</text>
                <text x={44} y={26} fontSize={10} fill="#ffffff" fontWeight={700} textAnchor="middle">2</text>
                <text x={62} y={26} fontSize={10} fill="#1f2937" fontWeight={700} textAnchor="middle">3</text>
                <path d="M26 42 L78 42" stroke="#dc2626" strokeWidth={2} />
                <polyline points="73,38 79,42 73,46" fill="none" stroke="#dc2626" strokeWidth={1.8} />
                <text x={55} y={78} fontSize={9.5} fontWeight={700} fill="#1d4ed8" textAnchor="middle">1号位始终保留不动</text>
              </svg>
            </div>

            <div className="gr-compare-card">
              <div className="gr-card-top">
                <span className="gr-pill gr-pill-amber">贪吃蛇</span>
                <span className="gr-card-sub">整体前移+长1</span>
              </div>
              <svg viewBox="0 0 110 86" className="gr-mini-svg" role="img" aria-label="贪吃蛇模型：头尾同步前进且身长递增">
                <rect x={14} y={10} width={82} height={54} rx={4} fill="none" stroke="currentColor" strokeWidth={1.5} />
                <rect x={18} y={14} width={16} height={16} fill="none" stroke="#94a3b8" strokeDasharray="2 2" />
                <rect x={36} y={14} width={16} height={16} fill="#1f2937" />
                <rect x={54} y={14} width={16} height={16} fill="#1f2937" />
                <rect x={72} y={14} width={16} height={16} fill="#dc2626" />
                <text x={44} y={26} fontSize={9} fill="#ffffff" textAnchor="middle">1</text>
                <text x={62} y={26} fontSize={9} fill="#ffffff" textAnchor="middle">2</text>
                <text x={80} y={26} fontSize={9} fill="#ffffff" textAnchor="middle">+1</text>
                <text x={55} y={54} fontSize={9} fill="#b45309" textAnchor="middle">原1号格空出，头吃新格</text>
                <text x={55} y={78} fontSize={9.5} fontWeight={700} fill="#b45309" textAnchor="middle">边走边变长（线/块通用）</text>
              </svg>
            </div>

            <div className="gr-compare-card">
              <div className="gr-card-top">
                <span className="gr-pill gr-pill-green">大图案</span>
                <span className="gr-card-sub">个数多不硬数</span>
              </div>
              <svg viewBox="0 0 110 86" className="gr-mini-svg" role="img" aria-label="大面积L形或T形图案整体斜向移动判断方向">
                <rect x={16} y={10} width={22} height={12} fill="#1f2937" />
                <rect x={22} y={22} width={10} height={14} fill="#1f2937" />
                <rect x={58} y={32} width={22} height={12} fill="#10b981" />
                <rect x={64} y={44} width={10} height={14} fill="#10b981" />
                <line x1={38} y1={24} x2={56} y2={38} stroke="#dc2626" strokeWidth={2.2} />
                <polyline points="50,38 57,39 54,32" fill="none" stroke="#dc2626" strokeWidth={1.8} />
                <text x={55} y={78} fontSize={9.5} fontWeight={700} fill="#047857" textAnchor="middle">锁“T/菜刀/猪鼻子”看斜移</text>
              </svg>
            </div>

            <div className="gr-compare-card">
              <div className="gr-card-top">
                <span className="gr-pill gr-pill-red">相邻比较</span>
                <span className="gr-card-sub">只标图1比图2</span>
              </div>
              <svg viewBox="0 0 110 86" className="gr-mini-svg" role="img" aria-label="相邻比较：只标图1比图2，先看不动再看动">
                <rect x={14} y={12} width={36} height={44} rx={3} fill="none" stroke="currentColor" strokeWidth={1.5} />
                <rect x={60} y={12} width={36} height={44} rx={3} fill="none" stroke="currentColor" strokeWidth={1.5} />
                <rect x={18} y={26} width={28} height={26} fill="#dcfce7" stroke="#16a34a" strokeWidth={1.4} />
                <rect x={64} y={26} width={28} height={26} fill="#dcfce7" stroke="#16a34a" strokeWidth={1.4} />
                <circle cx={26} cy={19} r={4} fill="#dc2626" />
                <circle cx={84} cy={19} r={4} fill="#dc2626" />
                <text x={32} y={43} fontSize={9} fill="#15803d" textAnchor="middle">不动</text>
                <text x={78} y={43} fontSize={9} fill="#15803d" textAnchor="middle">不动</text>
                <text x={55} y={78} fontSize={9.5} fontWeight={700} fill="#dc2626" textAnchor="middle">先看不动 → 再看移动/变色</text>
              </svg>
            </div>
          </div>
        </div>

        <PointList>
          <li><b>个数多 vs 个数少</b>：黑块个数少直接数个数判位置；黑块很多时别硬数，直接找<b>最大/唯一的大图案</b>（如 T 形、菜刀、猪鼻子、两连球），若大图案整体换位（左下/右下斜移）就是位置规律，若大图案不动就是相邻比较。</li>
          <li><b>相邻比较防乱技巧</b>：永远只拿“图 1 对比图 2”，绝不同时把两幅图都标花；优先看<b>不动的区域</b>（思考量最小），再看动的那一小块是<b>整体平移</b>还是<b>黑白变色</b>；考场真做不出时，在选项里选跟前一图<b>最像</b>的，命中率极高。</li>
          <li><b>极少黑块的三重混淆（位置 vs 相邻比较 vs 图形关系）</b>：位置规律是<b>全部都在动</b>；相邻比较是<b>出现一个不动、其余动</b>；图形关系是<b>两块相对距离/连接方式不变</b>。</li>
          <li><b>分组分类 6 图长得完全一样</b>：分组分类不出平移，直接锁<b>3 个旋转 vs 3 个翻转</b>（用时针法三统一速判）。</li>
        </PointList>
      </Block>

      <Block>
        <BlockTitle>3. 黑白块 2025-2026 命题新变式与逆向速算</BlockTitle>
        <PointList>
          <li><b>变色加密（黑改白）</b>：命题人想把老套路变难，最省事的做法就是<b>把原来的黑色改成白色</b>（人眼对黑色敏感、对白色迟钝）。遇到黑块看不出对称或规律太乱时，立刻<b>巧用白色</b>（白块对称、白块平移、白块部分数）！</li>
          <li><b>1 黑 + 多白模型（2025 联考/国考高频）</b>：第一眼容易当成图形关系，但只要发现黑色块画得非常规则，先检查<b>黑色块自身对称性 / 对称轴方向</b>；若黑色歪斜不对称，再果断走图形关系（黑与外框碰不碰、碰几条边、黑与白相交边数）。</li>
          <li><b>对称轴穿过格子/小球太多 → 逆向数“没穿过的”</b>：25 宫格里若轴穿过 16 个、18 个，直接数极易数错，改数<b>没穿过的格子（2、3、4 个）</b>10 秒秒杀。</li>
          <li><b>最终落脚点往往是“个数”</b>：无论是对称轴、部分数还是黑白运算，如果第一步排完还剩两个选项选不出唯一答案，立刻<b>补数黑块总数</b>（如 3+3=6、4+4=8、5+5=10）。</li>
        </PointList>

        <Example>
          <ExampleHeader>📝 夸夸刷母题 1 · 变色加密 + 巧用白色平移（2025 省考精选）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>4×4 方格内每图都有 13 个黑块和 3 个白块，黑块铺满大部分区域看不出移动轨迹，如何 15 秒秒杀？</ExampleQuestion>
            <figure className="fig fig-mid">
              <svg viewBox="0 0 360 94" role="img" aria-label="4x4黑多白少方格，追踪3个白块顺时针平移">
                {[0, 1, 2].map((idx) => {
                  const ox = 16 + idx * 116
                  const whitePos =
                    idx === 0
                      ? ['0-0', '0-1', '1-0']
                      : idx === 1
                        ? ['0-2', '0-3', '1-3']
                        : ['2-3', '3-3', '3-2']
                  return (
                    <g key={idx}>
                      {[0, 1, 2, 3].map((r) =>
                        [0, 1, 2, 3].map((c) => {
                          const isW = whitePos.includes(`${r}-${c}`)
                          return (
                            <rect
                              key={`${r}-${c}`}
                              x={ox + c * 17}
                              y={12 + r * 17}
                              width={16}
                              height={16}
                              fill={isW ? '#ffffff' : '#1f2937'}
                              stroke={isW ? '#dc2626' : '#374151'}
                              strokeWidth={isW ? 1.8 : 1}
                            />
                          )
                        }),
                      )}
                      <text x={ox + 34} y={90} fontSize={11} fill="#dc2626" fontWeight={700} textAnchor="middle">
                        {idx === 0 ? '图1：白三角在左上' : idx === 1 ? '图2：顺时针90°右上' : '图3：顺时针90°右下'}
                      </text>
                    </g>
                  )
                })}
              </svg>
              <figcaption>黑多白少时反向追踪“白色小块”，3 秒锁定顺时针旋转 90°</figcaption>
            </figure>
            <ExampleAnswer>
              <b>思路：</b>题干把常规的“3 黑 + 13 白”反色成“13 黑 + 3 白”制造视觉干扰。直接忽略大面积黑块，把 3 个白块打包成一个 L 形角块，依次位于左上 → 右上 → 右下，故问号处白块 L 形应在<b>左下角</b>。<br />
              <span className="correct">口诀：黑多看白，白多看黑，谁少谁特殊就盯谁！</span>
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>

      <Block>
        <BlockTitle>4. 数量细化与 2025 国省考最新趋势（首尾线 · 一排一考点 · 复合）</BlockTitle>
        <PointList>
          <li><b>首尾线 / 中间线（2025 国考最新高频）</b>：折线“贪吃蛇”（无小球）最爱考<b>首尾两条线的位置关系（平行 / 垂直 / 相交）</b>；25 年最新变式是“直线与曲线相交于曲线的<b>首尾还是中间</b>”（首尾、中间、首尾、中间交替）。</li>
          <li><b>九宫格“一排一个知识点”（2025 上海 / 联考高频新考法）</b>：不再全格统一考同一规律，而是第一行考对称、第二行考面数量（3-2-1）、第三行考曲直或部分数！遇到九宫格前两行规律明显不同但各自内部极整齐时，立刻想“一排一考点”。</li>
          <li><b>最大面 / 最小面三排序</b>：<b>形状（最高频） &gt; 属性（对称性，25国考刚考，26省考必抄！） &gt; 面积（最冷门，绝不要一上来就想面积）</b>。</li>
          <li><b>所有面三方向</b>：全部面形状相同、只数三角形个数、或“三角形 vs 四边形”两种面对比。</li>
          <li><b>高频复合考点 Top 3</b>：① <b>面 + 外框边数</b>（最常考的复合！面数等于/大于/小于外框边数）；② <b>对称轴 + 总面数</b>（对称排剩 2 项时立刻数面）；③ <b>曲线 + 交点（曲直交点）</b>（浙江与联考事业单位极高频）。</li>
          <li><b>平行线强特征</b>：大面积斜线、相似三角形出现时，直接锁平行线（注意：普通长方形不算刻意平行线特征；多端点是弱特征，遇斜线先让步平行线）。</li>
          <li><b>图 1 看不出规律 → 直接从图 2 往后看</b>：命题人常把图 1 画成“0 个”（如 0 个切点、0 个面、0 组平行线）或故意淡化特征来吓唬人，养成从图 2、图 3 抓取强特征的习惯！</li>
        </PointList>

        <Example>
          <ExampleHeader>📝 夸夸刷母题 2 · 折线首尾线关系 &amp; 直线交曲线“首尾 vs 中间”（2025 国考新风向）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>以下两组 2025 最新高频母题特征，如何在 10 秒内一眼识别？</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 420 112" role="img" aria-label="左图首尾线平行与垂直对比，右图直线交曲线首尾与中间对比">
                {/* 左侧：首尾线 */}
                <rect x={8} y={8} width={196} height={96} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
                <text x={106} y={24} fontSize={11} fontWeight={700} fill="#1d4ed8" textAnchor="middle">母题 A：折线首尾线（平行 vs 垂直）</text>
                {/* 平行示意 */}
                <polyline points="26,76 26,42 62,42 62,64 84,64 84,38" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={26} y1={76} x2={26} y2={42} stroke="#dc2626" strokeWidth={3} />
                <line x1={84} y1={64} x2={84} y2={38} stroke="#dc2626" strokeWidth={3} />
                <text x={55} y={94} fontSize={10} fontWeight={700} fill="#dc2626" textAnchor="middle">首尾平行 ∥</text>
                {/* 垂直示意 */}
                <polyline points="118,76 118,42 152,42 152,66 184,66" fill="none" stroke="#1f2937" strokeWidth={2} />
                <line x1={118} y1={76} x2={118} y2={42} stroke="#059669" strokeWidth={3} />
                <line x1={152} y1={66} x2={184} y2={66} stroke="#059669" strokeWidth={3} />
                <text x={152} y={94} fontSize={10} fontWeight={700} fill="#059669" textAnchor="middle">首尾垂直 ⊥</text>

                {/* 右侧：曲线首尾 vs 中间 */}
                <rect x={216} y={8} width={196} height={96} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
                <text x={314} y={24} fontSize={11} fontWeight={700} fill="#b45309" textAnchor="middle">母题 B：直线交曲线（首尾 vs 中间）</text>
                {/* 首尾相交 */}
                <path d="M236,74 Q256,34 282,70" fill="none" stroke="#1f2937" strokeWidth={2.2} />
                <line x1={226} y1={74} x2={252} y2={60} stroke="#dc2626" strokeWidth={2.2} />
                <circle cx={236} cy={74} r={3.5} fill="#dc2626" />
                <text x={259} y={94} fontSize={10} fontWeight={700} fill="#dc2626" textAnchor="middle">交于首/尾端</text>
                {/* 中间相交 */}
                <path d="M332,74 Q356,34 384,70" fill="none" stroke="#1f2937" strokeWidth={2.2} />
                <line x1={356} y1={34} x2={356} y2={78} stroke="#2563eb" strokeWidth={2.2} />
                <circle cx={356} cy={53} r={3.5} fill="#2563eb" />
                <text x={358} y={94} fontSize={10} fontWeight={700} fill="#2563eb" textAnchor="middle">交于曲线中间</text>
              </svg>
              <figcaption>红蓝标出“首尾线”与“交点落点”，2025 国考及多省联考直接复用</figcaption>
            </figure>
            <ExampleAnswer>
              <b>核心特征：</b>① 每图只有一根弯弯曲曲的折线且无封闭面/小球→直接描出<b>第一段（首）与最后一段（尾）</b>看平行还是垂直；② 每图由 1 条独立曲线 + 1 条直线/多边形构成，且个数均为 1→看相交位置是在曲线的<b>端点（首尾）</b>还是<b>中段（中间）</b>。
            </ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>

      <Block>
        <BlockTitle>5. 立体空间夸夸刷提速心法（六面体 · 三视图 · 截面 · 立体拼合）</BlockTitle>
        <DataTable>
          <thead>
            <tr>
              <th>空间题型</th>
              <th>夸夸刷提速硬核口诀</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="空间题型"><b>六面体</b></td>
              <td data-label="夸夸刷提速硬核口诀">① <b>箭头法优先级最高</b>（双功能：查自身左右 + 查周边面），别一上来就盲目画公共边/公共点；② 移面口诀 <b>“右三等于左一”</b>，能不滚面尽量不滚；③ 画边法必须找<b>唯一边</b>顺时针画</td>
            </tr>
            <tr>
              <td data-label="空间题型"><b>三视图</b></td>
              <td data-label="夸夸刷提速硬核口诀">固定两步：<b>① 先看外部轮廓定观察方向</b>（主/左/俯）；<b>② 再查内部线条有没有画多、画漏或被遮挡</b>（注意选是还是选非！）</td>
            </tr>
            <tr>
              <td data-label="空间题型"><b>立体截面</b></td>
              <td data-label="夸夸刷提速硬核口诀">① <b>三点定面三步法</b>：同一平面两点连线 → 过第三点作平行线 → 封口成面；② 圆柱/圆锥/圆台：横切圆、斜切椭圆，<b>凡是纯直线边必过底面，只要切到侧面外弧就一定带曲线</b>；③ 正方体<b>切不出直角三角形</b>（锐角可以）</td>
            </tr>
            <tr>
              <td data-label="空间题型"><b>立体拼合</b></td>
              <td data-label="夸夸刷提速硬核口诀"><b>先看选项选方法</b>：① 选项个数不同→数个数；② 分层明显/每层个数不同→分层数；③ 都相同→<b>找特殊（最大/最怪块）不旋转直接代入</b>，并在草稿纸上<b>画平面 3×3 九宫格</b>标满/缺，比脑补立体快 3 倍！</td>
            </tr>
          </tbody>
        </DataTable>
      </Block>

      <Block>
        <BlockTitle>6. 汉字与数字题：统一归入“3+3”，零额外记忆负担</BlockTitle>
        <Callout variant="tip">
          刘义恒明确指出：<b>汉字、字母、数字题不需要单独背一套庞杂的“汉字专项”</b>，直接复用 3+3 宏观框架即可：
          <br />① <b>先问有没有相同部件</b>：有相同（如每字都有“木”或相邻两字共享部件“紫→小→大→立”）→ 走<b>样式（遍历 / 求同 / 求异）</b>；
          <br />② <b>没有相同部件</b>：直接归入<b>生活化图形四问</b>——<b>开闭性 → 面数量 → 部分数 → 笔画数</b>（注意 25 年联考高频考笔画）；
          <br />③ <b>地区彩蛋</b>：北方个别省考（如河北）偶见汉字拼音字数/声调规律，南方考卷几乎不考，了解即可。
        </Callout>
      </Block>
    </>
  )
}
