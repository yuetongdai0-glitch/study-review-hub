import type { ReactElement } from 'react'
import { Callout, Example, ExampleAnswer, ExampleBody, ExampleOptions, ExampleQuestion, SubPoint } from '@/components/content'
import { AllocationDiagram, Ratio415Diagram } from '../components/Diagrams'

/**
 * 七、增长量 X（融合 2025 总结课“X 三种考法”+ 首年增量陷阱，全程配 415/假设分配 SVG 图）
 *
 * @returns 该节正文。
 */
export default function S8(): ReactElement {
  return (
    <>
      <div className="section-lead">
        ABRX“4343”的第三位——增长量 X 一共 <b>3 种核心考法</b>：一般增长量、增长量的倍数/比值、整体增量等于各部分增量之和。
        另外单列高频陷阱“首年增量”与 R 极小时的快速估算。
      </div>

      <h4>X ① 一般增长量</h4>
      <Callout variant="formula">
        <div className="formula">X = A × R = B − A = B × R ÷ (1 + R)</div>
        已知 B、R 求 X → <b>415 份数法</b>或<b>假设分配法</b>；已知 B、A 求 X → 直接相减。
      </Callout>
      <Example>
        <div className="example-tag">📖 例题 1 · 一般增长量｜2022 天津</div>
        <ExampleBody>
          <ExampleQuestion>
            2021 年 1~9 月，我国机床工具出口额 137.4 亿美元，同比增长 40.8%；其中对美国出口 17.5 亿美元，同比增长 27.4%。
            问 2021 年 1~9 月我国机床工具对美国出口额同比约增长多少亿美元。
          </ExampleQuestion>
          <ExampleOptions><span>A. 1.9</span><span>B. 2.3</span><span>C. 3.1</span><span>D. 3.8</span></ExampleOptions>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              known="对美出口 B = 17.5 亿美元"
              rFrac="R = 27.4% ≈ 1/4（估小）"
              aParts="4 份"
              xParts="+1 份"
              bParts="5 份"
              unitCalc="X′ = 17.5 ÷ 5 = 3.5"
              result="估小 → 真值略大于 3.5 → 选 D (3.8)"
            />
            精确 X = 17.5 × 0.274 ÷ 1.274 ≈ 3.76 ✓<br />
            <span className="correct">答案：D. 3.8 亿美元</span>
            <div className="ex-note">避坑：问的是“出口额”不是“进口”，也不是“出口量”。</div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>X ② 两期增长量之比（倍数）</h4>
      <SubPoint>
        分别把两个增量算出来再相除即可。R 靠近分数走 415，不靠近走假设分配；当两个 R 相差不大时也可用 <code>(A₁÷A₂)×(R₁÷R₂)</code> 估算。
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 2 · 两期增长量倍数｜2024 国考</div>
        <ExampleBody>
          <ExampleQuestion>
            蜂窝物联网终端用户数：2018 年 6.71 亿户、2019 年 10.28 亿户；移动电话用户数：2018 年 15.66 亿户、2019 年 16.01 亿户。
            问 2019 年蜂窝物联网终端用户数同比增量约是移动电话用户数同比增量的多少倍。
          </ExampleQuestion>
          <ExampleOptions><span>A. 7</span><span>B. 10</span><span>C. 13</span><span>D. 16</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> 两个都是“现期 − 基期”，直接作差：<br />
            X物联网 = 10.28 − 6.71 = 3.57 亿户；X移动电话 = 16.01 − 15.66 = 0.35 亿户。<br />
            倍数 = 3.57 ÷ 0.35 ≈ <b>10.2</b>。<br />
            <span className="correct">答案：B. 10</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <div className="example-tag">📖 例题 3 · 两期增长量倍数（双 415 联算）｜2023 浙江</div>
        <ExampleBody>
          <ExampleQuestion>
            2021 年上半年 S 市批发和零售业零售额 8287.13 亿元，同比增长 28.4%；住宿和餐饮业零售额 761.31 亿元，同比增长 54.0%。
            问批发和零售业零售额同比增量约是住宿和餐饮业的多少倍。
          </ExampleQuestion>
          <ExampleOptions><span>A. 3</span><span>B. 5</span><span>C. 7</span><span>D. 9</span></ExampleOptions>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              known="批发零售 B = 8287 亿元"
              rFrac="R = 28.4% ≈ 2/7"
              aParts="7 份"
              xParts="+2 份"
              bParts="9 份"
              unitCalc="1 份 = 8287 ÷ 9 ≈ 921"
              result="X₁ ≈ 2 × 921 = 1842 亿元"
            />
            <Ratio415Diagram
              compact
              known="住宿餐饮 B = 761 亿元"
              rFrac="R = 54.0% ≈ 1/2"
              aParts="2 份"
              xParts="+1 份"
              bParts="3 份"
              unitCalc="1 份 = 761 ÷ 3 ≈ 254"
              result="X₂ ≈ 254 亿元（略估小）"
            />
            倍数 = 1842 ÷ 254 ≈ <b>7.25</b> → 选 C。<br />
            <span className="correct">答案：C. 7</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>X ③ 整体增量 = 各部分增量之和（X = X₁ + X₂ + …）</h4>
      <SubPoint>
        题干给出整体增量和其中几个部分增量时，用减法反推剩余部分：<code>X剩余 = X整体 − (X₁ + X₂ + …)</code>。
        注意<b>负增量必须带着负号参与加减</b>！
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 4 · 部分增量相加（带负号）｜2021 下四川</div>
        <ExampleBody>
          <ExampleQuestion>
            2016 年全国棉花产量 534.3 万吨，比 2015 年减产 26.0 万吨。其中：黄河流域减产 10.0 万吨，
            长江流域减产 23.0 万吨，新疆增产 9.1 万吨。
            问黄河流域、长江流域和新疆三地之外的产棉地区棉花产量比上年：
          </ExampleQuestion>
          <ExampleOptions><span>A. 减少 6.8 万吨</span><span>B. 减少 2.1 万吨</span><span>C. 增加 2.1 万吨</span><span>D. 增加 6.8 万吨</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> X其他 = −26.0 − (−10.0 − 23.0 + 9.1) = −26.0 − (−23.9) = <b>−2.1</b> 万吨（减少 2.1 万吨）。<br />
            <span className="correct">答案：B. 减少 2.1 万吨</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <div className="example-tag">📖 例题 5 · 部分增量相加｜2018 事业单位</div>
        <ExampleBody>
          <ExampleQuestion>
            2017 年末我国网民规模 7.72 亿人，全年新增网民 4074 万人；同期手机网民 7.53 亿人，较上年末增加 5734 万人。
            问 2017 年末我国网民中，非手机网民的人数较上年同期：
          </ExampleQuestion>
          <ExampleOptions><span>A. 减少不到 2000 万</span><span>B. 减少 2000 万以上</span><span>C. 增加不到 2000 万</span><span>D. 增加 2000 万以上</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> X非手机 = X总 − X手机 = 4074 − 5734 = <b>−1660</b> 万人 → 减少不到 2000 万。<br />
            <span className="correct">答案：A</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>X ④ 首年增量陷阱（没有上一年数据时不能做差）</h4>
      <Callout variant="key">
        <b>高频避坑提醒：</b>材料第一年没有“上一年”的数据，所以<b>首年不能用 X = B − A</b>，
        必须用首年自己的现期 B 和增速 R 走 415 或假设分配；后面各年才直接做差。
      </Callout>
      <Example>
        <div className="example-tag">📖 例题 6 · 首年增量</div>
        <ExampleBody>
          <ExampleQuestion>
            某省高新技术产品出口额：2017 年 800 亿元（同比增长 12.5%）、2018 年 990 亿元、2019 年 1100 亿元。
            求：① 2017 年的同比增长量；② 2018 年、2019 年各自的同比增量。
          </ExampleQuestion>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              known="2017 年 B = 800 亿元"
              rFrac="R = 12.5% = 1/8"
              aParts="8 份"
              xParts="+1 份"
              bParts="9 份"
              unitCalc="X = 800 ÷ 9 ≈ 88.9"
              result="2017 年增量 ≈ 89 亿元"
            />
            ② 后两年直接相减：2018 年 990 − 800 = <b>190</b> 亿元；2019 年 1100 − 990 = <b>110</b> 亿元。<br />
            <span className="correct">答案：① 约 89 亿元　② 190 亿元、110 亿元</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>X ⑤ R 很小时直接用 B × R 估算增量</h4>
      <Example>
        <div className="example-tag">📖 例题 7 · 假设分配 + 极小增速直乘｜2020 国考</div>
        <ExampleBody>
          <ExampleQuestion>
            2018 年前三季度 S 省社会物流总额 35357.26 亿元，同比增长 6.4%；其中工业品物流总额 16636.15 亿元，同比增长 0.2%。
            问工业品物流总额同比增量约为同期社会物流总额同比增量的：
          </ExampleQuestion>
          <ExampleOptions><span>A. 超过 30%</span><span>B. 10%～30%</span><span>C. 5%～10%</span><span>D. 不到 5%</span></ExampleOptions>
          <ExampleAnswer>
            <span className="step-label">①</span>工业品增速 0.2% 极小 → X工业品 ≈ 16636 × 0.2% ≈ <b>33</b> 亿元；<br />
            <span className="step-label">②</span>社会物流总额走假设分配：
            <AllocationDiagram
              compact
              b="社会物流 B = 35357"
              r="+6.4%"
              step1={{ a: '33000', x: '2112', aNote: '先给 33000', xNote: '33000 × 6.4% ≈ 2112' }}
              rem="245"
              remNote="35357 − 35112"
              skippedNote="余 245 的 6% 仅 15，X≈2127"
              resultA="33230"
              resultX="2127"
            />
            <span className="step-label">③</span>占比 = 33 ÷ 2127 ≈ <b>1.6%</b> → 不到 5%。<br />
            <span className="correct">答案：D. 不到 5%</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
