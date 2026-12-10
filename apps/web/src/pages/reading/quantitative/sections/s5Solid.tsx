import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 五、几何问题（第三阶：正多边形、蝴蝶定理、立体涂色与放缩）
 *
 * @returns 第三阶正文。
 */
export default function S5Solid(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>10. 正六边形与正多边形</BlockTitle>
        <figure className="fig">
          <svg viewBox="0 0 460 240" role="img" aria-label="正六边形分成六个正三角形">
            <polygon points="230,120 190,50.7 110,50.7 70,120 110,189.3 190,189.3" fill="#eef3ff" stroke="#3f4a5f" strokeWidth={1.8} />
            <path d="M150 120 L230 120 M150 120 L190 50.7 M150 120 L110 50.7 M150 120 L70 120 M150 120 L110 189.3 M150 120 L190 189.3" stroke="#4f7cff" strokeWidth={1.2} strokeDasharray="5 4" />
            <circle cx={150} cy={120} r={3.2} fill="#ff6b6b" />
            <text x={176} y={112} fontSize={14} fill="#ff6b6b" fontWeight="700">r</text>
            <text x={96} y={82} fontSize={14} fill="#1a1a2e" fontWeight="700">a</text>
            <text x={262} y={86} fontSize={14} fill="#4f7cff" fontWeight="700">6 个正三角形拼成</text>
            <text x={262} y={112} fontSize={13.5} fill="#6b7280">边长 a = 外接圆半径 r</text>
            <text x={262} y={138} fontSize={13.5} fill="#6b7280">周长 = 6a</text>
            <text x={262} y={164} fontSize={13.5} fill="#6b7280">面积 = 6 × (√3/4)a²</text>
            <text x={262} y={190} fontSize={13.5} fill="#6b7280">= (3√3/2) a²</text>
          </svg>
          <figcaption>正六边形由 6 个全等正三角形拼成，边长等于外接圆半径 r。</figcaption>
        </figure>
        <PointList>
          <li><b>正六边形：</b>周长 = 6r，面积 = 6 × (√3/4)r² = <b>(3√3/2)r²</b>。</li>
          <li><b>内角和</b> = (n − 2) × 180°；正 n 边形每个内角 = (n − 2) × 180° ÷ n。</li>
          <li><b>密铺：</b>正三角形、正方形、正六边形可无缝密铺；圆、正五边形不能。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题20 · 正六边形面积</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>正六边形的边长为 2，则其面积为：</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 6√3</li>
            <li><b>B.</b> 8√3</li>
            <li><b>C.</b> 12</li>
            <li><b>D.</b> 12√3</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">面积 = (3√3/2) × 2² = <b>6√3</b>（或 6 个边长 2 的正三角形：6 × √3 = 6√3）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">正六边形面积为 6√3。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>11. 蝴蝶定理（梯形及任意凸四边形对角线）</BlockTitle>
        <figure className="fig">
          <svg viewBox="0 0 492 210" role="img" aria-label="梯形对角线四块面积关系">
            <polygon points="120,45 250,45 330,170 40,170" fill="#f7faff" stroke="#3f4a5f" strokeWidth={1.8} />
            <path d="M120 45 L330 170 M250 45 L40 170" stroke="#4f7cff" strokeWidth={1.5} />
            <circle cx={185} cy={82} r={3.2} fill="#ff6b6b" />
            <text x={190} y={76} fontSize={13} fill="#ff6b6b" fontWeight="700">O</text>
            <text x={112} y={44} fontSize={12.5} fill="#6b7280">A</text>
            <text x={254} y={42} fontSize={12.5} fill="#6b7280">B</text>
            <text x={30} y={186} fontSize={12.5} fill="#6b7280">D</text>
            <text x={334} y={186} fontSize={12.5} fill="#6b7280">C</text>
            <text x={126} y={122} fontSize={14} fill="#4f7cff" fontWeight="700">S₁</text>
            <text x={240} y={122} fontSize={14} fill="#4f7cff" fontWeight="700">S₂</text>
            <text x={176} y={68} fontSize={14} fill="#2ecc71" fontWeight="700">S₃</text>
            <text x={176} y={142} fontSize={14} fill="#ff6b6b" fontWeight="700">S₄</text>
            <text x={352} y={70} fontSize={14} fill="#4f7cff" fontWeight="700">左右相等</text>
            <text x={352} y={92} fontSize={13.5} fill="#6b7280">S₁ = S₂</text>
            <text x={352} y={126} fontSize={14} fill="#2ecc71" fontWeight="700">上下成平方比</text>
            <text x={352} y={148} fontSize={13.5} fill="#6b7280">S₃ ∶ S₄ = AB² ∶ CD²</text>
          </svg>
          <figcaption>梯形左右两块相等（S₁ = S₂），上下两块比 = 上底² ∶ 下底²；任意凸四边形均满足对角之积相等。</figcaption>
        </figure>
        <Callout variant="key">
          <b>梯形 ABCD（AB ∥ CD）：</b>① 左右面积相等 S△AOD = S△BOC；② 上下比 S△AOB ∶ S△COD = <b>AB² ∶ CD²</b>。<br />
          <b>任意凸四边形通式：</b>对角两块乘积相等 <b>S₁ × S₃ = S₂ × S₄</b>（给三块直接求出第四块）。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题21 · 蝴蝶定理（梯形对角线）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>梯形 ABCD 中 AB ∥ CD，对角线交于点 O。已知 AB = 4，CD = 8，S△AOB = 6，则 S△COD 是多少？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 12</li>
            <li><b>B.</b> 24</li>
            <li><b>C.</b> 36</li>
            <li><b>D.</b> 48</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">S△AOB ∶ S△COD = AB² ∶ CD² = 16 ∶ 64 = 1 ∶ 4 → S△COD = 6 × 4 = <b>24</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">S△COD 为 24。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题22 · 蝴蝶定理一般形式（对角之积 · 2019 江苏）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某民营企业新建一个四边形的厂区，按对角线将整个厂区分为四个功能区（如图所示）。已知<b>生产、仓储和营销</b>三个功能区的面积分别为 <b>26 亩、18 亩和 13 亩</b>，若保留休闲区的 <b>12 亩天然小湖泊</b>，则休闲区可利用的<b>陆地</b>面积是多少亩？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 36 亩</li>
            <li><b>B.</b> 26 亩</li>
            <li><b>C.</b> 24 亩</li>
            <li><b>D.</b> 23 亩</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">对角积</span><div className="st-v">仓储（18）与生产（26）对角，营销（13）与休闲对角 → 18 × 26 = 休闲 × 13 → 休闲区总面积 = <b>36</b> 亩。</div></div>
              <div className="ex-step"><span className="st-k">减湖面</span><div className="st-v">可利用陆地 = 36 − 12 = <b>24</b> 亩（勿直接选 36）。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 380 296" role="img" aria-label="四边形厂区四块面积：仓储18、营销13、生产26、休闲36">
                    <text x={8} y={20} fontSize={12.5} fill="#4f7cff" fontWeight="700">对角之积相等：18 × 26 = 36 × 13</text>
                    <polygon points="40,140 180,56 340,112 190,216" fill="#f9fbff" stroke="#3f4a5f" strokeWidth={1.8} />
                    <path d="M40 140 L340 112" fill="none" stroke="#4f7cff" strokeWidth={1.6} />
                    <path d="M180 56 L190 216" fill="none" stroke="#4f7cff" strokeWidth={1.6} />
                    <circle cx={184} cy={126} r={3} fill="#1a1a2e" />
                    <text x={168} y={122} fontSize={11} fontWeight="700" fill="#1a1a2e">O</text>
                    <text x={26} y={146} fontSize={12} fontWeight="700" fill="#1a1a2e">A</text>
                    <text x={176} y={50} fontSize={12} fontWeight="700" fill="#1a1a2e">B</text>
                    <text x={346} y={114} fontSize={12} fontWeight="700" fill="#1a1a2e">C</text>
                    <text x={192} y={232} fontSize={12} fontWeight="700" fill="#1a1a2e">D</text>
                    <text x={104} y={104} fontSize={12.5} fontWeight="700" fill="#1a7a45">仓储 18</text>
                    <text x={104} y={172} fontSize={12.5} fontWeight="700" fill="#7a4fa0">营销 13</text>
                    <text x={203} y={168} fontSize={12} fontWeight="700" fill="#2b4b9b">生产 26</text>
                    <text x={212} y={118} fontSize={12.5} fontWeight="700" fill="#c0392b">休闲 36</text>
                    <ellipse cx={290} cy={99} rx={14} ry={7.5} fill="#dff1fb" stroke="#5aa9d6" strokeWidth={1.2} strokeDasharray="3 2" />
                    <path d="M302 152 L292 107" fill="none" stroke="#5aa9d6" strokeWidth={1} />
                    <text x={296} y={166} fontSize={11.5} fill="#2a7ea8">小湖 12</text>
                    <text x={8} y={256} fontSize={12.5} fill="#4a5568">18 × 26 = 468 → 休闲 = 468 ÷ 13 = 36（亩）</text>
                    <text x={8} y={278} fontSize={12.5} fontWeight="700" fill="#c0392b">陆地 = 36 − 12 = 24 亩</text>
                  </svg>
                  <figcaption>对角之积相等求得休闲区总面积 36 亩，扣除 12 亩小湖得 24 亩陆地。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">可利用陆地面积为 24 亩。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>12. 坐标构造（两点间距离）</BlockTitle>
        <Callout variant="formula">
          <span className="formula">AB = √[ (x₁ − x₂)² + (y₁ − y₂)² ]</span>
        </Callout>
        <Callout variant="tip">遇到方位角或无从下手的平面几何，直接以关键点为原点建系，用坐标与距离公式求解。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题23 · 坐标构造（方位角 · 2024 广东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>甲、乙、丙三艘船在海上航行。某一时刻，甲观测到乙位于它的北偏西 30° 方向，甲、乙相距 6 千米；甲观测到丙位于它的正西方向，甲、丙相距 6 千米。则乙与丙之间的距离为（　　）千米。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 3</li>
            <li><b>B.</b> 4</li>
            <li><b>C.</b> 5</li>
            <li><b>D.</b> 6</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">建系</span><div className="st-v">以甲为原点、正东为 x 轴、正北为 y 轴：丙为 <b>(−6, 0)</b>；乙在北偏西 30° 距 6 → <b>(−3, 3√3)</b>。</div></div>
              <div className="ex-step"><span className="st-k">距离</span><div className="st-v">乙丙 = √[(−6 + 3)² + (0 − 3√3)²] = √(9 + 27) = <b>6</b> 千米（或直接看：甲乙=甲丙=6、夹角 60° → 等边三角形）。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 300" role="img" aria-label="三船方位图：甲为原点，乙在北偏西30度距6千米，丙在正西距6千米">
                    <path d="M250 250 L250 150" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="5 4" fill="none" />
                    <path d="M250 150 l-5 9 h10 z" fill="#6b7280" />
                    <text x={257} y={154} fontSize={12.5} fill="#6b7280">正北</text>
                    <path d="M250 200 A50 50 0 0 0 225 207" stroke="#f59e0b" strokeWidth={1.8} fill="none" />
                    <text x={231} y={188} fontSize={12.5} fontWeight="700" fill="#b8730d">30°</text>
                    <path d="M250 250 L118 250" stroke="#6b7280" strokeWidth={1.8} strokeDasharray="6 4" fill="none" />
                    <path d="M250 250 L184 136" stroke="#4f7cff" strokeWidth={2} fill="none" />
                    <path d="M184 136 L118 250" stroke="#b91c1c" strokeWidth={2.2} fill="none" />
                    <circle cx={250} cy={250} r={6} fill="#4f7cff" />
                    <circle cx={184} cy={136} r={6} fill="#2ecc71" />
                    <circle cx={118} cy={250} r={6} fill="#ff6b6b" />
                    <text x={258} y={272} fontSize={13.5} fontWeight="700" fill="#2b4b9b">甲</text>
                    <text x={172} y={126} fontSize={13.5} fontWeight="700" fill="#1a7a45">乙</text>
                    <text x={94} y={272} fontSize={13.5} fontWeight="700" fill="#b91c1c">丙</text>
                    <text x={150} y={242} fontSize={12.5} fill="#6b7280">6 千米</text>
                    <text x={196} y={228} fontSize={12.5} fill="#2b4b9b">6 千米</text>
                    <text x={100} y={196} fontSize={12.5} fontWeight="700" fill="#b91c1c">? 千米</text>
                  </svg>
                  <figcaption>两边等长（6 千米）且夹角 90° − 30° = 60°，构成等边三角形。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">乙丙相距 6 千米。<span className="ans-pill">选 D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>13. 立体几何：切割、涂色、拼合</BlockTitle>
        <figure className="fig">
          <svg viewBox="0 0 460 290" role="img" aria-label="正方体涂色分块">
            <polygon points="115,55 265,55 210,110 60,110" fill="#e6ecff" stroke="#3f4a5f" strokeWidth={1.6} />
            <polygon points="265,55 265,205 210,260 210,110" fill="#dbe4ff" stroke="#3f4a5f" strokeWidth={1.6} />
            <polygon points="60,110 210,110 210,260 60,260" fill="#ffffff" stroke="#3f4a5f" strokeWidth={1.6} />
            <path d="M110 110 L110 260 M160 110 L160 260 M60 160 L210 160 M60 210 L210 210" stroke="#9fb2d8" strokeWidth={1} />
            <rect x={60} y={110} width={50} height={50} fill="#ffd6d6" />
            <rect x={110} y={110} width={50} height={50} fill="#ffe8c2" />
            <rect x={110} y={160} width={50} height={50} fill="#c9dbff" />
            <path d="M60 110 L60 260 M60 110 L110 110" fill="none" stroke="#3f4a5f" strokeWidth={1.6} />
            <circle cx={60} cy={110} r={4} fill="#ff4757" />
            <text x={248} y={118} fontSize={14} fill="#ff4757" fontWeight="700">① 三面 ← 8 个顶点</text>
            <text x={248} y={152} fontSize={14} fill="#e08b1a" fontWeight="700">② 两面 ← 每条棱上</text>
            <text x={248} y={186} fontSize={14} fill="#4f7cff" fontWeight="700">③ 一面 ← 每个面中间</text>
            <text x={248} y={220} fontSize={14} fill="#6b7280" fontWeight="700">④ 零面 ← 藏在内部</text>
            <text x={248} y={252} fontSize={13} fill="#6b7280">棱长 n，切成 n³ 块</text>
          </svg>
          <figcaption>三面涂色 = 8；两面涂色 = (n−2)×12；一面涂色 = (n−2)²×6；零面 = (n−2)³。</figcaption>
        </figure>
        <DataTable>
          <thead>
            <tr><th>考法</th><th>结论</th></tr>
          </thead>
          <tbody>
            <tr><td>正方体切成两块</td><td data-label="结论">表面积<b>增加 2 个切面</b></td></tr>
            <tr><td>棱长 n 正方体表面涂色切 n³ 块</td><td data-label="结论">三面 = <b>8</b>；两面 = <b>(n−2)×12</b>；一面 = <b>(n−2)²×6</b>；零面 = <b>(n−2)³</b></td></tr>
            <tr><td>同底同高锥体与柱体</td><td data-label="结论">圆锥体积 = 圆柱体积的 <b>⅓</b></td></tr>
            <tr><td>容器注水 / 水深变化</td><td data-label="结论">抓住<b>水的体积不变</b>，用“底面积 × 高”列式</td></tr>
          </tbody>
        </DataTable>
      </Block>
      <Example>
        <ExampleHeader>📝 例题24 · 正方体涂色</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>棱长为 5 的正方体表面全部涂上红漆，再切成 125 个棱长 1 的小正方体。其中恰好两面涂色的有多少个？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 36</li>
            <li><b>B.</b> 48</li>
            <li><b>C.</b> 54</li>
            <li><b>D.</b> 60</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">公式</span><div className="st-v">两面涂色在 12 条棱上（不含顶点）：(n − 2) × 12 = (5 − 2) × 12 = <b>36</b>。</div></div>
              <div className="ex-step"><span className="st-k">核对</span><div className="st-v">三面 8 + 两面 36 + 一面 54 + 零面 27 = 125 ✓。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">恰好两面涂色的有 36 个。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>14. 同比例放缩（核心考点）</BlockTitle>
        <Callout variant="formula">
          <span className="formula">长度 × N → 面积 × N² → 体积 × N³（角度不变）</span>
        </Callout>
        <Callout variant="key">
          <b>区分“变为几倍”与“增长几倍”：</b><br />
          · 对应角度<b>永远不变</b>；周长变为 N 倍（增长 N − 1 倍）；面积变为 N² 倍（增长 N² − 1 倍）；体积变为 N³ 倍（增长 N³ − 1 倍）。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题25 · 同比例放缩</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个正方体的棱长扩大为原来的 2 倍，则表面积扩大为原来的几倍？体积扩大为原来的几倍？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 2 倍、4 倍</li>
            <li><b>B.</b> 4 倍、8 倍</li>
            <li><b>C.</b> 4 倍、6 倍</li>
            <li><b>D.</b> 8 倍、12 倍</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">缩放</span><div className="st-v">长度 × 2 → 表面积 × 2² = <b>4 倍</b> → 体积 × 2³ = <b>8 倍</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">分别为 4 倍、8 倍。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题26 · 同比例放缩（圆锥倒置 · 2025 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个空的倒置的圆锥形容器，倒入 1 瓶固定容量的水后，水的高度恰好为容器高度的一半。若要使容器盛满水，则需要再倒入水的瓶数为（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 5 瓶</li>
            <li><b>B.</b> 7 瓶</li>
            <li><b>C.</b> 8 瓶</li>
            <li><b>D.</b> 10 瓶</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">体积比</span><div className="st-v">水锥与容器相似，高之比 = 1 ∶ 2 → 体积比 = (1/2)³ = <b>1/8</b>。</div></div>
              <div className="ex-step"><span className="st-k">求余</span><div className="st-v">1 瓶水占 ⅛ → 装满共需 8 瓶 → 还需再倒 8 − 1 = <b>7</b> 瓶。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 312" role="img" aria-label="倒置圆锥容器中水高为容器高一半">
                    <text x={14} y={22} fontSize={13.5} fill="#4f7cff" fontWeight="700">水高 = 容器高的一半 → 相似比 1 : 2 → 体积比 1 : 8</text>
                    <polygon points="230,245 140,60 320,60" fill="#f2f6ff" stroke="#3f4a5f" strokeWidth={1.8} />
                    <polygon points="230,245 185,152.5 275,152.5" fill="#cfe0ff" stroke="#4f7cff" strokeWidth={1.6} />
                    <line x1={185} y1={152.5} x2={275} y2={152.5} stroke="#4f7cff" strokeWidth={2} />
                    <line x1={350} y1={60} x2={350} y2={245} stroke="#6b7280" strokeWidth={1.2} />
                    <line x1={344} y1={60} x2={356} y2={60} stroke="#6b7280" strokeWidth={1.2} />
                    <line x1={344} y1={245} x2={356} y2={245} stroke="#6b7280" strokeWidth={1.2} />
                    <text x={358} y={158} fontSize={13} fill="#6b7280">h</text>
                    <line x1={300} y1={152.5} x2={300} y2={245} stroke="#ff6b6b" strokeWidth={1.2} />
                    <line x1={294} y1={152.5} x2={306} y2={152.5} stroke="#ff6b6b" strokeWidth={1.2} />
                    <line x1={294} y1={245} x2={306} y2={245} stroke="#ff6b6b" strokeWidth={1.2} />
                    <text x={306} y={204} fontSize={13} fill="#ff6b6b" fontWeight="700">h/2</text>
                    <text x={196} y={214} fontSize={13} fill="#4f7cff" fontWeight="700">1 瓶水</text>
                    <text x={14} y={278} fontSize={13} fill="#6b7280">V水 : V容器 = (1/2)³ = 1/8 → 共装 8 瓶，还需 7 瓶</text>
                  </svg>
                  <figcaption>体积比等于高之比的立方：h 减半，体积只占 ⅛。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">还需要再倒入 7 瓶水。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
