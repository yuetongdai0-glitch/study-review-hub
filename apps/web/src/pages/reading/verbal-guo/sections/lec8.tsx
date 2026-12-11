import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

export default function Lec8(): ReactElement {
  return (
    <>
      <h3>一、语境分析（上）：三大关联关系</h3>
      <div className="vg-card">
        <div className="vg-card-title">从文段找线索，拒绝纯凭语感瞎蒙</div>
        <div className="vg-grid-3">
          <div className="vg-mini">
            <strong>1. 转折关系</strong>
            虽然…但是、然而、却、事实上、其实。<br />
            <b>核心规则：</b>前后<b>语义相反</b>或<b>感情色彩相反</b>（注意：若填近义词则构不成转折）。
          </div>
          <div className="vg-mini">
            <strong>2. 因果关系</strong>
            因为…所以、由于…因此、从而、导致、使得。<br />
            <b>核心规则：</b>前后构成严密因果链，<b>切忌主观臆断</b>（不可擅自脑补“没时间陪女友就失恋”）。
          </div>
          <div className="vg-mini">
            <strong>3. 并列关系（国考高频重点）</strong>
            顿号/分号/以及/同时/不是…而是…/相同句式。<br />
            分<b>近义并列</b>与<b>反义并列</b>，且并列常体现不同维度（如“温柔并且美丽”，防语义重复）。
          </div>
        </div>
        <div className="vg-pitfall">
          <b>2025 国考并列新趋势（必记！）：</b><br />
          1. <b>部分结合整体：</b>绝不能只盯顿号前后某一个孤立词，必须整体理解文段核心内容；<br />
          2. <b>内容大于形式：</b>警惕出题人形式挖坑（如看到“大胆探索”里有“大”，就盲选“大展拳脚”，实则语境强调未知前沿要“敢为人先”）。
        </div>
      </div>

      <h3>二、有标志对应（一）：解释说明</h3>
      <div className="vg-card">
        <div className="vg-card-title">横线前后分句直接给你“送答案” <span className="vg-badge vg-badge-teal">高频必拿分</span></div>
        <div className="vg-tags">
          <span className="vg-kw">即 / 就是</span>
          <span className="vg-kw">可谓 / 可以说</span>
          <span className="vg-kw">无异于 / 无疑是</span>
          <span className="vg-kw">冒号（：） / 破折号（——）</span>
        </div>
        <p>前空拿不准时千万别死磕，往后扫一眼有没有<b>冒号、破折号、即、无异于、比如</b>——后面的解释分句往往直接点透横线语义！</p>
      </div>

      <h3>三、第 8 讲精选真题演练</h3>

      <Example>
        <div className="example-tag">例 1 · 2025 国考 · 因果逻辑 + 语感纠偏（气体“逃逸”）</div>
        <ExampleQuestion>
          <p>无论采取哪种储存方式，液氢对储存系统______的要求都比传统燃油系统更高、更复杂。这是因为氢分子远小于航空煤油，更容易从管路缝隙中______；对于液氢储存，还必须考虑______条件的实现问题，否则升温气化后体积膨胀的氢气有可能导致燃料箱因压强骤增而直接爆炸。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 密封性 逃逸 恒温</li>
            <li><b>B.</b> 稳定性 泄漏 压力</li>
            <li><b>C.</b> 完整性 溢出 热量</li>
            <li><b>D.</b> 安全性 弥散 季节</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">因果</span><div className="st-v">第一、二空由“这是因为”构成因果：氢分子极小、易从管路缝隙跑出 → 要求储存系统具备极高的<b>密封性</b>！“逃逸”不仅指人肇事逃逸，在理工语境中规范搭配<b>气体/分子逃逸</b>，切勿因错误语感误排 A。</div></div>
            <div className="ex-step"><span className="st-k">第三空</span><div className="st-v">“否则<b>升温</b>气化后体积膨胀爆炸”反推必须保持低温稳定，即<b>恒温</b>条件（B“压力”、C“热量”、D“季节”均无法对应“否则升温”）。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">因果链条三空全中。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 2025 国考 · 官媒热词“赢得主动”+ 因果推“左支右绌”</div>
        <ExampleQuestion>
          <p>当前，改革发展任务繁重，需要各级各部门和广大干部高质高效地完成各项任务，才能在日趋激烈的发展竞争中赢得______。而处理日常纷繁复杂的工作，就如同“十个指头弹钢琴”，需要合理分配力量和节奏。一味强求自加压力，势必使某个或多个指头的力量受到影响，导致工作______，工作效能不理想也就在意料之中了。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 主动 左支右绌</li>
            <li><b>B.</b> 优势 进退维谷</li>
            <li><b>C.</b> 认可 手忙脚乱</li>
            <li><b>D.</b> 先机 拖泥带水</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">积累官媒规范高频搭配：<b>赢得主动</b>（赢得历史主动、赢得战略主动）。</div></div>
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">因果呼应“多个指头力量受影响”→ 顾此失彼、力量不足难以应付，恰对应<b>左支右绌</b>（进退维谷指进退两难，拖泥带水指不干脆，手忙脚乱偏慌乱而非力量分配失衡）。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">规范热词 + 精准因果对应。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 2024 山东 · 因果对比择优（大有可为 vs 事半功倍/游刃有余）</div>
        <ExampleQuestion>
          <p>民营企业在发展“四新经济”方面有自身的独特优势，敏锐的市场嗅觉、灵活的市场行为、强烈的开拓意识以及持续的创新精神使得民营企业在“四新经济”发展进程中______。</p>
          <p className="q-stem">填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 游刃有余</li>
            <li><b>B.</b> 举足轻重</li>
            <li><b>C.</b> 大有可为</li>
            <li><b>D.</b> 事半功倍</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A“游刃有余”多指面对<b>熟悉</b>领域很熟练，而“四新经济（新技术、新产业、新业态、新模式）”是新领域；B“举足轻重”强调地位极其重要，前文未强调地位；D“事半功倍”强调<b>做事得法（给出高效方法）</b>，有优势不等于给出了高效方法。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">具备优势、开拓创新精神，使得在发展新领域中可以大展作为——<b>大有可为</b>最契合。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 4 · 2025 国考 · 并列新趋势（把握规律 vs 归纳规律）+ 语感纠偏</div>
        <ExampleQuestion>
          <p>人才培养是循序渐进的过程，需认识、______、尊重人才成长规律，坚持“严管”和“厚爱”相结合。人才干事创业中难免有失误，如果培养者因为害怕犯错而顾虑重重、______，则违背了人才培育的初衷。所以，要为人才“松绑”，建立健全正向激励和容错纠错机制，为人才成长创造宽容的环境。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 把握 因噎废食</li>
            <li><b>B.</b> 顺应 矫枉过正</li>
            <li><b>C.</b> 运用 半途而废</li>
            <li><b>D.</b> 归纳 瞻前顾后</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">“害怕犯错而顾虑重重、______”：因怕出一点错就不敢干事培养，对应<b>因噎废食</b>；B“矫枉过正”（纠正过头）、C“半途而废”（没坚持到底）均不符，排 B、C。</div></div>
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">对比 A“把握”与 D“归纳”：规律已客观存在，前有“认识”后有“尊重”，<b>把握规律</b>是官媒高频规范搭配（归纳指从无到有总结出新规律，放在认识与尊重之间不合逻辑）。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">双空严密咬合。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 2025 国考 · 相同句式反义并列 + 尾句解释提示</div>
        <ExampleQuestion>
          <p>改进文风就要多写“短实新”的好文章。“实”就是讲符合实际的话不讲脱离实际的话，讲管用的话不讲空话，讲反映自己思考的话不讲______的话，讲有感而发的话不讲______的话，讲通俗明白的话不讲故作高深的话，______，用朴实的语言阐述深刻的理论。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 故弄玄虚 装腔作势 由表及里</li>
            <li><b>B.</b> 照本宣科 无病呻吟 深入浅出</li>
            <li><b>C.</b> 人云亦云 言不由衷 举一反三</li>
            <li><b>D.</b> 陈词滥调 冠冕堂皇 言简意赅</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第三空</span><div className="st-v">直接抓尾句解释提示“用<b>朴实的语言</b>阐述<b>深刻的理论</b>”！一深一浅，完美对应<b>深入浅出</b>！A“由表及里”指认识从现象到本质，C“举一反三”指类推，D“言简意赅”只说简练不涉通俗与深刻。</div></div>
            <div className="ex-step"><span className="st-k">验证</span><div className="st-v">回验前两空反义并列：“反映自己思考”反面为<b>照本宣科</b>，“有感而发”反面为<b>无病呻吟</b>，天衣无缝。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">一空定乾坤，前两空全验。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 2024 黑龙江公安 · 有标志解释说明“无异于”</div>
        <ExampleQuestion>
          <p>产品走红是一个口碑自然传播的过程，放松对品质的追求，专注走营销的捷径，无异于______。就此而言，抓好质量、修炼内功，才是赢得消费者的长久之计。</p>
          <p className="q-stem">填入画横线部分正确的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 舍本逐末</li>
            <li><b>B.</b> 因小失大</li>
            <li><b>C.</b> 缘木求鱼</li>
            <li><b>D.</b> 南辕北辙</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">标志词<b>“无异于”</b>直接提示横线解释前文分句：“品质”是根本（后文再次点明“抓好质量、修炼内功才是长久之计”），“营销捷径”是次要末节，放松品质而专注营销正是放弃根本、追逐末节。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B 侧重得失大小；C“缘木求鱼”侧重方法不对达不到目的；D“南辕北辙”侧重行动与目标完全相反，均未突出“本与末”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">精准对应“品质（本）”与“营销（末）”。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
