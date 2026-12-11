import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'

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

      {/* 4. 事业编专属：评价类考点全补齐 */}
      <Card>
        <h3><span className="dot" style={{ background: '#7c3aed' }}></span>10.4 事业编专属 · 评价类高频逻辑谬误全集（补齐小红书专题）</h3>
        <p>事业单位职测（联考 A/B/C/D/E 及各省事业编）对<b>评价型（指出论证错误 / 找相似推理结构 / 反驳推理不成立）</b>考查频次远高于国考。除基础 9 大谬误外，必须补齐以下 <b>6 大事业编高频谬误</b>：</p>
        <div className="tbl-scroll-x">
          <table className="tight">
            <thead>
              <tr><th style={{ width: '115px' }}>事业编高频谬误</th><th>识别标志（秒认特征）</th><th>经典考场例句</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><b>合成 / 分解谬误（集合体谬误）</b></td>
                <td data-label="识别标志">把“整体/集合的属性”直接套给“个体”，或把“个体属性”相加推给“整体”</td>
                <td data-label="经典例句">“中国运动员很强，小张是中国运动员，所以小张很强”；“每个零件都很轻，所以整台机器一定很轻”</td>
              </tr>
              <tr>
                <td><b>以偏概全（轻率概括）</b></td>
                <td data-label="识别标志">仅凭极少数特殊个例就得出全体规律</td>
                <td data-label="经典例句">“我认识的两个程序员都很内向，所以所有程序员都内向”</td>
              </tr>
              <tr>
                <td><b>滑坡谬误</b></td>
                <td data-label="识别标志">无充分依据地用一连串“如果……就会……最终必然灾难”强行推演</td>
                <td data-label="经典例句">“今天允许迟到 1 分钟，明天就会迟到 1 小时，最后公司必然倒闭”</td>
              </tr>
              <tr>
                <td><b>稻草人谬误</b></td>
                <td data-label="识别标志">故意曲解、夸大对方观点，再去攻击这个被歪曲的靶子</td>
                <td data-label="经典例句">甲：“应增加公园绿地预算。”乙：“你难道想把教育和医疗经费全砍光吗？”</td>
              </tr>
              <tr>
                <td><b>诉诸众人（从众谬误）</b></td>
                <td data-label="识别标志">以“大家都这么认为 / 多数人买”代替客观证据</td>
                <td data-label="经典例句">“这款保健品销量全国第一，大家都买，所以肯定有效”</td>
              </tr>
              <tr>
                <td><b>诉诸人身（人身攻击）</b></td>
                <td data-label="识别标志">不反驳对方论点，转而攻击对方的身份、人品或动机</td>
                <td data-label="经典例句">“他自己都没考上研究生，所以他讲的考研方法肯定不对”</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ExerciseCard>
          <ExerciseTitle>母题 3 · 事业编评价型（集合体谬误 vs 偷换概念）</ExerciseTitle>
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
              <div className="ex-step"><span className="st-k">定谬误</span><div className="st-v">大前提“鲁迅的著作”是<b>集合概念</b>（全部作品总和），小前提“鲁迅的著作”是<b>非集合概念</b>（指其中一篇），犯了<b>偷换概念 / 分解（集合体）谬误</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">比对</span><div className="st-v">A 中“哺乳动物不会灭绝”是集合概念，“东北虎是哺乳动物”是个体类别，错误完全一致（B、C 为有效三段论，D 为假言否前）。<span className="ans-pill">选 A</span></div></div>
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
