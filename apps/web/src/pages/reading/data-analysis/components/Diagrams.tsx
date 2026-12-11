import type { ReactElement } from 'react'

export interface AllocationStep {
  a: string
  x: string
  aNote?: string
  xNote?: string
}

export interface AllocationDiagramProps {
  /** 标题/现期标签，如 "现期 B = 864" */
  b: string
  /** 增长率，如 "+12.8%" 或 "−7.2%" */
  r: string
  /** 是否负增长 */
  negative?: boolean
  /** 第一步分配（抓大头） */
  step1: AllocationStep
  /** 剩余量 B₂（若第一步直接出答案可省略） */
  rem?: string
  /** 剩余量计算说明，如 "864 − (700 + 90)" */
  remNote?: string
  /** 第二步分配（若写 "略" 则用 skippedNote） */
  step2?: AllocationStep
  /** 第一步出答案、第二步略时的提示 */
  skippedNote?: string
  /** 底部汇总：基期 A */
  resultA: string
  /** 底部汇总：增量 X */
  resultX: string
  /** 额外验证行（可选） */
  verify?: string
  /** 图注（用于理论区 figure） */
  caption?: string
  /** 例题解析内联紧凑模式 */
  compact?: boolean
}

/**
 * 假设分配法阶梯演算树（SVG 矢量板书）
 * 统一用于理论讲解与每一道假设分配例题解析，彻底消灭枯燥的纯字母推演。
 */
