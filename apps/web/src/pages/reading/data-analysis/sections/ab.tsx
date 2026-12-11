import type { ReactElement } from 'react'
import { Callout, Example, ExampleAnswer, ExampleBody, ExampleOptions, ExampleQuestion, SubPoint } from '@/components/content'
import { AllocationDiagram } from '../components/Diagrams'

/**
 * 六、A 与 B（基期 · 现期）（融合 2025 第三讲 + 总结课“4343”框架，全程配假设分配 SVG 演算图）
 *
 * @returns 该节正文。
 */
export default function S7(): ReactElement {
  return (
    <>
      <div className="section-lead">
        ABRX“<b>4343</b>”记忆口诀的前两位：<b>基期 A（4 种考法）</b>与<b>现期 B（3 种考法）</b>。
        求基期首选假设分配 / 415，本节所有基期计算例题均配矢量演算树，一眼看懂拆解。
      </div>

      <h4>A ① 一般基期</h4>
      <Callout variant="formula">
        <div className="formula">A = B ÷ (1 + R)</div>
        方法：假设分配法 / 415 份数法（求基期选项极近时，直接拿选项前几位当提示直除）。
      </Callout>
      <Example>
        <div className="example-tag">📖 例题 1 · 一般基期｜2024 四川</div>
        <ExampleBody>
          <ExampleQuestion>2022 年全国软件和信息技术服务业规模以上企业累计完成软件业务收入 108126 亿元，同比增长 11.2%。求 2021 年该业务收入约为多少亿元。</ExampleQuestion>
          <ExampleOptions><span>A. 92000</span><span>B. 97200</span><span>C. 101000</span><span>D. 104500</span></ExampleOptions>
          <ExampleAnswer>
            <AllocationDiagram
              compact
              b="现期 B = 108126"
              r="+11.2%"
              step1={{ a: '97000', x: '10864', aNote: '凑近 10.8 万', xNote: '97000 × 11.2% ≈ 10864' }}
              rem="262"
              remNote="108126 − 107864"
              step2={{ a: '236', x: '26', aNote: '262 ÷ 1.112 ≈ 236', xNote: '262 − 236 = 26' }}
              resultA="97236"
              resultX="10890"
            />
            <span className="correct">答案：B. 约 97200 亿元</span>（精确 108126 ÷ 1.112 ≈ 97236）
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>A ② 间隔基期（隔年基期）</h4>
      <SubPoint>
        求“前年”的量：<b>先用间隔增长率把两年增速合成一个 R间，再当普通基期求</b>。
        <br /><code>R间 = R₁ + R₂ + R₁ × R₂</code>　→　<code>A = B ÷ (1 + R间)</code>
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 2 · 间隔基期</div>
        <ExampleBody>
          <ExampleQuestion>2023 年某市快递业务量 52.5 亿件；2023 年比 2022 年增长 20%，2022 年比 2021 年增长 25%。求 2021 年该市快递业务量。</ExampleQuestion>
          <ExampleOptions><span>A. 33</span><span>B. 35</span><span>C. 38</span><span>D. 42</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> <span className="step-label">①</span>合成间隔增长率：R间 = 20% + 25% + 20% × 25% = <b>50%</b>；<br />
            <span className="step-label">②</span>求基期：A = 52.5 ÷ 1.5 = <b>35</b> 亿件（验证 35 × 1.25 × 1.2 = 52.5 ✓）。<br />
            <span className="correct">答案：B. 35 亿件</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>A ③ 基期和 / 基期差（近期高频考点）</h4>
      <SubPoint>
        求“两个部分基期之和或之差”→ <b>分别做两次假设分配，再加减</b>。
        切忌把两个现期先相加再除以“平均增速”，因为各自增速不同必须分开拆。
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 3 · 基期和差（两次假设分配）</div>
        <ExampleBody>
          <ExampleQuestion>
            2023 年某省福利彩票销售额 1500 亿元（同比增长 10%），体育彩票销售额 2000 亿元（同比增长 15%）。
            求：① 2022 年两者销售额之和；② 2022 年两者之差。
          </ExampleQuestion>
          <ExampleAnswer>
            <AllocationDiagram
              compact
              b="福利彩票 B = 1500"
              r="+10%"
              step1={{ a: '1300', x: '130', aNote: '先给 1300', xNote: '1300 × 10% = 130' }}
              rem="70"
              remNote="1500 − 1430"
              step2={{ a: '64', x: '6', aNote: '70 ÷ 1.1 ≈ 64', xNote: '70 − 64 = 6' }}
              resultA="1364"
              resultX="136"
            />
            <AllocationDiagram
              compact
              b="体育彩票 B = 2000"
              r="+15%"
              step1={{ a: '1700', x: '255', aNote: '先给 1700', xNote: '1700 × 15% = 255' }}
              rem="45"
              remNote="2000 − 1955"
              step2={{ a: '39', x: '6', aNote: '45 ÷ 1.15 ≈ 39', xNote: '45 − 39 = 6' }}
              resultA="1739"
              resultX="261"
            />
            ① 基期和 = 1364 + 1739 = <b>3103</b> 亿元；② 基期差 = 1739 − 1364 = <b>375</b> 亿元。<br />
            <span className="correct">答案：约 3103 亿元 / 375 亿元</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>A ④ 已知变化情况求基期</h4>
      <Callout variant="formula">
        <div className="formula">已知增长量 X 和增长率 R → A = X ÷ R</div>
        材料只给“比上年增加／减少多少”时，别去找现期 B，直接用 <code>X ÷ R</code> 一步出基期。
      </Callout>
      <Example>
        <div className="example-tag">📖 例题 4 · 已知 X 和 R 求 A</div>
        <ExampleBody>
          <ExampleQuestion>2023 年某省新能源发电量比上年增加 96 亿千瓦时，增长率为 12%。求 2022 年该省新能源发电量。</ExampleQuestion>
          <ExampleOptions><span>A. 720</span><span>B. 800</span><span>C. 880</span><span>D. 960</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> A = X ÷ R = 96 ÷ 12% = <b>800</b> 亿千瓦时（验证 800 × 12% = 96 ✓）。<br />
            <span className="correct">答案：B. 800 亿千瓦时</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>B ① 假设增量求后期（列不等式）</h4>
      <SubPoint>
        题干说“若每年增量保持某值”→ <code>B = A + nX</code>，<b>列不等式解 n</b>，取满足条件的最小整数（不能四舍五入）。
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 5 · 假设增量求后期</div>
        <ExampleBody>
          <ExampleQuestion>某市 2023 年 GDP 为 5000 亿元，若未来每年 GDP 增量保持 300 亿元，问哪一年 GDP 首次突破 6000 亿元？</ExampleQuestion>
          <ExampleAnswer>
            <b>解</b> 设需要 n 年：5000 + 300n ≥ 6000 → n ≥ 3.33 → 向上取整 n = <b>4</b>。<br />
            2023 + 4 = <b>2027 年</b>（2026 年为 5900 亿元，尚未突破）。<br />
            <span className="correct">答案：2027 年</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>B ② 假设增速求后期（一年一年往后推）</h4>
      <SubPoint>
        <b>2025 总结课原话：</b>“没有太好的捷径，用 <code>B = A + A×R</code> 一年一年往后推就行，一般推两三年答案就出来了！”
        问“几年后翻番”时解不等式 <code>(1+R)ⁿ ≥ 2</code>。
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 6 · 假设增速求后期</div>
        <ExampleBody>
          <ExampleQuestion>
            ① 某市 2023 年快递业务量 1000 亿件，若年均增长 20%，求 2026 年约为多少亿件。
            ② 若年均增长 10%，问大约几年后快递业务量翻一番。
          </ExampleQuestion>
          <ExampleAnswer>
            <b>解</b><br />
            ① 逐年推 3 年：2024 年 1200 → 2025 年 1440 → 2026 年 1440 + 288 = <b>1728</b> 亿件。<br />
            ② 1.1⁷ ≈ 1.949 &lt; 2，1.1⁸ ≈ 2.144 &gt; 2 → <b>约 8 年</b>。<br />
            <span className="correct">答案：① 约 1728 亿件　② 约 8 年</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>B ③ 按实际增长率求后期（先名义求基期，再实际求后期）</h4>
      <Callout variant="formula">
        <div className="formula">① 先用名义增速 R₁ 求基期：A = B ÷ (1 + R₁)　→　② 再用实际增速 R₂ 推后期：B可比 = A × (1 + R₂)</div>
        口诀：<b>先用名义求基期，再用实际求后期</b>（剥离价格因素后再按可比价还原）。
      </Callout>
      <Example>
        <div className="example-tag">📖 例题 7 · 名义 vs 实际</div>
        <ExampleBody>
          <ExampleQuestion>
            2023 年某省居民人均消费支出 30000 元，比上年名义增长 5.0%，剔除价格因素后实际增长 3.0%。
            求：① 2022 年该省居民人均消费支出；② 2023 年按不变价计算的人均消费支出。
          </ExampleQuestion>
          <ExampleAnswer>
            <AllocationDiagram
              compact
              b="现期 B = 30000（名义）"
              r="+5.0%（名义增速）"
              step1={{ a: '28000', x: '1400', aNote: '先给 28000', xNote: '28000 × 5% = 1400' }}
              rem="600"
              remNote="30000 − 29400"
              step2={{ a: '571', x: '29', aNote: '600 ÷ 1.05 ≈ 571', xNote: '600 − 571 = 29' }}
              resultA="28571"
              resultX="1429"
            />
            ② 按实际增速 3.0% 还原可比价：28571 × 1.03 ≈ <b>29429</b> 元。<br />
            <span className="correct">答案：① 约 28571 元　② 约 29429 元</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
