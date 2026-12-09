import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList, SubPoint } from '@/components/content'

/**
 * 四、工程问题
 *
 * @returns 该节正文。
 */
export default function S6(): ReactElement {
  return (
    <>
      <Callout variant="formula">
        <span className="formula">工作总量 = 工作效率 × 工作时间（W = P × T）</span>
      </Callout>

      <Block>
        <BlockTitle>1. 具体单位型</BlockTitle>
        <PointList>
          <li>特征：题目给出具体的效率或总量（带实际单位）。</li>
          <li>方法：根据等量关系直接列方程或代入选项；选项尾数不同时可只看尾数。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题1 · 具体单位型（提前完成 · 2024 广东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>档案室需要整理 300 份档案，要求每天整理的档案数量相同，且规定了完成的期限。如果要提前一天完成，那么每天需要多整理 10 份档案。则规定的期限为（　　）天。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 6</li>
            <li><b>B.</b> 7</li>
            <li><b>C.</b> 8</li>
            <li><b>D.</b> 9</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">代入</span><div className="st-v">300 能被期限整除 → 排除 7、8、9（300÷7/8/9 非整数）。验证 A：d = 6 天 → 每天 50 份，提前 1 天即 5 天需每天 60 份（多 10 份 ✓）。</div></div>
              <div className="ex-step"><span className="st-k">方程</span><div className="st-v">(300/d + 10)(d − 1) = 300 → d² − d − 30 = 0 → d = 6。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">规定期限为 6 天。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题2 · 具体单位型（列方程）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一项加工任务共 1200 个零件。甲车间每天加工 45 个，乙车间每天加工 35 个。两车间同时开工，多少天可以完成？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 12</li>
            <li><b>B.</b> 14</li>
            <li><b>C.</b> 15</li>
            <li><b>D.</b> 16</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">合作效率 = 45 + 35 = 80 个/天 → 所需时间 = 1200 ÷ 80 = <b>15</b> 天。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">15 天可以完成。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 完工时间型【考频最高】</BlockTitle>
        <Callout variant="key">
          <b>三步走：</b><br />
          ① 赋值工作总量为各完工时间的<b>最小公倍数</b>；<br />
          ② 求各主体效率 = 总量 ÷ 各自完工时间；<br />
          ③ 按合作过程列方程求解（复杂时直接代入选项）。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题3 · 完工时间型（2024 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>有一批零件，如果甲车间单独完成需要 50 小时，乙车间单独完成需要 30 小时。在甲车间单独完成若干小时后，由于要承担其他紧急任务，剩余的任务由乙车间继续完成，这样一共用了 42 小时。问乙车间完成的零件量占这批零件总量的（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 3/4</li>
            <li><b>B.</b> 3/5</li>
            <li><b>C.</b> 2/5</li>
            <li><b>D.</b> 1/3</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">赋值</span><div className="st-v">赋总量 = lcm(50, 30) = <b>150</b> → 甲效率 = 3，乙效率 = 5。</div></div>
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">设甲做了 x 小时，则乙做 (42 − x) 小时：3x + 5(42 − x) = 150 → 2x = 60 → x = 30。</div></div>
              <div className="ex-step"><span className="st-k">求解</span><div className="st-v">乙做 42 − 30 = 12 小时，完成 5 × 12 = 60 → 占比 = 60 ÷ 150 = <b>2/5</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">占总量的 2/5。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 效率比例型</BlockTitle>
        <Callout variant="key">
          <b>① 直接给效率比：</b>按比例赋值效率（如甲∶乙 = 3∶4 赋 3、4；「甲是乙的 2.5 倍」「甲比乙高 25%」先化成整数比）。
        </Callout>
        <SubPoint><b>② 间接给（由工作量推效率比）：</b>如 4甲 = 3乙 → 甲∶乙 = <b>3∶4</b>；若给两种方案的总量关系，令两方案总量相等解效率比。</SubPoint>
        <SubPoint><b>③ 给具体人数或机器数：</b>直接赋每人（每台）效率为 <b>1</b>，总量 = 人数 × 天数。</SubPoint>
        <SubPoint><b>④ 给总量比与时间比：</b>效率比 = 总量比 ÷ 时间比。</SubPoint>
      </Block>
      <Example>
        <ExampleHeader>📝 例题4 · 效率比例型（2025 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>甲、乙、丙合作完成一项工程。如甲 8 天、乙 6 天、丙 4 天依次工作刚好可完工；现甲、乙合作 6 天后，剩下的工程丙恰好单独 5 天完工。已知甲的效率是乙的 1.5 倍，问丙单独完成需要多少天？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 10</li>
            <li><b>B.</b> 15</li>
            <li><b>C.</b> 20</li>
            <li><b>D.</b> 30</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">赋值</span><div className="st-v">甲 ∶ 乙 = 1.5 ∶ 1 = 3 ∶ 2 → 赋甲效率 = 3、乙效率 = 2，设丙效率 = c。</div></div>
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">方案一总量 = 3×8 + 2×6 + 4c = 36 + 4c；方案二总量 = (3+2)×6 + 5c = 30 + 5c。</div></div>
              <div className="ex-step"><span className="st-k">求解</span><div className="st-v">36 + 4c = 30 + 5c → <b>c = 6</b>；工程总量 = 30 + 5×6 = 60 → 丙单独需 60 ÷ 6 = <b>10</b> 天。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">丙单独完成需 10 天。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 牛吃草问题</BlockTitle>
        <Callout variant="formula">
          <span className="formula">普通型（草长、牛吃）：y = (N − x) × T</span><br />
          <span className="formula">同向消耗型（漏气/放水）：y = (N + x) × T</span>
        </Callout>
        <PointList>
          <li>y = 原有草量，N = 牛的数量，x = 草生长速度，T = 时间；列两个方程消 y 求 x。</li>
        </PointList>
        <Callout variant="key">
          <b>四种变形识别：</b><br />
          · <b>牛羊混吃：</b>先把「羊」按吃草量比例换算成「牛」；<br />
          · <b>给单头效率：</b>将 N 换成「N × 单头效率」；<br />
          · <b>漏气/排水：</b>消耗与自然流失同向，括号内改为 <b>N + x</b>；<br />
          · <b>分阶段变化：</b>不同阶段牛数不同，分阶段各列一次。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题5 · 牛吃草（2023 广东 · 牛羊换算）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某牧场的草匀速生长。如果 20 头牛来吃，20 天可将草吃光；如果 10 头牛和 10 只羊来吃，30 天可以恰好吃光。已知一头牛每天的吃草量是一只羊的 2 倍，则 30 只羊吃该牧场的草，多少天可以吃光？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 10</li>
            <li><b>B.</b> 20</li>
            <li><b>C.</b> 30</li>
            <li><b>D.</b> 40</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">换算</span><div className="st-v">1 牛 = 2 羊 → 「10 牛 + 10 羊」= <b>15 头牛</b>，所求「30 只羊」= <b>15 头牛</b>。</div></div>
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">① y = (20 − x)×20 → y + 20x = 400；② y = (15 − x)×30 → y + 30x = 450。</div></div>
              <div className="ex-step"><span className="st-k">求解</span><div className="st-v">② − ① 得 10x = 50 → x = 5，y = 300。30 只羊（15 头牛）用时 = 300 ÷ (15 − 5) = <b>30</b> 天。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">30 天可以吃光。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 统筹工程 &amp; 工程图形</BlockTitle>
        <PointList>
          <li><b>统筹工程：</b>先算「单人/单位时间产出」，把每项任务派给效率或成本相对最优的一方。</li>
          <li><b>工程图形：</b>看懂横纵轴的时间与效率关系，结合节点数值直接用<b>排除法</b>选出图形。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题6 · 统筹工程（中途增加工作量 · 2025 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某单位接到一项任务，探访所在辖区的商户了解相关信息。原计划由 5 人 10 天完成探访 200 家商户的工作任务，工作 5 天后，由于工作调整，需要增加探访辖区的 300 家商户。假定所有人工作效率相同，若仍要求在原计划时间之内完成，则需要增加的人数为（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 10 人</li>
            <li><b>B.</b> 15 人</li>
            <li><b>C.</b> 20 人</li>
            <li><b>D.</b> 25 人</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">单效</span><div className="st-v">单人效率 = 200 ÷ (5 × 10) = <b>4</b>（家/人·天）。</div></div>
              <div className="ex-step"><span className="st-k">余量</span><div className="st-v">前 5 天完成 5 × 5 × 4 = 100 家，原剩 100 家 + 新增 300 家 = <b>400 家</b>。</div></div>
              <div className="ex-step"><span className="st-k">人数</span><div className="st-v">剩余仅 10 − 5 = 5 天 → 需 400 ÷ (4 × 5) = 20 人 → 需增加 20 − 5 = <b>15</b> 人。</div></div>
              <div className="ex-step"><span className="st-k st-warn">避坑</span><div className="st-v">注意问的是「需要增加的人数」（15 人），不是总人数（20 人）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">需增加 15 人。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>6. 周期循环工程（确定周期型）</BlockTitle>
        <Callout variant="key">
          特征：按「甲→乙→丙→甲…」固定轮换。<b>四步走：</b>① 算各队效率 → ② 算 1 个完整周期的总量 → ③ 整除看需几个完整周期 → ④ 剩余量按顺序逐队算。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题7 · 周期循环工程（2021 四川下）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某项工程，甲、乙、丙三个工程队如单独施工，分别需要 12 小时、10 小时和 8 小时完成。现按「甲—乙—丙—甲……」的顺序让三个工程队轮班，每队施工 1 小时后换班，问该工程完成时，甲工程队的施工时间共计（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 2 小时 54 分</li>
            <li><b>B.</b> 3 小时</li>
            <li><b>C.</b> 3 小时 54 分</li>
            <li><b>D.</b> 4 小时</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">赋值</span><div className="st-v">赋总量 = lcm(12, 10, 8) = <b>120</b> → 效率：甲 10、乙 12、丙 15。</div></div>
              <div className="ex-step"><span className="st-k">整轮</span><div className="st-v">每周期（3 小时）做 10 + 12 + 15 = 37；3 个完整周期（9 小时）完成 3 × 37 = 111，剩 120 − 111 = <b>9</b>。</div></div>
              <div className="ex-step"><span className="st-k">收尾</span><div className="st-v">第 10 小时轮到甲（效率 10 &gt; 9），耗时 9 ÷ 10 = 0.9 小时 = <b>54 分钟</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">甲总施工 = 3 小时 + 54 分 = <b>3 小时 54 分</b>。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>7. 多个工程与工程费用</BlockTitle>
        <PointList>
          <li><b>多个工程：</b>分别或统一赋值后联立方程求解。</li>
          <li><b>工程费用（最省钱）：</b>不是比每天报价，而是比<b>单位工作量成本 = 每天费用 ÷ 每天效率</b>，优先派单价低的队。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题8 · 工程费用</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某工程若由甲队单独做需 24 天，每天施工费 1.2 万元；若由乙队单独做需 36 天，每天施工费 0.8 万元。现两队同时施工，完工时的总施工费是多少万元？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 27.2</li>
            <li><b>B.</b> 28.8</li>
            <li><b>C.</b> 30</li>
            <li><b>D.</b> 32</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">赋值</span><div className="st-v">总量 = lcm(24, 36) = 72 → 甲效率 3、乙效率 2，合作效率 = 5。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">合作工期 = 72 ÷ 5 = 14.4 天 → 总费用 = 14.4 × (1.2 + 0.8) = <b>28.8</b> 万元。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">总施工费为 28.8 万元。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>8. 补充考点 5：暑假作业型</BlockTitle>
        <Callout variant="key"><b>情景：</b>前期按正常效率推进、中间停工或延误、后期突击加班赶完。分成两段用<b>总量守恒</b>列式，结合约分提速。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题9 · 暑假作业型（2018 国考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>工程队接到一项工程，投入 80 台挖掘机。如连续施工 30 天，每天工作 10 小时，正好按期完成。但施工过程中遭遇大暴雨，有 10 天时间无法施工，工期还剩 8 天时，工程队增派 70 台挖掘机并加班施工。问工程队若想按期完成，平均每天需多工作多少个小时？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 2.5</li>
            <li><b>B.</b> 3</li>
            <li><b>C.</b> 1.5</li>
            <li><b>D.</b> 2</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">余量</span><div className="st-v">剩余期共 10 天停工 + 8 天赶工 = 18 天，故前期正常施工 = 30 − 18 = <b>12 天</b>；剩余工作量对应原本 80 台 × 18 天 × 10 小时。</div></div>
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">最后 8 天有 80 + 70 = 150 台：150 × 8 × h = 80 × 18 × 10 → 约去 1200 得 h = <b>12</b> 小时。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">每天需多工作 12 − 10 = <b>2</b> 小时。<span className="ans-pill">选 D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>9. 补充考点 6：同时开始同时结束</BlockTitle>
        <Callout variant="key"><b>特征：</b>N 个人完成 (N − 1) 项工作，其中一人「打游击」轮流帮工，所有工程<b>同时开始、同时结束</b>。</Callout>
        <Callout variant="formula"><span className="formula">总时长 = 总工作量 ÷ 所有人效率和</span></Callout>
        <SubPoint><b>两步法：</b>① 整体求总时长或单项工作量；② 单看目标工程，用「单项量 = 固定人 × 总时长 + 机动人 × 帮工天数」反求天数。</SubPoint>
      </Block>
      <Example>
        <ExampleHeader>📝 例题10 · 同时开始同时结束（2018 江西）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>甲、乙、丙三人工作的效率比为 7∶9∶8，现将 A、B 两项工作量相同的工程交给这三个人，甲负责 A 工程，乙负责 B 工程，丙作为机动参与 A 工程若干天后转而参与 B 工程，两项工程同时开工，耗时 8 天同时结束，问丙在 A 工程中参与施工多少天？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 3</li>
            <li><b>B.</b> 4</li>
            <li><b>C.</b> 5</li>
            <li><b>D.</b> 6</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">总量</span><div className="st-v">赋效率 7、9、8，总工作量 = 8 × (7 + 9 + 8) = 192 → A、B 各占 192 ÷ 2 = <b>96</b>。</div></div>
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">A 由甲做满 8 天 + 丙帮 x 天：7 × 8 + 8x = 96 → 8x = 40 → x = <b>5</b>（天）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">丙在 A 工程参与了 5 天。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