export function AllocationDiagram({
  b,
  r,
  negative = false,
  step1,
  rem,
  remNote,
  step2,
  skippedNote,
  resultA,
  resultX,
  verify,
  caption,
  compact = false,
}: AllocationDiagramProps): ReactElement {
  const hasStep2 = Boolean(step2)
  const hasSkip = !hasStep2 && Boolean(skippedNote)
  const hasRem = Boolean(rem)

  const topColor = negative ? '#c0392b' : '#b45309'
  const topBg = negative ? '#fff1f2' : '#fffbeb'
  const topBorder = negative ? '#fb7185' : '#f59e0b'
  const xColor = negative ? '#dc2626' : '#c2410c'
  const xBg = negative ? '#fef2f2' : '#fff7ed'
  const xBorder = negative ? '#f87171' : '#fb923c'

  let height = 165
  if (hasRem) height += 48
  if (hasStep2) height += 82
  else if (hasSkip) height += 44
  if (verify) height += 20

  const yRem = 128
  const yStep2 = hasRem ? 186 : 132
  const ySkip = hasRem ? 180 : 126
  const ySum = hasStep2
    ? yStep2 + 78
    : hasSkip
      ? ySkip + 44
      : hasRem
        ? yRem + 46
        : 126

  const svg = (
    <svg
      viewBox={`0 0 460 ${height}`}
      role="img"
      aria-label={`假设分配演算图：${b}，增长率 ${r}，得 ${resultA}，${resultX}`}
    >
      {/* 顶部现期 B 与 R 胶囊 */}
      <rect x={68} y={6} width={324} height={32} rx={16} fill={topBg} stroke={topBorder} strokeWidth={1.4} />
      <text x={230} y={27} fontSize={13.5} fontWeight="700" fill={topColor} textAnchor="middle">
        {b}　｜　R = {r}
      </text>

      {/* 第一步分叉线 */}
      <line x1={200} y1={38} x2={122} y2={62} stroke="#3b82f6" strokeWidth={1.6} />
      <line x1={260} y1={38} x2={338} y2={62} stroke={xBorder} strokeWidth={1.6} />

      {/* 第一步 A₁ */}
      <rect x={36} y={62} width={172} height={34} rx={8} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.3} />
      <text x={122} y={84} fontSize={13} fontWeight="700" fill="#1d4ed8" textAnchor="middle">
        A₁ = {step1.a}
      </text>
      {step1.aNote && (
        <text x={122} y={110} fontSize={11} fill="#64748b" textAnchor="middle">
          {step1.aNote}
        </text>
      )}

      {/* 第一步 X₁ */}
      <rect x={252} y={62} width={172} height={34} rx={8} fill={xBg} stroke={xBorder} strokeWidth={1.3} />
      <text x={338} y={84} fontSize={13} fontWeight="700" fill={xColor} textAnchor="middle">
        X₁ = {step1.x}
      </text>
      {step1.xNote && (
        <text x={338} y={110} fontSize={11} fill="#64748b" textAnchor="middle">
          {step1.xNote}
        </text>
      )}

      {/* 剩余量 B₂ */}
      {hasRem && (
        <>
          <line x1={122} y1={114} x2={214} y2={yRem} stroke="#94a3b8" strokeWidth={1.2} strokeDasharray="3 2" />
          <line x1={338} y1={114} x2={246} y2={yRem} stroke="#94a3b8" strokeWidth={1.2} strokeDasharray="3 2" />
          <rect x={76} y={yRem} width={308} height={28} rx={14} fill="#f5f3ff" stroke="#8b5cf6" strokeWidth={1.3} />
          <text x={230} y={yRem + 19} fontSize={12.5} fontWeight="700" fill="#6d28d9" textAnchor="middle">
            剩余 B₂ = {rem}
            {remNote ? `（${remNote}）` : ''}
          </text>
        </>
      )}

      {/* 第二步分配 */}
      {hasStep2 && step2 && (
        <>
          <line x1={205} y1={yRem + 28} x2={122} y2={yStep2} stroke="#3b82f6" strokeWidth={1.5} />
          <line x1={255} y1={yRem + 28} x2={338} y2={yStep2} stroke={xBorder} strokeWidth={1.5} />
          <rect x={36} y={yStep2} width={172} height={32} rx={8} fill="#eff6ff" stroke="#60a5fa" strokeWidth={1.2} />
          <text x={122} y={yStep2 + 21} fontSize={12.5} fontWeight="700" fill="#1d4ed8" textAnchor="middle">
            A₂ = {step2.a}
          </text>
          {step2.aNote && (
            <text x={122} y={yStep2 + 46} fontSize={11} fill="#64748b" textAnchor="middle">
              {step2.aNote}
            </text>
          )}

          <rect x={252} y={yStep2} width={172} height={32} rx={8} fill={xBg} stroke={xBorder} strokeWidth={1.2} />
          <text x={338} y={yStep2 + 21} fontSize={12.5} fontWeight="700" fill={xColor} textAnchor="middle">
            X₂ = {step2.x}
          </text>
          {step2.xNote && (
            <text x={338} y={yStep2 + 46} fontSize={11} fill="#64748b" textAnchor="middle">
              {step2.xNote}
            </text>
          )}
        </>
      )}

      {/* 第一步秒杀（第二步略） */}
      {hasSkip && (
        <>
          <line x1={230} y1={yRem + 28} x2={230} y2={ySkip} stroke="#8b5cf6" strokeWidth={1.4} strokeDasharray="3 2" />
          <rect x={96} y={ySkip} width={268} height={26} rx={13} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
          <text x={230} y={ySkip + 17} fontSize={11.5} fontWeight="600" fill="#475569" textAnchor="middle">
            第二步略：{skippedNote}
          </text>
        </>
      )}

      {/* 底部汇总 */}
      <rect x={24} y={ySum - 10} width={412} height={34} rx={9} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.3} />
      <text x={230} y={ySum + 12} fontSize={13.5} fontWeight="700" fill="#047857" textAnchor="middle">
        基期 A = {resultA}　　｜　　增量 X = {resultX}
      </text>

      {verify && (
        <text x={230} y={ySum + 38} fontSize={11.5} fill="#64748b" textAnchor="middle">
          {verify}
        </text>
      )}
    </svg>
  )

  if (compact) {
    return <div className="ex-diag">{svg}</div>
  }

  return (
    <figure className="fig">
      {svg}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export interface Ratio415DiagramProps {
  /** 现期或已知量描述，如 "现期 B = 628" */
  known: string
  /** 增长率与百化分，如 "R = 14.3% ≈ 1/7" */
  rFrac: string
  /** 基期份数，如 "7 份" */
  aParts: string
  /** 增量份数，如 "+1 份" 或 "−1 份" */
  xParts: string
  /** 现期份数，如 "8 份" */
  bParts: string
  /** 1 份计算过程，如 "1 份 = 628 ÷ 8 = 78.5" */
  unitCalc: string
  /** 最终结果，如 "A ≈ 550，X ≈ 78.5" */
  result: string
  /** 误差修正说明（可选） */
  correction?: string
  /** 是否负增长 */
  negative?: boolean
  caption?: string
  compact?: boolean
}

/**
 * 415 份数法三栏份数对照图（SVG）
 */
export function Ratio415Diagram({
  known,
  rFrac,
  aParts,
  xParts,
  bParts,
  unitCalc,
  result,
  correction,
  negative = false,
  caption,
  compact = false,
}: Ratio415DiagramProps): ReactElement {
  const height = correction ? 168 : 144
  const xColor = negative ? '#dc2626' : '#c2410c'
  const xBg = negative ? '#fef2f2' : '#fff7ed'
  const xBorder = negative ? '#f87171' : '#fb923c'

  const svg = (
    <svg viewBox={`0 0 460 ${height}`} role="img" aria-label={`415份数法：${known}，${rFrac}，${result}`}>
      <rect x={44} y={6} width={372} height={28} rx={14} fill="#eef2ff" stroke="#6366f1" strokeWidth={1.3} />
      <text x={230} y={25} fontSize={13} fontWeight="700" fill="#4338ca" textAnchor="middle">
        {known}　｜　{rFrac}
      </text>

      {/* 三栏份数盒：A : X : B */}
      <rect x={24} y={46} width={118} height={42} rx={8} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.2} />
      <text x={83} y={63} fontSize={11.5} fill="#475569" textAnchor="middle">基期 A</text>
      <text x={83} y={81} fontSize={14} fontWeight="700" fill="#1d4ed8" textAnchor="middle">{aParts}</text>

      <text x={156} y={73} fontSize={16} fontWeight="700" fill="#64748b" textAnchor="middle">{negative ? '−' : '+'}</text>

      <rect x={170} y={46} width={118} height={42} rx={8} fill={xBg} stroke={xBorder} strokeWidth={1.2} />
      <text x={229} y={63} fontSize={11.5} fill="#475569" textAnchor="middle">增量 X</text>
      <text x={229} y={81} fontSize={14} fontWeight="700" fill={xColor} textAnchor="middle">{xParts}</text>

      <text x={302} y={73} fontSize={16} fontWeight="700" fill="#64748b" textAnchor="middle">=</text>

      <rect x={316} y={46} width={120} height={42} rx={8} fill="#fffbeb" stroke="#f59e0b" strokeWidth={1.2} />
      <text x={376} y={63} fontSize={11.5} fill="#475569" textAnchor="middle">现期 B</text>
      <text x={376} y={81} fontSize={14} fontWeight="700" fill="#b45309" textAnchor="middle">{bParts}</text>

      {/* 一份量与结论 */}
      <rect x={24} y={100} width={412} height={34} rx={8} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.3} />
      <text x={230} y={122} fontSize={13} fontWeight="700" fill="#047857" textAnchor="middle">
        {unitCalc}　⇒　{result}
      </text>

      {correction && (
        <text x={230} y={156} fontSize={11.5} fontWeight="600" fill="#7c3aed" textAnchor="middle">
          误差修正：{correction}
        </text>
      )}
    </svg>
  )

  if (compact) return <div className="ex-diag">{svg}</div>
  return (
    <figure className="fig">
      {svg}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export interface ScalingDiagramProps {
  /** 'mul' = 乘法此消彼长，'div' = 除法同向放缩 */
  mode: 'mul' | 'div'
  /** 原始式子左侧/分子 */
  origA: string
  /** 原始式子右侧/分母 */
  origB: string
  /** 左侧/分子变化标签，如 "−16 (约−4%)" */
  changeA: string
  /** 右侧/分母变化标签，如 "+17 (约+4%)" */
  changeB: string
  /** 放缩后左侧/分子 */
  newA: string
  /** 放缩后右侧/分母 */
  newB: string
  /** 最终结果 */
  result: string
  caption?: string
  compact?: boolean
}

/**
 * 乘法“此消彼长” / 除法“同向放缩” 矢量示意图
 */
export function ScalingDiagram({
  mode,
  origA,
  origB,
  changeA,
  changeB,
  newA,
  newB,
  result,
  caption,
  compact = false,
}: ScalingDiagramProps): ReactElement {
  const isMul = mode === 'mul'
  const svg = (
    <svg
      viewBox="0 0 460 128"
      role="img"
      aria-label={`${isMul ? '乘法此消彼长放缩' : '除法同向放缩'}：${origA}${isMul ? '×' : '÷'}${origB} ≈ ${result}`}
    >
      <rect x={128} y={6} width={204} height={24} rx={12} fill={isMul ? '#eff6ff' : '#f5f3ff'} stroke={isMul ? '#3b82f6' : '#8b5cf6'} strokeWidth={1.2} />
      <text x={230} y={22} fontSize={12} fontWeight="700" fill={isMul ? '#1d4ed8' : '#6d28d9'} textAnchor="middle">
        {isMul ? '乘法放缩：一减一加（此消彼长）' : '除法放缩：分子分母同向加减（比例不变）'}
      </text>

      {/* 原式 */}
      <rect x={22} y={44} width={118} height={66} rx={9} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={81} y={68} fontSize={14} fontWeight="700" fill="#1e293b" textAnchor="middle">{origA}</text>
      {isMul ? (
        <text x={81} y={84} fontSize={12} fill="#64748b" textAnchor="middle">×</text>
      ) : (
        <line x1={44} y1={76} x2={118} y2={76} stroke="#475569" strokeWidth={1.5} />
      )}
      <text x={81} y={98} fontSize={14} fontWeight="700" fill="#1e293b" textAnchor="middle">{origB}</text>

      {/* 中间箭头与放缩比例 */}
      <line x1={146} y1={62} x2={220} y2={62} stroke="#0ea5e9" strokeWidth={1.6} />
      <polygon points="224,62 216,58 216,66" fill="#0ea5e9" />
      <text x={184} y={55} fontSize={11} fontWeight="700" fill="#0284c7" textAnchor="middle">{changeA}</text>

      <line x1={146} y1={94} x2={220} y2={94} stroke={isMul ? '#f59e0b' : '#0ea5e9'} strokeWidth={1.6} />
      <polygon points="224,94 216,90 216,98" fill={isMul ? '#f59e0b' : '#0ea5e9'} />
      <text x={184} y={87} fontSize={11} fontWeight="700" fill={isMul ? '#b45309' : '#0284c7'} textAnchor="middle">{changeB}</text>

      {/* 放缩后 */}
      <rect x={228} y={44} width={104} height={66} rx={9} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.2} />
      <text x={280} y={68} fontSize={14} fontWeight="700" fill="#1d4ed8" textAnchor="middle">{newA}</text>
      {isMul ? (
        <text x={280} y={84} fontSize={12} fill="#64748b" textAnchor="middle">×</text>
      ) : (
        <line x1={246} y1={76} x2={314} y2={76} stroke="#1d4ed8" strokeWidth={1.5} />
      )}
      <text x={280} y={98} fontSize={14} fontWeight="700" fill="#1d4ed8" textAnchor="middle">{newB}</text>

      {/* 结果 */}
      <text x={346} y={82} fontSize={16} fontWeight="700" fill="#10b981" textAnchor="middle">≈</text>
      <rect x={360} y={54} width={82} height={46} rx={9} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.4} />
      <text x={401} y={82} fontSize={14} fontWeight="700" fill="#047857" textAnchor="middle">{result}</text>
    </svg>
  )

  if (compact) return <div className="ex-diag">{svg}</div>
  return (
    <figure className="fig">
      {svg}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export interface SaltwaterDiagramProps {
  /** 左端部分名称与数值 */
  leftLabel: string
  leftVal: string
  /** 中间整体名称与数值 */
  midLabel: string
  midVal: string
  /** 右端部分名称与数值 */
  rightLabel: string
  rightVal: string
  /** 左段距离，如 "差 5%" */
  leftDist: string
  /** 右段距离，如 "差 6%" */
  rightDist: string
  /** 左端对应量/份数（量之反比） */
  leftWeight: string
  /** 右端对应量/份数（量之反比） */
  rightWeight: string
  /** 结论 */
  conclusion: string
  caption?: string
  compact?: boolean
}

/**
 * 盐水混合线段法（量之反比）矢量示意图
 */
export function SaltwaterDiagram({
  leftLabel,
  leftVal,
  midLabel,
  midVal,
  rightLabel,
  rightVal,
  leftDist,
  rightDist,
  leftWeight,
  rightWeight,
  conclusion,
  caption,
  compact = false,
}: SaltwaterDiagramProps): ReactElement {
  const svg = (
    <svg viewBox="0 0 460 148" role="img" aria-label={`盐水线段法：${leftVal} 与 ${rightVal} 混合得 ${midVal}`}>
      {/* 距离标注（上方） */}
      <path d="M 64 46 Q 147 20 230 46" fill="none" stroke="#8b5cf6" strokeWidth={1.4} strokeDasharray="3 2" />
      <text x={147} y={24} fontSize={12} fontWeight="700" fill="#6d28d9" textAnchor="middle">距 = {leftDist}</text>

      <path d="M 230 46 Q 313 20 396 46" fill="none" stroke="#8b5cf6" strokeWidth={1.4} strokeDasharray="3 2" />
      <text x={313} y={24} fontSize={12} fontWeight="700" fill="#6d28d9" textAnchor="middle">距 = {rightDist}</text>

      {/* 主数轴 */}
      <line x1={48} y1={52} x2={412} y2={52} stroke="#334155" strokeWidth={2.2} strokeLinecap="round" />

      {/* 三点 */}
      <circle cx={64} cy={52} r={6} fill="#3b82f6" />
      <text x={64} y={72} fontSize={13} fontWeight="700" fill="#1d4ed8" textAnchor="middle">{leftVal}</text>
      <text x={64} y={88} fontSize={11} fill="#475569" textAnchor="middle">{leftLabel}</text>
      <text x={64} y={104} fontSize={11.5} fontWeight="700" fill="#0369a1" textAnchor="middle">量：{leftWeight}</text>

      <circle cx={230} cy={52} r={7} fill="#f59e0b" stroke="#fff" strokeWidth={1.5} />
      <text x={230} y={73} fontSize={13.5} fontWeight="700" fill="#b45309" textAnchor="middle">{midVal}</text>
      <text x={230} y={89} fontSize={11} fill="#475569" textAnchor="middle">{midLabel}（整体）</text>

      <circle cx={396} cy={52} r={6} fill="#10b981" />
      <text x={396} y={72} fontSize={13} fontWeight="700" fill="#047857" textAnchor="middle">{rightVal}</text>
      <text x={396} y={88} fontSize={11} fill="#475569" textAnchor="middle">{rightLabel}</text>
      <text x={396} y={104} fontSize={11.5} fontWeight="700" fill="#047857" textAnchor="middle">量：{rightWeight}</text>

      {/* 结论栏 */}
      <rect x={28} y={114} width={404} height={28} rx={8} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.2} />
      <text x={230} y={133} fontSize={12.5} fontWeight="700" fill="#047857" textAnchor="middle">{conclusion}</text>
    </svg>
  )

  if (compact) return <div className="ex-diag">{svg}</div>
  return (
    <figure className="fig">
      {svg}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

/**
 * 直除 vs 假设分配 本质统一对照图（还原2025课上核心顿悟板书：B=864, R=12.8%）
 */
export function DivVsAllocDiagram(): ReactElement {
  return (
    <figure className="fig">
      <svg viewBox="0 0 480 232" role="img" aria-label="直除与假设分配本质统一对照图：864除以1.128与假设分配树完全对应">
        {/* 左栏：直除 */}
        <rect x={8} y={8} width={212} height={216} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.2} />
        <text x={114} y={29} fontSize={13} fontWeight="700" fill="#334155" textAnchor="middle">传统直除：864 ÷ 1.128</text>

        <text x={122} y={56} fontSize={14} fontWeight="700" fill="#dc2626" textAnchor="middle">7　6　6</text>
        <path d="M 64 64 L 184 64 M 64 64 L 56 98" fill="none" stroke="#475569" strokeWidth={1.6} />
        <text x={34} y={88} fontSize={12.5} fontWeight="600" fill="#475569" textAnchor="middle">1128</text>
        <text x={124} y={88} fontSize={14} fontWeight="700" fill="#1e293b" textAnchor="middle">8 6 4 0</text>
        <rect x={80} y={96} width={88} height={24} rx={5} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.2} />
        <text x={124} y={113} fontSize={13} fontWeight="700" fill="#047857" textAnchor="middle">7 8 9 6</text>
        <line x1={72} y1={126} x2={176} y2={126} stroke="#475569" strokeWidth={1.4} />
        <rect x={86} y={134} width={76} height={24} rx={12} fill="#f5f3ff" stroke="#8b5cf6" strokeWidth={1.3} />
        <text x={124} y={151} fontSize={13.5} fontWeight="700" fill="#6d28d9" textAnchor="middle">余 744</text>
        <text x={114} y={180} fontSize={11.5} fill="#64748b" textAnchor="middle">商 7 → 700 × 1.128 = 790</text>
        <text x={114} y={198} fontSize={11.5} fill="#64748b" textAnchor="middle">余 744 继续除 1128 → 商 66</text>
        <text x={114} y={214} fontSize={11.5} fontWeight="700" fill="#dc2626" textAnchor="middle">只出基期 A，不显增量 X</text>

        {/* 中间对应箭头 */}
        <line x1={212} y1={52} x2={264} y2={84} stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="3 2" />
        <polygon points="268,86 259,86 263,79" fill="#3b82f6" />
        <line x1={164} y1={146} x2={316} y2={132} stroke="#8b5cf6" strokeWidth={1.5} strokeDasharray="3 2" />
        <polygon points="320,131 311,128 312,136" fill="#8b5cf6" />

        {/* 右栏：假设分配 */}
        <rect x={256} y={8} width={216} height={216} rx={10} fill="#fffbeb" stroke="#f59e0b" strokeWidth={1.3} />
        <text x={364} y={29} fontSize={13} fontWeight="700" fill="#b45309" textAnchor="middle">假设分配：B=864，R=12.8%</text>

        <text x={364} y={54} fontSize={14} fontWeight="700" fill="#b45309" textAnchor="middle">864</text>
        <line x1={352} y1={58} x2={310} y2={74} stroke="#3b82f6" strokeWidth={1.5} />
        <line x1={376} y1={58} x2={418} y2={74} stroke="#f59e0b" strokeWidth={1.5} />

        <rect x={272} y={74} width={76} height={26} rx={6} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.2} />
        <text x={310} y={91} fontSize={13} fontWeight="700" fill="#1d4ed8" textAnchor="middle">700</text>
        <rect x={380} y={74} width={76} height={26} rx={6} fill="#fff7ed" stroke="#fb923c" strokeWidth={1.2} />
        <text x={418} y={91} fontSize={13} fontWeight="700" fill="#c2410c" textAnchor="middle">90</text>

        <rect x={324} y={116} width={80} height={24} rx={12} fill="#f5f3ff" stroke="#8b5cf6" strokeWidth={1.3} />
        <text x={364} y={133} fontSize={13} fontWeight="700" fill="#6d28d9" textAnchor="middle">余 74</text>

        <line x1={352} y1={140} x2={310} y2={156} stroke="#3b82f6" strokeWidth={1.4} />
        <line x1={376} y1={140} x2={418} y2={156} stroke="#f59e0b" strokeWidth={1.4} />
        <rect x={272} y={156} width={76} height={24} rx={6} fill="#eff6ff" stroke="#60a5fa" strokeWidth={1.1} />
        <text x={310} y={172} fontSize={12.5} fontWeight="700" fill="#1d4ed8" textAnchor="middle">66</text>
        <rect x={380} y={156} width={76} height={24} rx={6} fill="#fff7ed" stroke="#fb923c" strokeWidth={1.1} />
        <text x={418} y={172} fontSize={12.5} fontWeight="700" fill="#c2410c" textAnchor="middle">8</text>

        <rect x={268} y={190} width={192} height={26} rx={7} fill="#ecfdf5" stroke="#10b981" strokeWidth={1.3} />
        <text x={364} y={208} fontSize={12.5} fontWeight="700" fill="#047857" textAnchor="middle">一次出双解：A=766，X=98</text>
      </svg>
      <figcaption>图｜假设分配本质就是“直除的升级变形”：商的第一位就是 A₁，余数 744 就是剩余量 74，同时顺手把增量 X 也拆出来</figcaption>
    </figure>
  )
}

