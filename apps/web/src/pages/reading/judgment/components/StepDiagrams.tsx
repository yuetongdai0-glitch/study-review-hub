import type { ReactElement } from 'react'

/**
 * 判断推理 · 解析内“边讲边画”分步小图组件库
 * 按程意老师板书思路拆成 2–3 步紧凑小图，直接嵌入例题解析（自测模式下随答案一并遮罩）。
 */

/** 三段论例 1：短跑/铅球/跳远/跳高/长跑（3 步画圈） */
export function SyllogismEx1Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-3" role="group" aria-label="例 1 边讲边画分步图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>先画前两句“所有”</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={58} cy={62} r={42} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.6} />
          <circle cx={58} cy={52} r={20} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={1.5} />
          <text x={58} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0c2d6b">短跑</text>
          <text x={58} y={94} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#1d4ed8">铅球</text>
          <circle cx={138} cy={62} r={28} fill="#d1fae5" stroke="#10b981" strokeWidth={1.6} />
          <text x={138} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#065f46">跳远</text>
          <line x1={104} y1={32} x2={104} y2={92} stroke="#ef4444" strokeWidth={1.4} strokeDasharray="3 3" />
        </svg>
        <div className="jg-step-cap">短跑⊂铅球，铅球⊥跳远</div>
      </div>

      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>逆否串起另一坨</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={90} cy={62} r={48} fill="#e7f8ef" stroke="#10b981" strokeWidth={1.6} />
          <circle cx={90} cy={62} r={33} fill="#bdf0d5" stroke="#059669" strokeWidth={1.5} />
          <circle cx={90} cy={62} r={18} fill="#7fe0b4" stroke="#047857" strokeWidth={1.5} />
          <text x={90} y={66} textAnchor="middle" fontSize={10} fontWeight={700} fill="#064e3b">长跑</text>
          <text x={90} y={90} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#065f46">跳高</text>
          <text x={90} y={106} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#047857">跳远</text>
        </svg>
        <div className="jg-step-cap">非跳高→非长跑 ⇔ 长跑⊂跳高⊂跳远</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 3 步</span><span>看图读结论</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={48} cy={62} r={38} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
          <circle cx={48} cy={55} r={17} fill="#93c5fd" stroke="#dc2626" strokeWidth={2} />
          <text x={48} y={59} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0c2d6b">短跑</text>
          <circle cx={132} cy={62} r={38} fill="#e7f8ef" stroke="#10b981" strokeWidth={1.5} />
          <circle cx={132} cy={62} r={26} fill="#bdf0d5" stroke="#059669" strokeWidth={1.2} />
          <circle cx={132} cy={62} r={15} fill="#7fe0b4" stroke="#dc2626" strokeWidth={2} />
          <text x={132} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#064e3b">长跑</text>
          <text x={90} y={66} textAnchor="middle" fontSize={11} fontWeight={800} fill="#dc2626">⊥</text>
        </svg>
        <div className="jg-step-cap">两红圈完全隔开 ⇒ 选 D</div>
      </div>
    </div>
  )
}

/** 三段论例 2：志愿献血/补课/资助/结对子（3 步先圈后点） */
export function SyllogismEx2Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-3" role="group" aria-label="例 2 先圈后点分步图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>先画“所有”定圈</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={48} cy={62} r={34} fill="#d1fae5" stroke="#10b981" strokeWidth={1.6} />
          <text x={48} y={66} textAnchor="middle" fontSize={10} fontWeight={700} fill="#065f46">免费补课</text>
          <circle cx={132} cy={62} r={38} fill="#f1f5f9" stroke="#64748b" strokeWidth={1.6} />
          <circle cx={132} cy={54} r={18} fill="#e2e8f0" stroke="#334155" strokeWidth={1.5} />
          <text x={132} y={58} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#1e293b">资助</text>
          <text x={132} y={93} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#334155">结对子</text>
          <line x1={88} y1={32} x2={88} y2={92} stroke="#ef4444" strokeWidth={1.3} strokeDasharray="3 3" />
        </svg>
        <div className="jg-step-cap">资助⊂结对子，补课⊥结对子</div>
      </div>

      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>再画“有些”打点</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={64} cy={62} r={36} fill="#dbeafe" fillOpacity={0.85} stroke="#2563eb" strokeWidth={1.6} />
          <circle cx={114} cy={62} r={36} fill="#d1fae5" fillOpacity={0.8} stroke="#10b981" strokeWidth={1.6} />
          <circle cx={89} cy={62} r={8.5} fill="none" stroke="#dc2626" strokeWidth={1.5} />
          <circle cx={89} cy={62} r={4} fill="#0f172a" />
          <text x={50} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#1d4ed8">献血</text>
          <text x={128} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#047857">补课</text>
        </svg>
        <div className="jg-step-cap">有些献血∩补课 → 交叠处打黑点</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 3 步</span><span>顺黑点向外读</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={42} cy={62} r={28} fill="#dbeafe" fillOpacity={0.85} stroke="#2563eb" strokeWidth={1.4} />
          <circle cx={78} cy={62} r={28} fill="#d1fae5" fillOpacity={0.8} stroke="#10b981" strokeWidth={1.4} />
          <circle cx={60} cy={62} r={7.5} fill="none" stroke="#dc2626" strokeWidth={1.6} />
          <circle cx={60} cy={62} r={3.8} fill="#0f172a" />
          <circle cx={142} cy={62} r={30} fill="#f1f5f9" stroke="#64748b" strokeWidth={1.4} />
          <circle cx={142} cy={58} r={14} fill="#e2e8f0" stroke="#334155" strokeWidth={1.3} />
          <text x={142} y={62} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1e293b">资助</text>
          <path d="M68,54 Q102,28 128,48" fill="none" stroke="#dc2626" strokeWidth={1.4} strokeDasharray="3 2" />
          <text x={100} y={34} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#dc2626">不在资助内</text>
        </svg>
        <div className="jg-step-cap">黑点必在资助圈外 ⇒ 选 A</div>
      </div>
    </div>
  )
}

/** 三段论例 3：电竞/支持/打游戏/50岁以上/电视台（3 步） */
export function SyllogismEx3Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-3" role="group" aria-label="例 3 边讲边画分步图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>三层所有套圈</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={90} cy={62} r={48} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
          <circle cx={90} cy={62} r={33} fill="#c7ddfd" stroke="#1d4ed8" strokeWidth={1.4} />
          <circle cx={90} cy={62} r={18} fill="#93c5fd" stroke="#1e40af" strokeWidth={1.4} />
          <text x={90} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0c2d6b">电竞</text>
          <text x={90} y={90} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8">支持赛事</text>
          <text x={90} y={106} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1e40af">打游戏</text>
        </svg>
        <div className="jg-step-cap">电竞⊂支持赛事⊂打游戏</div>
      </div>

      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>画分离 + 打点</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={62} cy={62} r={40} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
          <circle cx={62} cy={62} r={17} fill="#93c5fd" stroke="#1e40af" strokeWidth={1.4} />
          <text x={62} y={66} textAnchor="middle" fontSize={9} fontWeight={700} fill="#0c2d6b">电竞</text>
          <circle cx={142} cy={62} r={26} fill="#e2e8f0" stroke="#334155" strokeWidth={1.5} />
          <text x={142} y={66} textAnchor="middle" fontSize={9} fontWeight={700} fill="#334155">50岁+</text>
          <rect x={68} y={38} width={62} height={48} rx={10} fill="none" stroke="#64748b" strokeWidth={1.2} strokeDasharray="4 3" />
          <circle cx={75} cy={62} r={3.5} fill="#dc2626" />
          <text x={100} y={32} textAnchor="middle" fontSize={9} fontWeight={700} fill="#475569">电视台</text>
        </svg>
        <div className="jg-step-cap">50岁+ 在大圈外；电视台交电竞打点</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 3 步</span><span>锁定不可能项</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={52} cy={62} r={36} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.4} />
          <circle cx={52} cy={62} r={16} fill="#93c5fd" stroke="#dc2626" strokeWidth={2} />
          <text x={52} y={66} textAnchor="middle" fontSize={9} fontWeight={700} fill="#0c2d6b">电竞</text>
          <circle cx={136} cy={62} r={26} fill="#fee2e2" stroke="#dc2626" strokeWidth={2} />
          <text x={136} y={66} textAnchor="middle" fontSize={9} fontWeight={700} fill="#991b1b">50岁+</text>
          <text x={98} y={66} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#dc2626">零交集</text>
        </svg>
        <div className="jg-step-cap">C 称两者相交 ⇒ 必假，选 C</div>
      </div>
    </div>
  )
}

