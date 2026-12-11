import type { ReactElement } from 'react'
import { Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleOptions, ExampleQuestion, SubPoint } from '@/components/content'
import { AllocationDiagram, DivVsAllocDiagram, Ratio415Diagram } from '../components/Diagrams'

/**
 * 五、假设分配法（融合 2025 资料分析 02 讲 + 中午加课 + 课后答疑 + 总结课，全程配矢量板书演算图）
 *
 * @returns 该节正文。
 */
export default function S6(): ReactElement {
  return (
    <>
      <div className="section-lead">
        假设分配和拆分一样，核心都是“<b>抓大放小</b>”——把大头分完，剩下零头差一点完全不影响选答案。
        它不受“R 像不像分数”的限制，<b>熟练之后是全科万能解</b>；而且本节所有例题全部配<b>矢量板书演算图</b>，直接对齐老师手写拆树思路。
      </div>

      <h4>1. 顿悟本质：假设分配就是“直除的升级变形”</h4>
      <Callout variant="key">
        <b>2025 课上核心顿悟：</b>做直除 <code>864 ÷ 1.128</code> 时，第一步商 <code>7</code>，减去 <code>7896</code> 余 <code>744</code>——
        这和假设分配里先分 <code>A₁=700、X₁=90</code>、剩余 <code>B₂=74</code> <b>完全是同一件事</b>！
        区别在于：直除只出基期 A，而<b>假设分配一棵树同时把基期 A 和增量 X 都拆出来了</b>。
      </Callout>
      <DivVsAllocDiagram />

      <h4>2. 核心思想：先想 A，再想 X，画一棵阶梯分配树</h4>
      <Callout variant="formula">
        <div className="formula">X = A × R　且　B = A + X = A × (1 + R)</div>
        把现期 B 当作“师徒二人分钱”：先给基期 A₁ 一个好算的整百/整千 → 算出 X₁ = A₁ × R → 剩下的零头 B₂ 再分第二轮。
        每一轮 Aᵢ 与 Xᵢ 并列，最终 <b>A = ΣAᵢ，X = ΣXᵢ</b>。
      </Callout>
      <AllocationDiagram
        b="现期 B = 38650"
        r="+7.8%（估 8%）"
        step1={{ a: '35000', x: '2800', aNote: 'R 为正 → 往下取整', xNote: '35000 × 8%' }}
        rem="850"
        remNote="38650 − 37800"
        step2={{ a: '787', x: '63', aNote: '850 ÷ 1.08 ≈ 787', xNote: '850 − 787 ≈ 63' }}
        resultA="35787"
        resultX="2863"
        verify="若用精确 7.8%：X₁=2730，余 B₂=920 → A₂≈854，A≈35854（精确 35853）"
        caption="图｜假设分配阶梯树：现期先拆出一大块（A₁、X₁），剩余零头 B₂ 再分一轮，最后左列求和得 A、右列求和得 X"
      />

      <Example>
        <div className="example-tag">📖 例题 1 · 假设分配基本操作</div>
        <ExampleBody>
          <ExampleQuestion>2023 年某地区社会消费品零售总额 38650 亿元，同比增长 7.8%。求 2022 年该地区社零总额。</ExampleQuestion>
          <ExampleOptions><span>A. 35200</span><span>B. 35600</span><span>C. 35850</span><span>D. 36100</span></ExampleOptions>
          <ExampleAnswer>
            <AllocationDiagram
              compact
              b="现期 B = 38650"
              r="+7.8%"
              step1={{ a: '35000', x: '2730', aNote: '先给整万整千', xNote: '35000 × 7.8%' }}
              rem="920"
              remNote="38650 − 37730"
              step2={{ a: '854', x: '66', aNote: '920 减约 7% 得 854', xNote: '920 的 7% 约 66' }}
              resultA="35854"
              resultX="2796"
            />
            <span className="correct">答案：C. 35850</span>
            <div className="ex-note">精算对照：38650 ÷ 1.078 ≈ 35853，两步口算误差仅 1。</div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>3. 第二步怎么分：R ≤ 25% 用 10%/20% 修正，R &gt; 25% 直接套份数比例</h4>
      <Callout variant="key">
        <b>总结课口诀（直接背）：</b>第一步抓大头很简单，第二步对剩余量 B₂ 分配时——
        <b>0 &lt; R ≤ 25%</b> 用 B₂ 的 10%、20% 上下微调；
        <b>R ≥ 25%</b> 直接背六个“右侧 X₂ 占 B₂ 的比例”：
        <code>25%→÷5</code>、<code>33.3%→÷4</code>、<code>43%→×0.3</code>、<code>50%→÷3</code>、<code>66.6%→×0.4</code>、<code>100%→÷2</code>！
      </Callout>
      <div className="tw">
        <DataTable>
          <thead><tr><th className="nowrap">增长率 R 区间</th><th className="nowrap">第二步 X₂ 占剩余量 B₂</th><th>快速口算逻辑</th></tr></thead>
          <tbody>
            <tr><td data-label="增长率 R 区间" className="nowrap">0 ~ 25%</td><td data-label="第二步 X₂ 占剩余量 B₂" className="nowrap">10% / 20% 上下修</td><td data-label="快速口算逻辑">最常用区间（如 R=12.8% 比 10% 稍大，74 拆 8 与 66）</td></tr>
            <tr><td data-label="增长率 R 区间" className="nowrap">25% 左右</td><td data-label="第二步 X₂ 占剩余量 B₂" className="nowrap">X₂ = B₂ ÷ 5</td><td data-label="快速口算逻辑">4:1:5，右侧占整体的 1/5（0.2 倍）</td></tr>
            <tr><td data-label="增长率 R 区间" className="nowrap">33.3% 左右</td><td data-label="第二步 X₂ 占剩余量 B₂" className="nowrap">X₂ = B₂ ÷ 4</td><td data-label="快速口算逻辑">3:1:4，右侧占整体的 1/4（0.25 倍）</td></tr>
            <tr><td data-label="增长率 R 区间" className="nowrap">43% 左右</td><td data-label="第二步 X₂ 占剩余量 B₂" className="nowrap">X₂ = B₂ × 0.3</td><td data-label="快速口算逻辑">7:3:10，右侧正好占整体的 0.3 倍</td></tr>
            <tr><td data-label="增长率 R 区间" className="nowrap">50% 左右</td><td data-label="第二步 X₂ 占剩余量 B₂" className="nowrap">X₂ = B₂ ÷ 3</td><td data-label="快速口算逻辑">2:1:3，右侧占整体的 1/3</td></tr>
            <tr><td data-label="增长率 R 区间" className="nowrap">66.6% 左右</td><td data-label="第二步 X₂ 占剩余量 B₂" className="nowrap">X₂ = B₂ × 0.4</td><td data-label="快速口算逻辑">3:2:5，右侧正好占整体的 0.4 倍</td></tr>
            <tr><td data-label="增长率 R 区间" className="nowrap">80% ~ 100%</td><td data-label="第二步 X₂ 占剩余量 B₂" className="nowrap">X₂ = B₂ ÷ 2</td><td data-label="快速口算逻辑">接近翻倍，左右几乎平分</td></tr>
          </tbody>
        </DataTable>
      </div>

      <Example>
        <div className="example-tag">📖 例题 2 · 第二步实战（R=22.2% 与 R=34.2%）</div>
        <ExampleBody>
          <ExampleQuestion>用假设分配求下列两组的基期 A 与增量 X：① B = 785，R = 22.2%　② B = 445，R = 34.2%</ExampleQuestion>
          <ExampleAnswer>
            <b>① B = 785，R = 22.2%</b>（第二步比 20% 略小，按 10%/20% 修）：
            <AllocationDiagram
              compact
              b="现期 B = 785"
              r="+22.2%"
              step1={{ a: '600', x: '133', aNote: '先给整百 600', xNote: '600 × 22.2% ≈ 133' }}
              rem="52"
              remNote="785 − 733"
              step2={{ a: '42', x: '10', aNote: '52 − 10 = 42', xNote: '52 的 20% 约 10' }}
              resultA="642"
              resultX="143"
            />
            <b>② B = 445，R = 34.2%</b>（R ≈ 33.3% → 第二步右侧直接 ÷4）：
            <AllocationDiagram
              compact
              b="现期 B = 445"
              r="+34.2%"
              step1={{ a: '300', x: '103', aNote: '先给整百 300', xNote: '300 × 34.2% ≈ 103' }}
              rem="42"
              remNote="445 − 403"
              step2={{ a: '31', x: '11', aNote: '42 − 11 = 31', xNote: 'R≈33% → 42÷4≈11' }}
              resultA="331"
              resultX="114"
            />
            <span className="correct">答案：① A≈642 / X≈143（精确 642.4 / 142.6）　② A≈331 / X≈114（精确 331.6 / 113.4）</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Example>
        <div className="example-tag">📖 例题 3 · 假设分配求增量｜2023 联考</div>
        <ExampleBody>
          <ExampleQuestion>2021 年全国城市供水管道长度 105.99 万公里，同比增长 5.26%。问 2021 年供水管道长度比 2020 年增长约多少万公里。</ExampleQuestion>
          <ExampleOptions><span>A. 5 万公里</span><span>B. 5.3 万公里</span><span>C. 5.6 万公里</span><span>D. 6 万公里</span></ExampleOptions>
          <ExampleAnswer>
            <AllocationDiagram
              compact
              b="现期 B = 105.99"
              r="+5.26%"
              step1={{ a: '100', x: '5.26', aNote: '直接给整百 100', xNote: '100 × 5.26% = 5.26' }}
              rem="0.73"
              remNote="105.99 − 105.26"
              step2={{ a: '0.69', x: '0.04', aNote: '余量极小', xNote: '0.73 × 5% ≈ 0.04' }}
              resultA="100.69"
              resultX="5.30"
            />
            <span className="correct">答案：B. 5.3 万公里</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Example>
        <div className="example-tag">📖 例题 4 · 课后答疑心法：“第一步出答案，第二步略”｜2023 联考</div>
        <ExampleBody>
          <ExampleQuestion>2021 年全国城市供水总量 673.34 亿立方米，同比增长 6.96%。问 2020 年全国城市供水总量约为：</ExampleQuestion>
          <ExampleOptions><span>A. 600</span><span>B. 620</span><span>C. 630</span><span>D. 724</span></ExampleOptions>
          <ExampleAnswer>
            <AllocationDiagram
              compact
              b="现期 B = 673.3"
              r="+6.96%（≈7%）"
              step1={{ a: '630', x: '44', aNote: '看选项直接试 630', xNote: '630 × 7% ≈ 44' }}
              rem="−0.7"
              remNote="673.3 − 674"
              skippedNote="剩余不足 1，已直接锁定 C. 630"
              resultA="629"
              resultX="44"
            />
            <span className="correct">答案：C. 630 亿立方米</span>
            <div className="ex-note">课后答疑提醒：选项离得远时，第一步凑到附近直接“略”，绝不在零头上纠结 1 或 2！</div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>4. 负增长的假设分配：A、B 同号，X 异号</h4>
      <Callout variant="key">
        <b>三条符号规则：</b>① <b>A 和 B 符号一致</b>；② <b>X 和 A 符号相反</b>（R 为负 → X 为负）；
        ③ 于是 <b>负增长时 A 要比 B 大，第一步 A₁ 必须“往上给”</b>，且 <b>X₁ 带负号</b>；剩余量 B₂ 若为负，直接从 A 里减掉。
      </Callout>
      <AllocationDiagram
        b="现期 B = 826"
        r="−7.2%"
        negative
        step1={{ a: '900', x: '−65', aNote: '负增长 A > B → 往上给 900', xNote: '900 × (−7.2%) ≈ −65' }}
        rem="−9"
        remNote="826 − (900 − 65)"
        step2={{ a: '−9', x: '+0.6（≈0）', aNote: '剩余为负 → 从 A 里减掉', xNote: '负负得正，可忽略' }}
        resultA="891"
        resultX="−64"
        verify="验证：891 × (−7.2%) ≈ −64，891 − 64 = 827 ≈ 826 ✓"
        caption="图｜负增长的分配树：A₁ 往大给、X₁ 带负号、剩余量按正负号直接回补到 A 上"
      />

      <Example>
        <div className="example-tag">📖 例题 5 · 负增长假设分配三连练</div>
        <ExampleBody>
          <ExampleQuestion>用假设分配求下列各题的基期 A 与增量 X：① B = 687，R = −3.4%　② B = 528，R = −5.2%　③ B = 728，R = −13%</ExampleQuestion>
          <ExampleAnswer>
            <b>① B = 687，R = −3.4%</b>：
            <AllocationDiagram
              compact
              b="现期 B = 687"
              r="−3.4%"
              negative
              step1={{ a: '700', x: '−24', aNote: '往上给 700', xNote: '700 × (−3.4%) ≈ −24' }}
              rem="+11"
              remNote="687 − 676"
              step2={{ a: '+11', x: '−0.4', aNote: '余量为正 → 补给 A', xNote: '极小可忽略' }}
              resultA="711"
              resultX="−24"
            />
            <b>② B = 528，R = −5.2%</b>：
            <AllocationDiagram
              compact
              b="现期 B = 528"
              r="−5.2%"
              negative
              step1={{ a: '600', x: '−31', aNote: '往上给 600', xNote: '600 × (−5.2%) ≈ −31' }}
              rem="−41"
              remNote="528 − 569"
              step2={{ a: '−43', x: '+2', aNote: '−41 ÷ 0.948 ≈ −43', xNote: '(−43) × (−5%) ≈ +2' }}
              resultA="557"
              resultX="−29"
            />
            <b>③ B = 728，R = −13%</b>：
            <AllocationDiagram
              compact
              b="现期 B = 728"
              r="−13%"
              negative
              step1={{ a: '800', x: '−104', aNote: '往上给 800', xNote: '800 × (−13%) = −104' }}
              rem="+32"
              remNote="728 − 696"
              step2={{ a: '+37', x: '−5', aNote: '32 ÷ 0.87 ≈ 37', xNote: '37 × (−13%) ≈ −5' }}
              resultA="837"
              resultX="−109"
            />
            <span className="correct">答案：① 711 / −24　② 557 / −29　③ 837 / −109</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>5. 选项极近时：反手拿选项代进去算（负增长用加号！）</h4>
      <SubPoint>
        <b>两种极近策略（课后答疑重点）：</b><br />
        ① <b>求基期 A 选项极近</b>（如 4562 vs 4564）：选项已经把前三位“456”直接提示给你了，直接 <code>B ÷ (1+R)</code> 照着前三位直除到第四位即可。<br />
        ② <b>求增量 X 选项极近</b>：把中间选项 X′ 当已知量反推基期（正增长 <code>A′ = B − X′</code>，负增长 <code>A′ = B + X′</code>），再验 <code>X = A′ × R</code>——误差仅为“选项之差 × R”，几乎为零！
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 6 · 选项极近（正增长反代）｜2018 重庆</div>
        <ExampleBody>
          <ExampleQuestion>2018 年 1~5 月粮油、食品类商品零售额 5505 亿元，同比增长 9.2%。问同比增加多少亿元。</ExampleQuestion>
          <ExampleOptions><span>A. 70</span><span>B. 70.6</span><span>C. 463.8</span><span>D. 465</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> 先排量级：5500 的 10% 是 550 → 排除 A、B。C、D 仅差 1.2，直接拿 D（465）反代：<br />
            <span className="step-label">①</span>反推基期：A′ = 5505 − 465 = <b>5040</b>；<br />
            <span className="step-label">②</span>回算增量：X = 5040 × 9.2% = 453.6 + 10.08 = <b>463.7</b> ≈ 463.8。<br />
            <span className="correct">答案：C. 463.8</span>
            <div className="ex-note">原理：C、D 只差 1.2，1.2 × 9.2% ≈ 0.11，无论代 C 还是代 D，回算结果都精准指向 C。</div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <div className="example-tag">📖 例题 7 · 选项极近（负增长反代）｜2024 河北</div>
        <ExampleBody>
          <ExampleQuestion>2022 年十个品种再生资源回收总金额约 13140.6 亿元，同比下降 4.05%。问相比 2021 年，回收总金额同比下降了约多少亿元。</ExampleQuestion>
          <ExampleOptions><span>A. 511</span><span>B. 532</span><span>C. 555</span><span>D. 578</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> 负增长时基期 A 比现期 B 大，反代必须用<b>加号</b> <code>A′ = B + X′</code>：<br />
            <span className="step-label">①</span>取选项中间整十 560 反代：A′ = 13140 + 560 = <b>13700</b>；<br />
            <span className="step-label">②</span>回算下降量：X = 13700 × 4.05% = 548 + 6.85 ≈ <b>555</b>。<br />
            <span className="correct">答案：C. 555</span>（精确 A = 13140.6 ÷ 0.9595 ≈ 13695，下降 554.6）
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>6. 两次假设分配：求“某一段”的基期（基期差）</h4>
      <Example>
        <div className="example-tag">📖 例题 8 · 两次假设分配｜2023 联考</div>
        <ExampleBody>
          <ExampleQuestion>
            2022 年 1~7 月全社会用电量累计 49303 亿千瓦时，同比增长 3.4%；其中 7 月当月 8324 亿千瓦时，同比增长 6.3%。
            问 2021 年 1~6 月全社会用电量累计约多少亿千瓦时。
          </ExampleQuestion>
          <ExampleOptions><span>A. 38258</span><span>B. 39851</span><span>C. 40472</span><span>D. 41279</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> “1~6 月基期” = “1~7 月基期” − “7 月基期”，各做一次假设分配：
            <AllocationDiagram
              compact
              b="1~7月 B = 49303"
              r="+3.4%"
              step1={{ a: '47700', x: '1622', aNote: '直接凑近 49300', xNote: '47700 × 3.4% ≈ 1622' }}
              rem="−19"
              remNote="49303 − 49322"
              skippedNote="余 −19 极小，A₁≈47681"
              resultA="47681"
              resultX="1622"
            />
            <AllocationDiagram
              compact
              b="7月 B = 8324"
              r="+6.3%"
              step1={{ a: '7800', x: '491', aNote: '先给 7800', xNote: '7800 × 6.3% ≈ 491' }}
              rem="+33"
              remNote="8324 − 8291"
              step2={{ a: '+31', x: '+2', aNote: '33 略小于 33', xNote: '33 × 6% ≈ 2' }}
              resultA="7831"
              resultX="493"
            />
            相减：47681 − 7831 = <b>39850</b>，精准命中 B！<br />
            <span className="correct">答案：B. 39851</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>7. 三种方法怎么选：直除 / 415 / 假设分配</h4>
      <div className="tw">
        <DataTable>
          <thead><tr><th className="nowrap">方法</th><th>适合场景</th><th>优点</th><th>缺点</th></tr></thead>
          <tbody>
            <tr><td data-label="方法" className="nowrap">直除</td><td data-label="适合场景">求平均数/倍数等不规则除法，或求基期选项极近</td><td data-label="优点">有选项提示位数，精度高</td><td data-label="缺点">只出基期，算增量需两步</td></tr>
            <tr><td data-label="方法" className="nowrap">415 份数法</td><td data-label="适合场景">R &gt; 10% 且靠近常用百化分</td><td data-label="优点">一步同时出 A 和 X，最快</td><td data-label="缺点">R 不像分数时需修正</td></tr>
            <tr><td data-label="方法" className="nowrap">假设分配</td><td data-label="适合场景">任意 R（尤其 R &lt; 10% 或选项差距大）</td><td data-label="优点">万能、心算即可、第一步常直接出答案</td><td data-label="缺点">需要 15 天刻意练习变成肌肉记忆</td></tr>
          </tbody>
        </DataTable>
      </div>
      <Example>
        <div className="example-tag">📖 例题 9 · 同题对比（假设分配 vs 415）</div>
        <ExampleBody>
          <ExampleQuestion>已知现期 B = 12500，增长率 R = 6.3%，求增长量 X。</ExampleQuestion>
          <ExampleAnswer>
            <b>最优解（假设分配）</b>：R &lt; 10% 且不像分数，直接分配：
            <AllocationDiagram
              compact
              b="现期 B = 12500"
              r="+6.3%"
              step1={{ a: '11800', x: '743', aNote: '12000 会超 → 给 11800', xNote: '11800 × 6.3% ≈ 743' }}
              rem="−43"
              remNote="12500 − 12543"
              step2={{ a: '−40', x: '−3', aNote: '回扣 40', xNote: '−40 × 6.3% ≈ −2.5' }}
              resultA="11760"
              resultX="740"
            />
            <b>对比 415</b>（硬凑 1/16 = 6.25%，也可作为检验）：
            <Ratio415Diagram
              compact
              known="现期 B = 12500"
              rFrac="R = 6.3% ≈ 1/16 (6.25%)"
              aParts="16 份"
              xParts="+1 份"
              bParts="17 份"
              unitCalc="1 份 = 12500 ÷ 17 ≈ 735"
              result="X ≈ 735（估小需微加 → 741）"
            />
            <span className="correct">答案：X ≈ 741（R &lt; 10% 时假设分配一步心算最顺手）</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
