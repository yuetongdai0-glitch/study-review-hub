import type { ReactElement } from 'react'

/**
 * 出题形式与出题者喜好总览板（一屏多组对比 + 红笔小结）
 *
 * 对应刘义恒 3+2 第一讲与个人笔记：直观展示五种出题形式、规律走向与避坑红线。
 */
export function QuestionFormsBoard(): ReactElement {
  return (
    <div className="gr-board">
      <div className="gr-board-head">
        <span className="gr-board-badge">视觉总览</span>
        <span className="gr-board-title">五种出题形式与出题者喜好（一屏速判）</span>
      </div>

      <div className="gr-grid-forms">
        {/* 1. 一组图 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-blue">一组图</span>
            <span className="gr-card-sub">顺着看 · 偶尔奇偶跳着看</span>
          </div>
          <svg viewBox="0 0 210 78" className="gr-mini-svg" role="img" aria-label="一组图：等差、恒定、周期规律示意">
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={6 + i * 33} y={8} width={28} height={24} rx={3} fill="none" stroke="currentColor" strokeWidth={1.6} />
            ))}
            <rect x={171} y={8} width={32} height={24} rx={3} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.6} strokeDasharray="3 2" />
            <text x={187} y={24} fontSize={12} fontWeight={700} fill="#dc2626" textAnchor="middle">?</text>
            <text x={20} y={24} fontSize={10} fill="currentColor" textAnchor="middle">1</text>
            <text x={53} y={24} fontSize={10} fill="currentColor" textAnchor="middle">2</text>
            <text x={86} y={24} fontSize={10} fill="currentColor" textAnchor="middle">3</text>
            <text x={119} y={24} fontSize={10} fill="currentColor" textAnchor="middle">4</text>
            <text x={152} y={24} fontSize={10} fill="currentColor" textAnchor="middle">5</text>
            <text x={6} y={49} fontSize={10} fill="#dc2626" fontWeight={700}>等差 1-2-3-4-5 ｜ 恒定 1-1-1-1-1</text>
            <text x={6} y={66} fontSize={10} fill="#475569">周期 1-2-1-2-1 ｜ 奇偶 1·3·5 / 2·4·6</text>
          </svg>
        </div>

        {/* 2. 两组图 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-indigo">两组图</span>
            <span className="gr-card-sub">第一组找规律，第二组照搬</span>
          </div>
          <svg viewBox="0 0 210 78" className="gr-mini-svg" role="img" aria-label="两组图：第一组找规律，第二组应用规律">
            {[0, 1, 2].map((i) => (
              <rect key={i} x={6 + i * 28} y={10} width={24} height={24} rx={3} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.5} />
            ))}
            <line x1={96} y1={8} x2={96} y2={38} stroke="#94a3b8" strokeWidth={1.2} strokeDasharray="3 2" />
            {[0, 1].map((i) => (
              <rect key={i} x={106 + i * 28} y={10} width={24} height={24} rx={3} fill="none" stroke="currentColor" strokeWidth={1.5} />
            ))}
            <rect x={162} y={10} width={26} height={24} rx={3} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.6} strokeDasharray="3 2" />
            <text x={175} y={26} fontSize={12} fontWeight={700} fill="#dc2626" textAnchor="middle">?</text>
            <text x={46} y={50} fontSize={10} fill="#2563eb" fontWeight={700} textAnchor="middle">找规律（主）</text>
            <text x={148} y={50} fontSize={10} fill="#dc2626" fontWeight={700} textAnchor="middle">用规律（验）</text>
            <text x={6} y={67} fontSize={10} fill="#475569">样式（加减同异 / 黑白运算）最高频</text>
          </svg>
        </div>

        {/* 3. 九宫格 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-amber">九宫格</span>
            <span className="gr-card-sub">横向为主 · 纵向难题 · 米字少见</span>
          </div>
          <svg viewBox="0 0 210 78" className="gr-mini-svg" role="img" aria-label="九宫格横向为主、纵向难题、喜欢运算">
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={8 + c * 20}
                  y={6 + r * 20}
                  width={18}
                  height={18}
                  rx={2}
                  fill={r === 2 && c === 2 ? '#fef2f2' : 'none'}
                  stroke={r === 2 && c === 2 ? '#dc2626' : 'currentColor'}
                  strokeWidth={1.3}
                />
              )),
            )}
            <text x={57} y={59} fontSize={11} fontWeight={700} fill="#dc2626" textAnchor="middle">?</text>
            <path d="M12 15 L62 15" stroke="#dc2626" strokeWidth={1.8} markerEnd="none" />
            <polyline points="57,12 62,15 57,18" fill="none" stroke="#dc2626" strokeWidth={1.6} />
            <text x={78} y={19} fontSize={10.5} fill="#dc2626" fontWeight={700}>横向看（80%）</text>
            <text x={78} y={36} fontSize={10} fill="#475569">纵向看（出难题）</text>
            <text x={78} y={52} fontSize={10} fill="#2563eb" fontWeight={700}>最爱考：运算 / 换算</text>
            <text x={78} y={67} fontSize={9.8} fill="#b45309">25新考：一排一考点</text>
          </svg>
        </div>

        {/* 4. 分组分类 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-green">分组分类</span>
            <span className="gr-card-sub">两种规律 或 有规律 vs 没规律</span>
          </div>
          <svg viewBox="0 0 210 78" className="gr-mini-svg" role="img" aria-label="分组分类6图分两组">
            {['①', '②', '③', '④', '⑤', '⑥'].map((lb, i) => {
              const x = 8 + (i % 3) * 32
              const y = i < 3 ? 6 : 36
              const g1 = i === 0 || i === 2 || i === 4
              return (
                <g key={lb}>
                  <rect
                    x={x}
                    y={y}
                    width={26}
                    height={24}
                    rx={3}
                    fill={g1 ? '#ecfdf5' : '#eff6ff'}
                    stroke={g1 ? '#10b981' : '#3b82f6'}
                    strokeWidth={1.4}
                  />
                  <text x={x + 13} y={y + 16} fontSize={10} fontWeight={700} fill={g1 ? '#047857' : '#1d4ed8'} textAnchor="middle">
                    {lb}
                  </text>
                </g>
              )
            })}
            <text x={110} y={20} fontSize={10.5} fill="#047857" fontWeight={700}>A类：规律甲（①③⑤）</text>
            <text x={110} y={38} fontSize={10.5} fill="#1d4ed8" fontWeight={700}>B类：规律乙（②④⑥）</text>
            <text x={110} y={56} fontSize={10} fill="#dc2626" fontWeight={700}>✗ 不出平移 / 相邻比较</text>
            <text x={110} y={70} fontSize={9.8} fill="#475569">（6图全一样→3旋+3翻）</text>
          </svg>
        </div>
      </div>

      <div className="gr-red-note">
        <b>红笔小结（出题者喜好）：</b>
        ① <b>平移、相邻比较不出分组分类</b>；② <b>样式规律以两组图、九宫格为主</b>（一组图几乎不考黑白运算）；③ <b>九宫格喜欢运算</b>（数量加减、样式叠加、黑白运算）。
      </div>
    </div>
  )
}

/**
 * 考场 15 秒极速定位决策板（融合 3+2 第 9 讲串讲 + 夸夸刷 8 讲优先级）
 */
export function MacroPriorityBoard(): ReactElement {
  return (
    <div className="gr-board">
      <div className="gr-board-head">
        <span className="gr-board-badge gr-badge-red">考场优先级</span>
        <span className="gr-board-title">拿到一道图推，按“像不像”与优先级 15 秒精准定位</span>
      </div>

      <div className="gr-tree">
        <div className="gr-tree-col">
          <div className="gr-tree-head gr-head-blue">通道 A：图形“像”（有相同图案）</div>
          <ul className="gr-tree-list">
            <li>
              <span className="gr-step-tag">完全一样</span>
              <span><b>位置规律</b>：平移（含内外分开、行列数个数、蜗牛/贪吃蛇递增）→ 旋转/翻转（找大图案/时针法）→ <b>相邻比较</b>（多数不动、局部动）</span>
            </li>
            <li>
              <span className="gr-step-tag">部分一样</span>
              <span><b>样式规律</b>：线条同位置对应 → <b>优先猜求异</b>（难在“图几转”）；黑块个数不同且为两组图/九宫格 → <b>黑白运算</b></span>
            </li>
            <li>
              <span className="gr-step-tag">1~3个小元素</span>
              <span><b>标记</b>：小黑点/箭头/小方块 → 看标记位置、连线与原图关系、两点落同面/异面</span>
            </li>
          </ul>
        </div>

        <div className="gr-tree-col">
          <div className="gr-tree-head gr-head-red">通道 B：图形“不像”（按优先级严控试错）</div>
          <ul className="gr-tree-list">
            <li>
              <span className="gr-step-tag gr-tag-red">1. 大哥</span>
              <span><b>对称性</b>（优先级最高！先识别轴/中心，再细化方向、条数、穿过点线面/黑球个数）</span>
            </li>
            <li>
              <span className="gr-step-tag gr-tag-amber">2. 二哥</span>
              <span><b>曲线思维</b>：1/2 或 2/3 带曲线 → <b>曲直性</b>；全都有曲线 → <b>圆（切点/框点/笔画）vs 非圆（曲直交点优先于曲直数）</b></span>
            </li>
            <li>
              <span className="gr-step-tag gr-tag-green">3. 前置</span>
              <span><b>图形间关系</b>（放到数量前！极简 2~4 个 / 极繁 / 1黑+多白 / A与外框相交边数）</span>
            </li>
            <li>
              <span className="gr-step-tag gr-tag-blue">4. 主力</span>
              <span><b>数量规律</b>：仅面特征 → <b>面→笔画→点</b>；田字/十字架 → <b>少直角、多笔画</b>；先直角后数线；多边形/斜线 → <b>线与平行线</b></span>
            </li>
            <li>
              <span className="gr-step-tag">5. 让步</span>
              <span><b>生活化图形</b>（弱特征，遇规则先让步对称）：开闭性 → 面 → 部分数 → 笔画</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

/**
 * 黑白块终极决策树 + 一屏四组红笔对比图板（对标手机端参考图）
 */
export function BlackWhiteDecisionBoard(): ReactElement {
  return (
    <div className="gr-board">
      <div className="gr-board-head">
        <span className="gr-board-badge gr-badge-red">高频专项</span>
        <span className="gr-board-title">黑白块 5 大高频决策树与一屏对比图（对称轴是大哥）</span>
      </div>

      {/* 紧凑分支决策逻辑 */}
      <div className="gr-tree">
        <div className="gr-tree-col">
          <div className="gr-tree-head gr-head-red">① 对称（优先级最高 · 先看它！）</div>
          <ul className="gr-tree-list">
            <li><b>先识别</b>：整体对称 / 仅黑对称 / 仅白对称（变色加密）/ 黑白交替对称</li>
            <li><b>后细化</b>：1 条轴看方向 → 整体个数 / <b>轴穿过小球个数</b>（25国考）→ 多轴平行/垂直/相交</li>
          </ul>
        </div>
        <div className="gr-tree-col">
          <div className="gr-tree-head gr-head-blue">② 非对称（3 高频 + 个数兜底）</div>
          <ul className="gr-tree-list">
            <li><b>位置规律</b>：个数同（或递增）→ 内外分开 / 行列平移 / 斜向大图案 / 相邻比较</li>
            <li><b>黑白运算</b>：个数不同 + 两组图/九宫格 → 相同区域验证（黑改白增难）</li>
            <li><b>部分数</b>：分堆明显 → =2堆看每堆变化；&gt;2堆看<b>黑白部分数运算</b></li>
            <li><b>个数兜底</b>：前面全排掉、分堆太多时再数黑块总数</li>
          </ul>
        </div>
      </div>

      {/* 一屏 4 组并排红笔 SVG 对比卡 */}
      <div className="gr-grid-4">
        {/* 对比 1：仅黑对称 + 穿球数 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-red">仅黑对称</span>
            <span className="gr-card-sub">轴穿 3 球</span>
          </div>
          <svg viewBox="0 0 110 105" className="gr-mini-svg" role="img" aria-label="仅黑对称且红虚线对称轴穿过3个黑球">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const black =
                  (r === 0 && c === 3) ||
                  (r === 1 && (c === 1 || c === 2)) ||
                  (r === 2 && (c === 1 || c === 2)) ||
                  (r === 3 && c === 0)
                return (
                  <circle
                    key={`${r}-${c}`}
                    cx={20 + c * 22}
                    cy={16 + r * 22}
                    r={7.5}
                    fill={black ? '#1f2937' : '#ffffff'}
                    stroke="#1f2937"
                    strokeWidth={1.6}
                  />
                )
              }),
            )}
            <line x1={92} y1={10} x2={14} y2={88} stroke="#dc2626" strokeWidth={2.2} strokeDasharray="4 2" />
            <text x={55} y={101} fontSize={9.5} fontWeight={700} fill="#dc2626" textAnchor="middle">斜轴穿过 4 黑球 ✓</text>
          </svg>
        </div>

        {/* 对比 2：仅白对称（变色加密） */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-amber">仅白对称</span>
            <span className="gr-card-sub">变色加密</span>
          </div>
          <svg viewBox="0 0 110 105" className="gr-mini-svg" role="img" aria-label="白球竖轴对称示意">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const white =
                  (r === 0 && (c === 1 || c === 2)) ||
                  (r === 1 && (c === 0 || c === 3)) ||
                  (r === 2 && (c === 1 || c === 2)) ||
                  (r === 3 && (c === 1 || c === 2))
                return (
                  <circle
                    key={`${r}-${c}`}
                    cx={20 + c * 22}
                    cy={16 + r * 22}
                    r={7.5}
                    fill={white ? '#ffffff' : '#1f2937'}
                    stroke="#1f2937"
                    strokeWidth={1.6}
                  />
                )
              }),
            )}
            <line x1={53} y1={6} x2={53} y2={88} stroke="#dc2626" strokeWidth={2.2} strokeDasharray="4 2" />
            <text x={55} y={101} fontSize={9.5} fontWeight={700} fill="#b45309" textAnchor="middle">巧看白球竖轴对称 ✓</text>
          </svg>
        </div>

        {/* 对比 3：部分数分堆运算 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-green">部分数</span>
            <span className="gr-card-sub">3+9 / 4+8</span>
          </div>
          <svg viewBox="0 0 110 105" className="gr-mini-svg" role="img" aria-label="黑白块部分数分堆示意">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const black = (r === 0 && c <= 1) || (r === 1 && c === 0) || (r === 2 && c >= 2) || (r === 3 && c === 3)
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={13 + c * 21}
                    y={8 + r * 20}
                    width={19}
                    height={18}
                    fill={black ? '#1f2937' : '#ffffff'}
                    stroke="#1f2937"
                    strokeWidth={1.3}
                  />
                )
              }),
            )}
            <rect x={11} y={6} width={44} height={41} rx={3} fill="none" stroke="#dc2626" strokeWidth={2} strokeDasharray="3 2" />
            <rect x={53} y={46} width={44} height={41} rx={3} fill="none" stroke="#2563eb" strokeWidth={2} strokeDasharray="3 2" />
            <text x={55} y={101} fontSize={9.5} fontWeight={700} fill="#047857" textAnchor="middle">黑 2 堆：3块 + 3块</text>
          </svg>
        </div>

        {/* 对比 4：相邻比较（不动 vs 局部动） */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-blue">相邻比较</span>
            <span className="gr-card-sub">先找不动</span>
          </div>
          <svg viewBox="0 0 110 105" className="gr-mini-svg" role="img" aria-label="相邻比较：多数不动、单排右移一格">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const black = (r === 0 && c === 1) || (r === 1 && c === 0) || (r === 2 && (c === 1 || c === 2)) || (r === 3 && c === 2)
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={13 + c * 21}
                    y={8 + r * 20}
                    width={19}
                    height={18}
                    fill={black ? '#1f2937' : '#ffffff'}
                    stroke="#1f2937"
                    strokeWidth={1.3}
                  />
                )
              }),
            )}
            <rect x={11} y={26} width={86} height={61} rx={3} fill="none" stroke="#10b981" strokeWidth={1.8} />
            <line x1={38} y1={17} x2={60} y2={17} stroke="#dc2626" strokeWidth={2.2} />
            <polyline points="55,13 61,17 55,21" fill="none" stroke="#dc2626" strokeWidth={2} />
            <text x={55} y={101} fontSize={9.5} fontWeight={700} fill="#dc2626" textAnchor="middle">下3排不动，第1排右移</text>
          </svg>
        </div>
      </div>

      <div className="gr-red-note">
        <b>避坑红线：</b>① <b>边连接算 1 部分，对角（点）连接算 2 部分</b>；② 看到 <b>1 黑 + 多白</b> 先瞥一眼黑块是否对称，不对称再转图形关系；③ 选不出唯一答案时，<b>最终落脚点往往是黑块个数</b>。
      </div>
    </div>
  )
}

