import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'

/**
 * 模块二 · 第二阶：2.3 论证模型速杀（八大高频 + 三个低频特色）
 *
 * @returns 论证模型正文。
 */
export default function Mod2Models(): ReactElement {
  return (
    <>
      <div className="stage-bar">
        <span className="stage-no">第二阶</span>
        <span>11 种论证模型速杀</span>
        <span className="stage-sub">认出题干长相，答案形态立刻浮现——先判模型，再按预设找选项</span>
      </div>

      <Card>
        <h3><span className="dot" style={{ background: '#b7791f' }}></span>2.3 八大高频论证模型 + 三个低频特色模型</h3>

        {/* 模型 1 */}
        <div className="model-box">
          <h4>模型 1 · 求异论证（对比实验）</h4>
          <p><b>识别：</b>通过两组对象的对比实验，将两组的差异归结为结果的唯一原因。</p>
          <div className="model-pair">
            <div className="mp-add"><b>加强：</b>控制变量（补两组的<b>相关相同点</b>）；解释因果。</div>
            <div className="mp-cut"><b>削弱：</b>增加变量（找两组的<b>相关不同点</b>）。</div>
          </div>
          <ExerciseCard>
            <ExerciseTitle>例 · 求异论证</ExerciseTitle>
            <div className="q">两组小鼠同环境：实验组喂高脂饲料、对照组喂普通饲料，实验组更易肥胖。结论：高脂饲料导致肥胖。如何削弱？</div>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">预设</span><div className="st-v">找两组小鼠除饲料外的<b>相关不同点</b>，如“实验组小鼠本身携带肥胖基因”。</div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>

        {/* 模型 2 */}
        <div className="model-box">
          <h4>模型 2 · 双观点</h4>
          <p><b>识别：</b>原观点认为“A 是 B 的原因”，反对者认为“C 是 B 的原因”。</p>
          <div className="model-pair">
            <div className="mp-add"><b>削弱原观点（支持反对者）：</b>证明 C 是 B 的原因。</div>
            <div className="mp-cut"><b>削弱反对者（最常考）：</b>证明 <b>A 是 C 的原因</b>（根本源头仍是 A）。</div>
          </div>
          <ExerciseCard>
            <ExerciseTitle>例 · 双观点削弱反对者</ExerciseTitle>
            <div className="q">原观点：全球变暖是二氧化碳排放导致；反对者：是太阳活动导致。如何削弱反对者？</div>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">预设</span><div className="st-v">直接套公式 <code>A 导致 C</code> → 找“二氧化碳排放导致/加剧了太阳活动影响”类表述。</div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>

        {/* 模型 3 */}
        <div className="model-box">
          <h4>模型 3 · 实践论证（方案 + 目的）</h4>
          <p><b>识别：</b>出现“方案、措施、建议、计划、应该、通过 A 实现 B”等词。</p>
          <div className="model-pair">
            <div className="mp-add"><b>加强：</b>方案 A <b>可行</b>；实施 A <b>能达到</b>目的 B。</div>
            <div className="mp-cut"><b>削弱：</b>方案 A <b>不可行</b>；实施 A 也<b>达不到</b>目的 B。</div>
          </div>
          <ExerciseCard>
            <ExerciseTitle>例 · 实践论证</ExerciseTitle>
            <div className="q">某市为缓解市中心拥堵，计划征收拥堵费。以下哪项<b>最能削弱</b>该方案？</div>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 征收拥堵费后，部分车主会改乘公共交通</li>
              <li><b>B.</b> 市中心公交运力严重不足，且该方案实施成本高昂</li>
              <li><b>C.</b> 其他城市征收拥堵费后，市民满意度下降</li>
              <li><b>D.</b> 拥堵费收入将用于改善公共交通</li>
            </ul>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">比选项</span><div className="st-v">B 同时指出<b>不可行</b>（成本高）与<b>达不到目的</b>（公交接不住客流，缓解不了拥堵）；A、D 加强；C 谈满意度（偷换目的，且他城类比弱）。</div></div>
                <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">直击可行性与效果。<span className="ans-pill">选 B</span></div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>

        {/* 模型 4 */}
        <div className="model-box">
          <h4>模型 4 · 类比论证</h4>
          <p><b>识别：</b>A 具有某特征，据此推测与 A 相似的 B 也具有该特征。</p>
          <div className="model-pair">
            <div className="mp-add"><b>加强：</b>指出 A、B 存在<b>根本相同点</b>。</div>
            <div className="mp-cut"><b>削弱：</b>指出 A、B 存在<b>根本不同点</b>。</div>
          </div>
          <ExerciseCard>
            <ExerciseTitle>例 · 类比论证</ExerciseTitle>
            <div className="q">A 型耳机降噪 30 分贝，测评机构认为同品牌、同价位、外观相近的 B 型耳机也能降噪约 30 分贝。<b>最能削弱</b>的是：</div>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> B 型与 A 型使用同一套主动降噪芯片</li>
              <li><b>B.</b> B 型换用不同隔音材料且取消了主动降噪模块</li>
              <li><b>C.</b> A 型耳机销量明显高于 B 型</li>
              <li><b>D.</b> 部分用户觉得 B 型佩戴更舒适</li>
            </ul>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">比选项</span><div className="st-v">B 指出影响降噪的核心硬件存在<b>根本不同</b>，拆掉类比基础；A 是根本相同（加强）；C 销量、D 舒适度与降噪能力无关。</div></div>
                <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">抓核心属性的根本差异。<span className="ans-pill">选 B</span></div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>

        {/* 模型 5 */}
        <div className="model-box">
          <h4>模型 5 · 枚举归纳（部分推全体）</h4>
          <p><b>识别：</b>由抽样、局部调查结果推出整体结论。</p>
          <div className="model-pair">
            <div className="mp-add"><b>加强：</b>样本<b>具有代表性</b>（覆盖面广、随机）。</div>
            <div className="mp-cut"><b>削弱：</b>样本<b>不具有代表性</b>（有明显偏差/以偏概全）。</div>
          </div>
          <ExerciseCard>
            <ExerciseTitle>例 · 枚举归纳</ExerciseTitle>
            <div className="q">调查员只在某高档小区门口采访 100 位居民，多数支持垃圾分类，遂得出“全市市民普遍支持”。<b>最能削弱</b>的是：</div>
            <ul className="ex-opts">
              <li><b>A.</b> 高档小区居民环保意识和收入较高</li>
              <li><b>B.</b> 支持者中年轻人居多</li>
              <li><b>C.</b> 采访选在周末上午</li>
              <li><b>D.</b> 100 人的样本量偏小</li>
            </ul>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">比选项</span><div className="st-v">A 直指样本存在显著偏差（不能代表全市）；D 只说量小未说明方向偏差，力度弱于 A；B、C 未说明与支持率的偏差关联。</div></div>
                <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">拆代表性力度最强。<span className="ans-pill">选 A</span></div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>

        {/* 模型 6 */}
        <div className="model-box">
          <h4>模型 6 · 缺桥论证（概念跳跃）</h4>
          <p><b>识别：</b>论据讲 B，结论跳到 C，中间存在明显概念或逻辑断层。</p>
          <div className="model-pair">
            <div className="mp-add"><b>加强（搭桥）：</b>建立 B 与 C 的直接联系。</div>
            <div className="mp-cut"><b>削弱（拆桥）：</b>切断 B 与 C 的联系。</div>
          </div>
          <ExerciseCard>
            <ExerciseTitle>例 · 缺桥论证（搭桥）</ExerciseTitle>
            <div className="q">统计发现参加过内部技能培训的员工，年度绩效高出 15%。公司决定让全员参加培训以提升整体绩效。<b>必须补充的前提</b>是：</div>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 参加培训的员工原本绩效就比较高</li>
              <li><b>B.</b> 绩效评分的提高确实是由该培训带来的，而非其他因素</li>
              <li><b>C.</b> 培训成本低于绩效提升收益</li>
              <li><b>D.</b> 公司员工流失率低于行业平均</li>
            </ul>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">找断层</span><div className="st-v">论据仅说明“参加培训”与“绩效高”<b>伴随出现（相关）</b>，结论却跳到“培训<b>带来</b>绩效提升（因果）”。</div></div>
                <div className="ex-step"><span className="st-k">比选项</span><div className="st-v">B 精准补上“伴随 → 因果”这座桥；A 反而削弱（因果倒置/他因）；C 成本、D 流失率与“能否提绩效”无关。</div></div>
                <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">搭桥补齐逻辑跳跃。<span className="ans-pill">选 B</span></div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>

        {/* 模型 7 */}
        <div className="model-box">
          <h4>模型 7 · 数据论证</h4>
          <p><b>识别：</b>论据与选项均出现数字、倍数或占比。</p>
          <table className="tight">
            <thead>
              <tr><th>子类</th><th>破题动作</th></tr>
            </thead>
            <tbody>
              <tr><td data-label="子类"><b>绝对数 / 倍数 → 推比例结论</b></td><td data-label="破题动作"><b>补基数（分母）</b>——只给分子没有说服力，补上分母立刻见真章</td></tr>
              <tr><td data-label="子类"><b>局部比例 → 推“X、Y 相关”</b></td><td data-label="破题动作"><b>补总体占比：</b>总体占比 <b>≥</b> 题干局部占比 ⇒ 不相关（<b>削弱</b>）；总体占比 <b>＜</b> 题干占比 ⇒ 相关（<b>加强</b>）</td></tr>
            </tbody>
          </table>
          <ExerciseCard>
            <ExerciseTitle>例 · 数据论证（补分母 / 总体占比）</ExerciseTitle>
            <div className="q">某市去年交通事故 5000 起，夜间占 40%。有人认为：夜间行车比白天更危险。<b>最能削弱</b>的是：</div>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 该市夜间通行车辆约占全天总车流量的 40%</li>
              <li><b>B.</b> 夜间多为轻微刮蹭事故</li>
              <li><b>C.</b> 白天事故为 3000 起</li>
              <li><b>D.</b> 夜间司机大多更谨慎</li>
            </ul>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">补分母</span><div className="st-v">危险程度看“事故率＝事故数 ÷ 车流量”。A 补出分母（夜间车流占 40%，与事故占比 40% 持平）→ 夜间与白天事故率完全相同，直接推翻“更危险”。</div></div>
                <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">C 是废话重复（5000×60%）；B、D 力度远弱于 A。<span className="ans-pill">选 A</span></div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>

        {/* 模型 8 */}
        <div className="model-box">
          <h4>模型 8 · 结论有比较</h4>
          <p><b>识别：</b>结论含<b>“比、更、超过、替代、取代”</b>。优先选<b>也在做同类比较</b>的选项；若论据只给一方数据，答案常需<b>补另一方</b>。</p>
          <div className="model-pair">
            <div className="mp-add"><b>加强：</b>A 比 B 好（最优）；或强化 A / 贬低 B。</div>
            <div className="mp-cut"><b>削弱：</b>B 比 A 好，或 A、B 一样。</div>
          </div>
          <ExerciseCard>
            <ExerciseTitle>例 · 结论有比较（补另一方）</ExerciseTitle>
            <div className="q">A 医院试点 AI 阅片后误诊率降至 2%，专家认为 A 医院诊断水平已超过未试点的 B 医院。<b>最能削弱</b>的是：</div>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 同期 B 医院未使用 AI，误诊率已降至 1.5%</li>
              <li><b>B.</b> A 医院医生人数多于 B 医院</li>
              <li><b>C.</b> 患者对 A 医院满意度更高</li>
              <li><b>D.</b> 两家医院 AI 系统来自同一公司</li>
            </ul>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">补另一方</span><div className="st-v">论据只给 A 医院（2%），未给 B 医院。A 补出 B 的同期误诊率（1.5% &lt; 2%），直接反转比较结论；B、C、D 均未在同一指标（误诊率）上比较。</div></div>
                <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">补齐缺失一方即秒杀。<span className="ans-pill">选 A</span></div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>

        {/* 三个低频特色模型 */}
        <div className="model-box">
          <h4>模型 9 · 结论是条件关系（低频易错）</h4>
          <p>直接找假言矛盾：结论为“只要 A 就 B”（<code>A→B</code>）→ 削弱找 <b>A 且非 B</b>；结论为“只有 A 才 B”（<code>B→A</code>）→ 削弱找 <b>B 且非 A</b>（无 A 也有 B）。若选项无矛盾项，转回因果角度削弱。</p>
          <ExerciseCard>
            <ExerciseTitle>例 · 条件关系找矛盾</ExerciseTitle>
            <div className="q">广告宣称：“只要报名冲刺班，就能通过考试。”<b>最能削弱</b>的是：</div>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 有学员报名了冲刺班，仍未通过考试</li>
              <li><b>B.</b> 冲刺班收费高于同类机构</li>
              <li><b>C.</b> 通过考试的考生中有人没报班</li>
              <li><b>D.</b> 冲刺班课时安排较紧凑</li>
            </ul>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">找矛盾</span><div className="st-v">结论 <code>报班 → 通过</code>，矛盾为<b>“报班 且 没通过”</b>即 A。C“没报班也通过”只否定必要条件，对充分条件毫无削弱（高频陷阱）。</div></div>
                <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">直击假言矛盾。<span className="ans-pill">选 A</span></div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>

        <div className="model-box">
          <h4>模型 10 · 结论含特殊限定词 &amp; 模型 11 ·“不直接”型（低频秒杀）</h4>
          <ul>
            <li><b>绝对词</b>（一定/必然/都/唯一）→ 举 1 个反例即可推翻；<b>程度词</b>（最/显著）→ 指出程度被夸大；<b>趋势词</b>（越来越/持续）→ 指出趋势不存在或仅阶段性。</li>
            <li><b>“不直接”型：</b>结论说“A <b>没有直接</b>导致 B / 不直接相关”→ 削弱答案八成是“A <b>间接</b>导致 B / 间接相关”。</li>
          </ul>
          <ExerciseCard>
            <ExerciseTitle>例 · 绝对词与“不直接”型</ExerciseTitle>
            <div className="q">
              <b>①【绝对词】</b>宣传语：“使用本 App，成绩<b>必然</b>提高。”如何削弱？<br />
              <b>②【不直接】</b>研究者：“喝咖啡<b>不直接</b>降低该代谢病风险。”以下哪项最能削弱？<br />
              A. 咖啡中某成分可改善糖脂代谢，而代谢改善可降低该病风险　B. 常喝咖啡者收入较高　C. 该病总体发病率低　D. 有人不喜欢咖啡苦味
            </div>
            <div className="a">
              <div className="ex-steps">
                <div className="ex-step"><span className="st-k">第①题</span><div className="st-v">针对“必然”直接举反例：“有学生坚持使用一学期，成绩并未提高”即可推翻（界面简洁、家长支持等均与成绩无关，不能反驳）。</div></div>
                <div className="ex-step"><span className="st-k">第②题</span><div className="st-v">针对“不直接”找“间接链条”：A 给出“喝咖啡 → 改善代谢 → 降低风险”的间接因果链。<span className="ans-pill">选 A</span></div></div>
              </div>
            </div>
          </ExerciseCard>
        </div>
      </Card>
    </>
  )
}
