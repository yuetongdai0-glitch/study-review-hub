import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'
import Mod2Models from './mod2Models'
import Mod2Subtypes from './mod2Subtypes'

/**
 * 模块二 · 可能性推理（加强削弱与衍生小题型）
 *
 * @returns 该节正文。
 */
export default function S4(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        特点：不靠死记公式，核心是<b>「辨问法 → 找结论与论据 → 预设答案 → 比力度」</b>。学习顺序：底层框架 → 因果论证 → 11 种模型 → 一般型兜底 → 四大小题型。
      </div>

      <div className="stage-bar">
        <span className="stage-no">第一阶</span>
        <span>加强削弱底层与因果论证</span>
        <span className="stage-sub">先建立「靶点 + 预设 + 力度比较」框架，再拿下占比最高的因果题</span>
      </div>

      {/* 2.1 加强削弱底层能力 */}
      <Card>
        <h3><span className="dot" style={{ background: '#b7791f' }}></span>2.1 加强削弱 · 底层框架</h3>

        <h4>一、标准化三步流程</h4>
        <div className="steps">
          <div className="step"><div className="no">1</div><div className="bd"><b>读问题，辨问法：</b>看清是加强还是削弱，是「最能」还是「不能 / 除了」。</div></div>
          <div className="step"><div className="no">2</div><div className="bd"><b>理清题干结构：</b>圈出<b>结论（标注 ☆）</b>与<b>论据</b>，自问：从论据到结论中间缺了什么？</div></div>
          <div className="step"><div className="no">3</div><div className="bd"><b>先预设，再看选项：</b>动眼看选项前先想好「理想答案应该说什么」，再按力度择优。</div></div>
        </div>

        <h4>二、三层靶点与两条铁律</h4>
        <table className="tight">
          <thead>
            <tr><th className="k1">靶点</th><th>加强（提高结论成立可能性）</th><th>削弱（降低结论成立可能性）</th></tr>
          </thead>
          <tbody>
            <tr><td className="k1"><b>① 结论</b></td><td data-label="加强">直接证明<b>结论成立</b></td><td data-label="削弱">直接证明<b>结论不成立</b></td></tr>
            <tr><td className="k1"><b>② 论证</b></td><td data-label="加强">建立论据到结论的联系（<b>搭桥</b>）</td><td data-label="削弱">切断论据到结论的联系（<b>拆桥</b>）</td></tr>
            <tr><td className="k1"><b>③ 论据</b></td><td data-label="加强">证明<b>论据成立</b></td><td data-label="削弱">证明<b>论据不成立</b>（事实型论据一般不削）</td></tr>
          </tbody>
        </table>
        <div className="jingle">
          <div className="jt">✏️ 核心铁律与力度排序</div>
          <b>铁律：</b>加强/削弱只看「让结论成立的可能性升高/降低」，<b>不要求 100% 绝对成立或推翻</b>。<br />
          <b>力度排序：</b><b>本质 &gt; 现象；全面 &gt; 片面；确定 &gt; 可能；量大 &gt; 量小</b>。<br />
          <b>加强三件套：</b>解释因果、有因有果、无因无果。
        </div>

        <h4>三、高频迷惑选项避坑</h4>
        <div className="grid2">
          <Card>
            <h4 style={{ marginTop: '0' }}>🚫 无关 / 弱力度型</h4>
            <ul>
              <li><b>偷换要素：</b>对象、核心概念、时间点不一致。</li>
              <li><b>无关新比较：</b>题干未比较，选项硬拉无关对象来比。</li>
              <li><b>趋势错位：</b>题干论趋势，选项仅说静态现状。</li>
              <li><b>诉诸无知：</b>「尚不清楚 / 无法证明」（力度极弱）。</li>
              <li><b>表述模糊：</b>方向不明，无法判断正负影响。</li>
            </ul>
          </Card>
          <Card>
            <h4 style={{ marginTop: '0' }}>🚫 因果类典型设错</h4>
            <ul>
              <li><b>只有因或只有果：</b>未体现因果关联，不构成削弱。</li>
              <li><b>因果错位：</b>把方向说乱或偏离题干论证焦点。</li>
              <li><b>因导致其他果：</b>承认原因存在，但谈论别的结果。</li>
              <li><b>果的果：</b>在结果后面继续延伸次生后果。</li>
              <li><b>因的因：</b>往前追溯原因的原因（≠ 另有他因）。</li>
            </ul>
          </Card>
        </div>

        <ExerciseCard>
          <ExerciseTitle>例 1 · 力度比较与排除迷惑项</ExerciseTitle>
          <div className="q">调查发现，长期喝茶的老人更长寿。研究者认为：喝茶能延年益寿。以下哪项<b>最能削弱</b>上述结论？</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 有些从不喝茶的老人也很长寿</li>
            <li><b>B.</b> 目前尚无法证明喝茶与长寿之间存在因果关系</li>
            <li><b>C.</b> 喜欢喝茶的老人大多注重饮食健康、经济条件较好</li>
            <li><b>D.</b> 茶中含有茶多酚等有益物质</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">理结构</span><div className="st-v">论据：长期喝茶的老人更长寿 → 结论☆：<b>喝茶 → 长寿</b>。</div></div>
              <div className="ex-step"><span className="st-k">比选项</span><div className="st-v">
                <b>A</b> 属于「无因有果」且仅「有些」（个例现象，力度弱）；<br />
                <b>B</b> 属于「诉诸无知」（尚无法证明，力度极弱）；<br />
                <b>C</b> 指出同主体存在<b>另有他因</b>（饮食健康、经济好），从本质削弱喝茶的作用（力度最强）；<br />
                <b>D</b> 解释因果，属于<b>加强</b>。
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">本质 &gt; 现象，确定 &gt; 诉诸无知。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 2.2 因果论证 */}
      <Card>
        <h3><span className="dot" style={{ background: '#b7791f' }}></span>2.2 因果类论证</h3>
        <div className="grid2">
          <Card>
            <h4 style={{ marginTop: '0' }}>形态一：给事实 A、B → 推测 A 导致 B</h4>
            <ul>
              <li><b>普适思路：</b>把题干看成一组实验，找能干扰实验的<b>额外变量</b>。</li>
              <li><b>快速锁定：</b>① 正确选项的「新因」常与题干已给的因<b>同主体</b>；② 若论据是「A、B 同时发生」，新因还须与两件事<b>同时间</b>。</li>
            </ul>
          </Card>
          <Card>
            <h4 style={{ marginTop: '0' }}>形态二：给事实 A（果）→ 推测原因是 B</h4>
            <ul>
              <li><b>直接破题：</b>盯紧题干的「果」，直接<b>给果找他因</b>（另有他因）。</li>
              <li><b>有效他因标准：</b>新原因必须<b>确实能影响该结果</b>（例：小郑瘦了，说「他还常游泳且游泳能瘦」✔；只说「他每天背单词」✗）。</li>
            </ul>
          </Card>
        </div>

        <h4>因果削弱五大武器（按力度由强到弱）</h4>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '124px' }}>削弱方式</th><th>核心含义</th><th>考场提醒</th></tr>
          </thead>
          <tbody>
            <tr><td><b>① 因果倒置</b></td><td data-label="含义">其实是「果导致因」，或时序颠倒</td><td data-label="考场提醒"><b>力度最强，出现直接选</b></td></tr>
            <tr><td><b>② 另有共因</b></td><td data-label="含义">题干 A→B；选项给出第三方 C 同时导致 A 和 B</td><td data-label="考场提醒"><b>力度极强，出现直接选</b></td></tr>
            <tr><td><b>③ 否定此因</b></td><td data-label="含义">题干原因不存在，或该原因不起作用</td><td data-label="考场提醒">若论据已把「因」作为既定事实，别选「原因不存在」</td></tr>
            <tr><td><b>④ 有因无果 / 无因有果</b></td><td data-label="含义">有 A 却没 B；没 A 却有 B</td><td data-label="考场提醒">注意「无果」指结果的反面</td></tr>
            <tr><td><b>⑤ 另有他因</b></td><td data-label="含义">引入与结果相关的新原因（同主体力度 &gt; 异主体）</td><td data-label="考场提醒">考频最高；须满足下方两条边界条件</td></tr>
          </tbody>
        </table>

        <div className="warn">
          <div className="wt">⚠️ 因果题两条必记边界 &amp; 对比实验分组</div>
          <ul>
            <li><b>边界①：</b>「另有他因」的前提是<b>结果已经发生</b>；若题干的「果」只是尚未发生的预测，则不适用另有他因。</li>
            <li><b>边界②：</b><b>个例不能削弱平均值</b>（整体统计结论不能拿个别特例推翻）。</li>
            <li><b>对比实验找变量：</b>紧紧围绕<b>分组依据</b>找差异（分组仅两类：① 不同主体对比，如甲组 vs 乙组；② 同主体不同时间前后对比）。</li>
          </ul>
        </div>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 因果倒置（力度最强）</ExerciseTitle>
          <div className="q">调查发现，常刷社交媒体的青少年更易焦虑。研究者认为：刷社交媒体导致青少年焦虑。以下哪项<b>最能削弱</b>？</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 感到焦虑的青少年更倾向于通过刷社交媒体缓解情绪</li>
            <li><b>B.</b> 较少刷社交媒体的青少年中也有焦虑者</li>
            <li><b>C.</b> 社交媒体上有大量积极向上的内容</li>
            <li><b>D.</b> 该调查样本主要集中在城市</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">理结构</span><div className="st-v">结论☆：刷社交媒体（因）→ 焦虑（果）。</div></div>
              <div className="ex-step"><span className="st-k">比选项</span><div className="st-v">A 指出其实是「焦虑 → 刷社交媒体」，直接<b>因果倒置</b>（力度最强）；B 为个例反驳（力度弱）；C 无关；D 质疑样本代表性（力度弱于因果倒置）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">因果倒置出现直接锁定。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 第二阶：2.3 论证模型 */}
      <Mod2Models />

      {/* 第三阶：2.4 一般型兜底 + 2.5 四大小题型 */}
      <Mod2Subtypes />
    </>
  )
}
