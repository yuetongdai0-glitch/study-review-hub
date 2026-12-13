import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'
import {
  EvalFallacyAnlesiSteps,
  EvalProcessFoxiSteps,
  EvalTwoSidesSteps,
} from '../components/StepDiagrams'

/**
 * 夸夸刷 10 讲 · 母题模型、新下反对、新套路与事业编评价专题
 *
 * 完整提炼程意夸夸刷 10 讲新增提速技巧、避坑指南、母题模型与事业编专属评价类考点。
 */
export default function KuakuaSection(): ReactElement {
  return (
    <>
      <div className="stage-bar">
        <span className="stage-no">夸夸刷 10 讲</span>
        <span>母题模型 · 新下反对 · 力度避坑 · 事业编评价专题</span>
        <span className="stage-sub">只提炼夸夸刷新增考法、提速口诀与高频母题，不重复堆砌基础讲义</span>
      </div>

      {/* 1. 必然性 6 大母题提速与避坑 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>10.1 必然性推理 · 夸夸刷提速指南与新变形</h3>
        <div className="tbl-scroll-x">
          <table className="tight">
            <thead>
              <tr><th style={{ width: '120px' }}>母题类型</th><th>夸夸刷核心提速 / 避坑指南</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><b>假言推理</b></td>
                <td data-label="提速与避坑">
                  ① <b>关于“且”</b>：只有出现“并且、且”或长关联词时简写为“且”；<b>“和、与、顿号”先不用理</b>（除非选项只给一半，说明考官将其拆成且关系）。<br />
                  ② <b>变形词</b>：<code>如果……就……就……</code>、<code>只有……才……才……</code> 拆成两条独立推理分开推；<b>否前 / 肯后</b>可以推出带<b>“可能”</b>的结论。<br />
                  ③ <b>避坑</b>：优先翻译标准提示词；概念不确定是否一致时<b>先不要串联</b>；选项优先验证能直接翻译的。
                </td>
              </tr>
              <tr>
                <td><b>综合推理</b></td>
                <td data-label="提速与避坑">
                  ① <b>有确定信息</b>：一路顺推到底再看选项；<br />
                  ② <b>有数量限定</b>：把算出来的数量直接代入假言命题做<b>肯前或否后</b>（盯紧“只有 1 个”等明确数量词）；<br />
                  ③ <b>无突破口（二难 / 假设）</b>：先扫 <code>A→B</code> 与 <code>非A→B</code>（二难得 B 恒成立）；假设起点——连锁假言从<b>头/尾</b>，非连锁从<b>假言头/尾或高频元素</b>；问“一定能推出”且选项含“至少/至多有一种”时，可<b>否定代入</b>（优先代好推的选项）。
                </td>
              </tr>
              <tr>
                <td><b>朴素逻辑 6 大套路</b></td>
                <td data-label="提速与避坑">
                  ① <b>3+2 / 4+3 题型</b>：两个角度分人 → <b>相同归大，直接排除</b>；<br />
                  ② <b>4(3+2+1) / 4(4+3+2)</b>：① 找 3 人条件中被孤立的人 → ② 找他在 2 人条件里的伙伴；<br />
                  ③ <b>最多最少题型</b>：最多＝两分类加和，最少＝两分类选数大的（<b>注意去除包含数量</b>）；<br />
                  ④ <b>多多少少题型</b>：<code>A&gt;B</code>、<code>C&gt;D</code>（各为矛盾）→ 无他条件只可得 <code>AC &gt; BD</code>；<br />
                  ⑤ <b>数量差值题型</b>：找“不重合各组加和”与总值的差；<br />
                  ⑥ <b>数独类型</b>：先排除，再从<b>行、列、特殊区间交集内容最多</b>的格子入手。
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* 2. 新下反对与真假话升级 */}
      <Card>
        <h3><span className="dot" style={{ background: '#c0392b' }}></span>10.2 真假话升级 · 新下反对（A 或 X ↔ 非 A）与冠军模型进阶</h3>
        <p>夸夸刷第 3 讲重点补充了<b>新下反对</b>与<b>两真两假跳假设提速法</b>，以及冠军模型中出现 <code>P 或 非Q</code> 时的转化方法：</p>
        <div className="jingle">
          <div className="jt">⚡ 夸夸刷四大真假话新增秒杀技</div>
          <b>① 新下反对：</b><code>A 或 X</code> 与 <code>非 A</code>（或 <code>非 A 或 Y</code>）必有一真！不要死记形式，本质只要<b>“或”的一边与另一句构成矛盾</b>，不管 X 是什么都必有一真。<br />
          <b>② 两真两假提速：</b>找完矛盾二绕后若剩“一真一假”，跳过假设，直接判含<b>“有些 / 至少有一个 / 或”</b>的句子为真！<br />
          <b>③ 三回提速：</b>回到矛盾中优先带入<b>非假言句</b>；无矛盾且有 <code>p→q</code> 时，立刻转化为 <code>非p 或 q</code> 再找矛盾/新下反对。<br />
          <b>④ 冠军模型避坑：</b>限定“只有一人获奖/作案”，把每句都转成<b>“谁可以是”</b>，<b>题干有几真就选出现几次的人</b>（注意“1 假”＝“3 真”，选出现 3 次的！）；同一对象“全对/全错/半对”直接选<b>出现次数最多的肯定概念</b>。
        </div>

        <ExerciseCard>
          <ExerciseTitle>母题 1 · 新下反对（A 或 X ↔ 非 A）实战（夸夸刷第 3 讲）</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁四人预测第一名，已知<b>只有一人说真话</b>：<br />
            ① 第一名是甲或者乙；　② 第一名不是甲；　③ 第一名不是丙；　④ 第一名是丁。<br />
            由此可以推出第一名是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲</li>
            <li><b>B.</b> 乙</li>
            <li><b>C.</b> 丙</li>
            <li><b>D.</b> 丁</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">找新下反对</span><div className="st-v">① <code>甲 或 乙</code> 与 ② <code>非甲</code> 构成<b>新下反对（A 或 X ↔ 非 A）</b>，必有一真！</div></div>
              <div className="ex-step"><span className="st-k">二绕秒杀</span><div className="st-v">限定只有 1 真 → ③、④ 必假。③“不是丙”为假 ⇒ <b>第一名是丙</b>（回验：②真、①③④假 ✔）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">10 秒锁定丙，完全不需要做任何假设。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>母题 2 · 冠军模型含“或/否定”转化（夸夸刷第 3 讲）</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁四人仅 1 人作案，四人陈述中<b>只有 1 句假话</b>：<br />
            ① 甲或丙作案；　② 甲没作案；　③ 乙作案；　④ 丙没作案。<br />
            作案者是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲</li>
            <li><b>B.</b> 乙</li>
            <li><b>C.</b> 丙</li>
            <li><b>D.</b> 丁</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转“谁可以”</span><div className="st-v">① → &#123;甲, 丙&#125;；② → &#123;乙, 丙, 丁&#125;；③ → &#123;乙&#125;；④ → &#123;甲, 乙, 丁&#125;。</div></div>
              <div className="ex-step"><span className="st-k">数次数防坑</span><div className="st-v">只有 1 假 ＝ <b>有 3 句真话</b> → 选出现 <b>3 次</b>的人！统计：甲 2 次、<b>乙 3 次</b>、丙 2 次、丁 2 次。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">乙出现 3 次，必为作案者（回验：①假，②③④真 ✔）。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 3. 可能性加强/削弱夸夸刷核心新细节 */}
      <Card>
        <h3><span className="dot" style={{ background: '#b7791f' }}></span>10.3 可能性推理 · 夸夸刷核心细节与小模型秒杀</h3>
        <div className="tbl-scroll-x">
          <table className="tight">
            <thead>
              <tr><th style={{ width: '130px' }}>高频难点</th><th>程意夸夸刷精讲要点</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><b>另有他因前提铁律</b></td>
                <td data-label="精讲要点">另有他因削弱的<b>硬前提是“结果已经发生”</b>；如果题干结论是对未来的<b>预测</b>，不存在另有他因削弱！对比实验题围绕“分组依据”找变量，非对比实验题围绕“题干的果”找同主体新原因。</td>
              </tr>
              <tr>
                <td><b>数据论证秒杀公式</b></td>
                <td data-label="精讲要点">题干：“X 中 Y 的占比高 → 推测 X 与 Y 相关”。选项直接找<b>总体中 Y 的占比</b>：<b>选项占比 &lt; 题干占比 ⇒ 加强</b>（真相关）；<b>选项占比 ≥ 题干占比 ⇒ 削弱</b>（不相关）。</td>
              </tr>
              <tr>
                <td><b>因果 + 实践复合</b></td>
                <td data-label="精讲要点">论据是因果关系、结论是实践建议（应当做某事）：两者都能考，但<b>近几年难题更高频从“隐藏的因果关系”设正确选项</b>，别只盯着方案能不能实现！</td>
              </tr>
              <tr>
                <td><b>结论含条件关系</b></td>
                <td data-label="精讲要点">
                  ① <code>只要 A 就 B</code>（<code>A→B</code>）削弱：找矛盾 <code>A 且 非B</code>，或 <code>A + X 才有 B</code>；<br />
                  ② <code>只有 A 才 B</code>（<code>B→A</code>）削弱：找矛盾 <code>B 且 非A</code>（没 A 也有 B），或 <code>有 X 时也有 B</code>；<br />
                  ③ 若条件角度无对应选项，立刻切回<b>隐含因果关系</b>找选项。
                </td>
              </tr>
              <tr>
                <td><b>特殊小模型（间接）</b></td>
                <td data-label="精讲要点">结论说“A 没有<b>直接</b>导致 B → 所以 A 没有导致 B”或“AB 不<b>直接</b>相关 → 不相关”，直接用<b>“A 间接导致 B / AB 间接相关”</b>一击削弱！</td>
              </tr>
              <tr>
                <td><b>有效 vs 无效类比</b></td>
                <td data-label="精讲要点">加强类比必须说明<b>A 与 B 具备根本相同属性</b>（有效类比）；若选项自己硬拉一个不相关的第三方（如拿乙公司类比甲公司）且不说明共通本质，属于<b>无效类比</b>，力度极弱直接排！</td>
              </tr>
              <tr>
                <td><b>7 大常见迷惑项</b></td>
                <td data-label="精讲要点">① 核心动词不同；② 主体/对象不同；③ 无关比较（题干没比，选项硬比；或题干 A 比 B，选项 A 比 C）；④ 诉诸无知/诉诸权威；⑤ 因果论证里的<b>“因导致其他果”“因的因”“果的果”</b>（注：差中选优时，若其余三项更离谱，诉诸无知偶可兜底）。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* 4. 事业编专属：论证评价类题型全体系（程意 3 讲完整版） */}
      <Card>
        <h3><span className="dot" style={{ background: '#7c3aed' }}></span>10.4 事业编专属 · 论证评价类题型全体系（程意精讲 3 讲）</h3>
        <p>事业单位职测（联考 A/B/C/D/E 及各省事业编）对<b>论证评价类</b>考查频次远高于国考。程意将其完整归纳为<b>三大常考类型</b>，贯穿全程的最高总口诀只有六个字：<b>“问什么，做什么”</b>——不带预设立场，精准对应问法与选项。</p>
        <div className="jingle">
          <div className="jt">🧭 事业单位论证评价 · 三大常考类型总览</div>
          <b>类型一 · 考查逻辑错误：</b>识别题干论证所犯的逻辑谬误，或选出逻辑错误最相似的选项（掌握 <b>12 大常见谬误</b>）。<br />
          <b>类型二 · 两面验证类：</b>问“回答以下哪项最重要 / 最关键 / 最相关 / 最不相关”，选项多为“是否 / 能否”两面项，用<b>正反两面一撑一拆</b>验真身。<br />
          <b>类型三 · 考查对于论证过程的理解：</b>指哪打哪——要么直接概括某人的<b>论证方法/缺陷</b>，要么判断甲对乙起的作用是打在<b>论据（理由）</b>还是<b>结论</b>。
        </div>

        {/* 类型一 */}
        <h4>一、类型一：考查逻辑错误（12 大常见逻辑谬误全集）</h4>
        <p>
          <span className="pill pill-key">识别标志</span>
          ① 问法直接提示：“以下哪项表述最为准确地指出了题干 XX 论证的<b>错误</b>？” / “下列与题干中的<b>逻辑错误</b>最相似的是？”；
          ② 问法无提示时，看<b>选项</b>——选项都在评判题干的逻辑错误。
        </p>
        <div className="tbl-scroll-x">
          <table className="tight">
            <thead>
              <tr><th style={{ width: '115px' }}>12 大常见谬误</th><th>程意板书核心定义</th><th>讲义原例（秒记画面）</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><b>1. 以偏概全</b></td>
                <td data-label="核心定义">仅根据少数的、个别的例子，就推出了普遍性的结论</td>
                <td data-label="讲义原例">我的一个四川朋友爱吃甜食，所以，四川人都爱吃甜食。</td>
              </tr>
              <tr>
                <td><b>2. 不当类比</b></td>
                <td data-label="核心定义">把表面相似、本质不同的事物放在一起比较论证，得出结论</td>
                <td data-label="讲义原例">大脑和计算机都可计算。计算机可删除文件，所以，大脑可删除记忆。</td>
              </tr>
              <tr>
                <td><b>3. 滑坡谬误</b></td>
                <td data-label="核心定义">使用连串的因果推论，却夸大了每个环节的因果强度，而得到不合理的结论</td>
                <td data-label="讲义原例">失了一颗马蹄钉，丢了一个马蹄铁；……损了一位国王，输了一场战争，亡了一个帝国。</td>
              </tr>
              <tr>
                <td><b>4. 偷换概念</b></td>
                <td data-label="核心定义">在一个论证过程中把同一词语的前后概念悄悄偷换</td>
                <td data-label="讲义原例">甲：“我能用蓝笔墨水写出红字。”甲提笔写了一个汉字“红”（红颜色的字 → 汉字“红”）。</td>
              </tr>
              <tr>
                <td><b>5. 转移话题</b></td>
                <td data-label="核心定义">用另一个话题去代换原来所论证的话题（答非所问）</td>
                <td data-label="讲义原例">领导：“你为什么迟到？”小张：“这是我第一次迟到。”</td>
              </tr>
              <tr>
                <td><b>6. 诉诸无知</b></td>
                <td data-label="核心定义">断定一件事物正确只因未被证明错误；或断定错误只因未被证明正确</td>
                <td data-label="讲义原例">尚无证据证明上帝存在，因此上帝不存在。</td>
              </tr>
              <tr>
                <td><b>7. 诉诸权威</b></td>
                <td data-label="核心定义">单纯靠权威性来加强或反驳论点，对论证本身不做任何讨论</td>
                <td data-label="讲义原例">因为亚里士多德认同“地心说”，所以“地心说”一定是正确的。</td>
              </tr>
              <tr>
                <td><b>8. 自相矛盾</b></td>
                <td data-label="核心定义">论据与结论存在矛盾，或对同一对象做出两个互相矛盾的断定</td>
                <td data-label="讲义原例">我认为你做的都对，但是第二个步骤不对。</td>
              </tr>
              <tr>
                <td><b>9. 强加因果</b></td>
                <td data-label="核心定义">把没有直接因果联系的两个事件强行联系起来，建立导致关系</td>
                <td data-label="讲义原例">我已经工作了 20 年，所以这次问题不可能是我造成的。</td>
              </tr>
              <tr>
                <td><b>10. 因果倒置</b></td>
                <td data-label="核心定义">把原因和结果相互颠倒（与削弱中的因果倒置同理）</td>
                <td data-label="讲义原例">90% 的富豪每天喝咖啡，所以喝咖啡能致富（真实可能是富豪因 → 喝咖啡果）。</td>
              </tr>
              <tr>
                <td><b>11. 绝对表述</b></td>
                <td data-label="核心定义">把可能性的关系，使用绝对化的语言进行表达</td>
                <td data-label="讲义原例">新闻报道很多人辞职创业成功了。所以，辞职创业一定能成功。</td>
              </tr>
              <tr>
                <td><b>12. 非黑即白</b><br /><span style={{ fontSize: '0.82em', color: '#64748b' }}>（非此即彼）</span></td>
                <td data-label="核心定义">认为只有 2 种情况，刻意忽略其他中间或并存情况</td>
                <td data-label="讲义原例">老师说：“不要留长头发。”学生说：“那我只能剃光头了？”</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="kp-meta">
          <div><b>考场高频补充：</b>① <b>集合体（合成/分解）谬误</b>（本质属偷换概念：把整体属性套给个体，如“鲁迅的著作”）；② <b>稻草人谬误</b>（曲解夸大对方观点再攻击）；③ <b>诉诸众人 / 诉诸人身</b>（以“大家都买”或攻击对方人品代替实质论证）。</div>
        </div>

        <ExerciseCard>
          <ExerciseTitle>例题 1 · 类型一：论证错误最为相似（安乐死合法化讨论）</ExerciseTitle>
          <div className="q">
            就“我国是否应当允许安乐死合法化”展开讨论，四人发言如下：<br />
            <b>甲：</b>身患绝症极度痛苦者有权解脱，对自己、家属和社会都有益，且世界上<b>有些国家</b>已通过立法允许安乐死，因此<b>我国</b>应当允许安乐死合法化。<br />
            <b>乙：</b>我国不应当允许安乐死合法化；从他国看通常由<b>医院</b>实施，但医院难判断真实意愿且违背救死扶伤伦理。<br />
            <b>丙：</b>法律不禁止对<b>动物</b>实施安乐死，且实验室有明确指南流程，那么<b>对人</b>实施安乐死也是可行的。<br />
            <b>丁：</b>目前法律虽禁止，但该行为有现实需求、总会有人去做，因此应当修改法律。<br />
            上述四人中，论证错误<b>最为相似</b>的是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲和丙</li>
            <li><b>B.</b> 乙和丙</li>
            <li><b>C.</b> 乙和丁</li>
            <li><b>D.</b> 丙和丁</li>
          </ul>
          <div className="a">
            <EvalFallacyAnlesiSteps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">逐人定型</span><div className="st-v"><b>甲</b>：由“有些国家立法”推“我国应立法”（国情/制度本质不同）→ <b>不当类比</b>；<b>乙</b>：题干问“应否合法化”，却转去谈“医院实施难、违背伦理”→ <b>转移话题</b>；<b>丙</b>：由“动物可行”推“对人可行”（动物与人本质不同）→ <b>不当类比</b>；<b>丁</b>：由“有需求、有人做”推“应当改法”→ <b>强加因果</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">甲和丙均犯了“不当类比”错误。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例题 2 · 类型一：精准指出论证错误（AI 主播）</ExerciseTitle>
          <div className="q">
            <b>网友 1：</b>既然 AI 主播能<b>模拟</b>真人主播，那么 AI 主播<b>必然能取代</b>真人主播。<br />
            以下哪项表述<b>最为准确地</b>指出了网友 1 论证的错误？
          </div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 由被模拟未必能得出被取代</li>
            <li><b>B.</b> AI 主播仍然是由真人控制的</li>
            <li><b>C.</b> 没有真人主播就没有 AI 主播</li>
            <li><b>D.</b> AI 主播与真人主播各有所长</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">看问法</span><div className="st-v">问的是“指出论证的<b>错误</b>”（评价型），不是普通削弱题！网友 1 的推理链是：<code>能模拟 → 必然能取代</code>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">A 直接点破“模拟”推不出“必然取代”的逻辑漏洞（强加因果/绝对表述）；B、C、D 都在补充外部事实来削弱结论，未直接指出论证本身的逻辑错误。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>附例 · 集合体谬误 vs 偷换概念（鲁迅的著作）</ExerciseTitle>
          <div className="q">
            “鲁迅的著作不是一天能读完的，《孔乙己》是鲁迅的著作，所以《孔乙己》不是一天能读完的。”<br />
            下列与上述推理所犯逻辑错误<b>最为相似</b>的是：
          </div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 哺乳动物不会灭绝，东北虎是哺乳动物，所以东北虎不会灭绝</li>
            <li><b>B.</b> 所有的金属都导电，铜是金属，所以铜导电</li>
            <li><b>C.</b> 有些科学家是音乐家，所有音乐家都有艺术细胞，所以有些科学家有艺术细胞</li>
            <li><b>D.</b> 只要下雨地就会湿，今天没下雨，所以地一定没湿</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定谬误</span><div className="st-v">大前提“鲁迅的著作”是<b>集合概念</b>（全部作品总和），小前提“鲁迅的著作”是<b>非集合概念</b>（其中一篇），犯了<b>偷换概念 / 分解（集合体）谬误</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">比对</span><div className="st-v">A 中“哺乳动物不会灭绝”是集合概念，“东北虎是哺乳动物”是个体类别，错误完全一致（B、C 为有效三段论，D 为假言否前）。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        {/* 类型二 */}
        <h4>二、类型二：两面验证类（正反一撑一拆）</h4>
        <p>
          <span className="pill pill-key">识别标志</span>
          ① 问法：“为了对上述断定做出评价，回答以下哪项<b>最重要 / 最关键 / 最相关</b>？”（含反向问法：<b>最不相关 / 除哪项外都是重要的</b>）；
          ② 选项特征：多为<b>两面项</b>（是否、能否……，或一般疑问句）。<br />
          <span className="pill pill-key">解题思路</span>
          分别代入<b>正反两面回答</b>：若一面能<b>支持（加强）</b>、另一面能<b>削弱</b>题干论证，则该项为关键项；若一眼看出某项明显<b>无关</b>，直接跳过验证（反向问法中直接秒选无关项）。
        </p>

        <ExerciseCard>
          <ExerciseTitle>例题 3 · 类型二：两面验证反向问法（奶牛听音乐产奶）</ExerciseTitle>
          <div className="q">
            某文章称：给奶牛播放舒缓音乐后，产奶量提高 30%、牛奶蛋白质含量更高；某学者解释称舒缓音乐能改善奶牛消化吸收与心情。<br />
            为了评估该文章的真实性，回答以下哪项<b>最不相关</b>？
          </div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 该学者的解释是否具有可靠的理论支持</li>
            <li><b>B.</b> 听与不听音乐的奶牛，其他养殖条件是否完全相同</li>
            <li><b>C.</b> 该方法是否具有大面积推广的可行性</li>
            <li><b>D.</b> 没听舒缓音乐的奶牛产奶量是否也提高了</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">逐项两面验</span><div className="st-v">A：有可靠理论↑ / 无可靠理论↓（相关）；B：其他条件相同排他因↑ / 不同则另有他因↓（相关）；D：没听也提高说明无关音乐↓ / 没听没提高则加强↑（相关）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">秒锁无关</span><div className="st-v">题干评估的是文章结论的<b>真实性</b>，C 问的是“能否大面积推广”（可行性/实用性），与真假完全无关。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例题 4 · 类型二：双变量混杂反向问法（AI 主播收视率）</ExerciseTitle>
          <div className="q">
            <b>网友 3：</b>AI 主播主持的新闻节目平均收视率达 5%，真人主播主持的美食节目平均收视率仅 1%，可见观众更喜欢 AI 主播。<br />
            为了评价网友 3 的论证，回答以下哪项问题<b>除哪项外都是重要的</b>？
          </div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 美食节目播出期间是否有重大新闻热点事件发生</li>
            <li><b>B.</b> 使用 AI 主播之前，该新闻节目的平均收视率是多少</li>
            <li><b>C.</b> 有多少观众既收看了新闻节目又收看了美食节目</li>
            <li><b>D.</b> 两档节目的制作水平、播出时段是否存在差异</li>
          </ul>
          <div className="a">
            <EvalTwoSidesSteps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">拆双变量</span><div className="st-v">网友 3 把“AI vs 真人主播”和“新闻 vs 美食节目”两个变量混在一起比！A（热点事件他因：是↓/否↑）、B（纵向对比：原先就 5%↓ / 原先低于 5%↑）、D（制作水平与时段他因：是↓/否↑）均直接影响归因。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">C 问“同时收看两档节目的重合观众数”，既不能解释 5% 与 1% 的差距，也不影响观众是否更偏爱 AI 主播，属于无关项。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        {/* 类型三 */}
        <h4>三、类型三：考查对于论证过程的理解（指哪打哪）</h4>
        <p>
          <span className="pill pill-key">两大考法</span>
          <b>（一）直接评价 XX 的话：</b>概括其使用的论证方法（如类比论证、举例反驳等）或指出逻辑缺陷；<br />
          <b>（二）评价 XX 对其他人的话起的作用：</b>判断是削弱还是加强，且必须精准分辨炮火打在<b>论据（理由）</b>还是<b>结论（观点）</b>上，千万别把“反驳理由”误选成“反驳结论”！
        </p>

        <ExerciseCard>
          <ExerciseTitle>例题 5 · 类型三（一）：概括论证方法（大学生兼职）</ExerciseTitle>
          <div className="q">
            辩论赛中，反方提出“大学生兼职会导致学习成绩下降”。正方反驳道：“一个人因为蛀牙吃苹果导致牙疼，怎么能将责任赖在苹果身上呢？”<br />
            正方在反驳中使用的论证方式是：
          </div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 指出反方论证犯了因果倒置的错误</li>
            <li><b>B.</b> 通过构造一个类比论证来反驳对方的观点</li>
            <li><b>C.</b> 通过举出反例来直接推翻对方论据</li>
            <li><b>D.</b> 指出反方观点存在自相矛盾</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">指哪打哪</span><div className="st-v">正方拿“蛀牙吃苹果牙疼（责任在蛀牙不在苹果）”类比“大学生兼职成绩下降（责任在自身管理不在兼职）”，属于典型的<b>类比论证</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">排干扰</span><div className="st-v">并未说“成绩差导致兼职”（排 A），也不是兼职成绩好的真实反例（排 C），更无自相矛盾（排 D）。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例题 6 · 类型三（二）：辨析多人立场与作用（恶劣天气点外卖）</ExerciseTitle>
          <div className="q">
            关于“恶劣天气应不应该点外卖”，反方认为“不应点外卖”，正方认为“可以点外卖”。四位网友留言如下：<br />
            <b>网友 2：</b>我身边的朋友都反对在恶劣天气点外卖。<br />
            <b>网友 4：</b>经常吃外卖本来就非常伤害身体健康。<br />
            <b>网友 7：</b>与其争论点不点外卖，不如平台完善恶劣天气配送应急机制、保障骑手权益。<br />
            <b>网友 8：</b>点不点外卖是消费者和骑手双方的自由选择。<br />
            以下哪位网友的发言<b>不支持任何一方观点，但提出了相关的新观点</b>？
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 网友 2</li>
            <li><b>B.</b> 网友 4</li>
            <li><b>C.</b> 网友 7</li>
            <li><b>D.</b> 网友 8</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">逐一归类</span><div className="st-v">网友 2 站在反方（支持反方）；网友 8 强调双方自由（支持正方）；网友 4 谈“经常吃外卖伤健康”，偏离“恶劣天气”核心话题（无关）；<b>网友 7</b> 不选边站，而是切入“完善平台配送应急机制保障骑手权益”，紧扣话题且提出新观点。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">严格满足“不支持任何一方 + 提出相关新观点”的是网友 7。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例题 7 · 类型三（二）：反驳理由 vs 反驳结论（“佛系”生活态度）</ExerciseTitle>
          <div className="q">
            <b>丙：</b>“佛系”代表了人对环境的主动适应，<b>因为</b>人既然无法改变环境，就只能改变自己的心态。<br />
            <b>丁：</b>我不同意丙的说法，<b>因为</b>环境并不是一成不变的，环境恰恰要靠大家“不佛系”的努力去改变。<br />
            关于丁对丙的评价，以下表述最为准确的是：
          </div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 丁直接反驳了丙论证的理由</li>
            <li><b>B.</b> 丁直接反驳了丙论证的结论</li>
            <li><b>C.</b> 丁通过举反例削弱了丙的结论</li>
            <li><b>D.</b> 丁转移了丙所讨论的核心话题</li>
          </ul>
          <div className="a">
            <EvalProcessFoxiSteps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">拆结构</span><div className="st-v">丙的<b>结论</b>：“佛系”代表人对环境的主动适应；丙的<b>论据（理由）</b>：人无法改变环境，只能改心态。</div></div>
              <div className="ex-step"><span className="st-k st-ans">看落点</span><div className="st-v">丁说“环境不是一成不变的，要靠不佛系去改变”，直接否定的是丙的“人无法改变环境”这一<b>前提/理由</b>，并未直接讨论“佛系算不算主动适应”（结论）。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 5. 定义判断、三段论与一拖N 夸夸刷提速 */}
      <Card>
        <h3><span className="dot" style={{ background: '#2c6e49' }}></span>10.5 定义判断 · 三段论 · 一拖 N 考场实战提速</h3>
        <div className="tbl-scroll-x">
          <table className="tight">
            <thead>
              <tr><th style={{ width: '110px' }}>题型</th><th>夸夸刷考场提速策略</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><b>定义判断</b></td>
                <td data-label="提速策略">① <b>可拆优先拆</b>，读到解释被定义项的句子立刻停手看选项，选不出再往后读；② 难题<b>先排后择优</b>，划掉各选项相同要点，只对比差异要点；③ 反向问法（不属于）善用<b>同构选项排除</b>。</td>
              </tr>
              <tr>
                <td><b>三段论</b></td>
                <td data-label="提速策略">结论型用<b>画图法</b>（先画所有，再画有些；所有画圈，有些画点；<b>圆环可空，点可放大</b>）；前提型用<b>排除法</b>（每个概念出现 2 次、去同存异、两“有些”推不出、否定个数对应）。</td>
              </tr>
              <tr>
                <td><b>一拖 N</b></td>
                <td data-label="提速策略">时间红线：5 分钟保 3 争 4，7–8 分钟保 4 争 5。先花 <b>1–2 分钟整合公共题干</b>（定有序/分组 + 抓间隔占位、捆绑、数量限制、二选一），公共结论全套题通用；问<b>可能为真 / 不可能为真</b>直接代入，问<b>一定为真</b>建议正推。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}