/** 三段论例 4：法学/律证/教资/逻辑学/公务员（3 步） */
export function SyllogismEx4Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-3" role="group" aria-label="例 4 边讲边画分步图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>三层套圈</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={90} cy={62} r={48} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
          <circle cx={90} cy={62} r={33} fill="#c7ddfd" stroke="#1d4ed8" strokeWidth={1.4} />
          <circle cx={90} cy={62} r={18} fill="#93c5fd" stroke="#1e40af" strokeWidth={1.4} />
          <text x={90} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0c2d6b">法学</text>
          <text x={90} y={90} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8">律证</text>
          <text x={90} y={106} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1e40af">教资</text>
        </svg>
        <div className="jg-step-cap">法学⊂律证⊂教资</div>
      </div>

      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>分离 + 公务员打点</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={56} cy={56} r={38} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.4} />
          <circle cx={56} cy={56} r={24} fill="#c7ddfd" stroke="#1d4ed8" strokeWidth={1.3} />
          <circle cx={56} cy={62} r={12} fill="#93c5fd" stroke="#1e40af" strokeWidth={1.2} />
          <circle cx={140} cy={58} r={25} fill="#e7f8ef" stroke="#10b981" strokeWidth={1.5} />
          <text x={140} y={62} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#065f46">逻辑学</text>
          <rect x={40} y={76} width={114} height={28} rx={8} fill="none" stroke="#64748b" strokeWidth={1.2} strokeDasharray="4 3" />
          <circle cx={60} cy={72} r={3.5} fill="#dc2626" />
          <circle cx={136} cy={76} r={3.5} fill="#dc2626" />
          <text x={98} y={96} textAnchor="middle" fontSize={9} fontWeight={700} fill="#475569">公务员</text>
        </svg>
        <div className="jg-step-cap">逻辑学⊥教资；公务员横跨打两点</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 3 步</span><span>找“一定为假”</span></div>
        <svg viewBox="0 0 180 120" className="jg-step-svg">
          <circle cx={54} cy={62} r={36} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.3} />
          <circle cx={54} cy={62} r={22} fill="#c7ddfd" stroke="#dc2626" strokeWidth={2} />
          <text x={54} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#1d4ed8">律证</text>
          <circle cx={136} cy={62} r={26} fill="#fee2e2" stroke="#dc2626" strokeWidth={2} />
          <text x={136} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#991b1b">逻辑学</text>
          <text x={99} y={66} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#dc2626">⊥</text>
        </svg>
        <div className="jg-step-cap">律证与逻辑学零交集 ⇒ 选 D</div>
      </div>
    </div>
  )
}

/** 三段论例 5：兴趣小组/艺术/体育好/小明（2 步） */
export function SyllogismEx5Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="例 5 边讲边画分步图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>先画所有，再交叠体育圈</span></div>
        <svg viewBox="0 0 220 120" className="jg-step-svg">
          <circle cx={78} cy={62} r={44} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
          <circle cx={56} cy={62} r={19} fill="#93c5fd" stroke="#1e40af" strokeWidth={1.5} />
          <circle cx={148} cy={62} r={38} fill="#d1fae5" fillOpacity={0.75} stroke="#10b981" strokeWidth={1.5} />
          <circle cx={116} cy={62} r={3.5} fill="#065f46" />
          <text x={56} y={65} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#0c2d6b">兴趣组</text>
          <text x={82} y={100} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8">艺术特长生</text>
          <text x={156} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#047857">体育好</text>
        </svg>
        <div className="jg-step-cap">兴趣组⊂艺术；体育好仅与艺术部分相交</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>小明落点不定，兴趣组可避开</span></div>
        <svg viewBox="0 0 220 120" className="jg-step-svg">
          <circle cx={78} cy={62} r={44} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.4} />
          <circle cx={56} cy={62} r={19} fill="#93c5fd" stroke="#dc2626" strokeWidth={2} />
          <circle cx={148} cy={62} r={38} fill="#d1fae5" fillOpacity={0.75} stroke="#10b981" strokeWidth={1.4} />
          <circle cx={164} cy={46} r={4} fill="#dc2626" />
          <text x={164} y={38} textAnchor="middle" fontSize={9} fontWeight={700} fill="#dc2626">小明?</text>
          <text x={56} y={65} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#0c2d6b">兴趣组</text>
          <text x={152} y={90} textAnchor="middle" fontSize={9} fontWeight={700} fill="#047857">可零交叠</text>
        </svg>
        <div className="jg-step-cap">兴趣组可完全不在体育圈内 ⇒ 选 D</div>
      </div>
    </div>
  )
}

/** 朴素逻辑例 1：列表打叉法（3 步迷你表） */
export function PlainTableEx1Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-3" role="group" aria-label="列表法分步推演">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>按①②③打 ×</span></div>
        <table className="jg-mini-tbl">
          <thead><tr><th></th><th>钢</th><th>小</th><th>二</th><th>古</th></tr></thead>
          <tbody>
            <tr><td>甲</td><td className="is-x">×</td><td></td><td></td><td></td></tr>
            <tr><td>乙</td><td></td><td></td><td></td><td></td></tr>
            <tr><td>丙</td><td className="is-x">×</td><td className="is-x">×</td><td></td><td></td></tr>
            <tr><td>丁</td><td></td><td></td><td></td><td className="is-x">×</td></tr>
          </tbody>
        </table>
        <div className="jg-step-cap">每人 2 项，每列 2 人</div>
      </div>

      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>满额自动填 ✔</span></div>
        <table className="jg-mini-tbl">
          <thead><tr><th></th><th>钢</th><th>小</th><th>二</th><th>古</th></tr></thead>
          <tbody>
            <tr><td>甲</td><td className="is-x">×</td><td></td><td></td><td></td></tr>
            <tr><td>乙</td><td className="is-ok">✔</td><td></td><td></td><td></td></tr>
            <tr><td>丙</td><td className="is-x">×</td><td className="is-x">×</td><td className="is-ok">✔</td><td className="is-ok">✔</td></tr>
            <tr><td>丁</td><td className="is-ok">✔</td><td></td><td></td><td className="is-x">×</td></tr>
          </tbody>
        </table>
        <div className="jg-step-cap">钢琴锁乙丁；丙锁二胡、古筝</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 3 步</span><span>用④锁小提琴</span></div>
        <table className="jg-mini-tbl">
          <thead><tr><th></th><th>钢</th><th>小</th><th>二</th><th>古</th></tr></thead>
          <tbody>
            <tr><td>甲</td><td className="is-x">×</td><td className="is-hit">✔</td><td></td><td></td></tr>
            <tr><td>乙</td><td className="is-ok">✔</td><td className="is-x">×</td><td colSpan={2} className="is-note">二选一</td></tr>
            <tr><td>丙</td><td className="is-x">×</td><td className="is-x">×</td><td className="is-ok">✔</td><td className="is-ok">✔</td></tr>
            <tr><td>丁</td><td className="is-ok">✔</td><td className="is-hit">✔</td><td></td><td className="is-x">×</td></tr>
          </tbody>
        </table>
        <div className="jg-step-cap">乙满 2 项⇒乙≠小提琴⇒甲丁✔（选 A）</div>
      </div>
    </div>
  )
}