/**
 * 不规则立体与平面拼合 · 红笔公共边与找特殊对比板（对标手机端参考图）
 */
export function IrregularCommonEdgeBoard(): ReactElement {
  return (
    <div className="gr-board">
      <div className="gr-board-head">
        <span className="gr-board-badge gr-badge-amber">秒杀板书</span>
        <span className="gr-board-title">不规则立体 &amp; 平面拼合：红笔公共边排除 + 找特殊面</span>
      </div>

      <div className="gr-grid-4">
        {/* 1. 公共边不等排除 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-red">公共边 ✗</span>
            <span className="gr-card-sub">棱长不等</span>
          </div>
          <svg viewBox="0 0 120 96" className="gr-mini-svg" role="img" aria-label="相邻两面公共边不等长直接排除">
            <rect x={16} y={36} width={44} height={26} fill="none" stroke="currentColor" strokeWidth={1.7} />
            <rect x={60} y={36} width={22} height={26} fill="none" stroke="currentColor" strokeWidth={1.7} />
            <rect x={60} y={14} width={22} height={22} fill="#fef2f2" stroke="currentColor" strokeWidth={1.7} />
            <line x1={16} y1={36} x2={60} y2={36} stroke="#dc2626" strokeWidth={3} />
            <line x1={60} y1={14} x2={60} y2={36} stroke="#f59e0b" strokeWidth={3} />
            <text x={38} y={31} fontSize={9.5} fontWeight={700} fill="#dc2626" textAnchor="middle">长=44</text>
            <text x={94} y={27} fontSize={9.5} fontWeight={700} fill="#d97706" textAnchor="middle">短=22</text>
            <text x={60} y={84} fontSize={10} fontWeight={700} fill="#dc2626" textAnchor="middle">折起重合边不等 ✗</text>
          </svg>
        </div>

        {/* 2. 公共边等长保留 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-green">公共边 ✓</span>
            <span className="gr-card-sub">棱长相等</span>
          </div>
          <svg viewBox="0 0 120 96" className="gr-mini-svg" role="img" aria-label="相邻两面公共边等长保留">
            <rect x={16} y={40} width={40} height={24} fill="none" stroke="currentColor" strokeWidth={1.7} />
            <rect x={56} y={40} width={24} height={24} fill="none" stroke="currentColor" strokeWidth={1.7} />
            <rect x={16} y={16} width={40} height={24} fill="#ecfdf5" stroke="currentColor" strokeWidth={1.7} />
            <line x1={56} y1={16} x2={56} y2={40} stroke="#10b981" strokeWidth={3} />
            <line x1={56} y1={40} x2={80} y2={40} stroke="#10b981" strokeWidth={3} />
            <text x={86} y={28} fontSize={9.5} fontWeight={700} fill="#047857" textAnchor="middle">均=24</text>
            <text x={60} y={84} fontSize={10} fontWeight={700} fill="#047857" textAnchor="middle">折起公共边相等 ✓</text>
          </svg>
        </div>

        {/* 3. 题干找最大面/标记物 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-amber">找特殊</span>
            <span className="gr-card-sub">最大面+周边</span>
          </div>
          <svg viewBox="0 0 120 96" className="gr-mini-svg" role="img" aria-label="锁定最大面并核对上下左右邻面">
            <rect x={32} y={24} width={56} height={34} fill="#fef3c7" stroke="#d97706" strokeWidth={2.2} />
            <rect x={32} y={8} width={56} height={16} fill="none" stroke="currentColor" strokeWidth={1.4} />
            <rect x={12} y={24} width={20} height={34} fill="#e2e8f0" stroke="currentColor" strokeWidth={1.4} />
            <rect x={88} y={24} width={20} height={34} fill="none" stroke="currentColor" strokeWidth={1.4} />
            <text x={60} y={45} fontSize={10} fontWeight={700} fill="#b45309" textAnchor="middle">最大面</text>
            <text x={60} y={19} fontSize={8.5} fill="#dc2626" textAnchor="middle">上邻面</text>
            <text x={22} y={44} fontSize={8.5} fill="#1f2937" textAnchor="middle">标记</text>
            <text x={60} y={84} fontSize={10} fontWeight={700} fill="#b45309" textAnchor="middle">核对周边四面顺序</text>
          </svg>
        </div>

        {/* 4. 平面拼合：平行等长边消去 */}
        <div className="gr-compare-card">
          <div className="gr-card-top">
            <span className="gr-pill gr-pill-blue">平面拼合</span>
            <span className="gr-card-sub">平行等长消边</span>
          </div>
          <svg viewBox="0 0 120 96" className="gr-mini-svg" role="img" aria-label="平面拼合平行等长边平移对接消去">
            <polygon points="14,58 46,58 58,24 14,24" fill="#eff6ff" stroke="currentColor" strokeWidth={1.6} />
            <polygon points="66,58 106,58 106,24 78,24" fill="#ecfdf5" stroke="currentColor" strokeWidth={1.6} />
            <line x1={46} y1={58} x2={58} y2={24} stroke="#dc2626" strokeWidth={2.8} />
            <line x1={66} y1={58} x2={78} y2={24} stroke="#dc2626" strokeWidth={2.8} />
            <path d="M56 41 L68 41" stroke="#dc2626" strokeWidth={1.8} />
            <text x={60} y={84} fontSize={10} fontWeight={700} fill="#1d4ed8" textAnchor="middle">平行且等长 → 拼合消去</text>
          </svg>
        </div>
      </div>

      <div className="gr-red-note">
        <b>实战顺序：</b>① 横扫 4 个选项找差异 → ② 抓公共边长度（不等即 ✗）→ ③ 回题干锁“最大面 / 黑块标记物”看周边四面朝向；平面拼合平移题用<b>找最大块 + 平行等长边消去</b>，绝不凭空脑补！
      </div>
    </div>
  )
}