/**
 * 间隔增长率（时间轴累计） vs 混合增长率（盐水混合） 终极对比图
 */
export function IntervalVsMixDiagram(): ReactElement {
  return (
    <figure className="fig">
      <svg viewBox="0 0 480 184" role="img" aria-label="间隔增长率与混合增长率对比图：间隔是时间轴累计，混合是部分与整体的盐水混合">
        {/* 左栏：间隔增长率 */}
        <rect x={8} y={8} width={224} height={168} rx={10} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.3} />
        <text x={120} y={30} fontSize={13.5} fontWeight="700" fill="#1d4ed8" textAnchor="middle">间隔增长率 = 时间轴“累计”</text>

        <circle cx={42} cy={76} r={18} fill="#fff" stroke="#3b82f6" strokeWidth={1.5} />
        <text x={42} y={80} fontSize={11.5} fontWeight="700" fill="#1d4ed8" textAnchor="middle">19年</text>

        <line x1={62} y1={76} x2={98} y2={76} stroke="#3b82f6" strokeWidth={1.6} />
        <polygon points="101,76 93,72 93,80" fill="#3b82f6" />
        <text x={81} y={67} fontSize={11} fontWeight="700" fill="#2563eb" textAnchor="middle">+5%</text>

        <circle cx={120} cy={76} r={18} fill="#fff" stroke="#3b82f6" strokeWidth={1.5} />
        <text x={120} y={80} fontSize={11.5} fontWeight="700" fill="#1d4ed8" textAnchor="middle">20年</text>

        <line x1={140} y1={76} x2={176} y2={76} stroke="#3b82f6" strokeWidth={1.6} />
        <polygon points="179,76 171,72 171,80" fill="#3b82f6" />
        <text x={159} y={67} fontSize={11} fontWeight="700" fill="#2563eb" textAnchor="middle">+10%</text>

        <circle cx={198} cy={76} r={18} fill="#dbeafe" stroke="#1d4ed8" strokeWidth={1.6} />
        <text x={198} y={80} fontSize={11.5} fontWeight="700" fill="#1d4ed8" textAnchor="middle">21年</text>

        <path d="M 42 98 Q 120 128 198 98" fill="none" stroke="#1d4ed8" strokeWidth={1.6} />
        <text x={120} y={128} fontSize={12} fontWeight="700" fill="#1e40af" textAnchor="middle">R = 5% + 10% + 5%×10% = 15.5%</text>
        <text x={120} y={156} fontSize={11.5} fill="#475569" textAnchor="middle">干干净净一条链，增速做“累加”</text>

        {/* 右栏：混合增长率 */}
        <rect x={248} y={8} width={224} height={168} rx={10} fill="#f0fdf4" stroke="#10b981" strokeWidth={1.3} />
        <text x={360} y={30} fontSize={13.5} fontWeight="700" fill="#047857" textAnchor="middle">混合增长率 = 盐水“混合”</text>

        <rect x={264} y={48} width={86} height={28} rx={6} fill="#fff" stroke="#10b981" strokeWidth={1.2} />
        <text x={307} y={66} fontSize={11.5} fontWeight="700" fill="#047857" textAnchor="middle">上半年 +10%</text>

        <text x={360} y={67} fontSize={14} fontWeight="700" fill="#059669" textAnchor="middle">+</text>

        <rect x={370} y={48} width={86} height={28} rx={6} fill="#fff" stroke="#10b981" strokeWidth={1.2} />
        <text x={413} y={66} fontSize={11.5} fontWeight="700" fill="#047857" textAnchor="middle">下半年 +5%</text>

        <line x1={307} y1={76} x2={348} y2={100} stroke="#10b981" strokeWidth={1.5} />
        <line x1={413} y1={76} x2={372} y2={100} stroke="#10b981" strokeWidth={1.5} />

        <rect x={278} y={100} width={164} height={30} rx={8} fill="#dcfce7" stroke="#059669" strokeWidth={1.4} />
        <text x={360} y={120} fontSize={12.5} fontWeight="700" fill="#065f46" textAnchor="middle">全年增速 ∈ (5%, 10%)</text>

        <text x={360} y={156} fontSize={11.5} fill="#475569" textAnchor="middle">两杯盐水倒一起，整体居中偏大</text>
      </svg>
      <figcaption>图｜一眼区分间隔 vs 混合：跨年份接力是“间隔（累计相加）”，部分拼整体是“混合（居中偏大）”</figcaption>
    </figure>
  )
}
