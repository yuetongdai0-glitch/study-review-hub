import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'
import {
  SyllogismEx1Steps,
  SyllogismEx2Steps,
  SyllogismEx3Steps,
  SyllogismEx4Steps,
  SyllogismEx5Steps,
} from '../components/StepDiagrams'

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
          <div><b>识别：</b>题干出现多句含<b>“所有”“有些”</b>且概念反复衔接的句子。标准形：所有A是B，所有B是C ⇒ 所有A是C（B 为中项）。</div>
          <div><b>分型而治：</b>问“可以推出 / 一定为假”→ <b>结论型（画图法）</b>；问“必须补充的前提”→ <b>前提型（四条排除法）</b>。</div>
        </div>

        <h4>一、结论型 · 画图法</h4>
        <div className="jingle">
          <div className="jt">✏️ 画图口诀</div>
          <b>先画所有，再画有些；所有画圈，有些画点；圆环可空，点可放大。</b>（注：“圆环可空”＝所有不承诺存在；“点可放大”＝有些A是B ⇔ 有些B是A）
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
          <figcaption>图：三段论画图法四基本图形 —— 先画“所有”（圈），再画“有些”（点）</figcaption>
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
          <div className="a">
            <SyllogismEx1Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">画图</span><div className="st-v">“没报跳高也没报长跑”逆否为 <code>长跑 → 跳高</code>。画出两坨不交的圈：<b>短跑 ⊂ 铅球</b>，<b>长跑 ⊂ 跳高 ⊂ 跳远</b>，<b>铅球 ⊥ 跳远</b>。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、B 涉及的环状区域“圆环可空”，推不出“有的”；C 把包含方向说反了。</div></div>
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
          <div className="a">
            <SyllogismEx2Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">看点</span><div className="st-v">黑点代表“有些志愿献血者”，它位于补课圈内 → 不在结对子圈 → 必不在资助圈 → <b>有些志愿献血者没资助贫困生</b>。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B、C 以“资助”为主语，但资助圈里没有黑点，推不出；D 与黑点位置矛盾。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">仅 A 必然成立。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 3 · 问“不能推出”</ExerciseTitle>
          <div className="q">所有电竞毕业生都支持办电竞赛事，所有支持办赛事的都喜欢打游戏。有的电竞毕业生在电视台工作，电视台有 50 岁以上员工。所有 50 岁以上的人都不喜欢打游戏。<b>不能</b>推出的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 没有一个 50 岁以上的人支持办电竞赛事</li>
            <li><b>B.</b> 电视台有员工喜欢打游戏</li>
            <li><b>C.</b> 有的电竞毕业生年龄在 50 岁以上</li>
            <li><b>D.</b> 所有电竞毕业生都喜欢打游戏</li>
          </ul>
          <div className="a">
            <SyllogismEx3Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">看图</span><div className="st-v">电竞 ⊂ 支持赛事 ⊂ 打游戏，而 50 岁以上 ⊥ 打游戏 → 电竞与 50 岁以上绝无交集，故 <b>C 必假（不能推出）</b>。</div></div>
              <div className="ex-step"><span className="st-k">核对</span><div className="st-v">A、D 直接由包含与分离读出 ✔；黑点同时在电视台与打游戏圈内 → B 成立 ✔。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">不能推出的是 C。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 4 · 问“一定为假”</ExerciseTitle>
          <div className="q">所有法学学生都有法律资格证，所有法律资格证者都有教师资格证；有些法学生是公务员，有些逻辑学学生是公务员；所有逻辑学学生都未获教师资格证。一定为假的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 有人获教资但非逻辑学专业</li>
            <li><b>B.</b> 有公务员既无律证又非逻辑学</li>
            <li><b>C.</b> 有人获律证但非法学专业</li>
            <li><b>D.</b> 有人是逻辑学专业且获律证</li>
          </ul>
          <div className="a">
            <SyllogismEx4Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">看图</span><div className="st-v"><code>法学 ⊂ 律证 ⊂ 教资</code>，而 <code>逻辑学 ⊥ 教资</code> → 逻辑学与律证不可能有交集 → <b>D 必然为假</b>。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、B、C 在图上均有可落脚的空白区域，均可能为真。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">一定为假的是 D。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 5 · 只能推出“可能”</ExerciseTitle>
          <div className="q">某兴趣小组成员都是艺术特长生，有的艺术特长生体育很好，小明体育很好。可以推出：</div>
          <ul className="ex-opts">
            <li><b>A.</b> 小明是艺术特长生</li>
            <li><b>B.</b> 小明不是艺术特长生</li>
            <li><b>C.</b> 小组成员体育都很好</li>
            <li><b>D.</b> 小组成员可能体育都不好</li>
          </ul>
          <div className="a">
            <SyllogismEx5Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">看图</span><div className="st-v">兴趣小组在艺术圈内，与“体育好”可以零交叠 → <b>可能体育都不好</b>（D 成立）。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">小明只需在体育圈内，进不进艺术圈均可（A、B 均不确定）；C 把“有的”偷换为“都”。</div></div>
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
            <tr><td><b>② 量项匹配</b></td><td data-label="实操方法">所有+所有=所有；有些+所有=有些（结论是“所有”→前提不能有“有些”；两个“有些”推不出结论）</td></tr>
            <tr><td><b>③ 否定奇偶一致</b></td><td data-label="实操方法">前提否定词为奇数 → 结论否定；偶数 → 结论肯定</td></tr>
            <tr><td><b>④ 中项配“所有”</b></td><td data-label="实操方法">前提须构成 <code>____是B + 所有B____</code> 结构（B 为结论里消失的中项）</td></tr>
          </tbody>
        </table>
        <p><span className="pill pill-key">四种有效组合</span>所有A是B + 所有B是(非)C ⇒ 所有A是(非)C；有些A是B + 所有B是(非)C ⇒ 有些A是(非)C。</p>
        <p><span className="pill pill-key">两种考法</span><b>1 个前提：</b>直接套四原则补一句“所有”；<b>2 个前提：</b>先看能否构成 <code>____是X + 所有X____</code> —— <b>能接先合并</b>退回 1 前提，<b>接不上则必有一条废前提</b>（与结论无关者直接扔掉）。</p>
        <p><span className="pill pill-key">拆分结论法</span>把结论在“是/非”前拆开，补成 <code>是X + 所有X____</code>，对照已有前提即可秒锁待补项。</p>

        <h4>四、高频句式等价转换（全模块通用）</h4>
        <table className="tight">
          <thead>
            <tr><th>原句</th><th>等价标准句式</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="原句">有些 A 是 B　／　所有 A 非 B</td><td data-label="等价标准句式"><b>有些 B 是 A</b>　／　<b>所有 B 非 A</b>（主谓直接互换）</td></tr>
            <tr><td data-label="原句">所有 A 是 B</td><td data-label="等价标准句式"><b>所有非 B 是非 A</b>（逆否等价）</td></tr>
            <tr><td data-label="原句">没有 A 是 B　／　没有 A 不是 B</td><td data-label="等价标准句式"><b>所有 A 非 B</b>　／　<b>所有 A 是 B</b></td></tr>
            <tr><td data-label="原句">A 不都是 B　／　并非 + 原句</td><td data-label="等价标准句式"><b>有些 A 非 B</b>　／　去“并非”，量项联项同时取反</td></tr>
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
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">前提：<code>有些 A 是 B</code>；结论（“不都是”＝有些非）：<code>有些 A 非 C</code>。</div></div>
              <div className="ex-step"><span className="st-k">套原则</span><div className="st-v">缺概念 B、C；结论“有些”已有“有些”→ 补“所有”；结论 1 否定 → 补 1 否定；中项 B 配“所有”→ <b>所有 B 非 C</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">即“所有涉及个人信息安全的都不可以外包”。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 7 · 1 个前提（需互换“有些”）</ExerciseTitle>
          <div className="q">有些德国啤酒是纯生的，因此，有些纯生啤酒口感好。需要的前提是：</div>
          <ul className="ex-opts">
            <li><b>A.</b> 不是所有纯生口感都好</li>
            <li><b>B.</b> 所有口感好的都是德国啤酒</li>
            <li><b>C.</b> 有些德国啤酒口感好</li>
            <li><b>D.</b> 所有德国啤酒口感都好</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转换</span><div className="st-v">前提“有些德国(A)是纯生(B)”等价互换为 <code>有些 B 是 A</code>；结论为 <code>有些 B 是 C(口感好)</code>。</div></div>
              <div className="ex-step"><span className="st-k">补桥</span><div className="st-v">中项为 A，须补 <b>所有 A 是 C</b>（所有德国啤酒口感都好）。B 方向反，C 两个“有些”接不上。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">补“所有德国啤酒口感都好”。<span className="ans-pill">选 D</span></div></div>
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
              <div className="ex-step"><span className="st-k">先合并</span><div className="st-v">“有些医生是教授”+“所有教授获博士”满足 <code>是X+所有X</code> → 合并为 <b>有些医生获博士</b>。</div></div>
              <div className="ex-step"><span className="st-k">再补桥</span><div className="st-v">由“有些医生获博士”推“有些医生是党员”，须补 <b>所有获博士的都是党员</b>（A 方向反，C、D 缺“所有”）。</div></div>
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
              <div className="ex-step"><span className="st-k">判废句</span><div className="st-v">“所有教师有本科学历”与结论中“党员”无关且无法将“志愿者”接上“党员”，属于废前提，直接扔掉。</div></div>
              <div className="ex-step"><span className="st-k">补桥</span><div className="st-v">留下“有些教师是志愿者”推“有些志愿者是党员”→ 补 <b>所有志愿者都是党员</b>（D 只能推出“有些教师是党员”，与结论偷换主语）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">正确前提为 B。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <div className="jingle">
          <div className="jt">✏️ 三段论一句话总结</div>
          <b>问结论就画圈（先所有后有些，圈可空、点可放大）；问前提就排除（概念各两次、所有配所有、否定看奇偶、中项配“所有”）。</b>
        </div>
      </Card>
    </>
  )
}
