import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'

/**
 * 模块一 · 第一阶：基础命题（1.1 直言 / 1.2 联言 / 1.3 选言 / 1.4 假言）
 *
 * @returns 第一阶正文。
 */
export default function Mod1Basics(): ReactElement {
  return (
    <>
      <div className="stage-bar">
        <span className="stage-no">第一阶</span>
        <span>基础命题（地基）</span>
        <span className="stage-sub">先掌握翻译、真假与矛盾，后面所有复合推理全靠这四张表</span>
      </div>

      {/* 1.1 直言命题 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.1 直言命题</h3>
        <div className="kp-meta">
          <div><b>定义：</b>只含一个断定的单句（如“所有中国运动员都赢得了奖牌”）。</div>
          <div><b>核心任务：</b>认清 6 种形式 → 找矛盾 → 懂对当关系 → 判“确定/不确定真假”。</div>
        </div>

        <h4>一、六种形式（量项 × 联项）</h4>
        <table className="tight">
          <thead>
            <tr><th className="k1 nowrap">类型</th><th className="k1 nowrap">标准形式</th><th>示例</th></tr>
          </thead>
          <tbody>
            <tr><td className="nowrap"><b>全称肯定</b></td><td className="nowrap" data-label="标准形式"><b>所有A是B</b></td><td data-label="示例">所有学生都是党员</td></tr>
            <tr><td className="nowrap"><b>全称否定</b></td><td className="nowrap" data-label="标准形式"><b>所有A非B</b></td><td data-label="示例">所有学生都不是党员</td></tr>
            <tr><td className="nowrap"><b>特称肯定</b></td><td className="nowrap" data-label="标准形式"><b>有些A是B</b></td><td data-label="示例">有些学生是党员</td></tr>
            <tr><td className="nowrap"><b>特称否定</b></td><td className="nowrap" data-label="标准形式"><b>有些A非B</b></td><td data-label="示例">有些学生不是党员</td></tr>
            <tr><td className="nowrap"><b>单称肯定</b></td><td className="nowrap" data-label="标准形式"><b>某个A是B</b></td><td data-label="示例">张三（这个学生）是党员</td></tr>
            <tr><td className="nowrap"><b>单称否定</b></td><td className="nowrap" data-label="标准形式"><b>某个A非B</b></td><td data-label="示例">张三（这个学生）不是党员</td></tr>
          </tbody>
        </table>
        <p><span className="pill pill-key">等价提示词</span>“凡、都、任何”＝ <b>所有</b>；“至少有一个、有的”＝ <b>有些</b>；具体到某个人/物 ＝ <b>某个</b>。</p>

        <ExerciseCard>
          <ExerciseTitle>例 1 · 辨析全称 / 特称 / 单称形式</ExerciseTitle>
          <div className="q">下列句子中，属于全称肯定“所有A是B”形式的是：</div>
          <ul className="ex-opts">
            <li><b>A.</b> 有些党员是教师</li>
            <li><b>B.</b> 凡是笔试合格者都能参加面试</li>
            <li><b>C.</b> 所有与会代表都不是外地人</li>
            <li><b>D.</b> 张三是党员</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">识别</span><div className="st-v">“凡是……都……”等价于量项“所有”，联项为肯定“是”→ B 为“所有笔试合格者是能参加面试的人”。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 为特称肯定（有些A是B）；C 为全称否定（所有A非B）；D 主语是具体对象，为单称肯定（某个A是B）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">符合全称肯定形式的只有 B。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>二、矛盾关系与对当方阵</h4>
        <p><b>矛盾关系：</b>针对同一对象的两个命题<b>永远一真一假</b>。找矛盾口诀：<b>“所有 ↔ 有些”“是 ↔ 非”同时互换，“某个”不动</b>（或在句首加“并非”）。</p>
        <table className="tight">
          <thead>
            <tr><th className="k1 nowrap">关系</th><th>对应双方</th><th>真假性质</th></tr>
          </thead>
          <tbody>
            <tr><td className="nowrap"><b>矛盾</b></td><td data-label="对应双方">所有是 ↔ 有些非<br />所有非 ↔ 有些是<br />某个是 ↔ 某个非</td><td data-label="真假性质"><b>必有一真一假</b></td></tr>
            <tr><td className="nowrap"><b>上反对</b></td><td data-label="对应双方">所有是 ↔ 所有非</td><td data-label="真假性质"><b>不能同真</b>，可以同假（必有 1 假）</td></tr>
            <tr><td className="nowrap"><b>下反对</b></td><td data-label="对应双方">有些是 ↔ 有些非</td><td data-label="真假性质"><b>不能同假</b>，可以同真（必有 1 真）</td></tr>
            <tr><td className="nowrap"><b>从属</b></td><td data-label="对应双方">所有是 ⇒ 某个是 ⇒ 有些是<br />所有非 ⇒ 某个非 ⇒ 有些非</td><td data-label="真假性质">前真则后必真<br />后假则前必假</td></tr>
          </tbody>
        </table>

        <figure className="fig">
          <svg viewBox="0 0 640 322" role="img" aria-label="直言命题对当关系方阵（AEIO）">
            <defs>
              <marker id="jgA1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"></path>
              </marker>
            </defs>
            <text x={320} y={24} textAnchor="middle" fontSize={14} fontWeight="700" fill="#1e293b">直言命题对当关系方阵（A · E · I · O）</text>
            <rect x={110} y={40} width={180} height={54} rx={9} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.6}></rect>
            <text x={200} y={66} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1e3a8a">所有 A 是 B</text>
            <text x={200} y={85} textAnchor="middle" fontSize={11.5} fill="#1d4ed8">全称肯定 · A</text>
            <rect x={360} y={40} width={180} height={54} rx={9} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.6}></rect>
            <text x={450} y={66} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1e3a8a">所有 A 非 B</text>
            <text x={450} y={85} textAnchor="middle" fontSize={11.5} fill="#1d4ed8">全称否定 · E</text>
            <rect x={110} y={200} width={180} height={54} rx={9} fill="#d1fae5" stroke="#10b981" strokeWidth={1.6}></rect>
            <text x={200} y={226} textAnchor="middle" fontSize={15} fontWeight="700" fill="#065f46">有些 A 是 B</text>
            <text x={200} y={245} textAnchor="middle" fontSize={11.5} fill="#047857">特称肯定 · I</text>
            <rect x={360} y={200} width={180} height={54} rx={9} fill="#d1fae5" stroke="#10b981" strokeWidth={1.6}></rect>
            <text x={450} y={226} textAnchor="middle" fontSize={15} fontWeight="700" fill="#065f46">有些 A 非 B</text>
            <text x={450} y={245} textAnchor="middle" fontSize={11.5} fill="#047857">特称否定 · O</text>
            <line x1={292} y1={67} x2={358} y2={67} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 4"></line>
            <text x={325} y={58} textAnchor="middle" fontSize={11.5} fontWeight="700" fill="#334155">上反对</text>
            <text x={325} y={84} textAnchor="middle" fontSize={11.5} fill="#475569">不能同真</text>
            <line x1={292} y1={227} x2={358} y2={227} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 4"></line>
            <text x={325} y={218} textAnchor="middle" fontSize={11.5} fontWeight="700" fill="#334155">下反对</text>
            <text x={325} y={244} textAnchor="middle" fontSize={11.5} fill="#475569">不能同假</text>
            <line x1={290} y1={96} x2={358} y2={198} stroke="#8b5cf6" strokeWidth={1.6}></line>
            <line x1={360} y1={96} x2={292} y2={198} stroke="#8b5cf6" strokeWidth={1.6}></line>
            <rect x={292} y={134} width={66} height={26} rx={7} fill="#ffffff" stroke="#c4b5fd" strokeWidth={1.2}></rect>
            <text x={325} y={152} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#6d28d9">矛盾</text>
            <line x1={140} y1={98} x2={140} y2={196} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#jgA1)"></line>
            <text x={132} y={153} textAnchor="end" fontSize={11.5} fill="#475569">从属</text>
            <line x1={510} y1={98} x2={510} y2={196} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#jgA1)"></line>
            <text x={518} y={153} textAnchor="start" fontSize={11.5} fill="#475569">从属</text>
            <text x={320} y={288} textAnchor="middle" fontSize={12.5} fill="#334155">矛盾=一真一假 ｜ 上反对=不能同真 ｜ 下反对=不能同假 ｜ 从属=全称真则特称真</text>
            <text x={320} y={310} textAnchor="middle" fontSize={12} fontWeight="700" fill="#b45309">变形式找矛盾：“所有 ↔ 有些”“是 ↔ 非”互换，“某个”不变</text>
          </svg>
          <figcaption>图：AEIO 逻辑方阵 —— 对角线是矛盾，上下横线是反对（真假话秒杀详见 1.7），两侧竖箭头是从属</figcaption>
        </figure>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 特称与单称找矛盾</ExerciseTitle>
          <div className="q">①“有的方案没有经过论证”的矛盾命题是？<br />②“张三不是党员”的矛盾命题是？</div>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">第①题</span><div className="st-v">原句为“有些A非B”→ 量项“有些→所有”、联项“非→是”→ <b>“所有方案都经过论证”</b>。（注意：“有的方案经过论证”是下反对，不是矛盾；“所有方案都没经过论证”是从属的上位命题，也不是矛盾。）</div></div>
              <div className="ex-step"><span className="st-k">第②题</span><div className="st-v">原句为“某个A非B”→ 单称量项“某个”不动，只变联项“非→是”→ <b>“张三是党员”</b>。（切忌把“某个”扩大成“有些/所有”。）</div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>三、高频题型 · 确定真假 / 不确定真假</h4>
        <div className="kp-meta">
          <div><b>识别：</b>题干给 1 句直言命题，问“可以断定真假的是 / 一定为假的是”。</div>
          <div><b>口诀：</b><b>必真</b>＝一致或可推出；<b>必假</b>＝矛盾或冲突；<b>其余一律不确定</b>。</div>
        </div>
        <table className="tight">
          <thead>
            <tr><th>选项与原句的关系</th><th className="nowrap">真假判定</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="选项与原句的关系">与原句<b>等价一致</b>，或满足从属推出（所有 ⇒ 某个 ⇒ 有些）</td><td className="nowrap" data-label="真假判定"><b>必为真</b></td></tr>
            <tr><td data-label="选项与原句的关系">与原句<b>矛盾</b>（所有是↔有些非；所有非↔有些是；某个是↔某个非）</td><td className="nowrap" data-label="真假判定"><b>必为假</b></td></tr>
            <tr><td data-label="选项与原句的关系">与原句<b>冲突</b>（“某个是”真 →“所有非”假；“某个非”真 →“所有是”假）</td><td className="nowrap" data-label="真假判定"><b>必为假</b></td></tr>
            <tr><td data-label="选项与原句的关系">仅说“有些非 / 某个非”，或主语与原句<b>范围/主体不重合</b></td><td className="nowrap" data-label="真假判定"><b>不确定真假</b></td></tr>
          </tbody>
        </table>
        <ExerciseCard>
          <ExerciseTitle>例 3 · 确定真假｜2022 福建事业单位</ExerciseTitle>
          <div className="q">
            “有些受欢迎的电视剧以乡村振兴为题材。”根据以上断定，下列哪项可以断定真假？<br />
            Ⅰ. 并非所有受欢迎的电视剧都不以乡村振兴为题材<br />
            Ⅱ. 有些受欢迎的电视剧不以乡村振兴为题材<br />
            Ⅲ. 凡受欢迎的电视剧都不以乡村振兴为题材<br />
            Ⅳ. 某电视剧不以乡村振兴为题材
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 仅 Ⅰ</li>
            <li><b>B.</b> Ⅰ 和 Ⅱ</li>
            <li><b>C.</b> Ⅰ 和 Ⅲ</li>
            <li><b>D.</b> Ⅱ 和 Ⅲ</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">题干＝<b>“有些 A 是 B”为真</b>（A＝受欢迎的电视剧，B＝乡村振兴题材）。</div></div>
              <div className="ex-step"><span className="st-k">逐条判</span><div className="st-v">
                <b>Ⅰ</b>“并非所有 A 都不 B”＝ 否定“所有 A 非 B”＝“有些 A 是 B”，与原句等价 → <b>必真 ✔</b><br />
                <b>Ⅱ</b>“有些 A 非 B”与原句是下反对（可同真也可一真一假）→ <b>不确定 ✗</b><br />
                <b>Ⅲ</b>“凡 A 都不 B”＝“所有 A 非 B”，与原句<b>矛盾</b> → <b>必假 ✔</b><br />
                <b>Ⅳ</b>“某电视剧”未必受欢迎，主体与 A 不一致 → <b>不确定 ✗</b>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">可断定真假的是 Ⅰ（真）和 Ⅲ（假）。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 1.2 联言命题 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.2 联言命题：p 且 q</h3>
        <p><b>含义：</b>断定多个情况<b>同时成立</b>。识别词：<b>并列</b>（且、和、与、既…又…）、<b>递进</b>（不但…而且…）、<b>转折</b>（虽然…但是…、然而、却）。</p>
        <div className="grid2">
          <div>
            <table className="tight tbl-matrix">
              <thead><tr><th>p</th><th>q</th><th>p 且 q</th></tr></thead>
              <tbody>
                <tr><td data-label="p">✓</td><td data-label="q">✓</td><td data-label="p 且 q"><b>✓（仅此为真）</b></td></tr>
                <tr><td data-label="p">✓</td><td data-label="q">✗</td><td data-label="p 且 q">✗</td></tr>
                <tr><td data-label="p">✗</td><td data-label="q">✓</td><td data-label="p 且 q">✗</td></tr>
                <tr><td data-label="p">✗</td><td data-label="q">✗</td><td data-label="p 且 q">✗</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <ul>
              <li><b>真假口诀：</b>全真才真，有假则假。</li>
              <li><b>整体为真：</b>拆分为 p 真、q 真。</li>
              <li><b>整体为假：</b><b>肯一推否一</b>（已知 p 真 ⇒ q 必假；已知 q 真 ⇒ p 必假）。</li>
            </ul>
            <div className="formula">矛盾：非(p 且 q) ＝ 非p 或 非q</div>
          </div>
        </div>

        <ExerciseCard>
          <ExerciseTitle>例 4 · 联言为假：肯一推否一 &amp; 找矛盾</ExerciseTitle>
          <div className="q">
            ① 已知“小王是足球明星并且小李是网球明星”为假，且小李确实是网球明星，可推出什么？<br />
            ② 已知“小王既会唱歌又会跳舞”为假，一定为真的是什么？
          </div>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">第①题</span><div className="st-v">“p 且 q”为假 + q 真 → 肯一推否一 → p 必假，即<b>“小王不是足球明星”</b>。</div></div>
              <div className="ex-step"><span className="st-k">第②题</span><div className="st-v">“p 且 q”为假 → 其矛盾为真 → <b>“小王不会唱歌 或 不会跳舞”</b>（至少一个不会，不能单推某个一定不会）。</div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 1.3 选言命题 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.3 选言命题：p 或 q</h3>

        <h4>一、相容选言（至少一真，可以同真 · 高频）</h4>
        <p>识别词：<b>或、或者……或者……、至少有一个</b>。</p>
        <div className="grid2">
          <div>
            <table className="tight tbl-matrix">
              <thead><tr><th>p</th><th>q</th><th>p 或 q</th></tr></thead>
              <tbody>
                <tr><td data-label="p">✓</td><td data-label="q">✓</td><td data-label="p 或 q">✓</td></tr>
                <tr><td data-label="p">✓</td><td data-label="q">✗</td><td data-label="p 或 q">✓</td></tr>
                <tr><td data-label="p">✗</td><td data-label="q">✓</td><td data-label="p 或 q">✓</td></tr>
                <tr><td data-label="p">✗</td><td data-label="q">✗</td><td data-label="p 或 q"><b>✗（仅此为假）</b></td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <ul>
              <li><b>真假口诀：</b>有真则真，全假才假。</li>
              <li><b>整体为真：</b><b>否一推肯一</b>（否定一个支命题，必推出另一个为真）。</li>
              <li><b>等价转换：</b><code>p 或 q ≡ 非p → q ≡ 非q → p</code>。</li>
            </ul>
            <div className="formula">矛盾：非(p 或 q) ＝ 非p 且 非q</div>
          </div>
        </div>

        <h4>二、不相容选言（有且仅有一真 · 低频）</h4>
        <p>形式：<b>要么 p，要么 q</b>（一真一假）。其矛盾为：<b>要么“p 且 q”，要么“非p 且 非q”</b>（同真或同假）。</p>

        <h4>三、选言的下反对关系（真假话高频隐藏考点）</h4>
        <p>当真假话题限定“<b>只有一句为真</b>”却找不到矛盾时，先把假言 <code>p → q</code> 转为 <code>非p 或 q</code>，再找以下两组<b>必有 1 真</b>的下反对：</p>
        <table className="tight">
          <thead>
            <tr><th>下反对组合（必有 1 真）</th><th>为什么不能同假</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="下反对组合（必有 1 真）"><b>A 或 X</b>　↔　<b>非 A</b></td><td data-label="为什么不能同假">若“A 或 X”假，则 A 假且 X 假，此时“非 A”必真</td></tr>
            <tr><td data-label="下反对组合（必有 1 真）"><b>A 或 X</b>　↔　<b>非 A 或 X</b></td><td data-label="为什么不能同假">两句全假要求 A 既假又真，自相矛盾</td></tr>
          </tbody>
        </table>

        <ExerciseCard>
          <ExerciseTitle>例 5 · 选言下反对（假言转或）｜2023 广东事业单位</ExerciseTitle>
          <div className="q">
            已知：（1）只要甲获奖，乙就不获奖；（2）只要乙不获奖，甲就获奖；（3）甲获奖。<br />
            上述三个判断只有一真两假，由此推出：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲、乙都获奖</li>
            <li><b>B.</b> 甲、乙都未获奖</li>
            <li><b>C.</b> 甲获奖，乙未获奖</li>
            <li><b>D.</b> 甲未获奖，乙获奖</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转或</span><div className="st-v">（1）<code>甲 → 非乙</code> 等价于 <b>非甲 或 非乙</b>；（3）为 <b>甲</b>。</div></div>
              <div className="ex-step"><span className="st-k">锁定</span><div className="st-v">“非甲 或 非乙”与“甲”构成 <b>A 或 X ↔ 非A</b>（下反对，必有 1 真）。题目限定只有 1 真，故真话必在（1）（3）中 → <b>（2）必假</b>。</div></div>
              <div className="ex-step"><span className="st-k">推导</span><div className="st-v">（2）<code>非乙 → 甲</code> 为假 → 其矛盾为真 → <b>非乙 且 非甲</b>（甲、乙都未获奖）。回验：（3）假、（1）真，恰为一真 ✔。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">甲、乙都未获奖。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 6 · 选言下反对综合｜2025 浙江</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁包揽前四名，4 名观众猜测中只有 1 人为真：<br />
            观众 1：只要乙获亚军，甲就获季军；　观众 2：丙获冠军，或者丁不是第四；<br />
            观众 3：甲未获季军；　观众 4：丙获亚军。<br />
            由此可以推出：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲获得冠军</li>
            <li><b>B.</b> 乙获得第四名</li>
            <li><b>C.</b> 丙获得亚军</li>
            <li><b>D.</b> 丁获得季军</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">找关系</span><div className="st-v">观众 1 <code>乙亚 → 甲季</code> ＝ <b>非乙亚 或 甲季</b>；观众 3 ＝ <b>非甲季</b> → 构成下反对（必有 1 真）。</div></div>
              <div className="ex-step"><span className="st-k">绕开</span><div className="st-v">仅 1 真，故<b>观众 2、4 必假</b>：由 4 假得<b>丙≠亚军</b>；由 2 假（矛盾）得<b>丙≠冠军 且 丁＝第四</b>。</div></div>
              <div className="ex-step"><span className="st-k">定名次</span><div className="st-v">丁＝第四，丙非冠非亚 → <b>丙＝季军</b>；甲、乙占冠亚 → 甲确实未获季军 → <b>观众 3 为真</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">回代</span><div className="st-v">观众 3 为真 → 观众 1（<code>乙亚 → 甲季</code>）必假 → 取其矛盾得 <b>乙＝亚军 且 甲≠季军</b>。乙＝亚军、丙＝季军、丁＝第四 → <b>甲＝冠军</b>。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 1.4 假言命题 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.4 假言命题</h3>
        <div className="kp-meta">
          <div><b>核心两步：</b>① 见关联词立刻<b>翻译成箭头</b>；② 严格按<b>三大规则</b>推演，严禁生活脑补。</div>
        </div>

        <h4>第一步 · 翻译</h4>
        <table className="tight">
          <thead>
            <tr><th>题干关联词</th><th className="nowrap">翻译</th><th>口诀</th></tr>
          </thead>
          <tbody>
            <tr><td>如果A，那么B<br />只要A，就B<br />若A则B<br />A是B的<b>充分</b>条件</td><td className="nowrap" data-label="翻译"><b>A → B</b></td><td data-label="口诀">如果就，前推后</td></tr>
            <tr><td>只有A，才B<br />除非A，否则不B<br />B离不开A<br />A是B的<b>必要</b>条件</td><td className="nowrap" data-label="翻译"><b>B → A</b></td><td data-label="口诀">只有才，后推前</td></tr>
            <tr><td>除非A，否则B</td><td className="nowrap" data-label="翻译"><b>非A → B</b></td><td data-label="口诀">除非否则，否前推后</td></tr>
            <tr><td>A当且仅当B</td><td className="nowrap" data-label="翻译"><b>A ↔ B</b></td><td data-label="口诀">充要互推</td></tr>
          </tbody>
        </table>
        <div className="jingle">
          <div className="jt">✏️ 翻译口诀</div>
          <b>如果就，前推后；只有才，后推前；除非否则不，后推前；除非否则，否前推后；充前必后记心间。</b>
        </div>

        <h4>第二步 · 推理三大规则</h4>
        <div className="formula">① 逆否等价：A → B ≡ 非B → 非A</div>
        <div className="formula">② 传递串联：A → B，B → C ⇒ A → C（遇相同概念先看能否先逆否再接链）</div>
        <div className="formula">③ 有效方向：肯前必肯后、否后必否前；<span className="hl">否前、肯后一律推不出</span></div>

        <figure className="fig">
          <svg viewBox="0 0 640 258" role="img" aria-label="假言命题 A 推出 B 的四种推理方向">
            <text x={320} y={26} textAnchor="middle" fontSize={14} fontWeight="700" fill="#1e293b">A → B 的四种推理方向：只有“肯前”“否后”两种有效</text>
            <rect x={36} y={48} width={274} height={64} rx={9} fill="#d1fae5" stroke="#10b981" strokeWidth={1.6}></rect>
            <text x={173} y={74} textAnchor="middle" fontSize={14.5} fontWeight="700" fill="#065f46">肯前必肯后 ✅</text>
            <text x={173} y={96} textAnchor="middle" fontSize={12.5} fill="#047857">A 真 ⇒ B 真（有效）</text>
            <rect x={330} y={48} width={274} height={64} rx={9} fill="#d1fae5" stroke="#10b981" strokeWidth={1.6}></rect>
            <text x={467} y={74} textAnchor="middle" fontSize={14.5} fontWeight="700" fill="#065f46">否后必否前 ✅</text>
            <text x={467} y={96} textAnchor="middle" fontSize={12.5} fill="#047857">B 假 ⇒ A 假（有效）</text>
            <rect x={36} y={124} width={274} height={64} rx={9} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.6}></rect>
            <text x={173} y={150} textAnchor="middle" fontSize={14.5} fontWeight="700" fill="#475569">否前 ❌</text>
            <text x={173} y={172} textAnchor="middle" fontSize={12.5} fill="#64748b">A 假 ⇒ 推不出任何确定结论</text>
            <rect x={330} y={124} width={274} height={64} rx={9} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.6}></rect>
            <text x={467} y={150} textAnchor="middle" fontSize={14.5} fontWeight="700" fill="#475569">肯后 ❌</text>
            <text x={467} y={172} textAnchor="middle" fontSize={12.5} fill="#64748b">B 真 ⇒ 推不出任何确定结论</text>
            <text x={320} y={218} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#b45309">逆否等价：A → B ≡ 非 B → 非 A　｜　矛盾：A → B 的矛盾 = A 且 非 B</text>
            <text x={320} y={242} textAnchor="middle" fontSize={12} fill="#334155">递推：A → B，B → C ⇒ A → C　｜　等价转或：A → B ≡ 非 A 或 B</text>
          </svg>
          <figcaption>图：假言推理四方向 —— “否前”“肯后”是命题人最常设的陷阱</figcaption>
        </figure>

        <ExerciseCard>
          <ExerciseTitle>例 7 · 逆否等价与假言矛盾</ExerciseTitle>
          <div className="q">
            ① 与“不到长城非好汉”等价的是：A. 到长城就是好汉　B. 是好汉一定到过长城　C. 只有好汉才到过长城<br />
            ② 已知“如果明天下雨，那么运动会取消”为假，可推出什么？
          </div>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">第①题</span><div className="st-v">翻译：<code>非长城 → 非好汉</code>。逆否等价 → <code>好汉 → 长城</code>，即 B。（A、C 都翻译成 <code>长城 → 好汉</code>，属于肯后/否前错用。）<span className="ans-pill">选 B</span></div></div>
              <div className="ex-step"><span className="st-k">第②题</span><div className="st-v"><code>A → B</code> 为假 → 其矛盾 <b>A 且 非B</b> 为真 → <b>“明天下雨 且 运动会没有取消”</b>。（不能推“明天不下雨”。）</div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>第三步 · 全套矛盾总表</h4>
        <div className="formula">假言矛盾：非(A → B) ＝ A 且 非B　｜　假言转或：A → B ≡ 非A 或 B</div>
        <table className="tight">
          <thead>
            <tr><th className="nowrap">命题类型</th><th>原命题</th><th>矛盾命题</th></tr>
          </thead>
          <tbody>
            <tr><td className="nowrap"><b>直言命题</b></td><td data-label="原命题">所有A是B<br />所有A非B<br />某个A是B</td><td data-label="矛盾命题"><b>有些A非B</b><br /><b>有些A是B</b><br /><b>某个A非B</b></td></tr>
            <tr><td className="nowrap"><b>联言命题</b></td><td className="nowrap" data-label="原命题">p 且 q</td><td data-label="矛盾命题"><b>非p 或 非q</b>（且变或，各加非）</td></tr>
            <tr><td className="nowrap"><b>相容选言</b></td><td className="nowrap" data-label="原命题">p 或 q</td><td data-label="矛盾命题"><b>非p 且 非q</b>（或变且，各加非）</td></tr>
            <tr><td className="nowrap"><b>不相容选言</b></td><td data-label="原命题">要么 p，要么 q</td><td data-label="矛盾命题"><b>要么(p且q)，要么(非p且非q)</b></td></tr>
            <tr><td className="nowrap"><b>假言命题</b></td><td className="nowrap" data-label="原命题">p → q</td><td data-label="矛盾命题"><b>p 且 非q</b>（前真且后假）</td></tr>
          </tbody>
        </table>
      </Card>
    </>
  )
}
