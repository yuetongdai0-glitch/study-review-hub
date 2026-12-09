import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList, SubPoint } from '@/components/content'

/**
 * 一、倍数特性
 *
 * @returns 该节正文。
 */
export default function S3(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 整除型</BlockTitle>
        <PointList>
          <li><b>口诀法</b>（3/4/5/9 常用）
            <SubPoint>3/9 → 看各位数字之和能否被 3/9 整除</SubPoint>
            <SubPoint>2/5 → 看末一位能否被 2/5 整除</SubPoint>
            <SubPoint>4/25 → 看末两位能否被 4/25 整除</SubPoint>
            <SubPoint>8/125 → 看末三位能否被 8/125 整除（如 12168 的末三位 168 能被 8 整除，故 12168 能被 8 整除）</SubPoint>
          </li>
          <li><b>拆分法</b>（7/13 等无口诀数）
            <SubPoint>一个数 = 接近的倍数 ± 零头，只看零头能否整除</SubPoint>
            <SubPoint>例：623 ÷ 7 → 拆成 630 − 7，只看 7 能否被 7 整除</SubPoint>
          </li>
          <li><b>因式分解</b>（6/12/18/24 等合数）
            <SubPoint>分解为两个互质的数，必须同时满足</SubPoint>
            <SubPoint>例：24 = 3 × 8，需同时被 3 和 8 整除</SubPoint>
          </li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题1 · 整除型（口诀法）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>四位数 58□2 能被 3 整除，则 □ 中可填的数字共有几个？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 3 个</li>
            <li><b>B.</b> 4 个</li>
            <li><b>C.</b> 5 个</li>
            <li><b>D.</b> 6 个</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">判定</span><div className="st-v">被 3 整除看各位数字之和：5 + 8 + □ + 2 = 15 + □。</div></div>
              <div className="ex-step"><span className="st-k">枚举</span><div className="st-v">需 15 + □ 被 3 整除 → □ 可取 0、3、6、9，共 <b>4 个</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">共有 4 个可选数字。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题2 · 整除型（因式分解 · 2021 上海）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>公司购买某设备 24 套，现要登记单价，但数据上没有标注单价，且总价第一位和最后一位模糊不清，只看到是 ☆579△ 元。则 ☆ 可能是（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 3</li>
            <li><b>B.</b> 5</li>
            <li><b>C.</b> 7</li>
            <li><b>D.</b> 9</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">分解</span><div className="st-v">总价 = 单价 × 24，故总价必被 24 整除；24 = 3 × 8（3 与 8 互质），需同时被 3 和 8 整除。</div></div>
              <div className="ex-step"><span className="st-k">先看8</span><div className="st-v">末三位 79△ 能被 8 整除 → 0~9 中仅 △ = <b>2</b>（792 = 8 × 99）满足。</div></div>
              <div className="ex-step"><span className="st-k">再看3</span><div className="st-v">数字和 ☆ + 5 + 7 + 9 + 2 = ☆ + 23 能被 3 整除 → ☆ = 1、4、<b>7</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">选项中符合的是 7。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 余数型</BlockTitle>
        <Callout variant="formula">
          <span className="formula">若 总数 = ax + b，则 (总数 − b) 能被 a 整除</span><br />
          <span className="formula">若 总数 = ax − b，则 (总数 + b) 能被 a 整除</span>
        </Callout>
        <SubPoint>题干特征：均分、多几个、少几个。</SubPoint>
      </Block>
      <Example>
        <ExampleHeader>📝 例题3 · 余数型倍数特性（2023 广东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某社区计划组建多支社工团队，为此招募了一批社工。如果每支团队由 3 名社工组成，则剩余 2 名社工；如果每支团队由 4 名社工组成，同样剩余 2 名社工。则该社区可能招募了（　　）名社工。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 32</li>
            <li><b>B.</b> 34</li>
            <li><b>C.</b> 36</li>
            <li><b>D.</b> 38</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">设招募 N 人，两次都余 2 → <b>N − 2</b> 同时是 3 和 4 的倍数（即 12 的倍数）。</div></div>
              <div className="ex-step"><span className="st-k">代入</span><div className="st-v">32−2=30（✗）、34−2=32（✗）、36−2=34（✗）、<b>38−2=36 = 12×3</b>（✓）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">可能招募了 38 名社工。<span className="ans-pill">选 D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题4 · 余数型（多退少补 · 2018 浙江）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某次比赛报名参赛者有 213 人，但实际参赛人数不足 200。主办方安排车辆时，每 5 人坐一辆车，最后多 2 人；安排就餐时，每 8 人坐一桌，最后多 7 人；分组比赛时，每 7 人一组，最后多 6 人。问实际参赛人数是多少？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 111</li>
            <li><b>B.</b> 167</li>
            <li><b>C.</b> 175</li>
            <li><b>D.</b> 183</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转换</span><div className="st-v">多退少补：8 人一桌多 7 人（少 1 人满），7 人一组多 6 人（少 1 人满）→ <b>N + 1</b> 同时是 8 和 7 的倍数。</div></div>
              <div className="ex-step"><span className="st-k">锁定</span><div className="st-v">N + 1 是 56 的倍数 → N = 56k − 1，不足 200 的有 55、111、167。</div></div>
              <div className="ex-step"><span className="st-k">筛余</span><div className="st-v">再看「除以 5 余 2」：111 ÷ 5 余 1（✗），<b>167 ÷ 5 余 2</b>（✓）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">实际参赛人数为 167 人。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 比例型【考得最多】</BlockTitle>
        <Callout variant="formula">
          <span className="formula">若 a∶b = m∶n（m, n 互质），则 a 是 m 的倍数，b 是 n 的倍数</span><br />
          <span className="formula">若 a = m/n × b，则 a + b 是 (m + n) 的倍数</span>
        </Callout>
        <Callout variant="key">
          <b>核心：看清问题对应分子、分母还是总量。三种常见变形：</b>
        </Callout>
        <SubPoint><b>考法一 男∶女 = 3∶7</b> → 男是 3 的倍数、女是 7 的倍数、全班（和）是 10 的倍数、差是 4 的倍数。</SubPoint>
        <SubPoint><b>考法二 (男 − 2)∶女 = 3∶7</b> → 先<b>把常数挪走</b>：(男 − 2) 是 3 的倍数、女是 7 的倍数，再看选项。</SubPoint>
        <SubPoint><b>考法三 A 与非 A（甲∶其他 = 3∶7）</b> → 甲是 3 的倍数，<b>总数是 3 + 7 = 10 的倍数</b>（「其他」= 除甲以外的全部）。</SubPoint>
        <Callout variant="tip">题干特征：分数、比例、百分数、倍数；对象特征：不可分割整体（人、车辆、整件物品等整数）。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题5 · 比例型倍数特性</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某高校本年度毕业学生 3060 名，比上年度增长 2%。其中本科生毕业数量比上年度减少 2%，研究生数量比上年度增加 10%。这所高校本年度本科生毕业数量是：</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 1900</li>
            <li><b>B.</b> 1990</li>
            <li><b>C.</b> 1960</li>
            <li><b>D.</b> 1930</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转化</span><div className="st-v">本科生比上年减少 2% → 今年本科 = 98% × 去年 = <b>(49/50)</b> × 去年。</div></div>
              <div className="ex-step"><span className="st-k">整除</span><div className="st-v">人数必为整数 → 今年本科毕业生人数是 <b>49 的倍数</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">选项中仅 1960 ÷ 49 = 40 能整除。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 余数问题三则运算</BlockTitle>
        <Callout variant="key">
          <b>口诀：余同加余，和同加和，差同减差，公倍数做周期</b>
        </Callout>
        <DataTable>
          <thead>
            <tr><th>口诀</th><th>题干示例</th><th>通项公式（210 = lcm(5,6,7)）</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="口诀"><b>余同加余</b></td><td data-label="题干示例">÷7 余 1，÷6 余 1，÷5 余 1</td><td data-label="通项公式（210 = lcm(5,6,7)）">210n + 1</td></tr>
            <tr><td data-label="口诀"><b>和同加和</b></td><td data-label="题干示例">÷7 余 1（和 8），÷6 余 2（和 8），÷5 余 3（和 8）</td><td data-label="通项公式（210 = lcm(5,6,7)）">210n + 8</td></tr>
            <tr><td data-label="口诀"><b>差同减差</b></td><td data-label="题干示例">÷7 余 3（差 4），÷6 余 2（差 4），÷5 余 1（差 4）</td><td data-label="通项公式（210 = lcm(5,6,7)）">210n − 4</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="tip">210 = 5 × 6 × 7 的最小公倍数，作为最小正周期。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题6 · 余数问题三则运算</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某数除以 5、6、7 都余 1，且是三位数中最小的一个。这个数是多少？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 209</li>
            <li><b>B.</b> 211</li>
            <li><b>C.</b> 213</li>
            <li><b>D.</b> 217</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">公式</span><div className="st-v">三个除数都余 1 → 属<b>「余同加余」</b>：周期 lcm(5, 6, 7) = 210，通式 210n + 1。</div></div>
              <div className="ex-step"><span className="st-k">取值</span><div className="st-v">取 n = 1 得 211，即为最小三位数（验算：211÷5/6/7 均余 1 ✓）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">这个数是 211。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题7 · 余数三则运算（差同减差 · 2019 山东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个盒子里有乒乓球 100 多个。如果每次取 5 个，最后剩下 4 个；如果每次取 4 个，最后剩 3 个；如果每次取 3 个，最后剩 2 个。那么如果每次取 12 个，最后剩多少个？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 0</li>
            <li><b>B.</b> 1</li>
            <li><b>C.</b> 9</li>
            <li><b>D.</b> 11</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定型</span><div className="st-v">除数 − 余数：5−4=1、4−3=1、3−2=1 → 差均为 1，属<b>「差同减差」</b>。</div></div>
              <div className="ex-step"><span className="st-k">通式</span><div className="st-v">lcm(5, 4, 3) = 60 → N = 60k − 1；因在 100 多个，取 k = 2 得 N = <b>119</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">119 ÷ 12 = 9 余 <b>11</b>。<span className="ans-pill">选 D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 倍数特性之增长率型</BlockTitle>
        <PointList>
          <li>用资料分析基期/现期转化思维，把「增长 r%」写成分数比。</li>
          <li>分析关系：现期 = 基期 × (1 + R) = 基期 × m/n，结合选项做猜。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题8 · 增长率型（倍数特性）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某公司今年利润比去年增长 25%，今年的利润总额为 450 万元，则去年的利润是多少万元？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 340</li>
            <li><b>B.</b> 360</li>
            <li><b>C.</b> 375</li>
            <li><b>D.</b> 400</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转化</span><div className="st-v">今年 = 去年 × (1 + 25%) = 去年 × <b>5/4</b> → 去年是 4 的倍数，今年是 5 的倍数。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">去年 = 450 ÷ 5 × 4 = <b>360</b> 万元。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">去年利润为 360 万元。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>6. A = B × C 型</BlockTitle>
        <Callout variant="tip">看到 A = B × C 结构且 B、C 存在比例关系时，直接用倍数特性筛选项。</Callout>
        <SubPoint><b>只给单个量 → 赋值：</b>赋的值取各量的<b>公倍数</b>最好算。</SubPoint>
        <SubPoint><b>公倍数求法（短除法）：</b>把各数并排写，用共同质因数逐次除至两两互质，再把「左侧除数 × 最下面一行」全乘起来（如 18 与 30 同除 2 得 9、15，再同除 3 得 3、5 → lcm = 2×3×3×5 = 90）。</SubPoint>
      </Block>
      <Example>
        <ExampleHeader>📝 例题9 · A = B × C 型（效率比 · 2025 北京）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>A、B 两条生产线每小时共可生产 100 个零件，其中 A 的生产效率是 B 的 1.5 倍。则 8 小时 A 比 B 多生产多少个零件？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 80</li>
            <li><b>B.</b> 120</li>
            <li><b>C.</b> 160</li>
            <li><b>D.</b> 200</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">比例</span><div className="st-v">A ∶ B = 1.5 ∶ 1 = <b>3 ∶ 2</b>（共 5 份），5 份 = 100 个/小时 → 1 份 = 20。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">每小时 A 比 B 多 3 − 2 = 1 份 = 20 个 → 8 小时多 20 × 8 = <b>160</b> 个。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">8 小时多生产 160 个。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>7. 补充考点 1：神奇的 1764（五位数字连乘之积）</BlockTitle>
        <Callout variant="formula">
          <span className="formula">1764 = 2 × 2 × 3 × 3 × 7 × 7</span><br />
          五个 1~10 的数字连乘积 = 1764 时：① 五数之和在 <b>24 ~ 28</b> 之间；② 最大和比最小和多 <b>4</b>
        </Callout>
        <SubPoint>能凑成 1764 的五组数字及其数字和：</SubPoint>
        <SubPoint>· 3×3×4×7×7 → 和 <b>24</b>　· 2×3×6×7×7 → 和 <b>25</b></SubPoint>
        <SubPoint>· 2×2×7×7×9 → 和 <b>27</b>　· 1×6×6×7×7 → 和 <b>27</b>　· 1×4×7×7×9 → 和 <b>28</b></SubPoint>
        <Callout variant="tip">看到「五数连乘 = 1764」「5 箭环数之积 = 1764」，直接记住数字和只可能是 <b>24 / 25 / 27 / 28</b>。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题10 · 神奇的 1764（2014 河北）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>小刘和小李进行射箭比赛，射不中记零环，射中按离靶心距离得 1~10 环。2 人各射 5 箭，所得环数之积都是 1764，但小刘的总环数比小李多 4 环，那么小刘得了多少环？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 24</li>
            <li><b>B.</b> 26</li>
            <li><b>C.</b> 28</li>
            <li><b>D.</b> 30</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">结论</span><div className="st-v">5 箭环数积 = 1764 → 环数和只可能是 <b>24 / 25 / 27 / 28</b>。</div></div>
              <div className="ex-step"><span className="st-k">配对</span><div className="st-v">两人总环数相差 4 → 仅 <b>28 与 24</b> 差 4，故小刘为 <b>28</b> 环。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">小刘得了 28 环。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
