import type { ReactElement } from 'react'

/**
 * 判断推理全模块决策地图 SVG（程意 3+2 + 夸夸刷全景骨架）
 */
export function JudgmentMapBoard(): ReactElement {
  return (
    <div className="jg-board">
      <div className="jg-board-head">
        <span className="jg-badge jg-badge-blue">全景导航</span>
        <span className="jg-board-title">程意判断推理 · 三大模块考场定位图</span>
      </div>
      <div className="jg-grid-3">
        <div className="jg-mini-card">
          <div className="jg-mini-title jg-t-blue">一、必然性推理（6 大母题）</div>
          <ul className="jg-mini-list">
            <li><b>假言推理</b>：翻译 + 肯前肯后/否后否前（和/顿号先不译且）</li>
            <li><b>直接找矛盾</b>：假言 + 知假求真/知真求假 → <code>p 且 非q</code></li>
            <li><b>综合推理</b>：确定信息 → 数量限定 → 二难/假设</li>
            <li><b>真假话</b>：新下反对 <code>A或X↔非A</code> + 4 套路 + 一找二绕三回</li>
            <li><b>朴素逻辑</b>：4 常规法 + 6 大套路（3+2 相同归大）</li>
            <li><b>三段论 / 一拖N</b>：画圈点法 / 整合+代入</li>
          </ul>
        </div>
        <div className="jg-mini-card">
          <div className="jg-mini-title jg-t-amber">二、可能性推理（三步定位）</div>
          <ul className="jg-mini-list">
            <li><b>① 因果论证</b>：强削（倒置/共因/否因）；他因仅限<b>结果已发生</b></li>
            <li><b>② 八大论证模型</b>：求异/双观点/实践/类比/缺桥/数据/比较/枚举 + 条件/间接小模型</li>
            <li><b>③ 一般型兜底</b>：直击结论 + 4 维力度比较（确定&gt;可能）</li>
            <li><b>④ 四大小题型</b>：前提（搭桥→反验）/ 解释（转折兼顾双方）/ 结论（从弱）/ <b>评价（事业编必考谬误）</b></li>
          </ul>
        </div>
        <div className="jg-mini-card">
          <div className="jg-mini-title jg-t-green">三、定义判断（快读择优）</div>
          <ul className="jg-mini-list">
            <li><b>可拆先拆</b>：找解释被定义项的核心句，读完即看选项</li>
            <li><b>不可拆提要点</b>：主体、客体、方式、目的、条件、原因、结果</li>
            <li><b>先排后优</b>：去相同要点，只比差异要点</li>
            <li><b>同构排除</b>：反向问法（不属于）三项结构相同时秒排</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

/**
 * 新下反对与真假话四大套路速判 SVG 图板（夸夸刷重点升级）
 */
export function NewOppositionBoard(): ReactElement {
  return (
    <div className="jg-board">
      <div className="jg-board-head">
        <span className="jg-badge jg-badge-red">夸夸刷新增</span>
        <span className="jg-board-title">新下反对（A 或 X ↔ 非 A）与反对关系秒杀图解</span>
      </div>
      <div className="jg-svg-wrap">
        <svg viewBox="0 0 640 164" className="jg-svg" role="img" aria-label="上反对与新下反对关系推导图解">
          {/* 左卡：传统上反对与下反对 */}
          <rect x={8} y={8} width={302} height={148} rx={10} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.4} />
          <rect x={8} y={8} width={302} height={28} rx={10} fill="#eff6ff" />
          <text x={159} y={27} fontSize={12.5} fontWeight={800} fill="#1d4ed8" textAnchor="middle">传统反对（3 句话速杀）</text>

          <rect x={20} y={46} width={128} height={42} rx={6} fill="#fef2f2" stroke="#fca5a5" />
          <text x={84} y={63} fontSize={11} fontWeight={700} fill="#b91c1c" textAnchor="middle">上反对：所有是 ↔ 所有非</text>
          <text x={84} y={79} fontSize={10} fill="#7f1d1d" textAnchor="middle">必有 1 假（限一假用）</text>

          <path d="M150 67 L174 67" stroke="#dc2626" strokeWidth={2} />
          <polyline points="169,63 175,67 169,71" fill="none" stroke="#dc2626" strokeWidth={1.8} />

          <rect x={178} y={46} width={120} height={42} rx={6} fill="#fff7ed" stroke="#fdba74" />
          <text x={238} y={63} fontSize={11} fontWeight={700} fill="#c2410c" textAnchor="middle">顺着第三句</text>
          <text x={238} y={79} fontSize={10.5} fontWeight={700} fill="#9a3412" textAnchor="middle">直接变“所有”</text>

          <rect x={20} y={100} width={128} height={42} rx={6} fill="#ecfdf5" stroke="#6ee7b7" />
          <text x={84} y={117} fontSize={11} fontWeight={700} fill="#047857" textAnchor="middle">下反对：有些是 ↔ 有些非</text>
          <text x={84} y={133} fontSize={10} fill="#065f46" textAnchor="middle">必有 1 真（限一真用）</text>

          <path d="M150 121 L174 121" stroke="#059669" strokeWidth={2} />
          <polyline points="169,117 175,121 169,125" fill="none" stroke="#059669" strokeWidth={1.8} />

          <rect x={178} y={100} width={120} height={42} rx={6} fill="#f0fdf4" stroke="#86efac" />
          <text x={238} y={117} fontSize={11} fontWeight={700} fill="#15803d" textAnchor="middle">反着第三句</text>
          <text x={238} y={133} fontSize={10.5} fontWeight={700} fill="#166534" textAnchor="middle">直接变“所有”</text>

          {/* 右卡：夸夸刷新增·新下反对 */}
          <rect x={324} y={8} width={308} height={148} rx={10} fill="#ffffff" stroke="#fca5a5" strokeWidth={1.6} />
          <rect x={324} y={8} width={308} height={28} rx={10} fill="#fef2f2" />
          <text x={478} y={27} fontSize={12.5} fontWeight={800} fill="#b91c1c" textAnchor="middle">夸夸刷新增：新下反对（必有一真）</text>

          <rect x={338} y={46} width={130} height={36} rx={6} fill="#fff1f2" stroke="#f43f5e" strokeWidth={1.5} />
          <text x={403} y={69} fontSize={12} fontWeight={800} fill="#be123c" textAnchor="middle">A 或 X　↔　非 A</text>

          <rect x={484} y={46} width={136} height={36} rx={6} fill="#fff1f2" stroke="#f43f5e" strokeWidth={1.5} />
          <text x={552} y={69} fontSize={12} fontWeight={800} fill="#be123c" textAnchor="middle">A 或 X　↔　非 A 或 Y</text>

          <text x={478} y={102} fontSize={11} fontWeight={700} fill="#1f2937" textAnchor="middle">核心：只要“或”的一方与另一句构成矛盾（A 与 非A）</text>
          <text x={478} y={120} fontSize={10.5} fill="#475569" textAnchor="middle">X、Y 可以是任意概念（相同/不同/矛盾均无所谓）→ 两句必有一真！</text>
          <text x={478} y={140} fontSize={11} fontWeight={700} fill="#dc2626" textAnchor="middle">用法：限一真时绕开这两句 → 其余句必假（找矛盾即可秒解）</text>
        </svg>
      </div>
    </div>
  )
}

/**
 * 因果论证加强/削弱力度天平 SVG 图解
 */
export function CausalStrengthBoard(): ReactElement {
  return (
    <div className="jg-board">
      <div className="jg-board-head">
        <span className="jg-badge jg-badge-amber">力度天平</span>
        <span className="jg-board-title">因果论证强弱分级与 4 维力度比较（程意核心口径）</span>
      </div>
      <div className="jg-svg-wrap">
        <svg viewBox="0 0 640 162" className="jg-svg" role="img" aria-label="因果论证削弱与加强力度分级图">
          {/* 削弱强力度 */}
          <rect x={8} y={8} width={202} height={104} rx={9} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.5} />
          <text x={109} y={27} fontSize={12} fontWeight={800} fill="#b91c1c" textAnchor="middle">削弱 · 第一梯队（力度强）</text>
          <text x={20} y={49} fontSize={11} fill="#7f1d1d" fontWeight={700}>① 因果倒置（果导致因）</text>
          <text x={20} y={68} fontSize={11} fill="#7f1d1d" fontWeight={700}>② 另有共因（C 同致 A 与 B）</text>
          <text x={20} y={87} fontSize={11} fill="#7f1d1d" fontWeight={700}>③ 否定此因（根本不是 A 导致）</text>
          <text x={20} y={103} fontSize={9.8} fill="#991b1b">→ 直接否定题干因果，遇到优选！</text>

          {/* 削弱常规力度 */}
          <rect x={220} y={8} width={200} height={104} rx={9} fill="#fffbeb" stroke="#fcd34d" strokeWidth={1.5} />
          <text x={320} y={27} fontSize={12} fontWeight={800} fill="#b45309" textAnchor="middle">削弱 · 第二梯队（常规）</text>
          <text x={232} y={49} fontSize={11} fill="#78350f">① 有因无果 / 无因有果</text>
          <text x={232} y={68} fontSize={11} fill="#78350f" fontWeight={700}>② 另有他因（引入新原因）</text>
          <text x={232} y={86} fontSize={9.8} fill="#b91c1c" fontWeight={700}>⚠ 铁律：仅限结果“已发生”！</text>
          <text x={232} y={102} fontSize={9.8} fill="#92400e">结果是未来预测 → 无另有他因</text>

          {/* 加强力度 */}
          <rect x={430} y={8} width={202} height={104} rx={9} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1.5} />
          <text x={531} y={27} fontSize={12} fontWeight={800} fill="#047857" textAnchor="middle">加强 · 核心两大路径</text>
          <text x={442} y={50} fontSize={11} fill="#065f46" fontWeight={700}>① 解释因果（力度最强）</text>
          <text x={442} y={68} fontSize={10.5} fill="#065f46">正向建立 A → B 作用机理</text>
          <text x={442} y={88} fontSize={11} fill="#065f46" fontWeight={700}>② 对比补充（排除他因）</text>
          <text x={442} y={103} fontSize={10.2} fill="#065f46">有因有果 / 反向无因无果</text>

          {/* 底部 4 维比较条 */}
          <rect x={8} y={122} width={624} height={32} rx={8} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.3} />
          <text x={320} y={142} fontSize={11.8} fontWeight={800} fill="#1d4ed8" textAnchor="middle">
            优中选优 4 维天平：确定 &gt; 可能　｜　本质 &gt; 现象　｜　全面 &gt; 片面　｜　量大 &gt; 量小
          </text>
        </svg>
      </div>
    </div>
  )
}