/** 朴素逻辑例 2：连线法（3 步边讲边连） */
export function PlainConnectEx2Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-3" role="group" aria-label="连线法 3 步推演">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>标红虚线 + 已知实线</span></div>
        <svg viewBox="0 0 180 142" className="jg-step-svg">
          {/* 3 rows */}
          <g fill="#dbeafe" stroke="#2563eb" strokeWidth={1.1}>
            <rect x={8} y={8} width={44} height={22} rx={5} />
            <rect x={68} y={8} width={44} height={22} rx={5} />
            <rect x={128} y={8} width={44} height={22} rx={5} />
          </g>
          <g fontSize={10} fontWeight={700} textAnchor="middle" fill="#0c2d6b">
            <text x={30} y={22}>芳芳</text><text x={90} y={22}>楠楠</text><text x={150} y={22}>木木</text>
          </g>
          <g fill="#fef3c7" stroke="#d97706" strokeWidth={1.1}>
            <rect x={8} y={60} width={44} height={22} rx={5} />
            <rect x={68} y={60} width={44} height={22} rx={5} />
            <rect x={128} y={60} width={44} height={22} rx={5} />
          </g>
          <g fontSize={10} fontWeight={700} textAnchor="middle" fill="#7c4a03">
            <text x={30} y={74}>汕头</text><text x={90} y={74}>河源</text><text x={150} y={74}>成都</text>
          </g>
          <g fill="#d1fae5" stroke="#059669" strokeWidth={1.1}>
            <rect x={8} y={112} width={44} height={22} rx={5} />
            <rect x={68} y={112} width={44} height={22} rx={5} />
            <rect x={128} y={112} width={44} height={22} rx={5} />
          </g>
          <g fontSize={10} fontWeight={700} textAnchor="middle" fill="#065f46">
            <text x={30} y={126}>外语</text><text x={90} y={126}>管理</text><text x={150} y={126}>金融</text>
          </g>
          {/* Known solid: 汕头—外语 */}
          <line x1={30} y1={82} x2={30} y2={112} stroke="#2563eb" strokeWidth={2.2} />
          {/* Dashed exclusions */}
          <g stroke="#ef4444" strokeWidth={1.3} strokeDasharray="3 3">
            <line x1={90} y1={30} x2={150} y2={60} />
            <line x1={90} y1={30} x2={30} y2={60} />
            <line x1={150} y1={30} x2={30} y2={60} />
            <line x1={90} y1={82} x2={150} y2={112} />
          </g>
        </svg>
        <div className="jg-step-cap">外语=汕头⇒楠楠≠汕头、≠成都</div>
      </div>

      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>从虚线最多的楠楠破题</span></div>
        <svg viewBox="0 0 180 142" className="jg-step-svg">
          <g fill="#dbeafe" stroke="#2563eb" strokeWidth={1.1}>
            <rect x={8} y={8} width={44} height={22} rx={5} />
            <rect x={68} y={8} width={44} height={22} rx={5} stroke="#dc2626" strokeWidth={1.8} />
            <rect x={128} y={8} width={44} height={22} rx={5} />
          </g>
          <g fontSize={10} fontWeight={700} textAnchor="middle" fill="#0c2d6b">
            <text x={30} y={22}>芳芳</text><text x={90} y={22}>楠楠</text><text x={150} y={22}>木木</text>
          </g>
          <g fill="#fef3c7" stroke="#d97706" strokeWidth={1.1}>
            <rect x={8} y={60} width={44} height={22} rx={5} />
            <rect x={68} y={60} width={44} height={22} rx={5} stroke="#dc2626" strokeWidth={1.8} />
            <rect x={128} y={60} width={44} height={22} rx={5} />
          </g>
          <g fontSize={10} fontWeight={700} textAnchor="middle" fill="#7c4a03">
            <text x={30} y={74}>汕头</text><text x={90} y={74}>河源</text><text x={150} y={74}>成都</text>
          </g>
          <g fill="#d1fae5" stroke="#059669" strokeWidth={1.1}>
            <rect x={8} y={112} width={44} height={22} rx={5} />
            <rect x={68} y={112} width={44} height={22} rx={5} stroke="#dc2626" strokeWidth={1.8} />
            <rect x={128} y={112} width={44} height={22} rx={5} />
          </g>
          <g fontSize={10} fontWeight={700} textAnchor="middle" fill="#065f46">
            <text x={30} y={126}>外语</text><text x={90} y={126}>管理</text><text x={150} y={126}>金融</text>
          </g>
          <line x1={30} y1={82} x2={30} y2={112} stroke="#2563eb" strokeWidth={1.8} />
          <line x1={90} y1={30} x2={90} y2={60} stroke="#dc2626" strokeWidth={2.4} />
          <line x1={90} y1={82} x2={90} y2={112} stroke="#dc2626" strokeWidth={2.4} />
          <line x1={90} y1={82} x2={150} y2={112} stroke="#ef4444" strokeWidth={1.2} strokeDasharray="3 3" />
        </svg>
        <div className="jg-step-cap">楠楠=河源；河源≠金融/外语⇒管理</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 3 步</span><span>剩余一一连实线收口</span></div>
        <svg viewBox="0 0 180 142" className="jg-step-svg">
          <g fill="#dbeafe" stroke="#2563eb" strokeWidth={1.1}>
            <rect x={8} y={8} width={44} height={22} rx={5} stroke="#dc2626" strokeWidth={1.8} />
            <rect x={68} y={8} width={44} height={22} rx={5} />
            <rect x={128} y={8} width={44} height={22} rx={5} />
          </g>
          <g fontSize={10} fontWeight={700} textAnchor="middle" fill="#0c2d6b">
            <text x={30} y={22}>芳芳</text><text x={90} y={22}>楠楠</text><text x={150} y={22}>木木</text>
          </g>
          <g fill="#fef3c7" stroke="#d97706" strokeWidth={1.1}>
            <rect x={8} y={60} width={44} height={22} rx={5} />
            <rect x={68} y={60} width={44} height={22} rx={5} />
            <rect x={128} y={60} width={44} height={22} rx={5} />
          </g>
          <g fontSize={10} fontWeight={700} textAnchor="middle" fill="#7c4a03">
            <text x={30} y={74}>汕头</text><text x={90} y={74}>河源</text><text x={150} y={74}>成都</text>
          </g>
          <g fill="#d1fae5" stroke="#059669" strokeWidth={1.1}>
            <rect x={8} y={112} width={44} height={22} rx={5} stroke="#dc2626" strokeWidth={1.8} />
            <rect x={68} y={112} width={44} height={22} rx={5} />
            <rect x={128} y={112} width={44} height={22} rx={5} />
          </g>
          <g fontSize={10} fontWeight={700} textAnchor="middle" fill="#065f46">
            <text x={30} y={126}>外语</text><text x={90} y={126}>管理</text><text x={150} y={126}>金融</text>
          </g>
          <line x1={30} y1={30} x2={30} y2={60} stroke="#dc2626" strokeWidth={2.4} />
          <line x1={30} y1={82} x2={30} y2={112} stroke="#dc2626" strokeWidth={2.4} />
          <line x1={90} y1={30} x2={90} y2={60} stroke="#2563eb" strokeWidth={1.8} />
          <line x1={90} y1={82} x2={90} y2={112} stroke="#2563eb" strokeWidth={1.8} />
          <line x1={150} y1={30} x2={150} y2={60} stroke="#2563eb" strokeWidth={1.8} />
          <line x1={150} y1={82} x2={150} y2={112} stroke="#2563eb" strokeWidth={1.8} />
        </svg>
        <div className="jg-step-cap">木木≠汕头⇒成都金融；芳芳=外语(D)</div>
      </div>
    </div>
  )
}

