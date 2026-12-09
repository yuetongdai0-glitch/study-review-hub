import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'

/**
 * 模块三 · 定义判断
 *
 * @returns 该节正文。
 */
export default function S5(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        特点：题干字数多、阅读量大。核心策略：<b>「先看问法 → 精准抓要点 → 排除后择优」</b>，不追求逐字精读。
      </div>

      {/* 3.1 八大核心要点 */}
      <Card>
        <h3><span className="dot" style={{ background: '#2c3e50' }}></span>3.1 底层能力 · 八大核心要点</h3>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '96px' }}>要点</th><th>含义</th><th>高频提示词</th></tr>
          </thead>
          <tbody>
            <tr><td><b>主体</b></td><td data-label="含义">行为或事件的发起者（常在句首，<b>最优先排查</b>）</td><td data-label="提示词">……的（人 / 机构 / 组织）</td></tr>
            <tr><td><b>客体</b></td><td data-label="含义">行为或事件的承受者</td><td data-label="提示词">对……；向……</td></tr>
            <tr><td><b>目的</b></td><td data-label="含义">预期目标与意图</td><td data-label="提示词">为了……；为达到……；确保……</td></tr>
            <tr><td><b>方式 / 行为</b></td><td data-label="含义">采取的具体手段或动作</td><td data-label="提示词">通过……；以……为手段；采取……</td></tr>
            <tr><td><b>条件</b></td><td data-label="含义">前提或场景限制</td><td data-label="提示词">在……情况下；当……时</td></tr>
            <tr><td><b>原因</b></td><td data-label="含义">引发行为的动因</td><td data-label="提示词">由于……；因为……</td></tr>
            <tr><td><b>结果</b></td><td data-label="含义">行为导致的后果（<b>比原因更常考</b>）</td><td data-label="提示词">导致……；造成……；因而……</td></tr>
            <tr><td><b>性质</b></td><td data-label="含义">定义的本质归属（常在句尾）</td><td data-label="提示词">……的（+名词）</td></tr>
          </tbody>
        </table>

        <div className="jingle">
          <div className="jt">✏️ 五条读题铁律</div>
          ① 先看问法（「属于 / 不属于」）；② <b>括号里的补充说明必读</b>（高频考点）；③ 注意区分「且 / 或」并列关系；④ 优先抓<b>明确要点</b>，跳过「……的现象」这类范围过大的空话；⑤ <b>优中选优</b>：先排明显不符，剩两项比差异细节。
        </div>

        <ExerciseCard>
          <ExerciseTitle>例 1 · 单定义（抓核心要点）</ExerciseTitle>
          <div className="q">工作记忆是指个体在执行认知任务的过程中，对信息进行暂时性加工和存储的记忆系统。下列<b>属于</b>工作记忆的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 小明熟练背诵小学学过的古诗</li>
            <li><b>B.</b> 小红记下服务台电话后立即拨打，拨完就忘了</li>
            <li><b>C.</b> 老李清楚记得自己年轻时支边的经历</li>
            <li><b>D.</b> 小张复述昨天会议的主要内容</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">划要点</span><div className="st-v">① 条件：执行认知任务过程中；② 性质：<b>暂时性</b>加工和存储。</div></div>
              <div className="ex-step"><span className="st-k">排选项</span><div className="st-v">A、C、D 均为长期/永久记忆，直接违背「暂时性」✗；B「记下→立即拨打→拨完即忘」完全贴合任务中的暂时存储 ✔。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">最贴合核心要点的是 B。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 3.2 解题流程、多定义与快读技巧 */}
      <Card>
        <h3><span className="dot" style={{ background: '#2c6e49' }}></span>3.2 解题流程 · 多定义策略 · 快读技巧</h3>

        <h4>一、四步标准做题流程</h4>
        <div className="steps">
          <div className="step"><div className="no">1</div><div className="bd"><b>先读问法：</b>锁定「属于 / 不属于」，若是多定义立刻确认问的是哪一个。</div></div>
          <div className="step"><div className="no">2</div><div className="bd"><b>分类读定义：</b>被定义项<b>可拆分</b>（能望文生义）→ 花 1–2 秒预判含义，直奔解释句（同步勾 3–4 个要点）；<b>不可拆分</b> → 逐条提取八大要点；<b>无明显要点的归纳定义</b> → 抓整体意思。</div></div>
          <div className="step"><div className="no">3</div><div className="bd"><b>逐项排除：</b><b>主体不符直接淘汰</b> → 方式/目的/结果不符淘汰 → 剩两项时<b>「去同存异」</b>，符合要点更多者胜（优中选优）。</div></div>
          <div className="step"><div className="no">4</div><div className="bd"><b>卡壳兜底：</b>回到被定义项词义本身 + 常规常识辅助判断；不因例子陌生而误排（比结构不比熟悉度）。</div></div>
        </div>

        <h4>二、多定义与题干常见结构</h4>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '130px' }}>题干结构</th><th>最佳读法与避坑</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="题干结构"><b>2 个定义</b></td><td data-label="最佳读法与避坑"><b>两个都要看</b>，重点对比两者的<b>核心差异</b>（选项常「张冠李戴」），再回归所问定义</td></tr>
            <tr><td data-label="题干结构"><b>≥ 3 个定义</b></td><td data-label="最佳读法与避坑"><b>问谁看谁</b>；仅凭目标定义定不出答案时，再扫一眼其他定义辅助排除</td></tr>
            <tr><td data-label="题干结构"><b>总—分结构</b></td><td data-label="最佳读法与避坑">问总定义看总定义；问分定义却挑不出唯一答案时，<b>回头用总定义卡条件</b></td></tr>
            <tr><td data-label="题干结构"><b>有限分类 / 重点解释</b></td><td data-label="最佳读法与避坑">给出明确分类的，选项与类别一一对应；重点解释关键词的，直接拿关键词排除</td></tr>
          </tbody>
        </table>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 多定义（对比差异防张冠李戴）</ExerciseTitle>
          <div className="q">亲社会行为是指有利于他人和社会的行为；反社会行为是指危害他人和社会正常秩序的行为。下列属于<b>反社会行为</b>的是：</div>
          <ul className="ex-opts">
            <li><b>A.</b> 公交车上主动给老人让座</li>
            <li><b>B.</b> 在电影院里大声喧哗、随意走动</li>
            <li><b>C.</b> 同事生病时帮忙代班</li>
            <li><b>D.</b> 路见不平挺身而出</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定差异</span><div className="st-v">亲社会＝利他；反社会＝<b>危害他人和社会正常秩序</b>。</div></div>
              <div className="ex-step"><span className="st-k">比选项</span><div className="st-v">A、C、D 均为利他行为（亲社会，张冠李戴干扰项）✗；B 扰乱公共影院正常秩序 ✔。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">唯一符合反社会行为的是 B。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>三、快读提速九大信号 &amp; 选项秒杀技巧</h4>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '124px' }}>题干信号</th><th>重点盯什么</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="题干信号"><b>列举信息</b></td><td data-label="重点盯什么">顿号、分号列出的具体条目，本身就是直接判断标准</td></tr>
            <tr><td data-label="题干信号"><b>否定词</b></td><td data-label="重点盯什么">「不、未、非」往往是命题人最爱的设错点</td></tr>
            <tr><td data-label="题干信号"><b>核心提示词</b></td><td data-label="重点盯什么">「核心、关键、重点」之后紧跟的内容</td></tr>
            <tr><td data-label="题干信号"><b>同义转述 / 别名</b></td><td data-label="重点盯什么">「即、也就是说」及别名后面的解释句</td></tr>
            <tr><td data-label="题干信号"><b>长难句</b></td><td data-label="重点盯什么">先抽<b>主谓宾主干</b>，定语修饰放后面看</td></tr>
            <tr><td data-label="题干信号"><b>逻辑关系词</b></td><td data-label="重点盯什么">并列同时（不仅…还、结合）、比较、先后顺序</td></tr>
            <tr><td data-label="题干信号"><b>数量限定 &amp; 异同</b></td><td data-label="重点盯什么">「一种/两种/他种/再次」与「相同/不同」，对不上直接排</td></tr>
          </tbody>
        </table>

        <div className="warn">
          <div className="wt">⚡ 选项结构秒杀（时间紧张时优先用，充裕时回验关键词）</div>
          <ul>
            <li><b>同构选项排除：</b>两个选项句式与逻辑结构高度一致（仅换具体词），它们同对或同错，单选题答案通常不在这对中。</li>
            <li><b>3+1 原则：</b>四个选项中若 3 个结构/指向同类、仅 1 个异类——问「<b>不属于 / 没体现</b>」时异类多为答案；问「<b>属于</b>」时先排掉异类。</li>
            <li><b>反向问法（「不属于 / 除了」）：</b>优先找与定义核心要点<b>直接冲突</b>的选项，别被表面像的选项迷惑。</li>
          </ul>
        </div>
      </Card>
    </>
  )
}
