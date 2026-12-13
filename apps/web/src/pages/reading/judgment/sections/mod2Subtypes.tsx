import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'

/**
 * 模块二 · 第三阶：2.4 一般型兜底 + 2.5 四大小题型（前提/解释/结论/评价）
 *
 * @returns 第三阶正文。
 */
export default function Mod2Subtypes(): ReactElement {
  return (
    <>
      <div className="stage-bar">
        <span className="stage-no">第三阶</span>
        <span>一般型兜底与四大小题型</span>
        <span className="stage-sub">无模型题直击结论；前提、解释、结论、评价四小题型各自套固定模板</span>
      </div>

      {/* 2.4 一般型兜底 */}
      <Card>
        <h3><span className="dot" style={{ background: '#b7791f' }}></span>2.4 模型之外的兜底 · 一般型加强削弱</h3>
        <p>当题干既无因果也无模型，或选项里没有对应模型项时，切回一般型（<b>优先直击结论，其次才看论据</b>）：</p>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '110px' }}>题型</th><th>核心策略</th><th>避坑提醒</th></tr>
          </thead>
          <tbody>
            <tr><td><b>一般加强</b></td><td data-label="核心策略">预设<b>结论成立</b></td><td data-label="避坑提醒">正向问法中，<b>仅加强论据</b>的选项一般力度弱、非首选</td></tr>
            <tr><td><b>一般削弱</b></td><td data-label="核心策略">预设<b>结论不成立</b></td><td data-label="避坑提醒">若论据是<b>客观事实</b>一般不削论据；若论据是<b>观点/调查/实验</b>，可考虑削弱论据</td></tr>
          </tbody>
        </table>
        <div className="jingle">
          <div className="jt">✏️“如果没有 X……”反事实判别（针对“X 有效 / X 是好措施”类结论）</div>
          <b>加强：</b>如果没有 X，情况会<b>更差</b>（反向证明 X 确实起了正向作用）。<br />
          <b>削弱：</b>如果没有 X，情况会<b>更好</b>（说明 X 没帮上忙甚至起反作用）。
        </div>
        <ExerciseCard>
          <ExerciseTitle>例 · 一般型削弱</ExerciseTitle>
          <div className="q">某市推行“错峰上下班”三月后早高峰拥堵指数降 12%，市政府认为该政策缓解了交通压力。<b>最能削弱</b>的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 同期该市新开通 3 条地铁线路，分流了大量通勤客流</li>
            <li><b>B.</b> 部分市民反映错峰上下班影响工作效率</li>
            <li><b>C.</b> 该政策实施成本较低</li>
            <li><b>D.</b> 其他城市也在推行类似政策</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">破题</span><div className="st-v">结论☆：错峰政策缓解了拥堵。A 指出同期新开地铁分流客流（他因导致拥堵下降），直接削弱政策作用；B 讲副作用（未否定缓解交通），C 成本、D 他城做法均无关。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">锁定真正动摇结论的 A。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 2.5 四大小题型 */}
      <Card>
        <h3><span className="dot" style={{ background: '#b7791f' }}></span>2.5 四大小题型：前提 / 解释 / 结论 / 评价型</h3>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '90px' }}>题型</th><th>典型问法</th><th>解题核心</th></tr>
          </thead>
          <tbody>
            <tr><td><b>前提型</b></td><td data-label="典型问法">还需基于哪一前提/假设、必须为真</td><td data-label="解题核心">① <b>搭桥法</b>（首选）；② <b>反向验证法</b>（否定选项看论证是否坍塌）</td></tr>
            <tr><td><b>解释型</b></td><td data-label="典型问法">最能解释上述现象</td><td data-label="解题核心">盯紧<b>转折词</b>，选<b>同时兼顾矛盾双方</b>的客观原因</td></tr>
            <tr><td><b>结论型</b></td><td data-label="典型问法">由此可以推出（无假言/量项词）</td><td data-label="解题核心"><b>同义转述 + 从弱原则</b>（优选可能/有些，避开绝对/无中生有）</td></tr>
            <tr><td><b>评价型</b></td><td data-label="典型问法">逻辑结构/错误与题干相同/不同；最能说明不成立</td><td data-label="解题核心"><b>只看形式不看内容</b>：抠字母骨架 / 概括推论 / 认九大谬误</td></tr>
          </tbody>
        </table>

        <h4>① 前提型（必要条件）</h4>
        <p><b>核心分辨：</b>前提是必要条件（没它不行）——“是前提 ⇒ 必能加强”✔，但“能加强 ⇒ 必是前提”<b>✗</b>。操作：找结论与核心论据的<b>跳跃概念搭桥</b>；若无明显搭桥，只对“加强项/貌似加强项”做<b>否定代入验证</b>（无关和削弱项直接跳过）。考场没时间可优先盯<b>结论中出现的新概念</b>。</p>
        <ExerciseCard>
          <ExerciseTitle>例 1 · 前提型（搭桥 + 反向验证）</ExerciseTitle>
          <div className="q">中学生要提升逻辑能力，所以中学生要学数学课。最可能的前提是：</div>
          <ul className="ex-opts">
            <li><b>A.</b> 数学比语文更重要</li>
            <li><b>B.</b> 要提升逻辑能力就要学数学课</li>
            <li><b>C.</b> 中学生学习压力很大</li>
            <li><b>D.</b> 逻辑能力是学习能力的一种</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">搭桥</span><div className="st-v">论据“提升逻辑能力”→ 结论“学数学课”，B 直接搭桥。</div></div>
              <div className="ex-step"><span className="st-k st-ans">反验</span><div className="st-v">否定 B（提升逻辑不必学数学）→ 原论证立刻坍塌 ✔。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>② 解释型 &amp; ③ 结论型</h4>
        <ExerciseCard>
          <ExerciseTitle>例 2 · 解释型（兼顾矛盾双方）&amp; 例 3 · 结论型（从弱原则）</ExerciseTitle>
          <div className="q">
            <b>【解释型】</b>某牛奶今年销量大涨，<b>但</b>广告投放量明显减少。最能解释的是：A. 口碑好，老顾客自发推荐　B. 广告减少节省成本　C. 他牌销量下滑　D. 换了广告公司<br />
            <b>【结论型】</b>常喝咖啡者患某病概率低于不喝者。可推出：A. 一定能预防　B. 可能有助于降低患病概率　C. 不喝者都会患病　D. 是治疗良药
          </div>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">解释型</span><div className="st-v">需同时解释“广告少”且“销量涨”。A“口碑自发推荐”说明不靠广告照样拉动销量，兼顾双方（B/C/D 均无法解释销量反增）。<span className="ans-pill">选 A</span></div></div>
              <div className="ex-step"><span className="st-k">结论型</span><div className="st-v">A、C 绝对化，D 偷换为“治疗”；B 用“可能有助于”精准同义转述。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>④ 评价型 · 三条解题路线</h4>
        <p><span className="pill pill-key">问法注意</span>问“最能说明上述推理<b>不成立</b>的是”，依然是<b>找与题干结构/错误相同</b>的选项（用同类荒谬推理反讽题干）。</p>

        <h5>路线一 · 结合必然性（字母抠骨架 · 最高频）</h5>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '130px' }}>推理类型</th><th>高频骨架（含典型错法）</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="推理类型"><b>三段论</b></td><td data-label="高频骨架（含典型错法）">所有A是B，所有B是C ⇒ 所有A是C；常见错法：<b>有些A是B，所有C是B ⇒ 有些A是C</b>（中项不周延）</td></tr>
            <tr><td data-label="推理类型"><b>联言 / 选言</b></td><td data-label="高频骨架（含典型错法）">P或Q，非Q ⇒ P；P且Q ⇒ P</td></tr>
            <tr><td data-label="推理类型"><b>假言</b></td><td data-label="高频骨架（含典型错法）">有效：<code>P→Q；非Q→非P</code>；常见错法：<code>P→Q；非P→非Q</code>（否前）或 <code>Q→P</code>（肯后）</td></tr>
            <tr><td data-label="推理类型"><b>二难推理</b></td><td data-label="高频骨架（含典型错法）"><code>A→B；非A→B；A或非A ⇒ B</code></td></tr>
          </tbody>
        </table>

        <ExerciseCard>
          <ExerciseTitle>例 4 · 三段论错法（中项不周延）</ExerciseTitle>
          <div className="q">有些摄像师有私人助理，所有明星都有私人助理，因此有些摄像师也是明星。结构与错误最为类似的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 有些教师出席讲座，杨峰是教师，因此杨峰出席讲座</li>
            <li><b>B.</b> 有些山西人爱吃腊肉，所有山西人爱吃面食，因此有些爱吃面食的爱吃腊肉</li>
            <li><b>C.</b> 有些自然物品具有审美价值，所有艺术品具有审美价值，因此有些自然物品是艺术品</li>
            <li><b>D.</b> 有些进口货是假货，所有越南组装手机是进口货，因此有些手机是假货</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">抠骨架</span><div className="st-v">题干：<code>有些 A 是 B；所有 C 是 B ⇒ 有些 A 是 C</code>（中项 B 在两前提均作谓项、不周延）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">比对</span><div className="st-v">只有 C 严格匹配 <code>有些A是B；所有C是B ⇒ 有些A是C</code>（A 含单称；B 中项在主项；D 位置不同）。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 5 · 假言错法（否前）&amp; 例 6 · 二难推理</ExerciseTitle>
          <div className="q">
            <b>【例 5】</b>只要奋力追赶，梦想就会实现。所以，不奋力追赶，梦想就不可能实现。最相似的是：<br />
            A. 人才支撑科技，故要培养人才　B. 只有整体考量才能驾驭全局，故离不开系统思维　C. 理论对接实践就富有生命，故离开实践就没有生命力　D. 中国式现代化不是独善其身，故愿共享机遇<br />
            <b>【例 6】</b>若活着不知自己已死；若死了也不知自己已死；或活或死，总之不知自己已死。最相似的是：<br />
            A. 若真酒杀不死，若假酒不必杀，总之杀不死或不必杀　B. 若工作忙碌不得安闲，若不工作无收入也不得安闲，总之不得安闲　C. 若盾最坚则矛穿不过，若矛最利则穿过，总之矛盾　D. 若罪犯则有动机与时间，无动机或无时间，故非罪犯
          </div>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">例 5</span><div className="st-v">题干骨架：<code>A→B；所以 非A→非B</code>（把充分当必要）。C“对接→有生命；不对接→没生命”完全一致（B 是正确必要条件推理）。<span className="ans-pill">选 C</span></div></div>
              <div className="ex-step"><span className="st-k">例 6</span><div className="st-v">题干骨架：<code>A→B；非A→B ⇒ B</code>（两条路归于同一结论 B）。B“工作/不工作均不得安闲”完全一致（A 得两个不同结论，C 得矛盾，D 为有效逆否）。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>路线二 · 结合可能性（枚举归纳 / 类比 / 推论概括）</h5>
        <ExerciseCard>
          <ExerciseTitle>例 7 · 枚举归纳结构</ExerciseTitle>
          <div className="q">张三、李四、王五、赵六都是湖南人且爱吃辣椒，因此湖南人都爱吃辣椒。推理方式最相似的是：</div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 我们班数学都很好，所以全校数学都很好</li>
            <li><b>B.</b> 这只天鹅是白的，那只也是白的，所以天鹅都是白的</li>
            <li><b>C.</b> 甲说今天下雨，乙也说今天下雨，所以今天下雨</li>
            <li><b>D.</b> 所有金属导电，铁是金属，所以铁导电</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">概括</span><div className="st-v">题干为“列举若干个体样本 → 推出全体”（枚举归纳）。B 同样列举个体天鹅推全体；A 是整体子集推更大集合，C 为证言佐证，D 为有效演绎三段论。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">枚举归纳结构完全一致的是 B。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>路线三 · 识别九大逻辑谬误</h5>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '96px' }}>谬误名</th><th>本质特征</th><th>典型示例</th></tr>
          </thead>
          <tbody>
            <tr><td><b>自相矛盾</b></td><td data-label="本质特征">同一论证既肯定又否定同一命题</td><td data-label="示例">“我从不说谎——上次说谎是被逼的”</td></tr>
            <tr><td><b>偷换概念</b></td><td data-label="本质特征">同一词前后含义不同却混为一谈</td><td data-label="示例">“群众是英雄，我是群众，所以我是英雄”（集合 vs 个体）</td></tr>
            <tr><td><b>转移话题</b></td><td data-label="本质特征">答非所问，回避核心问题</td><td data-label="示例">问“为何迟到？”答“今天天气真好”</td></tr>
            <tr><td><b>并列不当</b></td><td data-label="本质特征">把包含关系（属与种）并列</td><td data-label="示例">“爱吃苹果、香蕉和水果”</td></tr>
            <tr><td><b>诉诸无知</b></td><td data-label="本质特征">以“无法证伪”推“为真”（或反之）</td><td data-label="示例">“没人证明鬼不存在，所以鬼存在”</td></tr>
            <tr><td><b>诉诸权威</b></td><td data-label="本质特征">以名望/权威代替实质论证</td><td data-label="示例">“某明星说这药有效，所以一定有效”</td></tr>
            <tr><td><b>非黑即白</b></td><td data-label="本质特征">把多种可能强压成两种极端</td><td data-label="示例">“你不支持我，就是反对我”</td></tr>
            <tr><td><b>强加因果</b></td><td data-label="本质特征">把先后发生或偶然相关说成因果</td><td data-label="示例">“吃药后次日感冒好了，故是这药治好的”</td></tr>
            <tr><td><b>循环论证</b></td><td data-label="本质特征">用结论本身（换种说法）证明结论</td><td data-label="示例">“他一定对，因为他从不说错话”</td></tr>
          </tbody>
        </table>

        <ExerciseCard>
          <ExerciseTitle>例 8 · 谬误辨析（转移话题 &amp; 诉诸无知）</ExerciseTitle>
          <div className="q">
            <b>①</b> 妈妈：“你不是喜欢吃鱼吗？怎么不多吃点？”孩子：“我今天心情特别好。”（犯了什么错误？）<br />
            <b>②</b>“谁也没法证明外星人不存在，所以外星人一定存在。”（犯了什么错误？）
          </div>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">第①题</span><div className="st-v">绕开“为什么不多吃鱼”改谈心情 → <b>转移话题</b>。</div></div>
              <div className="ex-step"><span className="st-k">第②题</span><div className="st-v">以“无法证明不存在”推“一定存在”→ <b>诉诸无知</b>。</div></div>
            </div>
          </div>
        </ExerciseCard>

        <div className="jingle">
          <div className="jt">✏️ 评价型一句话总结</div>
          <b>只抠骨架不看内容：必然性用字母代概念，可能性概括推论方式，谬误题对照九大错误直接认型。</b><br />
          备考事业单位联考（职测 A/B/C/D/E）请继续精读 <b>10.4 事业编论证评价三大题型</b>（12 大常见逻辑谬误全集、两面验证法、论证过程理解）。
        </div>
      </Card>
    </>
  )
}