/** 朴素逻辑例 3（方位）+ 例 4（排座数轴）分步小图 */
export function PlainDirAndLineSteps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-3" role="group" aria-label="方位与排座数轴分步图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">方位题</span><span>十字定西→北/南</span></div>
        <svg viewBox="0 0 180 124" className="jg-step-svg">
          <line x1={90} y1={26} x2={90} y2={100} stroke="#cbd5e1" strokeWidth={5} />
          <line x1={40} y1={63} x2={140} y2={63} stroke="#cbd5e1" strokeWidth={5} />
          <rect x={68} y={10} width={44} height={22} rx={5} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.3} />
          <text x={90} y={25} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d4ed8">北·书店</text>
          <rect x={10} y={52} width={44} height={22} rx={5} fill="#fef3c7" stroke="#d97706" strokeWidth={1.5} />
          <text x={32} y={67} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c4a03">西·饭店</text>
          <rect x={126} y={52} width={44} height={22} rx={5} fill="#d1fae5" stroke="#059669" strokeWidth={1.3} />
          <text x={148} y={67} textAnchor="middle" fontSize={10} fontWeight={700} fill="#065f46">东·旅馆</text>
          <rect x={64} y={94} width={52} height={22} rx={5} fill="#fee2e2" stroke="#dc2626" strokeWidth={1.8} />
          <text x={90} y={109} textAnchor="middle" fontSize={10} fontWeight={700} fill="#991b1b">南·火车站</text>
        </svg>
        <div className="jg-step-cap">饭店兼有东北与东南⇒饭店西，车站南(B)</div>
      </div>

      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">排座①</span><span>先填固定 + 试书香=3</span></div>
        <svg viewBox="0 0 180 124" className="jg-step-svg">
          {[1, 2, 3, 4, 5, 6, 7].map((n, i) => {
            const x = 6 + i * 24
            const label = n === 1 ? '智' : n === 3 ? '香?' : n === 5 ? '博' : n === 6 ? '墨✗' : n === 7 ? '思' : ''
            const fill = n === 1 || n === 5 ? '#dbeafe' : n === 6 ? '#fee2e2' : '#f8fafc'
            return (
              <g key={n}>
                <text x={x + 10} y={32} textAnchor="middle" fontSize={9.5} fill="#64748b">{n}</text>
                <rect x={x} y={38} width={21} height={28} rx={4} fill={fill} stroke={n === 6 ? '#dc2626' : '#94a3b8'} strokeWidth={1.2} />
                <text x={x + 10} y={56} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={n === 6 ? '#dc2626' : '#0f172a'}>{label}</text>
              </g>
            )
          })}
          <text x={90} y={92} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#dc2626">墨韵占 6 与博识(5)相邻 → 冲突！</text>
        </svg>
        <div className="jg-step-cap">假设书香=3 撞条件(2)，淘汰</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">排座②</span><span>锁书香=7 钉死文脉</span></div>
        <svg viewBox="0 0 180 124" className="jg-step-svg">
          {[1, 2, 3, 4, 5, 6, 7].map((n, i) => {
            const x = 6 + i * 24
            const label = n === 1 ? '智' : n === 5 ? '博' : n === 6 ? '文脉' : n === 7 ? '香' : '2~4'
            const fill = n === 6 ? '#dcfce7' : n === 1 || n === 5 || n === 7 ? '#dbeafe' : '#fef3c7'
            return (
              <g key={n}>
                <text x={x + 10} y={32} textAnchor="middle" fontSize={9.5} fill="#64748b">{n}</text>
                <rect x={x} y={38} width={21} height={28} rx={4} fill={fill} stroke={n === 6 ? '#dc2626' : '#94a3b8'} strokeWidth={n === 6 ? 1.8 : 1.2} />
                <text x={x + 10} y={56} textAnchor="middle" fontSize={n === 6 ? 8.5 : 9} fontWeight={700} fill={n === 6 ? '#15803d' : '#0f172a'}>{n >= 2 && n <= 4 ? (n === 3 ? '墨思' : '') : label}</text>
              </g>
            )
          })}
          <text x={90} y={92} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#15803d">2~4 放[墨思]+书海 ⇒ 文脉必在第 6 排</text>
        </svg>
        <div className="jg-step-cap">书海&lt;文脉 ⇒ 文脉钉死第 6 排(C)</div>
      </div>
    </div>
  )
}

/** 朴素逻辑例 6：数独 2 步消元小图 */
export function PlainSudokuEx6Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="数独分步消元图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>盯第 3 列排 ②</span></div>
        <table className="jg-mini-tbl">
          <tbody>
            <tr><td></td><td></td><td className="is-ok">之</td><td>①</td></tr>
            <tr><td>秀</td><td></td><td className="is-x">②≠之</td><td></td></tr>
            <tr><td>③</td><td>后</td><td></td><td>秀</td></tr>
            <tr><td></td><td></td><td>④</td><td></td></tr>
          </tbody>
        </table>
        <div className="jg-step-cap">第 3 列已有“之”⇒ 排除 B、C</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>盯第 3 行交点锁 ③</span></div>
        <table className="jg-mini-tbl">
          <tbody>
            <tr><td></td><td></td><td className="is-ok">之</td><td>①</td></tr>
            <tr><td>秀</td><td></td><td>②</td><td></td></tr>
            <tr><td className="is-hit">③=之</td><td>后</td><td className="is-ok">起</td><td>秀</td></tr>
            <tr><td></td><td></td><td>④</td><td></td></tr>
          </tbody>
        </table>
        <div className="jg-step-cap">(3,3)≠之只能填“起”⇒ ③必为“之”(D)</div>
      </div>
    </div>
  )
}

