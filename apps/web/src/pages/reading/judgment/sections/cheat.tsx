import type { ReactElement } from 'react'

/**
 * 口诀速记卡
 *
 * @returns 该节正文。
 */
export default function S6(): ReactElement {
  return (
    <>
      <div className="sec-desc">考前 5 分钟速扫清单：只留高频规则与秒杀口诀，建议每天默写一遍翻译与矛盾表。</div>
      <div className="mnemo-grid">
        <div className="mnemo">
          <div className="mt">总纲 · 逻辑心法</div>
          <div className="mc"><b>严谨性</b>（没说就不知道）+ <b>形式性</b>（只看规则不看内容）+ <b>有些 = 至少有一个</b>（含全部；已知有些是，仅「所有非」必假，其余不确定）。</div>
        </div>
        <div className="mnemo">
          <div className="mt">假言翻译口诀</div>
          <div className="mc"><b>如果就</b>，前推后；<b>只有才</b>，后推前；<b>除非否则不</b>，后推前；<b>除非否则</b>，否前推后；<b>充前必后</b>别搞混。</div>
        </div>
        <div className="mnemo">
          <div className="mt">假言推理规则</div>
          <div className="mc"><b>肯前必肯后，否后必否前</b>；否前、肯后推不出。逆否等价：A→B ≡ 非B→非A；递推：A→B、B→C ⇒ A→C；等价转或：A→B ≡ 非A或B。</div>
        </div>
        <div className="mnemo">
          <div className="mt">全套矛盾速查</div>
          <div className="mc"><b>且↔或</b>各加非；<b>A→B ↔ A且非B</b>；<b>要么A要么B ↔ (A且B)或(非A且非B)</b>；直言：<b>所有↔有些，是↔非，某个不变</b>。</div>
        </div>
        <div className="mnemo">
          <div className="mt">综合推理三档顺序</div>
          <div className="mc">先判方向（推结论/推前提）→ <b>① 确定信息</b> → <b>② 数量限定</b> → <b>③ 假设法（撞题干/自相矛盾/两头通/数量不够）与二难推理</b>。</div>
        </div>
        <div className="mnemo">
          <div className="mt">真假话速杀</div>
          <div className="mc">先套路：上反对限一假→<b>顺第三句变所有</b>；下反对限一真→<b>反第三句变所有</b>；冠军模型→<b>几真选几次</b>；半对半错→<b>只出现一次必真</b>。非套路→<b>一找二绕三回</b>。</div>
        </div>
        <div className="mnemo">
          <div className="mt">三段论</div>
          <div className="mc"><b>结论型画图</b>（先所有画圈，后有些画点；圆环可空，点可放大）；<b>前提型四排除</b>（概念各两次、所有配所有、否定奇偶一致、中项配「所有」）。</div>
        </div>
        <div className="mnemo">
          <div className="mt">朴素逻辑 &amp; 一拖N</div>
          <div className="mc">突破口：<b>确定性 + 关联性</b>。套路：数独看交集、3+2 相同归大、最多加和/最少取大（去包含）。一拖N：可能/不可能优先<b>代入</b>，一定真优先<b>正推</b>。</div>
        </div>
        <div className="mnemo">
          <div className="mt">加强削弱底层与因果</div>
          <div className="mc"><b>读问法 → 理结构（☆结论+论据）→ 预设答案</b>。力度：<b>本质&gt;现象、全面&gt;片面、确定&gt;可能、量大&gt;量小</b>。因果削弱：因果倒置、另有共因、否定此因、有因无果/无因有果、另有他因。</div>
        </div>
        <div className="mnemo">
          <div className="mt">论证模型速杀</div>
          <div className="mc">求异（找不同/同点）· 双观点（削反=A导致C）· 实践（可行/达目的）· 类比（根本异/同）· 枚举（代表性）· 缺桥（搭/拆桥）· 数据（补分母/总体占比）· 比较（补另一方）· 不直接（选间接）。</div>
        </div>
        <div className="mnemo">
          <div className="mt">定义判断</div>
          <div className="mc">八要点：主体、客体、目的、方式、条件、原因、结果、性质。<b>先看问法 → 括号必读 → 先排主体不符 → 剩两项比差异（优中选优）</b>；多定义 2 个全看、≥3 个问谁看谁。</div>
        </div>
      </div>
    </>
  )
}
