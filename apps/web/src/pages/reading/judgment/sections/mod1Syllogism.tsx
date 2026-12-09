import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'

/**
 * 模块一 · 第三阶：1.8 三段论
 *
 * @returns 三段论正文。
 */
export default function Mod1Syllogism(): ReactElement {
  return (
    <>
      {/* 1.8 三段论 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.8 三段论</h3>
        <div className="kp-meta">
          <div><b>识别：</b>题干出现多句含<b>「所有」「有些」</b>且概念反复衔接的句子。标准形：所有A是B，所有B是C ⇒ 所有A是C（B 为中项）。</div>
          <div><b>分型而治：</b>问「可以推出 / 一定为假」→ <b>结论型（画图法）</b>；问「必须补充的前提」→ <b>前提型（四条排除法）</b>。</div>
        </div>

        <h4>一、结论型 · 画图法</h4>
        <div className="jingle">
          <div className="jt">✏️ 画图口诀</div>
          <b>先画所有，再画有些；所有画圈，有些画点；圆环可空，点可放大。</b>（注：「圆环可空」＝所有不承诺存在；「点可放大」＝有些A是B ⇔ 有些B是A）
        </div>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '130px' }}>命题</th><th>画法</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="命题"><b>所有 A 是 B</b></td><td data-label="画法">画 A 圈，<b>整个塞进 B 圈内</b></td></tr>
            <tr><td data-label="命题"><b>所有 A 非 B</b></td><td data-label="画法">A、B 两圈<b>完全分离</b></td></tr>
            <tr><td data-label="命题"><b>有些 A 是 B</b></td><td data-label="画法">A、B 两圈相交，在<b>重叠处打黑点</b></td></tr>
            <tr><td data-label="命题"><b>有些 A 非 B</b></td><td data-label="画法">在 <b>A 圈内、B 圈外</b>打黑点</td></tr>
          </tbody>
        </table>

        <figure className="fig fig-narrow">
          <svg viewBox="0 0 300 620" role="img" aria-label="三段论画图法：四种命题的画法">
            <text x={150} y={18} textAnchor="middle" fontSize={13} fontWeight="700" fill="#1e293b">三段论画图法：四种命题怎么画</text>
            <text x={12} y={46} fontSize={12.5} fontWeight="700" fill="#1e3a8a">① 所有 A 是 B —— A 圈塞进 B 圈</text>
            <circle cx={150} cy={123} r={52} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.6} />
            <circle cx={150} cy={109} r={25} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={1.5} />
            <text x={150} y={114} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#0c2d6b">A</text>
            <text x={150} y={157} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#1d4ed8">B</text>
            <text x={12} y={204} fontSize={12.5} fontWeight="700" fill="#1e3a8a">② 所有 A 非 B —— 两个圈分离</text>
            <circle cx={105} cy={280} r={44} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.6} />
            <text x={105} y={285} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#0c2d6b">A</text>
            <circle cx={205} cy={280} r={44} fill="#e2e8f0" stroke="#64748b" strokeWidth={1.6} />
            <text x={205} y={285} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#334155">B</text>
            <text x={12} y={362} fontSize={12.5} fontWeight="700" fill="#065f46">③ 有些 A 是 B —— 两圈相交、重叠处打点</text>
            <circle cx={128} cy={438} r={46} fill="#d1fae5" stroke="#10b981" strokeWidth={1.6} />
            <circle cx={182} cy={438} r={46} fill="#a7f3d0" stroke="#059669" strokeWidth={1.6} />
            <circle cx={155} cy={438} r={5.5} fill="#065f46" />
            <text x={106} y={443} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#065f46">A</text>
            <text x={206} y={443} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#065f46">B</text>
            <text x={12} y={520} fontSize={12.5} fontWeight="700" fill="#065f46">④ 有些 A 非 B —— 点在 A 圈内、B 圈外</text>
            <circle cx={112} cy={572} r={44} fill="#d1fae5" stroke="#10b981" strokeWidth={1.6} />
            <circle cx={212} cy={572} r={44} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={1.6} />
            <circle cx={112} cy={572} r={5.5} fill="#065f46" />
            <text x={132} y={577} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#065f46">A</text>
            <text x={212} y={577} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#334155">B</text>
          </svg>
          <figcaption>图：三段论画图法四基本图形 —— 先画「所有」（圈），再画「有些」（点）</figcaption>
        </figure>

        <h4>二、结论型精选例题（看图读答案）</h4>
        <ExerciseCard>
          <ExerciseTitle>例 1 · 链条串联（两坨圈分离）</ExerciseTitle>
          <div className="q">所有报名短跑的都报名铅球，所有报名跳远的都没报名铅球，报名跳高的也都报名了跳远，没报名跳高的也没报名长跑。可以得出：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 有的报名铅球的没报名短跑</li>
            <li><b>B.</b> 有的报名跳高的没参加长跑</li>
            <li><b>C.</b> 所有报名跳远的都报名长跑</li>
            <li><b>D.</b> 所有报名短跑的都没报名长跑</li>
          </ul>
          <figure className="fig">
            <svg viewBox="0 0 660 352" role="img" aria-label="例 1 画图法：短跑圈套在铅球圈里；跳远、跳高、长跑三层同心圈，与铅球圈完全分离">
              <text x={330} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e293b">两坨圈完全分离，短跑与长跑零交集</text>
              <text x={150} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">① 短跑 ⊂ 铅球</text>
              <text x={480} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">② 长跑 ⊂ 跳高 ⊂ 跳远</text>
              <circle cx={150} cy={176} r={96} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.8} />
              <circle cx={150} cy={156} r={36} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={1.6} />
              <text x={150} y={161} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#0c2d6b">短跑</text>
              <text x={150} y={248} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1d4ed8">铅球</text>
              <circle cx={480} cy={176} r={96} fill="#e7f8ef" stroke="#10b981" strokeWidth={1.8} />
              <circle cx={480} cy={176} r={64} fill="#bdf0d5" stroke="#059669" strokeWidth={1.6} />
              <circle cx={480} cy={176} r={34} fill="#7fe0b4" stroke="#047857" strokeWidth={1.6} />
              <text x={480} y={181} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#064e3b">长跑</text>
              <text x={480} y={227} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065f46">跳高</text>
              <text x={480} y={263} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#047857">跳远</text>
              <line x1={315} y1={92} x2={315} y2={262} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
              <rect x={285} y={165} width={60} height={22} rx={6} fill="#ffffff" stroke="#fca5a5" strokeWidth={1} />
              <text x={315} y={180} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#b91c1c">不相交</text>
              <rect x={36} y={292} width={588} height={50} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1} />
              <text x={330} y={312} textAnchor="middle" fontSize={11.8} fill="#334155">短跑全在铅球圈内，长跑全在跳远圈内，而铅球与跳远分离</text>
              <text x={330} y={331} textAnchor="middle" fontSize={11.8} fontWeight={700} fill="#b91c1c">⇒ 短跑者一定都没报名长跑 ⇒ 选 D</text>
            </svg>
            <figcaption>图：例 1 —— 逆否「非跳高→非长跑」得「长跑 ⊂ 跳高」，两坨圈分离</figcaption>
          </figure>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">画图</span><div className="st-v">「没报跳高也没报长跑」逆否为 <code>长跑 → 跳高</code>。画出两坨不交的圈：<b>短跑 ⊂ 铅球</b>，<b>长跑 ⊂ 跳高 ⊂ 跳远</b>，<b>铅球 ⊥ 跳远</b>。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、B 涉及的环状区域「圆环可空」，推不出「有的」；C 把包含方向说反了。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">短跑圈与长跑圈完全隔开，D 必然成立。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 先圈后点（有些 + 所有综合）</ExerciseTitle>
          <div className="q">有些志愿献血教师免费补课，凡资助贫困生的教师都结成帮困对子，所有免费补课的教师都没结成帮困对子。一定为真的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 有些志愿献血的教师没有资助贫困生</li>
            <li><b>B.</b> 有些资助了贫困生的教师没有志愿献血</li>
            <li><b>C.</b> 有些资助了贫困生的教师经常志愿献血</li>
            <li><b>D.</b> 有些志愿献血的教师结成了帮困对子</li>
          </ul>
          <figure className="fig">
            <svg viewBox="0 0 660 360" role="img" aria-label="例 2 画图法：志愿献血圈与免费补课圈相交并打点；补课圈与结对子圈分离；资助圈套在结对子圈里">
              <text x={330} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e293b">先画所有（圈），再画有些（点）</text>
              <text x={330} y={48} textAnchor="middle" fontSize={11.5} fill="#475569">「资助 ⊆ 结对子」＋「补课 ⊥ 结对子」＋「有些志愿献血者在补课」</text>
              <circle cx={130} cy={182} r={78} fill="#dbeafe" fillOpacity={0.85} stroke="#2563eb" strokeWidth={1.8} />
              <circle cx={232} cy={182} r={78} fill="#d1fae5" fillOpacity={0.8} stroke="#10b981" strokeWidth={1.8} />
              <circle cx={500} cy={182} r={92} fill="#f1f5f9" stroke="#64748b" strokeWidth={1.8} />
              <circle cx={500} cy={160} r={42} fill="#e2e8f0" stroke="#334155" strokeWidth={1.6} />
              <circle cx={181} cy={182} r={13} fill="none" stroke="#dc2626" strokeWidth={1.4} />
              <circle cx={181} cy={182} r={6} fill="#0f172a" />
              <text x={181} y={216} textAnchor="middle" fontSize={11} fontWeight={700} fill="#b91c1c" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">有些</text>
              <text x={104} y={187} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">志愿献血</text>
              <text x={266} y={187} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">免费补课</text>
              <text x={500} y={165} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1e293b">资助</text>
              <text x={500} y={256} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">结对子</text>
              <line x1={336} y1={150} x2={390} y2={150} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
              <line x1={336} y1={214} x2={390} y2={214} stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="4 4" />
              <text x={363} y={187} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#b91c1c">不相交</text>
              <rect x={36} y={290} width={588} height={54} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1} />
              <text x={330} y={311} textAnchor="middle" fontSize={11.8} fill="#334155">黑点落在「志愿献血 ∩ 补课」里，必然不在结对子圈与资助圈内</text>
              <text x={330} y={331} textAnchor="middle" fontSize={11.8} fontWeight={700} fill="#b91c1c">⇒ 有些志愿献血的教师没有资助贫困生 ⇒ 选 A</text>
            </svg>
            <figcaption>图：例 2 —— 黑点只能顺着它所在的集合往外读</figcaption>
          </figure>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">看点</span><div className="st-v">黑点代表「有些志愿献血者」，它位于补课圈内 → 不在结对子圈 → 必不在资助圈 → <b>有些志愿献血者没资助贫困生</b>。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B、C 以「资助」为主语，但资助圈里没有黑点，推不出；D 与黑点位置矛盾。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">仅 A 必然成立。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 3 · 问「不能推出」</ExerciseTitle>
          <div className="q">所有电竞毕业生都支持办电竞赛事，所有支持办赛事的都喜欢打游戏。有的电竞毕业生在电视台工作，电视台有 50 岁以上员工。所有 50 岁以上的人都不喜欢打游戏。<b>不能</b>推出的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 没有一个 50 岁以上的人支持办电竞赛事</li>
            <li><b>B.</b> 电视台有员工喜欢打游戏</li>
            <li><b>C.</b> 有的电竞毕业生年龄在 50 岁以上</li>
            <li><b>D.</b> 所有电竞毕业生都喜欢打游戏</li>
          </ul>
          <figure className="fig">
            <svg viewBox="0 0 660 340" role="img" aria-label="例 3 画图法：电竞圈套在支持赛事圈里，支持赛事圈套在打游戏圈里；50 岁以上圈与打游戏圈分离；电视台圈与电竞圈相交打点">
              <text x={330} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e293b">三圈套成链，「50 岁以上」完全在链外</text>
              <circle cx={180} cy={180} r={88} fill="#dbeafe" fillOpacity={0.9} stroke="#2563eb" strokeWidth={1.8} />
              <circle cx={180} cy={180} r={64} fill="#c7ddfd" stroke="#1d4ed8" strokeWidth={1.6} />
              <circle cx={180} cy={180} r={42} fill="#93c5fd" stroke="#1e40af" strokeWidth={1.6} />
              <circle cx={288} cy={180} r={88} fill="#f1f5f9" fillOpacity={0.55} stroke="#64748b" strokeWidth={1.7} strokeDasharray="6 4" />
              <circle cx={322} cy={208} r={40} fill="#e2e8f0" fillOpacity={0.9} stroke="#334155" strokeWidth={1.6} />
              <circle cx={212} cy={180} r={9} fill="none" stroke="#dc2626" strokeWidth={1.4} />
              <circle cx={212} cy={180} r={4.5} fill="#0f172a" />
              <text x={176} y={186} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0c2d6b">电竞</text>
              <text x={180} y={230} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1d4ed8">支持赛事</text>
              <text x={180} y={258} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1e40af">打游戏</text>
              <text x={288} y={116} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#334155">电视台</text>
              <text x={322} y={213} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#334155">50 岁以上</text>
              <rect x={40} y={288} width={580} height={44} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1} />
              <text x={330} y={315} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#b91c1c">「电竞」在「打游戏」内，「50 岁以上」在「打游戏」外 ⇒ 两者零交集 ⇒ C 必假</text>
            </svg>
            <figcaption>图：例 3 —— 电竞 ⊂ 支持赛事 ⊂ 打游戏，50 岁以上 ⊥ 打游戏</figcaption>
          </figure>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">看图</span><div className="st-v">电竞 ⊂ 支持赛事 ⊂ 打游戏，而 50 岁以上 ⊥ 打游戏 → 电竞与 50 岁以上绝无交集，故 <b>C 必假（不能推出）</b>。</div></div>
              <div className="ex-step"><span className="st-k">核对</span><div className="st-v">A、D 直接由包含与分离读出 ✔；黑点同时在电视台与打游戏圈内 → B 成立 ✔。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">不能推出的是 C。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 4 · 问「一定为假」</ExerciseTitle>
          <div className="q">所有法学学生都有法律资格证，所有法律资格证者都有教师资格证；有些法学生是公务员，有些逻辑学学生是公务员；所有逻辑学学生都未获教师资格证。一定为假的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 有人获教资但非逻辑学专业</li>
            <li><b>B.</b> 有公务员既无律证又非逻辑学</li>
            <li><b>C.</b> 有人获律证但非法学专业</li>
            <li><b>D.</b> 有人是逻辑学专业且获律证</li>
          </ul>
          <figure className="fig">
            <svg viewBox="0 0 660 330" role="img" aria-label="例 4 画图法：法学圈套在法律资格圈里，法律资格圈套在教师资格圈里；逻辑学圈在教师资格圈外；公务员集合横跨两侧各打一个点">
              <text x={330} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e293b">三层套圈 + 完全分离的逻辑学圈</text>
              <circle cx={200} cy={158} r={94} fill="#dbeafe" fillOpacity={0.9} stroke="#2563eb" strokeWidth={1.8} />
              <circle cx={200} cy={158} r={66} fill="#c7ddfd" stroke="#1d4ed8" strokeWidth={1.6} />
              <circle cx={200} cy={178} r={44} fill="#93c5fd" stroke="#1e40af" strokeWidth={1.6} />
              <circle cx={470} cy={165} r={58} fill="#e7f8ef" stroke="#10b981" strokeWidth={1.8} />
              <rect x={115} y={200} width={450} height={62} rx={12} fill="none" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="6 4" />
              <circle cx={222} cy={208} r={7} fill="none" stroke="#dc2626" strokeWidth={1.3} />
              <circle cx={222} cy={208} r={4} fill="#0f172a" />
              <circle cx={456} cy={208} r={7} fill="none" stroke="#dc2626" strokeWidth={1.3} />
              <circle cx={456} cy={208} r={4} fill="#0f172a" />
              <text x={200} y={183} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0c2d6b">法学</text>
              <text x={200} y={120} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1d4ed8">法律资格</text>
              <text x={200} y={86} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1e40af">教师资格</text>
              <text x={470} y={170} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">逻辑学</text>
              <text x={340} y={238} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#334155">公务员</text>
              <rect x={40} y={272} width={580} height={44} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1} />
              <text x={330} y={299} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#b91c1c">法律资格 ⊂ 教师资格 ⊥ 逻辑学 ⇒ 逻辑学与法律资格绝无交集 ⇒ D 必假</text>
            </svg>
            <figcaption>图：例 4 —— 法律资格与逻辑学完全分离，D 对应的区域不存在</figcaption>
          </figure>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">看图</span><div className="st-v"><code>法学 ⊂ 律证 ⊂ 教资</code>，而 <code>逻辑学 ⊥ 教资</code> → 逻辑学与律证不可能有交集 → <b>D 必然为假</b>。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、B、C 在图上均有可落脚的空白区域，均可能为真。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">一定为假的是 D。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 5 · 只能推出「可能」</ExerciseTitle>
          <div className="q">某兴趣小组成员都是艺术特长生，有的艺术特长生体育很好，小明体育很好。可以推出：</div>
          <ul className="ex-opts">
            <li><b>A.</b> 小明是艺术特长生</li>
            <li><b>B.</b> 小明不是艺术特长生</li>
            <li><b>C.</b> 小组成员体育都很好</li>
            <li><b>D.</b> 小组成员可能体育都不好</li>
          </ul>
          <figure className="fig">
            <svg viewBox="0 0 660 296" role="img" aria-label="例 5 画图法：兴趣小组圈套在艺术特长生圈里，体育好圈只与艺术特长生圈部分相交，小明这个点只落在体育好圈里">
              <text x={330} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e293b">「有的」仅占交叠处，兴趣小组可完全避开「体育好」</text>
              <circle cx={250} cy={136} r={92} fill="#dbeafe" fillOpacity={0.9} stroke="#2563eb" strokeWidth={1.8} />
              <circle cx={210} cy={126} r={40} fill="#93c5fd" stroke="#1e40af" strokeWidth={1.6} />
              <circle cx={393} cy={136} r={80} fill="#d1fae5" fillOpacity={0.7} stroke="#10b981" strokeWidth={1.8} />
              <circle cx={433} cy={106} r={10} fill="none" stroke="#dc2626" strokeWidth={1.3} />
              <circle cx={433} cy={106} r={5} fill="#0f172a" />
              <text x={210} y={131} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0c2d6b">兴趣小组</text>
              <text x={250} y={212} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1e40af">艺术特长生</text>
              <text x={393} y={199} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">体育好</text>
              <text x={433} y={94} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#b91c1c" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">小明</text>
              <rect x={40} y={236} width={580} height={44} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1} />
              <text x={330} y={263} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#b91c1c">兴趣小组可与「体育好」零交集 ⇒ 只能推出「可能都不好」⇒ D</text>
            </svg>
            <figcaption>图：例 5 —— 兴趣小组完全可落在未交叠区域；小明可在交叠内也可在交叠外</figcaption>
          </figure>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">看图</span><div className="st-v">兴趣小组在艺术圈内，与「体育好」可以零交叠 → <b>可能体育都不好</b>（D 成立）。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">小明只需在体育圈内，进不进艺术圈均可（A、B 均不确定）；C 把「有的」偷换为「都」。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有可能性的 D 必然成立。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>三、前提型 · 四条排除原则 + 拆分结论法</h4>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '160px' }}>排除原则</th><th>实操方法</th></tr>
          </thead>
          <tbody>
            <tr><td><b>① 三概念各现两次</b></td><td data-label="实操方法">前提+结论里 A、B、C 应各现两次；只现一次的两个概念就是待补项</td></tr>
            <tr><td><b>② 量项匹配</b></td><td data-label="实操方法">所有+所有=所有；有些+所有=有些（结论是「所有」→前提不能有「有些」；两个「有些」推不出结论）</td></tr>
            <tr><td><b>③ 否定奇偶一致</b></td><td data-label="实操方法">前提否定词为奇数 → 结论否定；偶数 → 结论肯定</td></tr>
            <tr><td><b>④ 中项配「所有」</b></td><td data-label="实操方法">前提须构成 <code>____是B + 所有B____</code> 结构（B 为结论里消失的中项）</td></tr>
          </tbody>
        </table>
        <p><span className="pill pill-key">四种有效组合</span>所有A是B + 所有B是(非)C ⇒ 所有A是(非)C；有些A是B + 所有B是(非)C ⇒ 有些A是(非)C。</p>
        <p><span className="pill pill-key">两种考法</span><b>1 个前提：</b>直接套四原则补一句「所有」；<b>2 个前提：</b>先看能否构成 <code>____是X + 所有X____</code> —— <b>能接先合并</b>退回 1 前提，<b>接不上则必有一条废前提</b>（与结论无关者直接扔掉）。</p>
        <p><span className="pill pill-key">拆分结论法</span>把结论在「是/非」前拆开，补成 <code>是X + 所有X____</code>，对照已有前提即可秒锁待补项。</p>

        <h4>四、高频句式等价转换（全模块通用）</h4>
        <table className="tight">
          <thead>
            <tr><th>原句</th><th>等价标准句式</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="原句">有些 A 是 B　／　所有 A 非 B</td><td data-label="等价标准句式"><b>有些 B 是 A</b>　／　<b>所有 B 非 A</b>（主谓直接互换）</td></tr>
            <tr><td data-label="原句">所有 A 是 B</td><td data-label="等价标准句式"><b>所有非 B 是非 A</b>（逆否等价）</td></tr>
            <tr><td data-label="原句">没有 A 是 B　／　没有 A 不是 B</td><td data-label="等价标准句式"><b>所有 A 非 B</b>　／　<b>所有 A 是 B</b></td></tr>
            <tr><td data-label="原句">A 不都是 B　／　并非 + 原句</td><td data-label="等价标准句式"><b>有些 A 非 B</b>　／　去「并非」，量项联项同时取反</td></tr>
          </tbody>
        </table>

        <h4>五、前提型精选例题</h4>
        <ExerciseCard>
          <ExerciseTitle>例 6 · 1 个前提（含否定转换）</ExerciseTitle>
          <div className="q">有些通信网络维护涉及个人信息安全，因而，不是所有通信网络维护都可以外包。最能加强（补充前提）的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 通信网络维护不涉及个人信息安全</li>
            <li><b>B.</b> 所有涉及个人信息安全的都不可以外包</li>
            <li><b>C.</b> 不是所有涉及个人信息安全的都可以外包</li>
            <li><b>D.</b> 不是所有通信网络维护都涉及个人信息安全</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">前提：<code>有些 A 是 B</code>；结论（「不都是」＝有些非）：<code>有些 A 非 C</code>。</div></div>
              <div className="ex-step"><span className="st-k">套原则</span><div className="st-v">缺概念 B、C；结论「有些」已有「有些」→ 补「所有」；结论 1 否定 → 补 1 否定；中项 B 配「所有」→ <b>所有 B 非 C</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">即「所有涉及个人信息安全的都不可以外包」。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 7 · 1 个前提（需互换「有些」）</ExerciseTitle>
          <div className="q">有些德国啤酒是纯生的，因此，有些纯生啤酒口感好。需要的前提是：</div>
          <ul className="ex-opts">
            <li><b>A.</b> 不是所有纯生口感都好</li>
            <li><b>B.</b> 所有口感好的都是德国啤酒</li>
            <li><b>C.</b> 有些德国啤酒口感好</li>
            <li><b>D.</b> 所有德国啤酒口感都好</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转换</span><div className="st-v">前提「有些德国(A)是纯生(B)」等价互换为 <code>有些 B 是 A</code>；结论为 <code>有些 B 是 C(口感好)</code>。</div></div>
              <div className="ex-step"><span className="st-k">补桥</span><div className="st-v">中项为 A，须补 <b>所有 A 是 C</b>（所有德国啤酒口感都好）。B 方向反，C 两个「有些」接不上。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">补「所有德国啤酒口感都好」。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 8 · 2 个前提（能接 → 先合并）</ExerciseTitle>
          <div className="q">有些医生是教授，所有教授都获得过博士学位。因此，有些医生是党员。必须补充的前提是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 所有党员都获得过博士学位</li>
            <li><b>B.</b> 所有获得过博士学位的人都是党员</li>
            <li><b>C.</b> 有些获得过博士学位的人是党员</li>
            <li><b>D.</b> 有些教授是党员</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">先合并</span><div className="st-v">「有些医生是教授」+「所有教授获博士」满足 <code>是X+所有X</code> → 合并为 <b>有些医生获博士</b>。</div></div>
              <div className="ex-step"><span className="st-k">再补桥</span><div className="st-v">由「有些医生获博士」推「有些医生是党员」，须补 <b>所有获博士的都是党员</b>（A 方向反，C、D 缺「所有」）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">补充 B 即可串通。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 9 · 2 个前提（接不上 → 扔废前提）</ExerciseTitle>
          <div className="q">有些教师是志愿者，所有教师都有本科学历。因此，有些志愿者是党员。必须补充的前提是：</div>
          <ul className="ex-opts">
            <li><b>A.</b> 所有党员都是志愿者</li>
            <li><b>B.</b> 所有志愿者都是党员</li>
            <li><b>C.</b> 有些党员是教师</li>
            <li><b>D.</b> 所有教师都是党员</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">判废句</span><div className="st-v">「所有教师有本科学历」与结论中「党员」无关且无法将「志愿者」接上「党员」，属于废前提，直接扔掉。</div></div>
              <div className="ex-step"><span className="st-k">补桥</span><div className="st-v">留下「有些教师是志愿者」推「有些志愿者是党员」→ 补 <b>所有志愿者都是党员</b>（D 只能推出「有些教师是党员」，与结论偷换主语）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">正确前提为 B。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <div className="jingle">
          <div className="jt">✏️ 三段论一句话总结</div>
          <b>问结论就画圈（先所有后有些，圈可空、点可放大）；问前提就排除（概念各两次、所有配所有、否定看奇偶、中项配「所有」）。</b>
        </div>
      </Card>
    </>
  )
}