/** 一拖N 例 1：7 天排班数轴 3 步 */
export function OneToNEx1Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-3" role="group" aria-label="一拖N 排序分步图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>先填固定位</span></div>
        <svg viewBox="0 0 180 86" className="jg-step-svg">
          {['一', '二', '三', '四', '五', '六', '日'].map((d, i) => {
            const x = 6 + i * 24
            const v = i === 0 ? 'C' : i === 1 ? 'B' : i === 3 ? 'E' : ''
            return (
              <g key={d}>
                <text x={x + 10} y={20} textAnchor="middle" fontSize={9.5} fill="#64748b">{d}</text>
                <rect x={x} y={26} width={21} height={28} rx={4} fill={v ? '#dbeafe' : '#f8fafc'} stroke="#94a3b8" strokeWidth={1.2} />
                <text x={x + 10} y={44} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#1d4ed8">{v}</text>
              </g>
            )
          })}
          <text x={90} y={74} textAnchor="middle" fontSize={9.5} fill="#475569">空位剩：三、五、六、日</text>
        </svg>
        <div className="jg-step-cap">C=周一，B=周二，E=周四</div>
      </div>

      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>试 A=五, D=日（撞墙）</span></div>
        <svg viewBox="0 0 180 86" className="jg-step-svg">
          {['C', 'B', '空', 'E', 'A', '空', 'D'].map((v, i) => {
            const x = 6 + i * 24
            const bad = v === '空'
            return (
              <g key={i}>
                <rect x={x} y={22} width={21} height={28} rx={4} fill={bad ? '#fee2e2' : '#dbeafe'} stroke={bad ? '#dc2626' : '#94a3b8'} strokeWidth={1.2} />
                <text x={x + 10} y={40} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={bad ? '#dc2626' : '#1d4ed8'}>{v}</text>
              </g>
            )
          })}
          <text x={90} y={70} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#dc2626">三、六不相邻，F/G 放不下 ✗</text>
        </svg>
        <div className="jg-step-cap">排除 A=五、D=日</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 3 步</span><span>锁唯一解</span></div>
        <svg viewBox="0 0 180 86" className="jg-step-svg">
          {['C', 'B', 'A', 'E', 'D', 'F/G', 'G/F'].map((v, i) => {
            const x = 6 + i * 24
            const hit = i === 2
            return (
              <g key={i}>
                <rect x={x} y={22} width={21} height={28} rx={4} fill={hit ? '#dcfce7' : i >= 5 ? '#fef3c7' : '#dbeafe'} stroke={hit ? '#dc2626' : '#94a3b8'} strokeWidth={hit ? 1.8 : 1.2} />
                <text x={x + 10} y={40} textAnchor="middle" fontSize={i >= 5 ? 8 : 10} fontWeight={700} fill={hit ? '#15803d' : '#0f172a'}>{v}</text>
              </g>
            )
          })}
          <text x={90} y={70} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#15803d">A=周三，D=周五，F⇄G=六/日</text>
        </svg>
        <div className="jg-step-cap">A 必然在周三 ⇒ 选 A</div>
      </div>
    </div>
  )
}

/** 1.5 例 1：多句串联找矛盾（2 步箭头链） */
export function ComboChainEx1Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="串联找矛盾分步图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>三句首尾串联</span></div>
        <svg viewBox="0 0 220 68" className="jg-step-svg">
          <g fill="#dbeafe" stroke="#2563eb" strokeWidth={1.3}>
            <rect x={6} y={18} width={34} height={26} rx={6} />
            <rect x={62} y={18} width={34} height={26} rx={6} />
            <rect x={118} y={18} width={34} height={26} rx={6} />
            <rect x={174} y={18} width={40} height={26} rx={6} fill="#fee2e2" stroke="#dc2626" />
          </g>
          <g fontSize={11} fontWeight={700} textAnchor="middle">
            <text x={23} y={35} fill="#0c2d6b">甲</text>
            <text x={79} y={35} fill="#0c2d6b">乙</text>
            <text x={135} y={35} fill="#0c2d6b">丙</text>
            <text x={194} y={35} fill="#991b1b">非丁</text>
          </g>
          <g stroke="#0f766e" strokeWidth={1.8}>
            <line x1={40} y1={31} x2={60} y2={31} />
            <line x1={96} y1={31} x2={116} y2={31} />
            <line x1={152} y1={31} x2={172} y2={31} />
          </g>
          <g fill="#0f766e">
            <polygon points="62,31 56,27 56,35" />
            <polygon points="118,31 112,27 112,35" />
            <polygon points="174,31 168,27 168,35" />
          </g>
        </svg>
        <div className="jg-step-cap">①甲→乙、③乙→丙、②丙→非丁</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>盯头尾取矛盾</span></div>
        <svg viewBox="0 0 220 68" className="jg-step-svg">
          <rect x={12} y={10} width={88} height={24} rx={6} fill="#edf6f4" stroke="#0f766e" strokeWidth={1.3} />
          <text x={56} y={26} textAnchor="middle" fontSize={11} fontWeight={700} fill="#115e59">头尾：甲 → 非丁</text>
          <text x={110} y={26} textAnchor="middle" fontSize={11} fontWeight={800} fill="#dc2626">矛盾</text>
          <rect x={124} y={10} width={86} height={24} rx={6} fill="#dcfce7" stroke="#dc2626" strokeWidth={1.6} />
          <text x={167} y={26} textAnchor="middle" fontSize={11} fontWeight={800} fill="#15803d">甲 且 丁 (C)</text>
          <text x={110} y={54} textAnchor="middle" fontSize={10} fill="#475569">p→q 的矛盾 ＝ p 且 非q</text>
        </svg>
        <div className="jg-step-cap">“不可能为真”即选矛盾 ⇒ C</div>
      </div>
    </div>
  )
}

/** 1.6 例 1：逆否回推长链（2 步） */
export function ComboReverseEx1Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="确定信息逆否回推图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>翻译顺链</span></div>
        <svg viewBox="0 0 220 72" className="jg-step-svg">
          <rect x={4} y={10} width={44} height={24} rx={5} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.2} />
          <text x={26} y={26} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0c2d6b">哈尔滨</text>
          <rect x={58} y={10} width={52} height={24} rx={5} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.2} />
          <text x={84} y={26} textAnchor="middle" fontSize={9} fontWeight={700} fill="#0c2d6b">冰雪/索菲亚</text>
          <rect x={120} y={10} width={42} height={24} rx={5} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.2} />
          <text x={141} y={26} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0c2d6b">同游→约</text>
          <rect x={172} y={10} width={44} height={24} rx={5} fill="#fef3c7" stroke="#d97706" strokeWidth={1.4} />
          <text x={194} y={26} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#92400e">有时间</text>
          <text x={53} y={26} textAnchor="middle" fontSize={10} fill="#0f766e">→</text>
          <text x={115} y={26} textAnchor="middle" fontSize={10} fill="#0f766e">→</text>
          <text x={167} y={26} textAnchor="middle" fontSize={10} fill="#0f766e">→</text>
          <text x={110} y={56} textAnchor="middle" fontSize={9.5} fill="#475569">确定信息在链尾：小刘没时间</text>
        </svg>
        <div className="jg-step-cap">先按顺序摆好箭头，找确定事实</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>从链尾红笔逆否打穿</span></div>
        <svg viewBox="0 0 220 72" className="jg-step-svg">
          <rect x={4} y={10} width={46} height={24} rx={5} fill="#dcfce7" stroke="#dc2626" strokeWidth={1.7} />
          <text x={27} y={26} textAnchor="middle" fontSize={9} fontWeight={800} fill="#15803d">非哈尔滨</text>
          <rect x={60} y={10} width={52} height={24} rx={5} fill="#fee2e2" stroke="#dc2626" strokeWidth={1.2} />
          <text x={86} y={26} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#991b1b">非冰且非索</text>
          <rect x={122} y={10} width={40} height={24} rx={5} fill="#fee2e2" stroke="#dc2626" strokeWidth={1.2} />
          <text x={142} y={26} textAnchor="middle" fontSize={9} fontWeight={700} fill="#991b1b">非约非游</text>
          <rect x={172} y={10} width={44} height={24} rx={5} fill="#fee2e2" stroke="#dc2626" strokeWidth={1.5} />
          <text x={194} y={26} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#dc2626">没时间</text>
          <text x={55} y={26} textAnchor="middle" fontSize={10} fontWeight={800} fill="#dc2626">←</text>
          <text x={117} y={26} textAnchor="middle" fontSize={10} fontWeight={800} fill="#dc2626">←</text>
          <text x={167} y={26} textAnchor="middle" fontSize={10} fontWeight={800} fill="#dc2626">←</text>
          <text x={110} y={56} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#15803d">一路否后否前 ⇒ 没去哈尔滨(C)</text>
        </svg>
        <div className="jg-step-cap">否后必否前，一竿子打到底</div>
      </div>
    </div>
  )
}

