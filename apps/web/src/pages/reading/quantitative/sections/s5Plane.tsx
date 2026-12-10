import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 五、几何问题（第一阶：基础公式、立体与圆）
 *
 * @returns 第一阶正文。
 */
export default function S5Plane(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 常用周长公式</BlockTitle>
        <DataTable>
          <thead>
            <tr><th>图形</th><th>周长 / 角度公式</th></tr>
          </thead>
          <tbody>
            <tr><td>正方形</td><td data-label="周长 / 公式">4a</td></tr>
            <tr><td>长方形</td><td data-label="周长 / 公式">2(a + b)</td></tr>
            <tr><td>圆形</td><td data-label="周长 / 公式">2πr</td></tr>
            <tr><td>扇形弧长</td><td data-label="周长 / 公式">nπr / 180（n 为圆心角）</td></tr>
            <tr><td>扇形周长</td><td data-label="周长 / 公式">弧长 + 2r</td></tr>
            <tr><td>任意 n 边形内角和</td><td data-label="周长 / 公式">(n − 2) × 180°</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="tip">弧长题关键：<b>两条切线的夹角 α 与所夹弧的圆心角互补</b>（四边形内角和 360°，切点处各 90°）→ 圆心角 = <b>180° − α</b>。看到“切线”先标 90°。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题1 · 常用周长公式</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个长方形操场的周长是 200 米，长比宽多 20 米。操场的宽是多少米？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 35</li><li><b>B.</b> 40</li><li><b>C.</b> 45</li><li><b>D.</b> 50</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">列式</span><div className="st-v">长 + 宽 = 200 ÷ 2 = 100，又 长 = 宽 + 20。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">(宽 + 20) + 宽 = 100 → 2 宽 = 80 → 宽 = <b>40</b> 米。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">操场的宽为 40 米。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题2 · 弧长 + 切线（2025 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>高速公路某路段转向处靠近居民楼，为减少噪声需设置隔音板。安装隔音板范围为公路转向处的一段圆曲线（即从点 A 至点 B 的圆弧），测控人员在过点 A、B 的两条切线的交点 C 处，测得从 A 到 B 的转角 α 为 60°，若此圆曲线的半径 OA = 1 km，则这段隔音板的安装长度为（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> π/4 km</li><li><b>B.</b> π/2 km</li><li><b>C.</b> 2π/3 km</li><li><b>D.</b> 3π/4 km</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定角</span><div className="st-v">切线 ⊥ 半径 → ∠OAC = ∠OBC = 90°；四边形内角和 360° → 圆心角 ∠AOB = 180° − 60° = <b>120°</b>。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">弧长 = (120° ÷ 360°) × 2πr = ⅓ × 2π × 1 = <b>2π/3</b>（km）。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 250" role="img" aria-label="圆曲线与两条切线，切线夹角60度对应圆心角120度">
                    <text x={14} y={22} fontSize={13.5} fill="#4f7cff" fontWeight="700">切线夹角 60° → 圆心角 = 180° − 60° = 120°</text>
                    <circle cx={160} cy={140} r={72} fill="#fbfcff" stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="5 4" />
                    <path d="M196 77.6 A72 72 0 0 1 196 202.4" fill="none" stroke="#4f7cff" strokeWidth={3.6} />
                    <path d="M304 140 L196 77.6 M304 140 L196 202.4" stroke="#3f4a5f" strokeWidth={2} />
                    <path d="M160 140 L196 77.6 M160 140 L196 202.4" stroke="#9fb2d8" strokeWidth={1.4} strokeDasharray="5 4" />
                    <circle cx={160} cy={140} r={3.4} fill="#1a1a2e" />
                    <circle cx={196} cy={77.6} r={4} fill="#4f7cff" />
                    <circle cx={196} cy={202.4} r={4} fill="#4f7cff" />
                    <circle cx={304} cy={140} r={4} fill="#ff6b6b" />
                    <text x={144} y={158} fontSize={14} fontWeight="700" fill="#1a1a2e">O</text>
                    <text x={312} y={146} fontSize={14} fontWeight="700" fill="#ff6b6b">C</text>
                    <text x={184} y={68} fontSize={13.5} fontWeight="700" fill="#4f7cff">A</text>
                    <text x={184} y={222} fontSize={13.5} fontWeight="700" fill="#4f7cff">B</text>
                    <text x={274} y={132} fontSize={13} fontWeight="700" fill="#ff6b6b">60°</text>
                    <text x={172} y={136} fontSize={12.5} fontWeight="700" fill="#1a1a2e">120°</text>
                    <text x={126} y={106} fontSize={12.5} fill="#6b7280">r = 1 km</text>
                    <text x={236} y={128} fontSize={12.5} fill="#4f7cff" fontWeight="700">弧 AB</text>
                    <text x={14} y={242} fontSize={13} fill="#6b7280">弧长 = 120°/360° × 2πr = ⅓ × 2π × 1 = 2π/3 km</text>
                  </svg>
                  <figcaption>切线 ⊥ 半径 → ∠OAC = ∠OBC = 90°，圆心角 ∠AOB = 180° − 60° = 120°。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">隔音板安装长度为 2π/3 km。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 常用面积公式</BlockTitle>
        <DataTable>
          <thead>
            <tr><th>图形</th><th>面积</th></tr>
          </thead>
          <tbody>
            <tr><td>正方形</td><td data-label="面积">a²</td></tr>
            <tr><td>长方形</td><td data-label="面积">ab</td></tr>
            <tr><td>三角形</td><td data-label="面积">½ah</td></tr>
            <tr><td>平行四边形</td><td data-label="面积">ah</td></tr>
            <tr><td>梯形</td><td data-label="面积">½(a + b)h</td></tr>
            <tr><td>圆形</td><td data-label="面积">πr²</td></tr>
            <tr><td>扇形</td><td data-label="面积">nπr² / 360</td></tr>
            <tr><td>菱形</td><td data-label="面积">对角线乘积 ÷ 2</td></tr>
            <tr><td><b>圆环 / 月牙</b></td><td data-label="面积"><b>π(R² − r²)</b></td></tr>
            <tr><td><b>等边三角形</b></td><td data-label="面积"><b>(√3/4)a²</b></td></tr>
            <tr><td>正六边形</td><td data-label="面积">6 × (√3/4)a² = <b>(3√3/2)a²</b></td></tr>
          </tbody>
        </DataTable>
        <Callout variant="tip">圆环类（月牙形、环形跑道）一律用<b>大圆减小圆</b>：面积 = <b>π(R² − r²)</b>，一次提 π 算平方差不易漏 π。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题3 · 常用面积公式（扇形）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个扇形的半径为 6，圆心角为 120°，它的面积是多少？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 6π</li><li><b>B.</b> 12π</li><li><b>C.</b> 18π</li><li><b>D.</b> 24π</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">扇形面积 = (120° ÷ 360°) × π × 6² = ⅓ × 36π = <b>12π</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">扇形面积为 12π。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题4 · 圆环 / 月牙形面积（2025 上海）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>公园打算修建一个横截面为月牙形（如图所示）的柱体水池养观赏鱼，其中大圆的半径为 4 米，小圆内部为休息区、其半径为 2 米，水池深 2 米。等到水池修建好，需要注入大约（　　）立方米的水。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 57</li><li><b>B.</b> 64</li><li><b>C.</b> 76</li><li><b>D.</b> 88</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">底面</span><div className="st-v">月牙形面积 = π(R² − r²) = π(4² − 2²) = <b>12π</b> 平方米。</div></div>
              <div className="ex-step"><span className="st-k">体积</span><div className="st-v">体积 = 底面积 × 高 = 12π × 2 = 24π ≈ 24 × 3.14 = 75.36 ≈ <b>76</b> 立方米。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 252" role="img" aria-label="月牙形水池由大圆减小圆构成">
                    <text x={14} y={22} fontSize={13.5} fill="#4f7cff" fontWeight="700">月牙形 = 大圆 − 小圆（小圆是休息区）</text>
                    <circle cx={170} cy={128} r={80} fill="#cfe0ff" stroke="#4f7cff" strokeWidth={2} />
                    <circle cx={210} cy={128} r={40} fill="#fbfcff" stroke="#2ecc71" strokeWidth={2} />
                    <path d="M170 128 L170 48 M210 128 L250 128" stroke="#3f4a5f" strokeWidth={1.4} />
                    <text x={118} y={96} fontSize={13.5} fontWeight="700" fill="#2b4b9b">R = 4</text>
                    <text x={214} y={120} fontSize={13} fontWeight="700" fill="#1a7a45">r = 2</text>
                    <text x={60} y={146} fontSize={13} fill="#2b4b9b" fontWeight="700">水池（月牙）</text>
                    <text x={258} y={170} fontSize={12.5} fill="#6b7280">休息区</text>
                    <text x={300} y={88} fontSize={13} fill="#6b7280">深 = 2 米</text>
                    <text x={14} y={238} fontSize={13} fill="#6b7280">面积 = π(R² − r²) = 12π → 体积 = 12π × 2 = 24π ≈ 75.4</text>
                  </svg>
                  <figcaption>月牙形面积 = π(R² − r²) = 12π，乘以水深 2 米即得体积 24π ≈ 76。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">约需注入 76 立方米的水。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 表面积 &amp; 体积公式</BlockTitle>
        <DataTable>
          <thead>
            <tr><th>图形</th><th>表面积</th><th>体积</th></tr>
          </thead>
          <tbody>
            <tr><td>正方体</td><td data-label="表面积">6a²</td><td data-label="体积">a³</td></tr>
            <tr><td>长方体</td><td data-label="表面积">2ab + 2bc + 2ac</td><td data-label="体积">abc</td></tr>
            <tr><td>柱体</td><td data-label="表面积">—</td><td data-label="体积">Sh（底面积 × 高）</td></tr>
            <tr><td>锥体</td><td data-label="表面积">—</td><td data-label="体积">⅓Sh</td></tr>
            <tr><td>球体</td><td data-label="表面积">4πr²</td><td data-label="体积">(4/3)πr³</td></tr>
            <tr><td>圆柱</td><td data-label="表面积">2πr² + 2πrh（侧面积 2πrh）</td><td data-label="体积">πr²h</td></tr>
            <tr><td>圆锥</td><td data-label="表面积">—</td><td data-label="体积">⅓πr²h（等底等高圆柱的 ⅓）</td></tr>
            <tr><td>圆台</td><td data-label="表面积">π(r₁ + r₂)L + πr₁² + πr₂²</td><td data-label="体积">⅓πh(r₁² + r₁r₂ + r₂²)</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="tip"><b>圆台侧面积：</b>π(上半径 + 下半径) × 母线 L（L 是斜边长，不是高 h）。</Callout>
        <Callout variant="key">
          <b>补充考点 · 体对角线（长方体内部最长距离）：</b><br />
          · 长方体三边 a、b、c → <b>L = √(a² + b² + c²)</b>；底面正方形边长 a、高 h → <b>L = √(2a² + h²)</b>；正方体棱长 a → <b>L = √3·a</b>（注意 √2·a 只是底面对角线）。<br />
          · <b>场景：</b>“细杆 / 吸管插进无盖盒里最长多长”“盒内两点最远距离”→ 从底角斜穿到顶面开口的对角顶点。<br />
          · <b>反求边长：</b>a = √((L² − h²) ÷ 2)，考题数字多凑成整数平方差（如 27² − 23² = 729 − 529 = 200）。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题5 · 表面积 &amp; 体积公式</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个正方体的表面积是 96 平方厘米，它的体积是多少立方厘米？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 48</li>
            <li><b>B.</b> 56</li>
            <li><b>C.</b> 64</li>
            <li><b>D.</b> 96</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">6a² = 96 → a² = 16 → 棱长 a = 4 → 体积 = 4³ = <b>64</b> 立方厘米。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">体积为 64 立方厘米。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题6 · 圆柱外表面（2025 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某三层高的露天平台每层可视作圆柱体（如图所示）。已知每层高 5 米，下层直径 100 米，中层直径 80 米，上层直径 68 米，现要对平台的外表面进行清洁维护，共需要维护多少平方米？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 3740π</li>
            <li><b>B.</b> 5256π</li>
            <li><b>C.</b> 6240π</li>
            <li><b>D.</b> 6496π</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">侧面</span><div className="st-v">三层半径 50、40、34，侧面积和 = 2π(50 + 40 + 34) × 5 = <b>1240π</b>。</div></div>
              <div className="ex-step"><span className="st-k">顶与环</span><div className="st-v">最上层顶面 + 露出两圈环面 = 最底层大圆面积 π × 50² = <b>2500π</b>（也可分算：顶面 1156π + 环面 900π + 444π = 2500π）。</div></div>
              <div className="ex-step"><span className="st-k">求和</span><div className="st-v">总表面积 = 1240π + 2500π = <b>3740π</b> 平方米。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 302" role="img" aria-label="三层圆柱平台，自上而下直径68、80、100米，每层高5米">
                    <text x={14} y={22} fontSize={13.5} fill="#4f7cff" fontWeight="700">三层露天平台（每层高 5 米）</text>
                    <rect x={159} y={50} width={82} height={50} fill="#fef5e7" stroke="#3f4a5f" strokeWidth={1.6} />
                    <ellipse cx={200} cy={50} rx={41} ry={10} fill="#fdeccd" stroke="#3f4a5f" strokeWidth={1.6} />
                    <rect x={152} y={100} width={96} height={50} fill="#eafaf1" stroke="#3f4a5f" strokeWidth={1.6} />
                    <ellipse cx={200} cy={100} rx={48} ry={11} fill="#d9f2e3" stroke="#3f4a5f" strokeWidth={1.6} />
                    <rect x={140} y={150} width={120} height={50} fill="#e8efff" stroke="#3f4a5f" strokeWidth={1.6} />
                    <ellipse cx={200} cy={150} rx={60} ry={12} fill="#dbe4ff" stroke="#3f4a5f" strokeWidth={1.6} />
                    <path d="M159 50 L140 150 M241 50 L260 150" stroke="#c0392b" strokeWidth={1} strokeDasharray="4 3" />
                    <text x={250} y={46} fontSize={13} fill="#6b7280">上层 φ68</text>
                    <text x={256} y={96} fontSize={13} fill="#6b7280">中层 φ80</text>
                    <text x={268} y={146} fontSize={13} fill="#6b7280">下层 φ100</text>
                    <text x={60} y={122} fontSize={13} fill="#b8730d" fontWeight="700">露出的环面</text>
                    <text x={60} y={140} fontSize={12} fill="#b8730d">（要维护）</text>
                    <text x={268} y={200} fontSize={12.5} fill="#6b7280">每层高 5 米</text>
                    <text x={14} y={240} fontSize={13} fill="#6b7280">3 层侧面 = 2π(50+40+34)×5 = 1240π</text>
                    <text x={14} y={260} fontSize={13} fill="#6b7280">顶面 + 两圈环面 = 从正上方俯视的大圆 = π·50² = 2500π</text>
                    <text x={14} y={280} fontSize={13} fill="#6b7280">合计 = 1240π + 2500π = 3740π</text>
                  </svg>
                  <figcaption>叠放圆柱的外表面 = 各层侧面 + 俯视投影面积（顶面加露出的环面恰好拼成底层大圆）。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">共需维护 3740π 平方米。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题7 · 长方体三个面（2025 国考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个长方体零件最大面的面积是最小面的 3 倍，次大面的面积是最大、最小面面积平均值的 9/16。问该零件<b>最小面的长是其宽的多少倍</b>？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 7/3</li>
            <li><b>B.</b> 7/6</li>
            <li><b>C.</b> 8/3</li>
            <li><b>D.</b> 4/3</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">标边</span><div className="st-v">设三棱 a ≥ b ≥ c，则最大面 ab、次大面 ac、最小面 bc。</div></div>
              <div className="ex-step"><span className="st-k">联立</span><div className="st-v">① ab = 3bc → <b>a = 3c</b>；② ac = (9/16) × (3bc + bc)/2 = 9bc/8 → <b>a = 9b/8</b>。</div></div>
              <div className="ex-step"><span className="st-k">求解</span><div className="st-v">3c = 9b/8 → b/c = <b>8/3</b>（最小面为 bc，长为 b、宽为 c）。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 290" role="img" aria-label="长方体的三个面：最大面ab、次大面ac、最小面bc">
                    <text x={14} y={24} fontSize={13.5} fill="#4f7cff" fontWeight="700">长方体三组面：ab（最大）、ac（次大）、bc（最小）</text>
                    <polygon points="90,160 230,160 230,260 90,260" fill="#e8efff" stroke="#3f4a5f" strokeWidth={1.8} />
                    <polygon points="90,160 230,160 270,120 130,120" fill="#dbe4ff" stroke="#3f4a5f" strokeWidth={1.8} />
                    <polygon points="230,160 270,120 270,220 230,260" fill="#f2f6ff" stroke="#3f4a5f" strokeWidth={1.8} />
                    <text x={146} y={215} fontSize={14} fontWeight="700" fill="#2b4b9b">ab 最大面</text>
                    <text x={146} y={147} fontSize={12.5} fontWeight="700" fill="#1a7a45">ac 次大面</text>
                    <path d="M286 190 L262 190" stroke="#b8730d" strokeWidth={1.4} />
                    <text x={292} y={195} fontSize={12.5} fontWeight="700" fill="#b8730d">bc 最小面</text>
                    <text x={155} y={278} fontSize={13.5} fontWeight="700" fill="#1a1a2e">a</text>
                    <text x={74} y={216} fontSize={13.5} fontWeight="700" fill="#1a1a2e">b</text>
                    <text x={256} y={132} fontSize={13.5} fontWeight="700" fill="#1a1a2e">c</text>
                    <text x={292} y={240} fontSize={12.5} fill="#6b7280">三边 a ≥ b ≥ c</text>
                  </svg>
                  <figcaption>先画草图定下 a ≥ b ≥ c，分别对应最大面 ab、次大面 ac、最小面 bc。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">最小面长是宽的 8/3 倍。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题8 · 体对角线（无盖盒插吸管 · 2020 国考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个无盖长方体饮料盒如图所示，其底面为正方形，高为 23 厘米。若插入一根足够细的不可弯折的吸管与底部接触，已知插入饮料盒内的吸管长度最大为 27 厘米，问饮料盒底面边长为多少厘米？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 5√2</li>
            <li><b>B.</b> 8</li>
            <li><b>C.</b> 10</li>
            <li><b>D.</b> 10√2</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">转化</span><div className="st-v">盒内最大长度 = 体对角线 = √(a² + a² + 23²) = 27。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">2a² = 27² − 23² = (27+23)(27−23) = 50 × 4 = 200 → a² = 100 → <b>a = 10</b> 厘米。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 300" role="img" aria-label="无盖长方体饮料盒：底面正方形边长 a、高 23 厘米，吸管沿体对角线从底角伸到开口对角顶点">
                    <text x={14} y={22} fontSize={13.5} fill="#4f7cff" fontWeight="700">无盖饮料盒：吸管 ＝ 体对角线（底面 a×a，高 23）</text>
                    <polygon points="110,110 250,110 290,70 150,70" fill="#f7faff" stroke="#3f4a5f" strokeWidth={1.6} />
                    <polygon points="110,110 250,110 250,230 110,230" fill="#e8efff" stroke="#3f4a5f" strokeWidth={1.6} />
                    <polygon points="250,110 290,70 290,190 250,230" fill="#f2f6ff" stroke="#3f4a5f" strokeWidth={1.6} />
                    <path d="M110 230 L150 190 M150 190 L290 190 M150 190 L150 70" fill="none" stroke="#9aa4b5" strokeWidth={1.3} strokeDasharray="5 4" />
                    <path d="M110 230 L322 38" fill="none" stroke="#c0392b" strokeWidth={4.5} strokeLinecap="round" />
                    <circle cx={110} cy={230} r={3.4} fill="#c0392b" />
                    <text x={330} y={46} fontSize={12.5} fontWeight="700" fill="#c0392b">吸管 27</text>
                    <text x={332} y={64} fontSize={11.5} fill="#8b3a2e">（盒内最长）</text>
                    <path d="M306 72 L306 188" fill="none" stroke="#b8730d" strokeWidth={1.4} />
                    <path d="M302 78 L306 70 L310 78 M302 182 L306 190 L310 182" fill="none" stroke="#b8730d" strokeWidth={1.4} />
                    <text x={314} y={126} fontSize={12.5} fontWeight="700" fill="#b8730d">高 23</text>
                    <path d="M110 242 L250 242" fill="none" stroke="#1a7a45" strokeWidth={1.4} />
                    <path d="M116 238 L108 242 L116 246 M244 238 L252 242 L244 246" fill="none" stroke="#1a7a45" strokeWidth={1.4} />
                    <text x={168} y={260} fontSize={12.5} fontWeight="700" fill="#1a7a45">a（正方形）</text>
                    <text x={112} y={66} fontSize={11.5} fill="#6b7280">开口（无盖）</text>
                    <text x={14} y={284} fontSize={13} fill="#4a5568">√(a² + a² + 23²) = 27 → 2a² = 729 − 529 = 200 → a = 10</text>
                  </svg>
                  <figcaption>吸管抵住底角并从开口斜对角穿出，盒内那段即体对角线 L = √(2a² + h²)。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">底面边长为 10 厘米。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 圆的常用结论 &amp; 多边形内角和</BlockTitle>
        <Callout variant="key">
          <b>① 切线 ⊥ 过切点的半径：</b>看到“切线”先标 90°；两切线夹角 α → 圆心角 = <b>180° − α</b>。<br />
          <b>② 直径所对圆周角 = 90°：</b>看到“直径 / 半圆”即找直角。<br />
          <b>③ 不在同一直线上的三点确定一个圆。</b><br />
          <b>④ 两圆相切：</b>外切圆心距 = <b>r₁ + r₂</b>；内切 = <b>|r₁ − r₂|</b>；若两外切圆贴同一条边，圆心水平差 = <b>2√(r₁r₂)</b>。<br />
          <b>⑤ 多边形内角和 = (n − 2) × 180°</b>；正 n 边形每个内角 = (n − 2) × 180° ÷ n。<br />
          <b>⑥ 垂径定理（弦长公式，“航海 / 雷达探测”必用）：</b><b>弦长 = 2√(r² − d²)</b>（d 为圆心到航线的垂直距离）；航向“东偏南 30°”= 从正东向南转 30°。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题9 · 圆的切线（切线 ⊥ 半径）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>PA、PB 分别与圆 O 相切于 A、B 两点，∠APB = 60°，圆 O 的半径为 3。则切线长 PA 是多少？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 3</li>
            <li><b>B.</b> 3√3</li>
            <li><b>C.</b> 6</li>
            <li><b>D.</b> 6√3</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">构图</span><div className="st-v">PA ⊥ OA → ∠OAP = 90°；由对称性 OP 平分 ∠APB → ∠APO = 30°。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">Rt△OAP 中 30° 对边 OA = 3 → 60° 对边 PA = <b>3√3</b>（或 tan30° = 3/PA）。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 252" role="img" aria-label="过圆外一点作两条切线，切线垂直于半径">
                    <text x={14} y={22} fontSize={13.5} fill="#4f7cff" fontWeight="700">切线 ⊥ 过切点的半径 → 造出直角三角形</text>
                    <circle cx={160} cy={132} r={70} fill="#fbfcff" stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="5 4" />
                    <path d="M310 132 L205 71 M310 132 L205 193" stroke="#3f4a5f" strokeWidth={2} />
                    <path d="M160 132 L205 71 M160 132 L205 193 M160 132 L310 132" stroke="#4f7cff" strokeWidth={1.6} />
                    <path d="M198 78 L204 84 L210 78" fill="none" stroke="#ff6b6b" strokeWidth={1.6} />
                    <circle cx={160} cy={132} r={3.4} fill="#1a1a2e" />
                    <circle cx={205} cy={71} r={4} fill="#4f7cff" />
                    <circle cx={310} cy={132} r={4} fill="#ff6b6b" />
                    <text x={144} y={150} fontSize={14} fontWeight="700" fill="#1a1a2e">O</text>
                    <text x={318} y={138} fontSize={14} fontWeight="700" fill="#ff6b6b">P</text>
                    <text x={212} y={66} fontSize={13.5} fontWeight="700" fill="#4f7cff">A</text>
                    <text x={212} y={212} fontSize={13.5} fontWeight="700" fill="#4f7cff">B</text>
                    <text x={272} y={124} fontSize={12.5} fontWeight="700" fill="#ff6b6b">30°</text>
                    <text x={176} y={140} fontSize={12.5} fontWeight="700" fill="#1a1a2e">60°</text>
                    <text x={106} y={104} fontSize={12.5} fill="#6b7280">r = 3</text>
                    <text x={240} y={90} fontSize={12.5} fill="#6b7280">PA = ?</text>
                    <text x={14} y={240} fontSize={13} fill="#6b7280">Rt△OAP 中 tan30° = OA / PA → PA = 3√3</text>
                  </svg>
                  <figcaption>连接 OP 平分 ∠APB，结合 PA ⊥ OA 直接套 30°-60°-90° 三边比 1:√3:2。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">切线长 PA 为 3√3。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题10 · 两圆相切 + 三边相切（矩形围栏 · 2023 浙江）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某地打算在绿地上建两个圆形花坛，如图所示：大圆的直径为 6 米，小圆的直径为 2 米。修建期间暂时在外围设置围栏，已知围栏呈矩形，<b>大圆与围栏的三条边相切，小圆与围栏的两条边相切</b>，且<b>两圆相切</b>，那么矩形围栏的面积是多少平方米？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 12(2+√3)</li>
            <li><b>B.</b> 12(1+2√3)</li>
            <li><b>C.</b> 12√13</li>
            <li><b>D.</b> 6(3+√13)</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定高</span><div className="st-v">大圆 r₁ = 3、小圆 r₂ = 1；大圆与上下两边相切 → 矩形高 = 2r₁ = <b>6</b>。</div></div>
              <div className="ex-step"><span className="st-k">定宽</span><div className="st-v">两圆外切 → 连心线 = 3 + 1 = 4，竖直差 = 3 − 1 = 2 → 水平差 = √(4² − 2²) = <b>2√3</b> → 矩形宽 = 3 + 2√3 + 1 = <b>4 + 2√3</b>。</div></div>
              <div className="ex-step"><span className="st-k">面积</span><div className="st-v">面积 = 6 × (4 + 2√3) = <b>12(2 + √3)</b>。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 356 306" role="img" aria-label="矩形围栏内大圆直径6与上左下三边相切、小圆直径2与上右两边相切、两圆外切">
                    <text x={14} y={22} fontSize={13.5} fill="#4f7cff" fontWeight="700">大圆 r₁=3 贴上/下/左，小圆 r₂=1 贴上/右，两圆外切</text>
                    <rect x={66} y={54} width={209} height={168} fill="#f2f7ec" stroke="#1a7a45" strokeWidth={1.8} />
                    <circle cx={150} cy={138} r={84} fill="#e8efff" stroke="#3f4a5f" strokeWidth={1.6} opacity="0.95" />
                    <circle cx={247} cy={82} r={28} fill="#eafaf1" stroke="#1a7a45" strokeWidth={1.6} />
                    <path d="M150 138 L247 82" stroke="#c0392b" strokeWidth={2.2} />
                    <path d="M150 138 L247 138" stroke="#1a7a45" strokeWidth={1.3} strokeDasharray="5 4" />
                    <path d="M150 138 L150 54" stroke="#b8730d" strokeWidth={1.2} strokeDasharray="4 3" />
                    <path d="M247 82 L247 54" stroke="#1a7a45" strokeWidth={1.2} strokeDasharray="4 3" />
                    <path d="M234 138 L280 138" stroke="#9aa4b5" strokeWidth={1} strokeDasharray="3 3" />
                    <circle cx={150} cy={138} r={3.2} fill="#1a1a2e" />
                    <circle cx={247} cy={82} r={3.2} fill="#1a1a2e" />
                    <text x={132} y={132} fontSize={12.5} fontWeight="700" fill="#1a1a2e">O₁</text>
                    <text x={252} y={80} fontSize={12.5} fontWeight="700" fill="#1a1a2e">O₂</text>
                    <text x={128} y={98} fontSize={12.5} fontWeight="700" fill="#b8730d">3</text>
                    <text x={232} y={72} fontSize={12} fontWeight="700" fill="#1a7a45">1</text>
                    <text x={196} y={122} fontSize={12.5} fontWeight="700" fill="#c0392b">4</text>
                    <text x={182} y={154} fontSize={12} fontWeight="700" fill="#1a7a45">2√3</text>
                    <path d="M48 58 L48 218" fill="none" stroke="#8b3a2e" strokeWidth={1.3} />
                    <path d="M44 64 L48 54 L52 64 M44 212 L48 222 L52 212" fill="none" stroke="#8b3a2e" strokeWidth={1.3} />
                    <text x={20} y={144} fontSize={12.5} fontWeight="700" fill="#8b3a2e">6</text>
                    <text x={300} y={100} fontSize={12} fontWeight="700" fill="#c0392b">2</text>
                    <text x={296} y={120} fontSize={11} fill="#8b3a2e">3−1</text>
                    <path d="M294 84 L294 136" fill="none" stroke="#c0392b" strokeWidth={1.3} />
                    <path d="M290 90 L294 80 L298 90 M290 130 L294 140 L298 130" fill="none" stroke="#c0392b" strokeWidth={1.3} />
                    <text x={284} y={176} fontSize={11.5} fill="#6b7280">4 = 3 + 1</text>
                    <text x={284} y={192} fontSize={11.5} fill="#6b7280">（外切）</text>
                    <text x={10} y={246} fontSize={12.5} fill="#4a5568">高 = 2r₁ = 6　宽 = 3 + 2√3 + 1 = 4 + 2√3</text>
                    <text x={10} y={268} fontSize={12.5} fill="#4a5568">水平差 = √(4² − 2²) = 2√3</text>
                    <text x={10} y={292} fontSize={12.5} fontWeight="700" fill="#c0392b">面积 = 6 × (4 + 2√3) = 12(2 + √3)</text>
                  </svg>
                  <figcaption>连心线为斜边 r₁+r₂=4，竖直差 r₁−r₂=2，勾股得水平差 2√3。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">围栏面积为 12(2 + √3) 平方米。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题11 · 垂径定理 / 弦长（雷达探测时长 · 2025 浙江事业单位）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一艘科考船从钻井平台 A 的<b>正西方向 240 千米</b>处出发，以 <b>50 千米/小时</b> 的速度向<b>东偏南 30°</b> 方向匀速航行。已知科考船上配备的雷达可以探测 <b>200 千米</b> 范围内的海上建筑，那么科考船在航行过程中，可以探测到 A 的时长在以下哪个范围内？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 小于 4 小时</li>
            <li><b>B.</b> 4–5 小时</li>
            <li><b>C.</b> 5–6 小时</li>
            <li><b>D.</b> 大于 6 小时</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">垂距</span><div className="st-v">以 A 为圆心、r = 200 作圆；A 到航线垂距 d = 240 × sin30° = <b>120</b> &lt; 200（航线穿圆）。</div></div>
              <div className="ex-step"><span className="st-k">弦长</span><div className="st-v">半弦 = √(200² − 120²) = 160（3-4-5 的 40 倍）→ 总探测航程 = 2 × 160 = <b>320</b> 千米。</div></div>
              <div className="ex-step"><span className="st-k">时长</span><div className="st-v">320 ÷ 50 = <b>6.4 小时</b> &gt; 6 小时。</div></div>
              <div className="ex-step"><span className="st-k st-warn">避坑</span><div className="st-v">切勿用 240 − 200 = 40 当探测长度，斜航线最近点仅 120 千米，需用弦长公式 2√(r² − d²)。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 380 302" role="img" aria-label="科考船从 A 正西 240 千米处向东偏南 30 度航行，雷达半径 200 的圆截航线得弦长 320 千米">
                    <text x={8} y={20} fontSize={12.5} fill="#4f7cff" fontWeight="700">d = 240·sin30° = 120 &lt; 200 → 航线穿过探测圆</text>
                    <circle cx={250} cy={130} r={110} fill="#f2f7ff" stroke="#4f7cff" strokeWidth={1.3} strokeDasharray="6 4" />
                    <path d="M118 130 L250 130" fill="none" stroke="#9aa4b5" strokeWidth={1.2} strokeDasharray="5 4" />
                    <path d="M118 130 L322 247" fill="none" stroke="#3f4a5f" strokeWidth={1.8} />
                    <path d="M141 143 L293 231" fill="none" stroke="#c0392b" strokeWidth={5.5} strokeLinecap="round" />
                    <path d="M250 130 L217 187" fill="none" stroke="#b8730d" strokeWidth={1.6} strokeDasharray="4 3" />
                    <path d="M224 191 L228 184 L221 180" fill="none" stroke="#b8730d" strokeWidth={1.3} />
                    <path d="M158 130 A40 40 0 0 1 152.6 150" fill="none" stroke="#ff6b6b" strokeWidth={1.4} />
                    <circle cx={118} cy={130} r={3.4} fill="#1a1a2e" />
                    <circle cx={250} cy={130} r={3.6} fill="#4f7cff" />
                    <circle cx={141} cy={143} r={3.2} fill="#c0392b" />
                    <circle cx={293} cy={231} r={3.2} fill="#c0392b" />
                    <text x={100} y={124} fontSize={12.5} fontWeight="700" fill="#1a1a2e">出发点</text>
                    <text x={256} y={126} fontSize={13} fontWeight="700" fill="#4f7cff">A</text>
                    <text x={212} y={176} fontSize={11.5} fill="#8b3a2e">120</text>
                    <text x={164} y={126} fontSize={12.5} fontWeight="700" fill="#1a7a45">240</text>
                    <text x={136} y={158} fontSize={12} fontWeight="700" fill="#ff6b6b">30°</text>
                    <text x={8} y={212} fontSize={12} fontWeight="700" fill="#c0392b">弦长 320</text>
                    <text x={8} y={228} fontSize={12} fontWeight="700" fill="#c0392b">（可探测段）</text>
                    <text x={300} y={184} fontSize={11.5} fill="#6b7280">r=200</text>
                    <text x={8} y={254} fontSize={12.5} fill="#4a5568">d = 240 × sin30° = 120（千米）</text>
                    <text x={8} y={274} fontSize={12.5} fill="#4a5568">弦长 = 2√(200² − 120²) = 2 × 160 = 320</text>
                    <text x={8} y={294} fontSize={12.5} fontWeight="700" fill="#c0392b">t = 320 ÷ 50 = 6.4 小时 ＞ 6 小时</text>
                  </svg>
                  <figcaption>求垂距 d 后直接套弦长公式 2√(r² − d²) = 320 千米。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">探测时长 6.4 小时，大于 6 小时。<span className="ans-pill">选 D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
