import type { ReactElement } from 'react'
import { Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleOptions, ExampleQuestion, SubPoint } from '@/components/content'
import { Ratio415Diagram } from '../components/Diagrams'

/**
 * 四、415 份数法（融合 2025 中午加课 + 02 讲 + 总结课修正口诀，全程配 SVG 份数图）
 *
 * @returns 该节正文。
 */
export default function S5(): ReactElement {
  return (
    <>
      <div className="section-lead">
        “415”三个数字分别代表<b>基期 A、变化量 X、现期 B</b>的份数。已知现期 B 和增长率 R 求基期 A、
        求增长量 X 时，只要 R 靠近常用分数，415 就是考场上最快的秒杀武器。
      </div>

      <h4>1. 方法原理：把 R 写成分数，量就变成份数</h4>
      <Callout variant="formula">
        若 R = 1/n（n 为正整数）：设 <b>基期 A = n 份</b> → <b>变化量 X = 1 份</b> → <b>现期 B = n+1 份</b><br />
        基期 : 变化量 : 现期 = <b>n : 1 : (n+1)</b>（负增长则为 <b>n : −1 : (n−1)</b>）
      </Callout>
      <Ratio415Diagram
        known="现期 B = 628"
        rFrac="R = 14.3% ≈ 1/7（2025 课上板书原例）"
        aParts="7 份"
        xParts="+1 份"
        bParts="8 份"
        unitCalc="1 份 = 628 ÷ 8 = 78.5"
        result="A ≈ 549.5，X ≈ 78.5"
        caption="图｜415 份数法标准板书：不用列 628÷(1+14.3%)×14.3%，直接把 R 化成 1/7，7份+1份=8份，一步除 8 出答案"
      />
      <Example>
        <div className="example-tag">📖 例题 1 · 原理验证（份数比是怎么来的）</div>
        <ExampleBody>
          <ExampleQuestion>已知 R = 20%，写出份数比，并用 B = 642 验证基期 A 与增量 X。</ExampleQuestion>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              known="现期 B = 642"
              rFrac="R = 20% = 1/5"
              aParts="5 份"
              xParts="+1 份"
              bParts="6 份"
              unitCalc="1 份 = 642 ÷ 6 = 107"
              result="A = 535，X = 107"
            />
            回代验证：535 × 1.2 = 642 ✓<br />
            <span className="correct">答案：份数比 5:1:6，A = 535、X = 107</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>2. 四步操作与“估大估小”方向</h4>
      <ul className="points" style={{ listStyle: 'none', padding: '0' }}>
        <li className="sub-point"><b>第一步</b>　把增长率 R 化成相近的分数 a/b（能整除最好）。</li>
        <li className="sub-point"><b>第二步</b>　写出<b>基期 : 变化量 : 现期 = b : a : (a+b)</b>。</li>
        <li className="sub-point"><b>第三步</b>　用现期实际量除以对应份数，求出“一份量”= B ÷ (a+b)。</li>
        <li className="sub-point"><b>第四步</b>　按份数还原：A = b × 一份量，X = a × 一份量（若 R 估小，则算出的 X 偏小，选稍大选项）。</li>
      </ul>
      <Example>
        <div className="example-tag">📖 例题 2 · 415 基本操作</div>
        <ExampleBody>
          <ExampleQuestion>2023 年某企业利润 5000 万元，同比增长 25%。求 2022 年利润与同比增长量。</ExampleQuestion>
          <ExampleOptions><span>A. 3800 / 1000</span><span>B. 4000 / 1000</span><span>C. 4200 / 1050</span><span>D. 4500 / 1200</span></ExampleOptions>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              known="现期 B = 5000 万元"
              rFrac="R = 25% = 1/4"
              aParts="4 份"
              xParts="+1 份"
              bParts="5 份"
              unitCalc="1 份 = 5000 ÷ 5 = 1000"
              result="A = 4000，X = 1000"
            />
            <span className="correct">答案：B. 4000 / 1000</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <div className="example-tag">📖 例题 3 · R 不整时近似取分数（估小则一份偏小）</div>
        <ExampleBody>
          <ExampleQuestion>现期 B = 780，增长率 R = 25.1%，求基期 A 和变化量 X。</ExampleQuestion>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              known="现期 B = 780"
              rFrac="R = 25.1% ≈ 1/4（略估小）"
              aParts="4 份"
              xParts="+1 份"
              bParts="5 份"
              unitCalc="1 份 = 780 ÷ 5 = 156"
              result="A ≈ 624，X ≈ 156（真值 X 略大 → 156.5）"
            />
            <span className="correct">答案：A ≈ 624，X ≈ 156.5</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>3. “除 n+1”一步出口诀 + 2025 修正系数规律</h4>
      <Callout variant="formula">
        <div className="formula">R = 1/n → X = B ÷ (n+1)，A = B − X</div>
        <b>2025 总结课修正系数规律：</b>从 1/9（11.1%）到 1/4（25%），<b>除的是 n+1，误差修正系数就是 n−1</b>！
        例如 11.1%（1/9）除 10、修正乘 8；25%（1/4）除 5、修正乘 3；<b>33.3% 记口诀“3322”</b>（修正乘 2.2）；50% 修正乘 1.5；66.7% 修正乘 0.9。
      </Callout>
      <div className="tw">
        <DataTable>
          <thead><tr><th className="nowrap">R</th><th className="nowrap">百化分</th><th className="nowrap">X 一步算</th><th className="nowrap">误差修正系数</th></tr></thead>
          <tbody>
            <tr><td data-label="R" className="nowrap">11.1%</td><td data-label="百化分" className="nowrap">1/9</td><td data-label="X 一步算" className="nowrap">B ÷ 10</td><td data-label="误差修正系数" className="nowrap">× 8（n−1）</td></tr>
            <tr><td data-label="R" className="nowrap">12.5%</td><td data-label="百化分" className="nowrap">1/8</td><td data-label="X 一步算" className="nowrap">B ÷ 9</td><td data-label="误差修正系数" className="nowrap">× 7（n−1）</td></tr>
            <tr><td data-label="R" className="nowrap">14.3%</td><td data-label="百化分" className="nowrap">1/7</td><td data-label="X 一步算" className="nowrap">B ÷ 8</td><td data-label="误差修正系数" className="nowrap">× 6（n−1）</td></tr>
            <tr><td data-label="R" className="nowrap">16.7%</td><td data-label="百化分" className="nowrap">1/6</td><td data-label="X 一步算" className="nowrap">B ÷ 7</td><td data-label="误差修正系数" className="nowrap">× 5（n−1）</td></tr>
            <tr><td data-label="R" className="nowrap">20%</td><td data-label="百化分" className="nowrap">1/5</td><td data-label="X 一步算" className="nowrap">B ÷ 6</td><td data-label="误差修正系数" className="nowrap">× 4（n−1）</td></tr>
            <tr><td data-label="R" className="nowrap">25%</td><td data-label="百化分" className="nowrap">1/4</td><td data-label="X 一步算" className="nowrap">B ÷ 5</td><td data-label="误差修正系数" className="nowrap">× 3（n−1）</td></tr>
            <tr><td data-label="R" className="nowrap">33.3%</td><td data-label="百化分" className="nowrap">1/3</td><td data-label="X 一步算" className="nowrap">B ÷ 4</td><td data-label="误差修正系数" className="nowrap">× 2.2（3322）</td></tr>
            <tr><td data-label="R" className="nowrap">43%</td><td data-label="百化分" className="nowrap">3/7</td><td data-label="X 一步算" className="nowrap">B × 0.3</td><td data-label="误差修正系数" className="nowrap">× 1.6</td></tr>
            <tr><td data-label="R" className="nowrap">50%</td><td data-label="百化分" className="nowrap">1/2</td><td data-label="X 一步算" className="nowrap">B ÷ 3</td><td data-label="误差修正系数" className="nowrap">× 1.5</td></tr>
            <tr><td data-label="R" className="nowrap">66.7%</td><td data-label="百化分" className="nowrap">2/3</td><td data-label="X 一步算" className="nowrap">B × 0.4</td><td data-label="误差修正系数" className="nowrap">× 0.9</td></tr>
          </tbody>
        </DataTable>
      </div>
      <Example>
        <div className="example-tag">📖 例题 4 · 除 n+1 一步出</div>
        <ExampleBody>
          <ExampleQuestion>① 2023 年某市快递业务量 1250 亿件，同比增长 25%，求同比增长量。<br />② 某省 2023 年粮食产量 1430 万吨，同比增长 43%，求 2022 年产量。</ExampleQuestion>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              known="① B = 1250 亿件"
              rFrac="R = 25% = 1/4"
              aParts="4 份"
              xParts="+1 份"
              bParts="5 份"
              unitCalc="X = 1250 ÷ 5 = 250"
              result="X = 250 亿件，A = 1000"
            />
            <Ratio415Diagram
              compact
              known="② B = 1430 万吨"
              rFrac="R = 43% ≈ 3/7"
              aParts="7 份"
              xParts="+3 份"
              bParts="10 份"
              unitCalc="X = 1430 × 0.3 = 429"
              result="A = 1430 − 429 = 1001 万吨"
            />
            <span className="correct">答案：① 250 亿件　② 约 1001 万吨</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>4. 负增长：“415”变“5(−1)4”</h4>
      <SubPoint>
        R 为负时，变化量 a 是负数，份数比变成 <b>b : (−a) : (b−a)</b>。
        <b>A 与 B 都是正份，只有 X 是负份</b>——所以负增长时基期 A 一定比现期 B 大。
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 5 · 负增长的 415</div>
        <ExampleBody>
          <ExampleQuestion>现期 B = 844，增长率 R = −20%，求基期 A 和变化量 X。</ExampleQuestion>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              negative
              known="现期 B = 844"
              rFrac="R = −20% = −1/5"
              aParts="5 份"
              xParts="−1 份"
              bParts="4 份"
              unitCalc="1 份 = 844 ÷ 4 = 211"
              result="A = 1055，X = −211"
            />
            <span className="correct">答案：A = 1055，X = −211</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <div className="example-tag">📖 例题 6 · 负增长的 415（第二题）</div>
        <ExampleBody>
          <ExampleQuestion>现期 B = 144，增长率 R = −9.1%，求基期 A 和变化量 X。</ExampleQuestion>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              negative
              known="现期 B = 144"
              rFrac="R = −9.1% = −1/11"
              aParts="11 份"
              xParts="−1 份"
              bParts="10 份"
              unitCalc="1 份 = 144 ÷ 10 = 14.4"
              result="A = 158.4，X = −14.4"
            />
            <span className="correct">答案：A ≈ 158，X ≈ −14</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>5. 实战：415 + 误差修正</h4>
      <Example>
        <div className="example-tag">📖 例题 7 · 415 + 修正｜2020 云南</div>
        <ExampleBody>
          <ExampleQuestion>2019 年 6 月，全国发行地方政府债券 8996 亿元，同比增长 68.37%。问 2019 年 6 月发行的地方政府债券比 2018 年 6 月多约多少亿元。</ExampleQuestion>
          <ExampleOptions><span>A. 6151</span><span>B. 5953</span><span>C. 3653</span><span>D. 3043</span></ExampleOptions>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              known="现期 B = 8996 亿元"
              rFrac="R = 68.37% ≈ 2/3 (66.7%)"
              aParts="3 份"
              xParts="+2 份"
              bParts="5 份"
              unitCalc="X′ = 8996 × 0.4 = 3598.4"
              result="修正后 X ≈ 3653"
              correction="R差=+1.67% → ×0.9 ≈ +1.5% → 3598.4×1.015 ≈ 3653"
            />
            <span className="correct">答案：C. 3653</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>6. 使用时机：什么时候用 415，什么时候换假设分配</h4>
      <div className="tw">
        <DataTable>
          <thead><tr><th>条件</th><th>推荐方法</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td data-label="条件">R &gt; 10% 且靠近某个分数</td><td data-label="推荐方法"><b>415 份数法</b>（+误差修正）</td><td data-label="说明">如 R = 24.8% ≈ 1/4、68.37% ≈ 2/3</td></tr>
            <tr><td data-label="条件">R &lt; 10%</td><td data-label="推荐方法"><b>假设分配法</b></td><td data-label="说明">熟练后万能，不受“像不像分数”限制</td></tr>
            <tr><td data-label="条件">R 非常小（&lt; 5%）且选项差距大</td><td data-label="推荐方法">X ≈ B × R</td><td data-label="说明">用现期代替基期，误差可忽略</td></tr>
            <tr><td data-label="条件">R = 1/n 且只求增量</td><td data-label="推荐方法">“除 n+1”一步出</td><td data-label="说明">X = B ÷ (n+1)</td></tr>
          </tbody>
        </DataTable>
      </div>
      <Callout variant="warn">
        <b>两个最容易错的点：</b>① 分不清“估大 / 估小”的方向——估大则一份变大，估小则一份变小；
        ② 负增长时忘了 X 是负数，把 A 算成比 B 小。
      </Callout>
      <Example>
        <div className="example-tag">📖 例题 8 · 时机选择实战｜2017 联考</div>
        <ExampleBody>
          <ExampleQuestion>
            2016 年 6 月城镇消费品零售额 23082 亿元，同比增长 10.5%；乡村消费品零售额 3775 亿元，同比增长 11.2%。
            问 2016 年 6 月城镇消费品零售额比上年同期增加多少亿元。
          </ExampleQuestion>
          <ExampleOptions><span>A. 380</span><span>B. 2169</span><span>C. 1193</span><span>D. 2193</span></ExampleOptions>
          <ExampleAnswer>
            <Ratio415Diagram
              compact
              known="现期 B = 23082 亿元"
              rFrac="R = 10.5% ≈ 1/9 (11.1%)"
              aParts="9 份"
              xParts="+1 份"
              bParts="10 份"
              unitCalc="X′ = 23082 ÷ 10 = 2308.2"
              result="修正后 X ≈ 2197 → 选 D"
              correction="除 10 则修正乘 8：R差=−0.6% → ×8 = −4.8% → 2308.2×(1−4.8%)≈2197"
            />
            精确 X = 23082 × 0.105 ÷ 1.105 ≈ 2193.3 ✓（选项 C.1193 是量级干扰坑）<br />
            <span className="correct">答案：D. 2193</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