/** 1.6 二难推理：双分支合流小图 */
export function ComboDilemmaSteps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="二难推理合流图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>两支分头翻译</span></div>
        <svg viewBox="0 0 220 76" className="jg-step-svg">
          <rect x={6} y={8} width={54} height={22} rx={5} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.2} />
          <text x={33} y={23} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0c2d6b">喜欢数学</text>
          <line x1={60} y1={19} x2={148} y2={19} stroke="#2563eb" strokeWidth={1.5} />
          <rect x={150} y={8} width={60} height={22} rx={5} fill="#dcfce7" stroke="#15803d" strokeWidth={1.4} />
          <text x={180} y={23} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#15803d">报考研究生</text>

          <rect x={6} y={44} width={54} height={22} rx={5} fill="#fef3c7" stroke="#d97706" strokeWidth={1.2} />
          <text x={33} y={59} textAnchor="middle" fontSize={9} fontWeight={700} fill="#92400e">不喜欢数学</text>
          <line x1={60} y1={55} x2={82} y2={55} stroke="#d97706" strokeWidth={1.5} />
          <rect x={84} y={44} width={48} height={22} rx={5} fill="#fef3c7" stroke="#d97706" strokeWidth={1.2} />
          <text x={108} y={59} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#92400e">程序员</text>
          <line x1={132} y1={55} x2={148} y2={55} stroke="#d97706" strokeWidth={1.5} />
          <rect x={150} y={44} width={60} height={22} rx={5} fill="#dcfce7" stroke="#15803d" strokeWidth={1.4} />
          <text x={180} y={59} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#15803d">报考研究生</text>
        </svg>
        <div className="jg-step-cap">③ 逆否得 程序员→报研，与②串联</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>两头都通 ⇒ 结论恒真</span></div>
        <svg viewBox="0 0 220 76" className="jg-step-svg">
          <rect x={10} y={10} width={46} height={20} rx={5} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.2} />
          <text x={33} y={24} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0c2d6b">喜欢</text>
          <rect x={10} y={46} width={46} height={20} rx={5} fill="#fef3c7" stroke="#d97706" strokeWidth={1.2} />
          <text x={33} y={60} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#92400e">不喜欢</text>
          <path d="M56,20 L114,38 M56,56 L114,38" stroke="#dc2626" strokeWidth={1.8} fill="none" />
          <rect x={116} y={22} width={92} height={32} rx={7} fill="#dcfce7" stroke="#dc2626" strokeWidth={1.8} />
          <text x={162} y={42} textAnchor="middle" fontSize={11} fontWeight={800} fill="#15803d">报研恒真 (A)</text>
        </svg>
        <div className="jg-step-cap">A→B 且 非A→B ⇒ B 必真</div>
      </div>
    </div>
  )
}

/** 1.7 例 5：冠军模型计数柱状图 */
export function TruthChampionSteps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="冠军模型次数统计图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>转成候选名单</span></div>
        <svg viewBox="0 0 220 78" className="jg-step-svg">
          <text x={10} y={20} fontSize={10} fontWeight={700} fill="#1d4ed8">张明：甲、乙</text>
          <text x={10} y={42} fontSize={10} fontWeight={700} fill="#0f766e">王刚：丙、丁</text>
          <text x={10} y={64} fontSize={10} fontWeight={700} fill="#92400e">李伟(排丙戊己)：甲、乙、丁</text>
        </svg>
        <div className="jg-step-cap">把否定句先转成正向候选人</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>数出现次数（1真选1次）</span></div>
        <svg viewBox="0 0 220 78" className="jg-step-svg">
          {[
            { name: '甲', cnt: 2 },
            { name: '乙', cnt: 2 },
            { name: '丙', cnt: 1, hit: true },
            { name: '丁', cnt: 2 },
            { name: '戊', cnt: 0 },
            { name: '己', cnt: 0 },
          ].map((item, i) => {
            const x = 14 + i * 33
            const h = item.cnt * 18
            return (
              <g key={item.name}>
                <rect x={x} y={50 - h} width={22} height={Math.max(h, 3)} rx={3} fill={item.hit ? '#dc2626' : '#93c5fd'} />
                <text x={x + 11} y={45 - h} textAnchor="middle" fontSize={9.5} fontWeight={800} fill={item.hit ? '#dc2626' : '#334155'}>{item.cnt}</text>
                <text x={x + 11} y={66} textAnchor="middle" fontSize={10} fontWeight={700} fill={item.hit ? '#dc2626' : '#0f172a'}>{item.name}</text>
              </g>
            )
          })}
        </svg>
        <div className="jg-step-cap">仅丙出现 1 次 ⇒ 选 C</div>
      </div>
    </div>
  )
}

/** 1.9 例 7：3+2 相同归大消元图 */
export function Plain3Plus2Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="3+2 相同归大消元图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>两维分别“相同归大”</span></div>
        <svg viewBox="0 0 220 82" className="jg-step-svg">
          <rect x={8} y={8} width={96} height={28} rx={6} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.2} />
          <text x={56} y={26} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#1d4ed8">3小(&lt;20)：赵、孙</text>
          <rect x={112} y={8} width={100} height={28} rx={6} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={1.2} />
          <text x={162} y={26} textAnchor="middle" fontSize={9.5} fill="#475569">2大(≥20)：？</text>

          <rect x={8} y={44} width={96} height={28} rx={6} fill="#fef3c7" stroke="#d97706" strokeWidth={1.2} />
          <text x={56} y={62} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#92400e">3文学：钱、周</text>
          <rect x={112} y={44} width={100} height={28} rx={6} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={1.2} />
          <text x={162} y={62} textAnchor="middle" fontSize={9.5} fill="#475569">2哲学：？</text>
        </svg>
        <div className="jg-step-cap">目标要“2大且2哲学”，先划掉进大组的</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>划掉 4 人秒锁小李</span></div>
        <svg viewBox="0 0 220 82" className="jg-step-svg">
          {['赵', '钱', '孙', '李', '周'].map((p, i) => {
            const x = 10 + i * 41
            const hit = p === '李'
            return (
              <g key={p}>
                <rect x={x} y={22} width={34} height={34} rx={7} fill={hit ? '#dcfce7' : '#fee2e2'} stroke={hit ? '#dc2626' : '#fca5a5'} strokeWidth={hit ? 2 : 1.2} />
                <text x={x + 17} y={44} textAnchor="middle" fontSize={12} fontWeight={800} fill={hit ? '#15803d' : '#991b1b'}>{p}</text>
                {!hit && <line x1={x + 5} y1={27} x2={x + 29} y2={51} stroke="#dc2626" strokeWidth={1.8} />}
              </g>
            )
          })}
          <text x={110} y={73} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#15803d">5 人划掉赵孙钱周 ⇒ 只剩小李(D)</text>
        </svg>
        <div className="jg-step-cap">10 秒直接锁定小李</div>
      </div>
    </div>
  )
}

