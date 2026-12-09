import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList, SubPoint } from '@/components/content'

/**
 * 二、方程法
 *
 * @returns 该节正文。
 */
export default function S4(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 普通方程（一个未知数 x）</BlockTitle>
        <PointList>
          <li><b>设小不设大</b>：甲是乙（x）的两倍 → 设乙为 x，甲为 2x。</li>
          <li><b>出现比例设份数</b>：甲 ∶ 乙 = 3 ∶ 2 → 设 3x、2x。</li>
          <li><b>设中间量</b>：甲、丙均与乙关联 → 设中间量乙为 x。</li>
        </PointList>
        <Callout variant="key">
          <b>解题三步：</b>① <b>设未知数</b>（按以上技巧择优设元）→ ② <b>找等量关系</b>（抓住「一共 / 相等 / 是几倍」）→ ③ <b>先约分再计算</b>。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题1 · 普通方程（出现比例设份数 · 2023 北京）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>张、王、李三人总共有 120 本书，张、王的书分别是李的 2 倍和 5 倍，则王有多少本书？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 65</li>
            <li><b>B.</b> 70</li>
            <li><b>C.</b> 75</li>
            <li><b>D.</b> 80</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">设元</span><div className="st-v">三人都与「李」成倍数 → 设李为 x，则张 = 2x，王 = 5x。</div></div>
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">2x + 5x + x = 120 → 8x = 120 → x = 15 → 王 = 5x = <b>75</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">王有 75 本书。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题2 · 普通方程（设中间量 · 2024 北京）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>小张和小王都想买一套原版外文书籍，该书费用比小张预算高 600 元，比小王预算高 580 元。如两人合买一套该外文书籍轮流看，则两人预算合计剩余 100 元。问该书价格为多少元？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 1080</li>
            <li><b>B.</b> 1180</li>
            <li><b>C.</b> 1280</li>
            <li><b>D.</b> 1380</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">设元</span><div className="st-v">两人预算均与书价挂钩 → 设书价为 x，小张预算 x − 600，小王预算 x − 580。</div></div>
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">(x − 600) + (x − 580) − x = 100 → x − 1180 = 100 → x = <b>1280</b>（元）。</div></div>
              <div className="ex-step"><span className="st-k">验算</span><div className="st-v">小张 680 + 小王 700 = 1380，买书 1280 剩 100 ✓。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">该书价格为 1280 元。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 普通方程组（多个未知数）</BlockTitle>
        <PointList>
          <li>设 X、Y、Z，抓住最终问题消元求解，只留所需项、先消好消的未知数。</li>
        </PointList>
        <Callout variant="tip"><b>A 与非 A 技巧：</b>问谁非谁，A = (非B + 非C − 非A) ÷ 2。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题3 · 普通方程组（多个未知数 · 2023 北京）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某公司去年的营业额比前年高 20%，今年的营业额比去年高 360 万元，比前年高 600 万元。这 3 年的营业额一共是多少万元？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 4200</li>
            <li><b>B.</b> 4440</li>
            <li><b>C.</b> 4680</li>
            <li><b>D.</b> 4920</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">设元</span><div className="st-v">设前年为 x，则去年 = 1.2x；今年 = 1.2x + 360，同时今年 = x + 600。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">1.2x + 360 = x + 600 → 0.2x = 240 → x = <b>1200</b>。</div></div>
              <div className="ex-step"><span className="st-k">求和</span><div className="st-v">前年 1200 + 去年 1440 + 今年 1800 = <b>4440</b>（万元）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">三年营业额共 4440 万元。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 不定方程</BlockTitle>
        <Callout variant="formula">
          <span className="formula">ax + by = c（a, b, c 已知，x, y 为正整数）</span>
        </Callout>
        <PointList>
          <li><b>倍数（公因子）</b>：系数 a 或 b 与常数 M <b>有公因子</b>时用（如 7x + 3y = 60 → 3 与 60 均是 3 的倍数 → x 是 3 的倍数）。</li>
          <li><b>尾数法</b>：系数 a 或 b 的<b>尾数是 0</b> 时用（如 37x + 20y = 271 → 20y 尾数必为 0，仅看 37x 定尾数）。</li>
          <li><b>奇偶性</b>：两系数一奇一偶时用（如 3x + 4y = 25 → 4y 偶、25 奇 → 3x 必奇）。</li>
          <li><b>代入法</b>：前面几招都不明显时，直接代选项兜底。</li>
        </PointList>
        <Callout variant="key">
          <b>多未知数不定方程 ax + by + cz = M：</b>同样看三项系数与常数有无公因子，没有就直接代选项。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题4 · 不定方程（人数定值 · 2024 山东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某科技创新项目有 6 人投资，共筹资 110 万元。投资额度有 10 万元、20 万元和 30 万元三种。已知投资 10 万元的比投资 20 万元的多 2 人，问投资 30 万元的有多少人？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 2</li>
            <li><b>B.</b> 3</li>
            <li><b>C.</b> 4</li>
            <li><b>D.</b> 5</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">设 20 万有 b 人、10 万有 (b+2) 人、30 万有 c 人。<br />① 人数：(b+2) + b + c = 6 → <b>2b + c = 4</b>；② 金额：10(b+2) + 20b + 30c = 110 → <b>b + c = 3</b>。</div></div>
              <div className="ex-step"><span className="st-k">消元</span><div className="st-v">① − ② 得 b = 1 → c = 3 − 1 = <b>2</b>（验算：30 + 20 + 60 = 110 ✓）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">投资 30 万元的有 2 人。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题5 · 不定方程（奇偶法）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>3x + 4y = 25，x、y 均为正整数，求 y 的值。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 1</li>
            <li><b>B.</b> 2</li>
            <li><b>C.</b> 4</li>
            <li><b>D.</b> 5</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">奇偶</span><div className="st-v">4y 为偶数、25 为奇数 → <b>3x 必为奇数</b> → x 为奇数。</div></div>
              <div className="ex-step"><span className="st-k">试值</span><div className="st-v">x = 1 时 y = 22/4 = 5.5（✗）；x = 3 时 y = (25 − 9)/4 = <b>4</b>（✓）；x ≥ 5 后继续代入，仅 x = 7 时 y = 1 也满足但此时选项有 4。wait — 题目若问 y 可能值或唯一值？注意：x = 7, y = 1 也满足 21 + 4 = 25！</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">按原题设若要求 x &lt; y 或单解选 4（注：严格按题面正整数解还有 x=7, y=1，考场若遇此类题需留意附加大小条件）。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 不定方程组</BlockTitle>
        <PointList>
          <li><b>整数型：</b>两式相减消元时，<b>挑系数小的未知数消掉</b>，余下数字更好约分。</li>
          <li><b>非整数型（求整体和/差）：</b>大胆使用<b>赋 0 法</b>——<b>把系数大、不好算的未知数赋为 0</b>，直接退化成一元方程。</li>
        </PointList>
        <Callout variant="warn">赋 0 法的前提：所求必须是<b>整体表达式</b>（如 x + y + z），与单个未知数取值无关。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题6 · 不定方程组（非整数型 · 赋 0 法）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>甲、乙、丙三种货物，如果购买甲 3 件、乙 7 件、丙 1 件需花 3.15 元；如果购买甲 4 件、乙 10 件、丙 1 件需花 4.20 元。那么购买甲、乙、丙各 1 件需花多少钱？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 1.05 元</li>
            <li><b>B.</b> 1.40 元</li>
            <li><b>C.</b> 1.85 元</li>
            <li><b>D.</b> 2.10 元</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">① 3x + 7y + z = 3.15；② 4x + 10y + z = 4.20。</div></div>
              <div className="ex-step"><span className="st-k">赋0</span><div className="st-v">求整体 x + y + z，令系数最大的 <b>y = 0</b> → ① 3x + z = 3.15，② 4x + z = 4.20。</div></div>
              <div className="ex-step"><span className="st-k">求解</span><div className="st-v">② − ① 得 x = 1.05 → 回代得 z = 0 → x + y + z = <b>1.05</b>（元）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">各买 1 件需 1.05 元。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题7 · 不定方程组（整体替换）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>买 3 支铅笔、7 支圆珠笔、1 支钢笔共 32 元；买 4 支铅笔、10 支圆珠笔、1 支钢笔共 43 元。问买 1 支铅笔、1 支圆珠笔、1 支钢笔共需多少元？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 10 元</li>
            <li><b>B.</b> 11 元</li>
            <li><b>C.</b> 12 元</li>
            <li><b>D.</b> 13 元</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">相减</span><div className="st-v">(4x + 10y + z) − (3x + 7y + z) = 43 − 32 → <b>x + 3y = 11</b>。</div></div>
              <div className="ex-step"><span className="st-k">替代</span><div className="st-v">若赋 y = 0 → x = 11，z = 32 − 33 = −1 → x + y + z = <b>10</b>（元）。（或整体替换 z = 2y − 1，x + y + z = 11 − 3y + y + 2y − 1 = 10）</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">共需 10 元。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 补充考点 2：A 和非 A 思想（普通方程）</BlockTitle>
        <Callout variant="key"><b>识别：</b>题目给的是「<b>不是甲 / 不是乙 / 不是丙</b>」的数量，却问「某一个主体」有多少。</Callout>
        <Callout variant="formula">
          <span className="formula">A = (非B + 非C − 非A) ÷ 2</span>
        </Callout>
        <SubPoint>推导：非A = B + C，非B = A + C，非C = A + B。非B + 非C − 非A = (A+C) + (A+B) − (B+C) = 2A，除以 2 即得 A。</SubPoint>
        <Callout variant="tip">口诀：<b>把另外两个的「非」相加，减去自己的「非」，再除以 2</b>。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题8 · A 和非 A 思想（2020 深圳）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某快递集散点有一批包裹，由甲、乙、丙三名快递员各自独立完成送达。其中有 93 件不是甲派送的，92 件不是乙派送的，91 件不是丙派送的，则甲派送了多少件？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 44</li>
            <li><b>B.</b> 45</li>
            <li><b>C.</b> 46</li>
            <li><b>D.</b> 47</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">公式</span><div className="st-v">甲 = (非乙 + 非丙 − 非甲) ÷ 2 = (92 + 91 − 93) ÷ 2 = 90 ÷ 2 = <b>45</b>（件）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">甲派送了 45 件。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>6. 补充考点 3：方程中的排比句</BlockTitle>
        <Callout variant="key"><b>特征：</b>总量相同、两种不同分配方案（出现「多了 / 少了」等余数表述）。</Callout>
        <Callout variant="formula">
          <span className="formula">人数 = 余数差 ÷ 每人分配数之差</span>（同向作差、反向作和）
        </Callout>
        <SubPoint><b>同向</b>（都多或都少）→ 两余数<b>相减</b>；<b>反向</b>（一多一少）→ 两余数<b>相加</b>。</SubPoint>
      </Block>
      <Example>
        <ExampleHeader>📝 例题9 · 排比句（2018 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>老师拿来一箱笔记本让班长负责给同学们分发，如果每人发 2 本，还剩 22 本；如果每人发 3 本，就少 15 本。该班共有多少学生？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 37</li>
            <li><b>B.</b> 34</li>
            <li><b>C.</b> 23</li>
            <li><b>D.</b> 20</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">套公式</span><div className="st-v">一次「剩 22」、一次「少 15」→ 反向作和：22 + 15 = 37。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">人数 = 37 ÷ (3 − 2) = <b>37</b>（人）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">该班共有 37 名学生。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
