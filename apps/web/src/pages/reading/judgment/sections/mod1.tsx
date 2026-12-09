import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'
import Mod1Basics from './mod1Basics'
import Mod1Truth from './mod1Truth'
import Mod1Syllogism from './mod1Syllogism'
import Mod1Plain from './mod1Plain'

/**
 * 模块一 · 必然性推理（逻辑判断）
 *
 * @returns 该节正文（按学习阶梯组装：基础命题 → 找矛盾/综合推理 → 真假话/三段论 → 朴素/一拖N/万金油）。
 */
export default function S3(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        特点：规则明确、答案唯一，练熟后准确率最高。通用四步：<b>识别题型 → 翻译符号 → 套用规则 → 锁定答案</b>。
      </div>

      {/* 第一阶：1.1–1.4 基础命题 */}
      <Mod1Basics />

      {/* 第二阶：1.5 直接找矛盾 + 1.6 综合推理 */}
      <div className="stage-bar">
        <span className="stage-no">第二阶</span>
        <span>矛盾应用与综合推理</span>
        <span className="stage-sub">直接用第一阶的翻译与矛盾规则解题，先单句后多句串联</span>
      </div>

      {/* 1.5 直接找矛盾 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.5 直接找矛盾（知假求真 / 知真求假）</h3>
        <div className="kp-meta">
          <div><b>识别问法：</b>「上述为假，哪项为真」「反对/否认题干」「哪项不可能为真 / 说明没兑现承诺」。</div>
          <div><b>解题核心：</b><b>单句直接找矛盾</b>（见 1.4 矛盾总表）；<b>多句先串联成链，再盯头尾找矛盾</b>。</div>
        </div>

        <ExerciseCard>
          <ExerciseTitle>例 1 · 多句串联找矛盾（不可能为真）｜2024 江苏</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁报名参加培训，要求如下：<br />
            ① 只有乙参加，甲才参加；　② 如果丙参加，那么丁不参加；　③ 如果乙参加，那么丙也参加。<br />
            以下哪项<b>不可能为真</b>？
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲和丙参加</li>
            <li><b>B.</b> 丁参加，乙不参加</li>
            <li><b>C.</b> 甲和丁参加</li>
            <li><b>D.</b> 甲参加，丁不参加</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">① <code>甲 → 乙</code>；② <code>丙 → 非丁</code>；③ <code>乙 → 丙</code>。</div></div>
              <div className="ex-step"><span className="st-k">串联</span><div className="st-v">合并为一条长链：<b>甲 → 乙 → 丙 → 非丁</b>，头尾即 <code>甲 → 非丁</code>。</div></div>
              <div className="ex-step"><span className="st-k">找矛盾</span><div className="st-v">问「不可能为真」＝ 找 <code>甲 → 非丁</code> 的矛盾 ＝ <b>甲 且 丁</b>（甲参加且丁参加）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">C 与链条头尾直接矛盾；A、B、D 均与链条兼容。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 假言矛盾（p → q 与 p 且 非q）</ExerciseTitle>
          <div className="q">
            从陈、姜、曾、丁 4 人中选人，4 人猜测中只有 1 人猜对：<br />
            陈：「我不会入选。」　姜：「如果我入选，则小曾会入选。」<br />
            曾：「除非小丁入选，否则小姜不入选。」　丁：「小姜会入选但小曾不会入选。」<br />
            必然为真的是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 小陈、小姜会入选</li>
            <li><b>B.</b> 小陈、小丁会入选</li>
            <li><b>C.</b> 小姜、小曾会入选</li>
            <li><b>D.</b> 小姜、小丁会入选</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">陈：<code>非陈</code>；姜：<code>姜 → 曾</code>；曾：<code>姜 → 丁</code>；丁：<code>姜 且 非曾</code>。</div></div>
              <div className="ex-step"><span className="st-k">找矛盾</span><div className="st-v">姜（<code>姜 → 曾</code>）与丁（<code>姜 且 非曾</code>）互为矛盾，必一真一假 → 唯一真话在姜、丁之间 → <b>陈、曾必假</b>。</div></div>
              <div className="ex-step"><span className="st-k">取反</span><div className="st-v">陈假 ⇒ <b>小陈入选</b>；曾假（<code>姜 → 丁</code> 取矛盾）⇒ <b>小姜入选 且 小丁不入选</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">小陈、小姜必然入选。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 1.6 综合推理 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.6 综合推理（多条件连锁 · 三档递进）</h3>
        <div className="kp-meta">
          <div><b>识别特征：</b>① 题干含多句假言命题；② 选项多为具体事实；③ 问法多为「知真求真」（默认条件全真）。</div>
          <div><b>三档破题顺序：</b><b>确定信息 → 数量限定 → 假设 / 二难</b>（前一档能解绝不跳下一档）。</div>
        </div>

        <h4>先判推演方向</h4>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '120px' }}>方向</th><th>问法特征</th><th>破题动作</th></tr>
          </thead>
          <tbody>
            <tr><td><b>给前提推结论</b></td><td data-label="问法">「由此可以推出」</td><td data-label="做法">先翻译，再按三档顺序顺推到底</td></tr>
            <tr><td><b>给结论推前提</b></td><td data-label="问法">「需补充哪项前提才能推出……」</td><td data-label="做法">把结论当已知倒推，或结合选项代入（优先留意「箭头前后与已知/结论对应」的选项）</td></tr>
          </tbody>
        </table>

        <h4>第一档 · 有确定信息 → 从确定信息顺推</h4>
        <p>找到题干直接给出的<b>确定事实</b>，找含该概念的假言句，只做<b>肯前</b>或<b>否后否前</b>一路推到底。</p>
        <ExerciseCard>
          <ExerciseTitle>例 1 · 确定信息连锁逆否｜2024 陕西事业单位</ExerciseTitle>
          <div className="q">
            小乔如果去哈尔滨，就要去冰雪大世界和中央大街；只有和小刘同游，小乔才会去冰雪大世界或圣·索菲亚大教堂；如果和小刘同游，小乔一定要和小刘做约定；如果做约定，则小刘这个冬天一定要有时间。遗憾的是，小刘这个冬天因紧急任务没有时间。<br />
            由此可以推出：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 小乔去中央大街</li>
            <li><b>B.</b> 小乔去冰雪大世界</li>
            <li><b>C.</b> 小乔没有去哈尔滨</li>
            <li><b>D.</b> 小乔去圣·索菲亚大教堂</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">① <code>哈尔滨 → 冰雪 且 中央</code>；② <code>冰雪 或 索菲亚 → 同游</code>；③ <code>同游 → 约定</code>；④ <code>约定 → 有时间</code>。</div></div>
              <div className="ex-step"><span className="st-k">起点</span><div className="st-v">确定信息＝<b>小刘没时间</b>。</div></div>
              <div className="ex-step"><span className="st-k">逆否链</span><div className="st-v">没时间 → ④否后得<b>没约定</b> → ③否后得<b>没同游</b> → ②否后得<b>非(冰雪或索菲亚)＝不去冰雪 且 不去索菲亚</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">收口</span><div className="st-v">不去冰雪 → 「冰雪 且 中央」为假 → ①否后得<b>不去哈尔滨</b>。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 双确定信息各推一条链｜2023 安徽事业单位</ExerciseTitle>
          <div className="q">
            邀请云、苏、潘、葛、奚五人参加派对，已知：<br />
            （1）只有云参加，苏、潘、葛才会都跟着参加；　（2）如果苏不参加，则潘也不参加；<br />
            （3）如果潘不参加，则奚也不参加；　（4）云没参加；　（5）奚参加了。<br />
            由此可以推出：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 苏、潘、葛都参加了</li>
            <li><b>B.</b> 苏和潘都参加了</li>
            <li><b>C.</b> 潘和葛都参加了</li>
            <li><b>D.</b> 苏和葛都参加了</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">（1）<code>苏 且 潘 且 葛 → 云</code>；（2）<code>非苏 → 非潘</code>；（3）<code>非潘 → 非奚</code>。</div></div>
              <div className="ex-step"><span className="st-k">链①</span><div className="st-v">从（5）<b>奚参加</b>出发：由（3）否后得<b>潘参加</b> → 由（2）否后得<b>苏参加</b>。</div></div>
              <div className="ex-step"><span className="st-k">链②</span><div className="st-v">从（4）<b>云没参加</b>出发：由（1）否后得「非(苏且潘且葛)」＝至少一人没参加；苏、潘已参加 → <b>葛没参加</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">苏、潘都参加了，葛没参加。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>第二档 · 有数量限定 → 先算数量，再代假言</h4>
        <p>题干出现「只有 3 盏亮」「3 人选 2 人」等数量约束时，先结合人数/名额反推确定事实，再代入假言触发推理。</p>
        <div className="jingle">
          <div className="jt">⚡ 数量限定提速规律</div>
          <b>①「3 选 2」⇒「其中任意 2 人至少选 1 人」</b>（因为最多只落选 1 人，不可能 2 人同时不选）。<br />
          <b>② 同时出现「3 选至少 1」和「3 选至少 2」</b>：优先关注两句的<b>共同元素</b>，常为破题点（时间充裕再验证）。
        </div>
        <ExerciseCard>
          <ExerciseTitle>例 3 · 数量限定反推｜2023 全国事业单位</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁、戊 5 盏灯，亮灯规则：<br />
            ① 甲、乙、丙至少 1 盏亮；　② 甲亮 → 丁亮；　③ 丁亮 → 戊亮；<br />
            ④ 乙、戊至少 1 盏不亮；　⑤ 丙、戊至少 1 盏不亮。<br />
            若<b>只有 3 盏灯亮</b>，哪两盏灯一定亮？
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲、乙</li>
            <li><b>B.</b> 乙、丙</li>
            <li><b>C.</b> 丙、丁</li>
            <li><b>D.</b> 丁、戊</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">串链</span><div className="st-v">②③ 串联为 <code>甲 → 丁 → 戊</code>（戊出现 3 次，是核心枢纽）。</div></div>
              <div className="ex-step"><span className="st-k">卡数量</span><div className="st-v">若<b>戊不亮</b> → 逆否得<b>丁不亮、甲不亮</b> → 最多只剩乙、丙 2 盏亮，凑不够 3 盏 → 矛盾！故<b>戊必亮</b>。</div></div>
              <div className="ex-step"><span className="st-k">推导</span><div className="st-v">戊亮 → 由 ④ 得<b>乙不亮</b>，由 ⑤ 得<b>丙不亮</b> → 亮的 3 盏必为<b>甲、丁、戊</b>（满足①）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">一定亮的是甲、丁、戊，选项对应丁、戊。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>第三档 · 无确定信息也推不动 → 假设法 + 二难推理</h4>
        <div className="formula">二难推理：A → B；非A → B　⇒　B 恒真（两条路都通向 B，故 B 必真）</div>
        <p><b>二难的两种形态：</b>① 假设 A 推出矛盾 ⇒ <b>非A 必真</b>（归谬）；② 假设 A 得 B，假设非 A 也得 B ⇒ <b>B 恒真</b>。</p>

        <h5>假设法的「起点」怎么选（避免无效试错）</h5>
        <table className="tight">
          <thead>
            <tr><th>题干形态</th><th>优先起点</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="题干形态"><b>二选一条件</b>（A / 非A）</td><td data-label="优先起点">天然覆盖全部情况，直接设其中一支为真</td></tr>
            <tr><td data-label="题干形态"><b>连锁假言</b>（A → B → C）</td><td data-label="优先起点">从<b>链条的头或尾</b>假设（能一路触发肯前或否后）</td></tr>
            <tr><td data-label="题干形态"><b>非连锁假言</b></td><td data-label="优先起点">优先选<b>出现次数最多的元素</b>，或假言的头 / 尾</td></tr>
          </tbody>
        </table>

        <ExerciseCard>
          <ExerciseTitle>例 · 二难推理｜2023 北京</ExerciseTitle>
          <div className="q">
            小张：如果小刘喜欢离散数学，那么报考计算机研究生。<br />
            小王：如果小刘不喜欢离散数学，那么成为算法程序员。<br />
            小赵：如果不报考计算机研究生，那么不能成为算法程序员。<br />
            三人所言均为真，一定为真的是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 报考了计算机研究生</li>
            <li><b>B.</b> 没有报考计算机研究生</li>
            <li><b>C.</b> 喜欢离散数学</li>
            <li><b>D.</b> 不喜欢离散数学</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">① <code>喜欢 → 报研</code>；② <code>不喜欢 → 程序员</code>；③ <code>非报研 → 非程序员</code>（逆否：<code>程序员 → 报研</code>）。</div></div>
              <div className="ex-step"><span className="st-k">二难</span><div className="st-v">② 与 ③ 串联得 <code>不喜欢 → 程序员 → 报研</code>。无论「喜欢」还是「不喜欢」，都能推出<b>报研</b> → <b>报研恒真</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">报考计算机研究生必然为真。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 · 假设找冲突｜2024 河南事业单位</ExerciseTitle>
          <div className="q">
            选派甲、乙、丙支教，满足：<br />
            ① 如果甲去，那么乙也去；　② 只有丙去，甲才不会去；<br />
            ③ 如果乙去，那么丙就去；　④ 甲和丙不可能都去。<br />
            据此可知：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲会去，丙不会去</li>
            <li><b>B.</b> 乙会去，甲不会去</li>
            <li><b>C.</b> 丙会去，甲不会去</li>
            <li><b>D.</b> 丙会去，乙不会去</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">① <code>甲 → 乙</code>；② <code>非甲 → 丙</code>；③ <code>乙 → 丙</code>；④ <code>非甲 或 非丙</code>。</div></div>
              <div className="ex-step"><span className="st-k">假设</span><div className="st-v">从链头假设<b>甲去</b> → ①③串联得 <code>甲 → 乙 → 丙</code> → 甲去且丙去，<b>直接撞上条件④</b>！故假设假 → <b>甲不去</b>。</div></div>
              <div className="ex-step"><span className="st-k">收口</span><div className="st-v">甲不去 → 代入②肯前得<b>丙去</b>；乙去不去无法推出（①③均不能由非甲/丙去反推）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">确定丙去、甲不去。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>假设法的四种情况（考场遇到的就是这四类）</h5>
        <p>假设法的核心是：<b>把二选一中的一支当已知推到底，看怎么收口。</b>考场只会出现以下四类结果：</p>
        <div className="tbl-scroll">
          <table className="tight">
            <thead><tr><th style={{ width: 104 }}>情况</th><th>假设推下去会看到</th><th>怎么收口</th></tr></thead><tbody>
            <tr><td data-label="情况"><b>① 撞题干</b></td><td data-label="假设推下去会看到">推出一条与题干某条件<b>直接相反</b>的结论</td><td data-label="怎么收口">假设假，取另一支</td></tr>
            <tr><td data-label="情况"><b>② 自相矛盾</b></td><td data-label="假设推下去会看到">推出<b>两句话互相打架</b>（如既「丙去」又「丙不去」）</td><td data-label="怎么收口">假设假，取另一支</td></tr>
            <tr><td data-label="情况"><b>③ 两头都通</b></td><td data-label="假设推下去会看到">假设 A 能推出 B，假设非 A <b>也能</b>推出 B</td><td data-label="怎么收口"><b>B 恒真</b>，直接选（二难）</td></tr>
            <tr><td data-label="情况"><b>④ 数量不够</b></td><td data-label="假设推下去会看到">表面不冲突，但人数 / 名额<b>多一个或少一个</b></td><td data-label="怎么收口">用数量限定反推，假设不成立</td></tr>
          </tbody></table>
        </div>
        <p><b>对号入座：</b>① 见上方河南 2024 题；③ 见上方北京 2023 题；下方例 1、例 3 演示 ②，例 2 演示 ④。</p>

        <div className="steps">
          <div className="step"><div className="no">1</div><div className="bd"><b>选起点：</b>二选一条件 ＞ 出现次数最多的元素 ＞ 假言的头或尾。</div></div>
          <div className="step"><div className="no">2</div><div className="bd"><b>当已知用：</b>设 X 为真后，只做<b>肯前</b>和<b>否后否前</b>，绝不做否前/肯后。</div></div>
          <div className="step"><div className="no">3</div><div className="bd"><b>推到底：</b>必须推到触发上述四种情况之一，不能推一半就停。</div></div>
          <div className="step"><div className="no">4</div><div className="bd"><b>收口回验：</b>确定结果后代回所有条件（尤其数量限定）复核一遍。</div></div>
        </div>

        <ExerciseCard>
          <ExerciseTitle>例 1 · 情况② 假设后自相矛盾｜2021 陕西事业单位</ExerciseTitle>
          <div className="q">
            甲：如果不录取李勇，那么不录取张琳；<br />
            乙：如果不录取张琳，那么录取李勇；<br />
            丙：如果录取李勇，那么不录取张琳。<br />
            同时满足三人要求的方案是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 只录取张琳</li>
            <li><b>B.</b> 只录取李勇</li>
            <li><b>C.</b> 都录取</li>
            <li><b>D.</b> 都不录取</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">甲：<code>非李 → 非张</code>；乙：<code>非张 → 李</code>；丙：<code>李 → 非张</code>。</div></div>
              <div className="ex-step"><span className="st-k">假设</span><div className="st-v">设<b>非李</b> → 甲肯前得<b>非张</b> → 乙肯前得<b>李</b>。同一对象既「非李」又「李」→ <b>自相矛盾</b> → 必为<b>录取李勇</b>。</div></div>
              <div className="ex-step"><span className="st-k">收口</span><div className="st-v">录取李勇 → 丙肯前得<b>不录取张琳</b>。回验甲、乙、丙均满足 ✔。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只录取李勇。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 情况④ 假设 + 人数收口｜2020 事业单位联考</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁、戊、己六位医生在初一、初二、初三值班，每天 2 人、每人值班一天：<br />
            ① 甲在初一 → 乙、丁都在初二；　② 己不在初三 → 戊在初二；<br />
            ③ 丙在初二 → 丁不在初二；　④ 丙和戊至少有一人不在初二。<br />
            如果<b>丙在初二值班</b>，可以推出：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 己在初三值班</li>
            <li><b>B.</b> 乙在初一值班</li>
            <li><b>C.</b> 戊在初三值班</li>
            <li><b>D.</b> 乙在初三值班</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">确定</span><div className="st-v">丙在初二 → ③肯前得<b>丁不在初二</b>；由④得<b>戊不在初二</b> → ②否后得<b>己在初三</b>（A 直接成立）。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">若假设甲在初一 → ①得乙、丁都在初二，不仅撞上「丁不在初二」，还让初二挤进丙、乙、丁 3 人（超每日 2 人上限）→ 甲不在初一；但乙、戊在初一或初三均未固定，故 B、C、D 均不确定。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">唯一确定的是己在初三。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 3 · 情况② 变体：真假话里假设找冲突</ExerciseTitle>
          <div className="q">
            3 个洞门中只有 1 个通向师父处：<br />
            1 号：「此门通向师父处。」　2 号：「此门不通向师父处。」　3 号：「他二位所言，只有一个可取信。」<br />
            若 3 号所说为真，通向师父处的是几号门？
          </div>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转译</span><div className="st-v">3 号为真 ⇒ 1 号与 2 号<b>恰有一真一假</b>。</div></div>
              <div className="ex-step"><span className="st-k">假设</span><div className="st-v">设 <b>1 号为真</b> → 师父在 1 号门 → 2 号说的「2 号不通」也为真 → 两人同真，<b>冲突</b>！故 1 号必假（不在 1 号门）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">1 号假 ⇒ 2 号必真（不在 2 号门）→ 只能是 <b>3 号门</b>。</div></div>
            </div>
          </div>
        </ExerciseCard>

        <div className="warn">
          <div className="wt">⚠️ 假设法四大避坑</div>
          <ul>
            <li><b>顺序不能反：</b>永远是「确定信息 → 数量限定 → 假设 / 二难」，有确定信息别乱假设。</li>
            <li><b>起点不能孤：</b>选边缘概念假设两步就断，优先二选一和出现次数最多的元素。</li>
            <li><b>收口必回验：</b>推完不冲突不代表结束，必须回验名额、人数等数量限定。</li>
            <li><b>卡住≠成立：</b>没推出矛盾可能是还没推到底，别把半截推理当成假设成立。</li>
          </ul>
        </div>

        <h5>考场应急策略（「给结论推前提」兜底两招）</h5>
        <div className="jingle">
          <div className="jt">⚡ 消重代入法</div>
          <b>① 题干中出现 2 次的概念全部先消掉（它们通常是串联中转站）；② 剩下的 2 个选项直接代入验证。</b>
        </div>
        <ExerciseCard>
          <ExerciseTitle>例 · 应急策略｜2025 江苏</ExerciseTitle>
          <div className="q">
            已知：（1）小赵哲学 → 小周非经济；（2）小钱法医 或 小赵哲学；（3）小李计算机 或 小孙计算机；（4）小孙计算机 → 小钱非法医。<br />
            增加哪项前提，可以推出「小李是计算机专业的」？
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 小钱不是法医专业的</li>
            <li><b>B.</b> 小孙是计算机专业的</li>
            <li><b>C.</b> 小赵是哲学专业的</li>
            <li><b>D.</b> 小周是经济学专业的</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">消重</span><div className="st-v">「小赵哲学」出现 2 次（1、2 句），「小孙计算机」出现 2 次（3、4 句）→ 先排除 B、C，只验 A、D。</div></div>
              <div className="ex-step"><span className="st-k">验 D</span><div className="st-v">小周经济 →（1）否后得<b>小赵非哲学</b> →（2）否一推肯一得<b>小钱法医</b> →（4）否后得<b>小孙非计算机</b> →（3）否一推肯一得<b>小李计算机</b> ✔。</div></div>
              <div className="ex-step"><span className="st-k">排 A</span><div className="st-v">小钱非法医只肯了（4）的后件，推不出小孙与小李的确定情况 ✗。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">补充 D 可完整推出结论。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>两个高频拓展 / 避坑公式</h5>
        <table className="tight">
          <thead>
            <tr><th>公式</th><th>实战用法</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="公式"><b>打包推演：</b>A → B；C → D ⇒ <b>A 或 C → B 或 D</b></td><td data-label="实战用法">已知条件推不出单个事实、只推出「A 或 C」时，把两条箭头打包带走得出「B 或 D」</td></tr>
            <tr><td data-label="公式"><b>易错翻译：</b>「A、B 不能都有」＝ <b>至多选 1 个</b> ＝ <b>非A 或 非B</b></td><td data-label="实战用法">「不能都有」≠「都不能有」，必须翻成「或」，绝不能翻成「非A 且 非B」</td></tr>
          </tbody>
        </table>
        <ExerciseCard>
          <ExerciseTitle>例 · 打包推演公式｜2021 安徽事业单位</ExerciseTitle>
          <div className="q">
            ① 歌舞 → 传统乐器；　② 非诗歌 → 魔术；　③ 水彩和沙画不能都有；　④ 非歌舞 且 诗歌 → 水彩。<br />
            假定晚会有<b>沙画表演</b>，一定为真的是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 有歌舞表演</li>
            <li><b>B.</b> 有诗歌朗诵表演</li>
            <li><b>C.</b> 有传统乐器或魔术表演</li>
            <li><b>D.</b> 没有传统乐器和魔术表演</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">推导</span><div className="st-v">有沙画 → ③<code>非水彩 或 非沙画</code> 否一推肯一得<b>非水彩</b> → ④否后得 <code>非(非歌舞 且 诗歌)</code> ＝ <b>歌舞 或 非诗歌</b>。</div></div>
              <div className="ex-step"><span className="st-k">打包</span><div className="st-v">结合 ①<code>歌舞 → 传统乐器</code>、②<code>非诗歌 → 魔术</code>，打包推出 <b>传统乐器 或 魔术</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">对应选项 C。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <div className="warn">
          <div className="wt">⚠️ 综合推理三大红线</div>
          <ul>
            <li><b>绝不肯后：</b><code>A → B</code> 中已知 B 真，推不出 A 真。</li>
            <li><b>绝不否前：</b><code>A → B</code> 中已知非 A，推不出非 B。</li>
            <li><b>绝不跳档：</b>按「整句翻译 → 确定信息 → 数量限定 → 假设 / 二难」依次推进。</li>
          </ul>
        </div>
      </Card>

      {/* 第三阶：1.7 真假话 + 1.8 三段论 */}
      <Mod1Truth />
      <Mod1Syllogism />

      {/* 第四阶：1.9 朴素逻辑 + 1.10 一拖N + 1.11 万金油 */}
      <Mod1Plain />
    </>
  )
}