/** 1.9 例 9：最多最少 / 多多少少 / 数量差值 三合一小图 */
export function PlainThreeTricksSteps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-3" role="group" aria-label="三大数量套路示意小图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">最多最少</span><span>先剔除包含关系</span></div>
        <svg viewBox="0 0 180 92" className="jg-step-svg">
          <circle cx={46} cy={46} r={30} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.4} />
          <circle cx={46} cy={40} r={14} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={1.2} />
          <text x={46} y={44} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#0c2d6b">吉林1</text>
          <text x={46} y={68} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#1d4ed8">北方3</text>
          <circle cx={102} cy={46} r={22} fill="#fef3c7" stroke="#d97706" strokeWidth={1.4} />
          <text x={102} y={50} textAnchor="middle" fontSize={9} fontWeight={700} fill="#92400e">湖南2</text>
          <text x={152} y={40} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0f766e">地=5</text>
          <text x={152} y={58} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0f766e">业=6</text>
        </svg>
        <div className="jg-step-cap">最少 max(5,6)=6；最多 5+6=11</div>
      </div>

      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">多多少少</span><span>四宫格消元</span></div>
        <table className="jg-mini-tbl">
          <thead><tr><th></th><th>党员(多)</th><th>群众(少)</th></tr></thead>
          <tbody>
            <tr><td>女(多)</td><td className="is-hit">a 双多</td><td>b</td></tr>
            <tr><td>男(少)</td><td>c</td><td className="is-x">d 双少</td></tr>
          </tbody>
        </table>
        <div className="jg-step-cap">a+b&gt;c+d 且 a+c&gt;b+d ⇒ a&gt;d</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">数量差值</span><span>总线段作差</span></div>
        <svg viewBox="0 0 180 92" className="jg-step-svg">
          <rect x={8} y={24} width={48} height={32} rx={5} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.3} />
          <text x={32} y={44} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#1d4ed8">鲁+苏=5</text>
          <rect x={60} y={24} width={54} height={32} rx={5} fill="#dcfce7" stroke="#dc2626" strokeWidth={1.8} />
          <text x={87} y={44} textAnchor="middle" fontSize={10} fontWeight={800} fill="#15803d">皖=6</text>
          <rect x={118} y={24} width={54} height={32} rx={5} fill="#fef3c7" stroke="#d97706" strokeWidth={1.3} />
          <text x={145} y={44} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#92400e">浙+闽=7</text>
          <text x={90} y={76} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#334155">总 18 − 5 − 7 ＝ 6 人</text>
        </svg>
        <div className="jg-step-cap">不重叠分组一减即出答案</div>
      </div>
    </div>
  )
}

/** 1.11 例 2：1-4 名排名数轴（2 步） */
export function PlainRankEx2Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="1-4 名排名数轴分步图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>定甲=2（甲=1 撞冲突）</span></div>
        <svg viewBox="0 0 220 72" className="jg-step-svg">
          {[1, 2, 3, 4].map((n, i) => {
            const x = 14 + i * 50
            const label = n === 1 ? '甲✗' : n === 2 ? '甲✔' : n === 3 ? '甲友' : ''
            return (
              <g key={n}>
                <text x={x + 20} y={16} textAnchor="middle" fontSize={9.5} fill="#64748b">第{n}名</text>
                <rect x={x} y={22} width={40} height={28} rx={5} fill={n === 1 ? '#fee2e2' : n === 2 ? '#dbeafe' : '#f8fafc'} stroke={n === 1 ? '#dc2626' : '#94a3b8'} strokeWidth={1.3} />
                <text x={x + 20} y={40} textAnchor="middle" fontSize={10} fontWeight={700} fill={n === 1 ? '#dc2626' : '#1d4ed8'}>{label}</text>
              </g>
            )
          })}
          <text x={110} y={66} textAnchor="middle" fontSize={9.5} fill="#dc2626">甲=1 ⇒ 丁与第1(甲)是好友，违背“丁非甲友”</text>
        </svg>
        <div className="jg-step-cap">甲高于第 3 且≠1 ⇒ 甲必第 2</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>丁≠3 锁全员排名</span></div>
        <svg viewBox="0 0 220 72" className="jg-step-svg">
          {[
            { n: 1, v: '乙', hit: true },
            { n: 2, v: '甲', hit: false },
            { n: 3, v: '丙', hit: false },
            { n: 4, v: '丁', hit: false },
          ].map((it, i) => {
            const x = 14 + i * 50
            return (
              <g key={it.n}>
                <text x={x + 20} y={16} textAnchor="middle" fontSize={9.5} fill="#64748b">第{it.n}名</text>
                <rect x={x} y={22} width={40} height={28} rx={5} fill={it.hit ? '#dcfce7' : '#dbeafe'} stroke={it.hit ? '#dc2626' : '#2563eb'} strokeWidth={it.hit ? 1.8 : 1.2} />
                <text x={x + 20} y={40} textAnchor="middle" fontSize={11} fontWeight={800} fill={it.hit ? '#15803d' : '#0c2d6b'}>{it.v}</text>
              </g>
            )
          })}
          <text x={110} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#15803d">乙正是第 1 名 ⇒ D 明显错误</text>
        </svg>
        <div className="jg-step-cap">丁=4，乙&gt;丙 ⇒ 乙1 甲2 丙3 丁4</div>
      </div>
    </div>
  )
}

/** 2.2 例 2：因果倒置图示 */
export function CausalReverseEx2Steps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="因果倒置拆解图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">题干论证</span><span>刷社媒 → 焦虑</span></div>
        <svg viewBox="0 0 220 58" className="jg-step-svg">
          <rect x={10} y={14} width={78} height={28} rx={6} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.3} />
          <text x={49} y={32} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d4ed8">刷社交媒体(因)</text>
          <line x1={88} y1={28} x2={132} y2={28} stroke="#2563eb" strokeWidth={2} />
          <polygon points="134,28 126,23 126,33" fill="#2563eb" />
          <rect x={136} y={14} width={74} height={28} rx={6} fill="#fef3c7" stroke="#d97706" strokeWidth={1.3} />
          <text x={173} y={32} textAnchor="middle" fontSize={10} fontWeight={700} fill="#92400e">青少年焦虑(果)</text>
        </svg>
        <div className="jg-step-cap">题干把相关性猜成 A → B</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">A 项削弱</span><span>因果倒置（最强）</span></div>
        <svg viewBox="0 0 220 58" className="jg-step-svg">
          <rect x={10} y={14} width={78} height={28} rx={6} fill="#fee2e2" stroke="#dc2626" strokeWidth={1.6} />
          <text x={49} y={32} textAnchor="middle" fontSize={10} fontWeight={800} fill="#991b1b">感到焦虑(真因)</text>
          <line x1={88} y1={28} x2={132} y2={28} stroke="#dc2626" strokeWidth={2.2} />
          <polygon points="134,28 126,23 126,33" fill="#dc2626" />
          <rect x={136} y={14} width={74} height={28} rx={6} fill="#dcfce7" stroke="#15803d" strokeWidth={1.5} />
          <text x={173} y={32} textAnchor="middle" fontSize={10} fontWeight={800} fill="#15803d">去刷社媒(真果)</text>
        </svg>
        <div className="jg-step-cap">直接反转箭头方向 ⇒ 选 A</div>
      </div>
    </div>
  )
}

