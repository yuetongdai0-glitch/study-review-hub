import type { ReactElement } from 'react'

export default function Overview(): ReactElement {
  return (
    <>
      <h3>一、郭熙言语核心心法</h3>
      <div className="vg-rule">
        <b>一句话定位：</b>理解文段是基础，方法技巧是“拐杖”——不会走路时依托拐杖，练出规范语感后扔掉拐杖；言语没有“不看文段的秒杀”，盲目秒杀等于自杀。
      </div>

      <div className="vg-grid-3">
        <div className="vg-mini">
          <strong>1. 黄金做题顺序</strong>
          先看提问方式 → 带着问题读文段（详读重点、略读非重点）→ 对应选项并对比择优。单题节奏控制在 <b>1 分钟左右</b>。
        </div>
        <div className="vg-mini">
          <strong>2. 两大铁律原则</strong>
          <b>忠于文段（材料为王）</b>，绝不自我代入、不过度脑补；<b>对比择优</b>，言语选项常出现 1.5 分与 1.8 分，好答案是比较出来的，要接受不完美。
        </div>
        <div className="vg-mini">
          <strong>3. 听课与复盘焦点</strong>
          真题本身不会原封不动再考，重点学“选到正确答案的思维”与“出题人挖坑套路”；<b>既复盘错题，更要复盘做对但纠结的题</b>。
        </div>
      </div>

      <h3>二、9 讲知识地图与题型权重</h3>
      <div className="vg-diagram" aria-label="郭熙言语9讲知识架构图">
        <svg viewBox="0 0 760 228" role="img">
          <defs>
            <marker id="vg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" fill="#2563eb" />
            </marker>
          </defs>
          <rect x="14" y="84" width="128" height="60" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
          <text x="78" y="109" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e3a8a">言语【郭】</text>
          <text x="78" y="130" textAnchor="middle" fontSize="11.5" fill="#1d4ed8">9 讲完整体系</text>

          <line x1="142" y1="100" x2="196" y2="42" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#vg-arr)" />
          <line x1="142" y1="114" x2="196" y2="114" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#vg-arr)" />
          <line x1="142" y1="128" x2="196" y2="186" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#vg-arr)" />

          <rect x="202" y="12" width="144" height="58" rx="10" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.5" />
          <text x="274" y="36" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#115e59">一、片段阅读</text>
          <text x="274" y="55" textAnchor="middle" fontSize="11.5" fill="#0f766e">第 1–4 讲 · 基础核心</text>

          <rect x="202" y="85" width="144" height="58" rx="10" fill="#fffbeb" stroke="#b45309" strokeWidth="1.5" />
          <text x="274" y="109" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#92400e">二、语句表达</text>
          <text x="274" y="128" textAnchor="middle" fontSize="11.5" fill="#b45309">第 5–6 讲 · 衔接逻辑</text>

          <rect x="202" y="158" width="144" height="58" rx="10" fill="#fff1f2" stroke="#be123c" strokeWidth="1.5" />
          <text x="274" y="182" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#9f1239">三、逻辑填空</text>
          <text x="274" y="201" textAnchor="middle" fontSize="11.5" fill="#be123c">第 7–9 讲 · 占半壁江山</text>

          <line x1="346" y1="41" x2="386" y2="41" stroke="#0f766e" strokeWidth="1.4" />
          <line x1="346" y1="114" x2="386" y2="114" stroke="#b45309" strokeWidth="1.4" />
          <line x1="346" y1="187" x2="386" y2="187" stroke="#be123c" strokeWidth="1.4" />

          <rect x="386" y="10" width="360" height="62" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="400" y="32" fontSize="12.5" fontWeight="700" fill="#0f172a">中心理解（第 1–4 讲）+ 细节判断（第 4 讲）</text>
          <text x="400" y="54" fontSize="11.5" fill="#475569">转折/主题词 → 因果/正面策 → 反面策/无对策/并列 → 分述句 + 新考法“能解释”</text>

          <rect x="386" y="83" width="360" height="62" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="400" y="105" fontSize="12.5" fontWeight="700" fill="#0f172a">接语选择 &amp; 语句填空（第 5 讲）+ 语句排序（第 6 讲）</text>
          <text x="400" y="127" fontSize="11.5" fill="#475569">通读抓尾句话题一致 · 尾/头/中位置作用 · 排序三步法（首尾→捆绑→顺序）</text>

          <rect x="386" y="156" width="360" height="62" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="400" y="178" fontSize="12.5" fontWeight="700" fill="#0f172a">词的辨析（第 7 讲）+ 语境分析（第 8–9 讲）</text>
          <text x="400" y="200" fontSize="11.5" fill="#475569">侧重/搭配/程度/色彩 · 关联关系+解释说明 · 形象表达+主题词+前后呼应</text>
        </svg>
      </div>

      <h3>三、科学刷题与语感养成（第 9 讲备考建议）</h3>
      <div className="vg-card">
        <div className="vg-card-title">
          三步推进 + 精准积累 <span className="vg-badge vg-badge-teal">言语申论不分家</span>
        </div>
        <ul>
          <li><b>刷题节奏：</b>① 按题型专项刷 → ② 按薄弱考点刷 → ③ 按套题限时刷；前期听课阶段每天 <b>15–20 题</b>即可，重质量不拼盲目刷题量。</li>
          <li><b>复盘方法：</b>做题时主动给“拿不准但做对”的题打标记；前期逐题分析“考点 + 陷阱 + 误区”，刷满 1–2 个月后按题型横向归类总结共性（例如专门复盘“中心句在中间”的错题）。</li>
          <li><b>词语积累两类原则：</b>不要把所有词都抄一遍，只精准积累两类——<b>① 不认识的词</b>、<b>② 用错 / 逆自己语感的词</b>（重点盯正确答案的规范搭配）。</li>
          <li><b>官方语感题源：</b>日常多读<b>《人民日报》“锐评”</b>与<b>“学习强国”思想板块（重要讲话、重要文章、学习金句）</b>，同步提升言语规范语感与申论/综应素材储备。</li>
        </ul>
      </div>
    </>
  )
}
