import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 零、速解四法（通用方法）
 *
 * @returns 该节正文。
 */
export default function S2(): ReactElement {
  return (
    <>
      <Callout variant="key">
        数量关系快不快，看的是<b>方法意识</b>。除“两大基石”（倍数特性、方程法）外，最通用的四把刀是：
        <b>代入排除、赋值、比例与十字交叉、数字特性</b>。先把这四法练熟，再进入后续题型。
      </Callout>

      <Block>
        <BlockTitle>1. 代入排除法（把选项当已知条件）</BlockTitle>
        <PointList>
          <li><b>适用场景：</b>① 多位数问题；② 年龄问题；③ 不定方程；④ <b>选项信息充分</b>（选项给出全部未知量）；⑤ 正面列式繁琐的题。</li>
          <li><b>代入顺序：</b>从好算的选项开始；问“最大/最多”从大往小代，问“最小/最少”从小往大代。</li>
          <li><b>及时止损：</b>只要违背任意一个条件立刻排除，不必把式子算完。</li>
        </PointList>
        <Callout variant="tip">遇到一时没思路的题，先看选项——正确答案往往就藏在选项的数值特征里。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题1 · 代入排除（多位数）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个两位数，各位数字之和为 9；若把十位与个位的数字交换，所得新数比原数大 27。这个两位数是多少？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 36</li>
            <li><b>B.</b> 45</li>
            <li><b>C.</b> 54</li>
            <li><b>D.</b> 63</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">初筛</span><div className="st-v">新数比原数<b>大</b> → 个位必须大于十位，排除 C（54→45）、D（63→36）。</div></div>
              <div className="ex-step"><span className="st-k">代入</span><div className="st-v">B 项 45 → 54 只大 9（✗）；A 项 36 → 63 大 <b>27</b>（✓），且 3 + 6 = 9。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">该两位数为 36。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 赋值法（把“比例”变成“具体数”）</BlockTitle>
        <DataTable>
          <thead>
            <tr><th>题型场景</th><th>推荐赋值方式</th><th>适用说明</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="题型场景"><b>工程总量</b></td><td data-label="推荐赋值方式">各人单独完工时间的<b>最小公倍数</b></td><td data-label="适用说明">避免效率出现分数</td></tr>
            <tr><td data-label="题型场景"><b>成本 / 原价</b></td><td data-label="推荐赋值方式">赋 <b>100</b></td><td data-label="适用说明">涉及百分数/利润率最省事</td></tr>
            <tr><td data-label="题型场景"><b>路程</b></td><td data-label="推荐赋值方式">各速度的最小公倍数（只求时间比可赋 <b>1</b>）</td><td data-label="适用说明">直接消去分数时间</td></tr>
            <tr><td data-label="题型场景"><b>单一基准量</b></td><td data-label="推荐赋值方式">直接赋 <b>1</b></td><td data-label="适用说明">题干只给比例、分数、倍数时适用</td></tr>
          </tbody>
        </DataTable>
        <DataTable>
          <thead>
            <tr><th>题干特征</th><th>首选方法</th><th>操作要点</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="题干特征"><b>给比例，求比例</b></td><td data-label="首选方法"><b>用赋值</b></td><td data-label="操作要点">乘除连接的量赋具体值，加减连接的量设未知数</td></tr>
            <tr><td data-label="题干特征"><b>给具体，或求具体</b></td><td data-label="首选方法"><b>列方程</b></td><td data-label="操作要点">口诀：<b>给比就赋值，给数就列式</b></td></tr>
          </tbody>
        </DataTable>
        <Callout variant="warn">赋值的唯一前提是<b>不影响所求结果</b>。题干既给具体量又求具体量时，不能乱赋。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题2 · 赋值法（工程）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一项工程，甲单独做需 12 天完成，乙单独做需 18 天完成。两人合作需要多少天完成？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 7 天</li>
            <li><b>B.</b> 7.2 天</li>
            <li><b>C.</b> 7.5 天</li>
            <li><b>D.</b> 8 天</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">赋值</span><div className="st-v">赋工程总量 = lcm(12, 18) = <b>36</b>。</div></div>
              <div className="ex-step"><span className="st-k">效率</span><div className="st-v">甲效率 = 36 ÷ 12 = 3，乙效率 = 36 ÷ 18 = 2，合作效率 = 3 + 2 = 5。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">合作所需时间 = 36 ÷ 5 = <b>7.2 天</b>。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 比例与十字交叉法（混合类通用武器）</BlockTitle>
        <Callout variant="key">
          <b>原理：</b>两部分混合，混合值 c 一定<b>夹在</b>两个部分值 a、b 之间；两侧的<b>数量比</b>与“到 c 的<b>距离</b>”成<b>反比</b>。<br />
          <b>做法：</b>a、b 分列上下，混合值 c 居中，<b>交叉相减</b>得到的两个差之比，即为两边数量的反比。
        </Callout>
        <Callout variant="formula">
          <span className="formula">(a − c) ∶ (c − b) = m₂ ∶ m₁</span>（m₁ 为取值 a 的数量，m₂ 为取值 b 的数量）
        </Callout>
        <PointList>
          <li><b>适用：</b>溶液混合（浓度）、平均数混合（平均分）、增长率混合（总体增速）、价格混合（均价）、男女比例（平均年龄）。</li>
          <li><b>注意：</b>两侧必须是<b>同一种比值量</b>（都是浓度、都是平均分等）。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题3 · 十字交叉（平均分混合 · 2017 黑龙江）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>甲、乙两队举行智力抢答比赛，两队平均得分为 92 分，其中甲队平均得分为 88 分，乙队平均得分为 94 分，则甲、乙两队人数之和可能是（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 20</li>
            <li><b>B.</b> 21</li>
            <li><b>C.</b> 23</li>
            <li><b>D.</b> 25</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">交叉</span><div className="st-v">整体 92 居中：甲距 92 为 92 − 88 = <b>4</b>，乙距 92 为 94 − 92 = <b>2</b>。</div></div>
              <div className="ex-step"><span className="st-k">反比</span><div className="st-v">距离与人数成反比 → 甲 ∶ 乙 = 2 ∶ 4 = <b>1 ∶ 2</b>。</div></div>
              <div className="ex-step"><span className="st-k">倍数</span><div className="st-v">人数为整数，总人数必为 1 + 2 = <b>3 的倍数</b>，选项中仅 21 能被 3 整除。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">总人数可能为 21。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 数字特性法（奇偶 / 倍数 / 尾数）</BlockTitle>
        <PointList>
          <li><b>奇偶性：</b>和、差同奇偶；两数之和为奇数 ⟺ 一奇一偶。常用于整数约束的不定方程。</li>
          <li><b>倍数（整除）特性：</b>看见“平均分成 n 份”“是 n 的倍数”“甲 ∶ 乙 = m ∶ n”即想整除。互质比 a ∶ b → 总量必是 <b>(a + b)</b> 的倍数；“甲是乙的 3/5”→ 甲是 3 的倍数、乙是 5 的倍数。</li>
          <li><b>尾数特性：</b>选项<b>尾数各不相同</b>时，只算末位即可锁定答案（加减乘均适用）。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题4 · 数字特性（倍数筛选）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某班人数在 40 ~ 50 之间，若平均分成 5 组则多 2 人，且人数是 3 的倍数。该班有多少人？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 42</li>
            <li><b>B.</b> 45</li>
            <li><b>C.</b> 48</li>
            <li><b>D.</b> 49</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">筛选</span><div className="st-v">按“3 的倍数”筛：42 ✓、45 ✓、48 ✓（排除 49）。</div></div>
              <div className="ex-step"><span className="st-k">验证</span><div className="st-v">按“除以 5 余 2”筛：42 = 5 × 8 + 2 ✓；45 整除（✗）；48 余 3（✗）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">该班有 42 人。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
