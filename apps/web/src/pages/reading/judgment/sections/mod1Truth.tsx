import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'
import { NewOppositionBoard } from '../components/LogicBoards'
import { TruthChampionSteps } from '../components/StepDiagrams'

/**
 * 必然性③ · 1.7 真假话（含新下反对与四大套路）
 *
 * @returns 真假话正文。
 */
export default function Mod1Truth(): ReactElement {
  return (
    <>
      <div className="stage-bar">
        <span className="stage-no">真假话专题</span>
        <span>四大秒杀套路 · 新下反对 · 一找二绕三回</span>
        <span className="stage-sub">套路题 10 秒速杀，非套路走标准流程；夸夸刷新下反对一眼锁定真假</span>
      </div>

      {/* 1.7 真假话 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.7 真假话（题干有真有假）</h3>
        <div className="kp-meta">
          <div><b>识别：</b>给出多句话并限定“只有一真 / 只有一假 / 两真两假 / 每人猜对一半”。</div>
          <div><b>总策略：</b><b>先看能否套四大套路</b>（最快），套不上再走通用法<b>“一找二绕三回”</b>或<b>假设法</b>。</div>
        </div>
        <p><span className="pill pill-key">速查提示</span>所有矛盾公式见 <b>1.4 矛盾总表</b>；反对关系共 4 组：<b>上反对（必有 1 假）</b>所有是↔所有非；<b>下反对（必有 1 真）</b>有些是↔有些非、A或X↔非A、A或X↔非A或X。</p>

        <NewOppositionBoard />

        <h4>套路一 · 反对关系秒杀（3 句话题型最高频）</h4>
        <div className="tbl-scroll-x">
          <table className="tight">
            <thead>
              <tr><th>题干特征</th><th style={{ width: '92px' }}>真假限定</th><th>秒杀口诀</th><th>直接结论</th></tr>
            </thead>
            <tbody>
              <tr><td>出现<b>所有是 + 所有非</b>（上反对）</td><td data-label="真假限定">只有<b>一假</b></td><td data-label="秒杀口诀"><b>顺着第三句，变所有</b></td><td data-label="直接结论">第三句“某个是”⇒ <b>所有是</b>；“某个非”⇒ <b>所有非</b></td></tr>
              <tr><td>出现<b>有些是 + 有些非</b>（下反对）</td><td data-label="真假限定">只有<b>一真</b></td><td data-label="秒杀口诀"><b>反着第三句，变所有</b></td><td data-label="直接结论">第三句“某个非”⇒ <b>所有是</b>；“某个是”⇒ <b>所有非</b></td></tr>
            </tbody>
          </table>
        </div>
        <p><span className="pill pill-key">底层原理</span>上反对必含 1 假 → 剩下的<b>第三句必真</b>，故顺着它推；下反对必含 1 真 → 剩下的<b>第三句必假</b>，故反着它推。</p>

        <ExerciseCard>
          <ExerciseTitle>例 1 · 上反对秒杀（限一假）</ExerciseTitle>
          <div className="q">
            下列三句话中<b>只有一句是假的</b>：<br />
            ① 咱们班所有人逻辑思维都很好；　② 咱们班小张逻辑思维很好；　③ 咱们班所有人逻辑思维都不好。<br />
            由此可见：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 所有人逻辑思维都很好</li>
            <li><b>B.</b> 所有人逻辑思维都不好</li>
            <li><b>C.</b> 小张逻辑思维不好</li>
            <li><b>D.</b> 只有小张逻辑思维好</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">找反对</span><div className="st-v">①“所有是”与 ③“所有非”为<b>上反对</b>（必有 1 假），唯一假话必在 ①③ 中。</div></div>
              <div className="ex-step"><span className="st-k">看第三句</span><div className="st-v">剩下的第三句是<b>②“小张逻辑思维很好”</b>，必为<b>真</b> → 顺着②变所有，得<b>“所有人都很好”</b>（回验：③假、①②真 ✔）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">所有人都逻辑思维很好。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 下反对秒杀（限一真）</ExerciseTitle>
          <div className="q">
            关于 3679 位社区居民，以下三个断定<b>只有一个是真的</b>：<br />
            （1）有人填写了调查问卷；　（2）有人未填写调查问卷；　（3）张某未填写调查问卷。<br />
            以下为真的是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 3679 位居民都填写了</li>
            <li><b>B.</b> 3679 位居民都未填写</li>
            <li><b>C.</b> 有一位居民未填写</li>
            <li><b>D.</b> 无法确定填写人数</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">找反对</span><div className="st-v">（1）“有些是”与（2）“有些非”为<b>下反对</b>（必有 1 真），唯一真话必在（1）（2）中。</div></div>
              <div className="ex-step"><span className="st-k">看第三句</span><div className="st-v">剩下的（3）“张某未填写”必为<b>假</b> → 反着（3）变所有：张某填了 ⇒（1）真 ⇒（2）假 ⇒ 其矛盾<b>“所有人都填写了”</b>为真。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">全部 3679 位居民都填写了问卷。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 3 · 上反对 + 四人真假（一找二绕三回）</ExerciseTitle>
          <div className="q">
            甲：单位同事都是党员。　乙：丁不是党员。　丙：单位同事都不是党员。　丁：乙不是党员。<br />
            已知<b>只有一个人说假话</b>，可以推出：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 假话是乙，丙不是党员</li>
            <li><b>B.</b> 假话是甲，乙不是党员</li>
            <li><b>C.</b> 假话是丁，乙不是党员</li>
            <li><b>D.</b> 假话是丙，甲不是党员</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">一找</span><div className="st-v">甲“所有是”与丙“所有非”为上反对（必有 1 假）→ 唯一假话必在甲、丙之间。</div></div>
              <div className="ex-step"><span className="st-k">二绕</span><div className="st-v">绕开甲丙，乙、丁必真 → <b>丁不是党员</b>、<b>乙不是党员</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">三回</span><div className="st-v">丁不是党员 ⇒ 甲“所有人都是党员”必假，丙为真。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 4 · 下反对变体（三型号地震检测仪）</ExerciseTitle>
          <div className="q">
            关于甲、乙、丙三种检测仪，以下三种说法<b>只有一种是真的</b>：<br />
            （1）甲型能预测；　（2）有的型号不能预测；　（3）有的型号能预测。<br />
            可以得出以下哪项？
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 乙能预测，丙不能</li>
            <li><b>B.</b> 甲能预测，乙不能</li>
            <li><b>C.</b> 乙和丙都不能预测</li>
            <li><b>D.</b> 丙能预测，甲不能</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">找反对</span><div className="st-v">（2）“有些非”与（3）“有些是”为下反对（必有 1 真）→（1）必假。</div></div>
              <div className="ex-step"><span className="st-k">推所有</span><div className="st-v">反着（1）“甲能预测”变所有 ⇒ <b>所有型号都不能预测</b>（甲、乙、丙均不能）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">C“乙和丙都不能预测”必然成立。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>套路二 · 冠军模型（唯一胜者）</h4>
        <div className="jingle"><div className="jt">⚡ 冠军模型口诀</div><b>先把每个人的话转成“谁可以是冠军”的候选名单，再数出现次数：题干有几真，就选出现几次的人。</b></div>
        <ExerciseCard>
          <ExerciseTitle>例 5 · 冠军模型</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁、戊、己 6 人争冠军，仅 1 人预判正确：<br />
            张明：不是甲，就是乙。　王刚：或者是丙，或者是丁。　李伟：丙、戊、己绝不可能是冠军。<br />
            冠军是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲</li>
            <li><b>B.</b> 乙</li>
            <li><b>C.</b> 丙</li>
            <li><b>D.</b> 丁</li>
          </ul>
          <div className="a">
            <TruthChampionSteps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转名单</span><div className="st-v">张明 → &#123;甲, 乙&#125;；王刚 → &#123;丙, 丁&#125;；李伟（排除丙戊己）→ &#123;甲, 乙, 丁&#125;。</div></div>
              <div className="ex-step"><span className="st-k">数次数</span><div className="st-v">甲 2 次、乙 2 次、<b>丙 1 次</b>、丁 2 次、戊 0 次、己 0 次。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">限定“只有 1 真”→ 选出现 1 次的<b>丙</b>（回验仅王刚对 ✔）。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>套路三 · 每人半对半错 &amp; 套路四 · 同一对象猜测</h4>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '160px' }}>套路类型</th><th>核心破题口</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="套路类型"><b>半对半错（限定每物有人猜对）</b></td><td data-label="核心破题口"><b>只出现一次的信息一定为真</b>（否则该对象没人猜对）</td></tr>
            <tr><td data-label="套路类型"><b>半对半错（未限定）</b></td><td data-label="核心破题口"><b>找关联：</b>某人一句话里的两个元素，分别关联另一人的两句；推不动时假设“只出现一次的信息”或“第一人后半句”为真</td></tr>
            <tr><td data-label="套路类型"><b>同一对象（全对/全错/半对）</b></td><td data-label="核心破题口">先定位<b>提到次数最多的信息</b>定为真，再代入验证</td></tr>
          </tbody>
        </table>
        <ExerciseCard>
          <ExerciseTitle>例 6 · 半对半错（每个柜子都有人猜对）</ExerciseTitle>
          <div className="q">
            五个柜子分放教育、体育、人文、管理、信息学院资料，五人各猜对一半且每个柜子都有人猜对：<br />
            甲：2教育，3体育　｜　乙：2人文，4管理　｜　丙：1管理，5信息<br />
            丁：3人文，4信息　｜　戊：2体育，5教育。<br />
            由此可以推出：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 1 号是人文学院</li>
            <li><b>B.</b> 2 号是教育学院</li>
            <li><b>C.</b> 3 号是管理学院</li>
            <li><b>D.</b> 4 号是信息学院</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">找唯一</span><div className="st-v">5 人共对 5 次且 5 柜均被猜中 ⇒ 每柜恰被猜对 1 次。仅丙猜了 1 号柜 → <b>1＝管理</b>必真，丙后半句“5＝信息”为假。</div></div>
              <div className="ex-step"><span className="st-k">连锁推</span><div className="st-v">1＝管理 ⇒ 乙“4＝管理”假 ⇒ <b>2＝人文</b>真 ⇒ 甲“2＝教育”假 ⇒ <b>3＝体育</b>真 ⇒ 丁“3＝人文”假 ⇒ <b>4＝信息</b>真 ⇒ 戊“2＝体育”假 ⇒ <b>5＝教育</b>真。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">4 号放信息学院资料。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>通用法 · 一找二绕三回 &amp; 假设兜底</h4>
        <div className="steps">
          <div className="step"><div className="no">1</div><div className="bd"><b>一找：</b>锁定“讨论主体一致”的<b>矛盾</b>或<b>反对</b>两句（遇 <code>p→q</code> 找不到矛盾时，先转为 <code>非p或q</code> 再找）。</div></div>
          <div className="step"><div className="no">2</div><div className="bd"><b>二绕：</b>绕开这对关系，由真假总数判定其余句子的真假并<b>变假为真</b>（若为“两真两假”，剩余一真一假中含“有些/至少/或”者常为真，必要时在二绕处做假设）。</div></div>
          <div className="step"><div className="no">3</div><div className="bd"><b>三回：</b>二绕已出答案直接选；否则把已知事实带回原矛盾/反对中（优先带入非假言句）定谁真谁假。</div></div>
        </div>
        <p><span className="pill pill-key">无矛盾兜底</span>若题干既无套路又找不到矛盾/反对，直接从<b>确定信息</b>或<b>高频信息</b>出发做假设找冲突。</p>

        <ExerciseCard>
          <ExerciseTitle>例 7 · 一找二绕三回（矛盾综合）</ExerciseTitle>
          <div className="q">
            税务检查后四人断定只有一人属实：<br />
            甲：所有个体户都没纳税。　乙：陈老板没纳税。　丙：个体户不都没纳税。　丁：有的个体户没纳税。<br />
            以下哪项为真？
          </div>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">一找</span><div className="st-v">甲（所有非）与丙（“不都没”＝ 有些是）互为<b>矛盾</b>，唯一真话必在甲、丙之间。</div></div>
              <div className="ex-step"><span className="st-k">二绕</span><div className="st-v">乙、丁必假 → 丁“有些非”为假 → 取矛盾得<b>“所有个体户都纳税了”</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">三回</span><div className="st-v">所有人都纳税 ⇒ <b>陈老板纳税了</b>、甲假、丙真（恰有一真 ✔）。</div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 8 · 一找二绕三回（特等奖）</ExerciseTitle>
          <div className="q">
            特等奖在甲、乙、丙、丁四人中产生，只有一人猜对：<br />
            甲：“是丙。”　乙：“不是我。”　丙：“不是我。”　丁：“是甲。”<br />
            特等奖获得者是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲</li>
            <li><b>B.</b> 乙</li>
            <li><b>C.</b> 丙</li>
            <li><b>D.</b> 丁</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">一找</span><div className="st-v">甲（是丙）与丙（不是丙）互为矛盾 → 唯一真话在甲、丙中。</div></div>
              <div className="ex-step"><span className="st-k">二绕</span><div className="st-v">乙、丁均假 → 乙“不是乙”为假 ⇒ <b>得奖者是乙</b>（丁“是甲”也为假，无冲突）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">三回</span><div className="st-v">乙得奖 → 甲假、丙真，恰有一真 ✔。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

    </>
  )
}