/** 10.4 类型一例 1：安乐死 4 人谬误对照板书图 */
export function EvalFallacyAnlesiSteps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="安乐死四人谬误对照板书图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>逐人画箭线定谬误</span></div>
        <table className="jg-mini-tbl">
          <thead><tr><th>发言人</th><th>推理骨架</th><th>所犯谬误</th></tr></thead>
          <tbody>
            <tr><td><b>甲</b></td><td>有些国家 → 我国</td><td className="is-hit">不当类比</td></tr>
            <tr><td><b>乙</b></td><td>该不该立法 → 医院难办</td><td className="is-note">转移话题</td></tr>
            <tr><td><b>丙</b></td><td>动物可行 → 对人可行</td><td className="is-hit">不当类比</td></tr>
            <tr><td><b>丁</b></td><td>有需求有人做 → 应改法</td><td className="is-x">强加因果</td></tr>
          </tbody>
        </table>
        <div className="jg-step-cap">先别管立场，每人只抠“论据 → 结论”</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>同类配对锁甲与丙</span></div>
        <svg viewBox="0 0 220 82" className="jg-step-svg">
          <rect x={8} y={10} width={88} height={24} rx={5} fill="#dcfce7" stroke="#dc2626" strokeWidth={1.6} />
          <text x={52} y={26} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#15803d">甲：他国 → 我国</text>
          <rect x={8} y={46} width={88} height={24} rx={5} fill="#dcfce7" stroke="#dc2626" strokeWidth={1.6} />
          <text x={52} y={62} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#15803d">丙：动物 → 人类</text>
          <path d="M96,22 L126,40 M96,58 L126,40" stroke="#dc2626" strokeWidth={1.8} fill="none" />
          <rect x={128} y={24} width={84} height={32} rx={6} fill="#fee2e2" stroke="#dc2626" strokeWidth={1.7} />
          <text x={170} y={44} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#991b1b">均属不当类比</text>
        </svg>
        <div className="jg-step-cap">本质不同硬类比 ⇒ 甲和丙最相似(A)</div>
      </div>
    </div>
  )
}

/** 10.4 类型二：两面验证分叉与 AI 主播双变量拆解图 */
export function EvalTwoSidesSteps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="两面验证分叉与双变量对照图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">核心心法</span><span>正反两面一撑一拆</span></div>
        <svg viewBox="0 0 220 84" className="jg-step-svg">
          <rect x={6} y={28} width={66} height={28} rx={6} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.4} />
          <text x={39} y={46} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#1d4ed8">是否 / 能否?</text>
          <path d="M72,38 L108,20" stroke="#15803d" strokeWidth={1.8} fill="none" />
          <path d="M72,46 L108,64" stroke="#dc2626" strokeWidth={1.8} fill="none" />
          <rect x={110} y={8} width={102} height={24} rx={5} fill="#dcfce7" stroke="#15803d" strokeWidth={1.3} />
          <text x={161} y={24} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#15803d">答“是” ⇒ 加强 ↑</text>
          <rect x={110} y={52} width={102} height={24} rx={5} fill="#fee2e2" stroke="#dc2626" strokeWidth={1.3} />
          <text x={161} y={68} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#991b1b">答“否” ⇒ 削弱 ↓</text>
        </svg>
        <div className="jg-step-cap">两面各起支持/削弱 ⇒ 关键项；无关直接跳</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">AI 主播例</span><span>拆双变量排无关 C</span></div>
        <table className="jg-mini-tbl">
          <thead><tr><th>对比组</th><th>变量① 主播</th><th>变量② 节目</th><th>收视</th></tr></thead>
          <tbody>
            <tr><td>甲组</td><td className="is-ok">AI 主播</td><td className="is-note">新闻节目</td><td><b>5%</b></td></tr>
            <tr><td>乙组</td><td>真人主播</td><td className="is-note">美食节目</td><td>1%</td></tr>
          </tbody>
        </table>
        <div className="jg-step-cap">A/B/D 均控他因或纵向对比；C 重合观众数无关(选 C)</div>
      </div>
    </div>
  )
}

/** 10.4 类型三例 3：“佛系”反驳理由 vs 反驳结论精准定位图 */
export function EvalProcessFoxiSteps(): ReactElement {
  return (
    <div className="jg-step-grid jg-step-grid-2" role="group" aria-label="反驳理由与反驳结论精准定位图">
      <div className="jg-step-card">
        <div className="jg-step-head"><span className="jg-step-no">第 1 步</span><span>拆丙的“理由 → 结论”</span></div>
        <svg viewBox="0 0 220 76" className="jg-step-svg">
          <rect x={6} y={14} width={96} height={34} rx={6} fill="#fef3c7" stroke="#d97706" strokeWidth={1.5} />
          <text x={54} y={29} textAnchor="middle" fontSize={9} fontWeight={700} fill="#92400e">论据（理由）</text>
          <text x={54} y={42} textAnchor="middle" fontSize={8.5} fill="#78350f">无法改变环境</text>
          <line x1={102} y1={31} x2={122} y2={31} stroke="#0f766e" strokeWidth={1.8} />
          <polygon points="124,31 117,27 117,35" fill="#0f766e" />
          <rect x={126} y={14} width={88} height={34} rx={6} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.4} />
          <text x={170} y={29} textAnchor="middle" fontSize={9} fontWeight={700} fill="#1d4ed8">结论（观点）</text>
          <text x={170} y={42} textAnchor="middle" fontSize={8.5} fill="#1e3a8a">佛系＝主动适应</text>
          <text x={110} y={66} textAnchor="middle" fontSize={9} fill="#475569">看清“因为”后面是理由，前面是结论</text>
        </svg>
        <div className="jg-step-cap">丙先亮结论，后用“因为”补理由</div>
      </div>

      <div className="jg-step-card is-ans">
        <div className="jg-step-head"><span className="jg-step-no">第 2 步</span><span>丁的炮火打在哪里？</span></div>
        <svg viewBox="0 0 220 76" className="jg-step-svg">
          <rect x={6} y={8} width={96} height={28} rx={5} fill="#fee2e2" stroke="#dc2626" strokeWidth={1.8} />
          <text x={54} y={26} textAnchor="middle" fontSize={9} fontWeight={800} fill="#991b1b">丙理由：环境不可变</text>
          <rect x={126} y={8} width={88} height={28} rx={5} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={1.2} />
          <text x={170} y={26} textAnchor="middle" fontSize={9} fill="#64748b">丙结论：主动适应</text>
          <rect x={10} y={48} width={114} height={22} rx={5} fill="#dcfce7" stroke="#15803d" strokeWidth={1.5} />
          <text x={67} y={63} textAnchor="middle" fontSize={9} fontWeight={800} fill="#15803d">丁：环境可变，靠不佛系</text>
          <line x1={54} y1={48} x2={54} y2={38} stroke="#dc2626" strokeWidth={2} />
          <polygon points="54,36 50,42 58,42" fill="#dc2626" />
          <text x={170} y={62} textAnchor="middle" fontSize={9} fontWeight={700} fill="#dc2626">精准打理由(A)</text>
        </svg>
        <div className="jg-step-cap">直接反驳丙的论据/理由 ⇒ 选 A，排 B</div>
      </div>
    </div>
  )
}
