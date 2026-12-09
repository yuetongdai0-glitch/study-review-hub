import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 五、几何问题（第二阶：三角形、相似与共底共高）
 *
 * @returns 第二阶正文。
 */
export default function S5Triangle(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>5. 勾股定理 &amp; 必背勾股数</BlockTitle>
        <figure className="fig">
          <svg viewBox="0 0 460 190" role="img" aria-label="直角三角形勾股定理">
            <polygon points="70,160 70,45 223,160" fill="#e8efff" stroke="#3f4a5f" strokeWidth={1.8} />
            <path d="M70 146 L84 146 L84 160" fill="none" stroke="#ff6b6b" strokeWidth={1.6} />
            <text x={46} y={108} fontSize={15} fill="#1a1a2e" fontWeight="700">b</text>
            <text x={140} y={182} fontSize={15} fill="#1a1a2e" fontWeight="700">a</text>
            <text x={158} y={92} fontSize={15} fill="#4f7cff" fontWeight="700">c</text>
            <text x={252} y={58} fontSize={16} fill="#1a1a2e" fontWeight="700">a² + b² = c²</text>
            <text x={252} y={88} fontSize={13.5} fill="#6b7280">c 是斜边（最长的那条）</text>
            <text x={252} y={114} fontSize={13.5} fill="#6b7280">看到直角边 6 和 8 → 斜边必是 10</text>
            <text x={252} y={140} fontSize={13.5} fill="#6b7280">常用勾股数：(3,4,5) (5,12,13)</text>
            <text x={252} y={166} fontSize={13.5} fill="#6b7280">(8,15,17) (7,24,25) 及它们的倍数</text>
          </svg>
          <figcaption>两直角边平方和 = 斜边平方；熟记常用勾股数可直接秒杀斜边。</figcaption>
        </figure>
        <Callout variant="formula">
          <span className="formula">a² + b² = c²</span>（c 为斜边）
        </Callout>
        <Callout variant="key">
          <b>必背勾股数（含倍数）：</b><br />
          (3, 4, 5) · (6, 8, 10) · (9, 12, 15) · (12, 16, 20)<br />
          (5, 12, 13) · (10, 24, 26) · (7, 24, 25) · (8, 15, 17) · (9, 40, 41) · (20, 21, 29)
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题12 · 勾股定理</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个直角三角形的两条直角边分别为 6 和 8，则斜边长为（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 10</li>
            <li><b>B.</b> 12</li>
            <li><b>C.</b> 14</li>
            <li><b>D.</b> 16</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">勾股数 (6, 8, 10)（3-4-5 的 2 倍）→ 斜边 = √(6² + 8²) = <b>10</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">斜边长为 10。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>6. 特殊角直角三角形 &amp; 三角函数</BlockTitle>
        <Callout variant="formula">
          <span className="formula">30°–60°–90°：1 ∶ √3 ∶ 2</span><br />
          <span className="formula">45°–45°–90°：1 ∶ 1 ∶ √2</span>
        </Callout>
        <figure className="fig">
          <svg viewBox="0 0 460 218" role="img" aria-label="30-60-90 与 45-45-90 直角三角形三边比例">
            <text x={56} y={26} fontSize={15} fill="#4f7cff" fontWeight="700">30°–60°–90°</text>
            <polygon points="58,175 136,175 136,130" fill="#e8efff" stroke="#3f4a5f" strokeWidth={1.8} />
            <path d="M122 175 L122 161 L136 161" fill="none" stroke="#ff6b6b" strokeWidth={1.6} />
            <text x={34} y={170} fontSize={14} fill="#ff6b6b" fontWeight="700">30°</text>
            <text x={106} y={126} fontSize={14} fill="#ff6b6b" fontWeight="700">60°</text>
            <text x={140} y={158} fontSize={15} fill="#1a1a2e" fontWeight="700">1</text>
            <text x={84} y={196} fontSize={15} fill="#1a1a2e" fontWeight="700">√3</text>
            <text x={72} y={142} fontSize={15} fill="#4f7cff" fontWeight="700">2</text>
            <text x={46} y={214} fontSize={13} fill="#6b7280">1 ∶ √3 ∶ 2（30° 对边＝斜边一半）</text>
            <text x={276} y={26} fontSize={15} fill="#4f7cff" fontWeight="700">45°–45°–90°</text>
            <polygon points="276,175 354,175 354,97" fill="#eafaf1" stroke="#3f4a5f" strokeWidth={1.8} />
            <path d="M340 175 L340 161 L354 161" fill="none" stroke="#ff6b6b" strokeWidth={1.6} />
            <text x={252} y={170} fontSize={14} fill="#ff6b6b" fontWeight="700">45°</text>
            <text x={320} y={92} fontSize={14} fill="#ff6b6b" fontWeight="700">45°</text>
            <text x={358} y={142} fontSize={15} fill="#1a1a2e" fontWeight="700">1</text>
            <text x={306} y={196} fontSize={15} fill="#1a1a2e" fontWeight="700">1</text>
            <text x={288} y={128} fontSize={15} fill="#4f7cff" fontWeight="700">√2</text>
            <text x={274} y={214} fontSize={13} fill="#6b7280">1 ∶ 1 ∶ √2（斜边＝直角边×√2）</text>
          </svg>
          <figcaption>已知一边即可按三边比直接写出另两边；正三角形（边长 a）高 = (√3/2)a，面积 = (√3/4)a²。</figcaption>
        </figure>
        <Callout variant="key">
          <b>三角函数（仰角、俯角、坡度核心）：</b><br />
          · <b>sin θ = 对边 ÷ 斜边</b>　· <b>cos θ = 邻边 ÷ 斜边</b>　· <b>tan θ = 对边 ÷ 邻边</b>（坡度 i = 高 ÷ 水平距离 = tan θ）<br />
          · 给<b>水平距离 / 求高</b>一律先用 <b>tan</b>（sin/cos 多为干扰项）；给<b>斜边长</b>才用 sin / cos。
        </Callout>
        <div className="tbl-scroll-x">
          <DataTable className="tbl-matrix" numeric>
            <thead>
              <tr><th>θ</th><th>sin θ</th><th>cos θ</th><th>tan θ</th></tr>
            </thead>
            <tbody>
              <tr><td data-label="θ">30°</td><td data-label="sin θ">0.5</td><td data-label="cos θ">0.87</td><td data-label="tan θ">0.58</td></tr>
              <tr><td data-label="θ">45°</td><td data-label="sin θ">0.71</td><td data-label="cos θ">0.71</td><td data-label="tan θ"><b>1</b></td></tr>
              <tr><td data-label="θ">60°</td><td data-label="sin θ">0.87</td><td data-label="cos θ">0.5</td><td data-label="tan θ">1.73</td></tr>
              <tr><td data-label="θ">37°</td><td data-label="sin θ"><b>0.6</b></td><td data-label="cos θ"><b>0.8</b></td><td data-label="tan θ"><b>0.75</b></td></tr>
              <tr><td data-label="θ">53°</td><td data-label="sin θ"><b>0.8</b></td><td data-label="cos θ"><b>0.6</b></td><td data-label="tan θ">1.33</td></tr>
            </tbody>
          </DataTable>
        </div>
        <Callout variant="tip">精确值：30° → ½、√3/2、√3/3；45° → √2/2、√2/2、1；60° → √3/2、½、√3；37°/53° 对应 3-4-5 直角三角形。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题13 · 特殊角直角三角形（30°-60°-90°）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个直角三角形中，30° 角所对的直角边长为 5，则斜边长与另一条直角边分别是？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 10 和 5√3</li>
            <li><b>B.</b> 10 和 5√2</li>
            <li><b>C.</b> 5√3 和 10</li>
            <li><b>D.</b> 15 和 5√3</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">比例</span><div className="st-v">30°–60°–90° 三边比 1 ∶ √3 ∶ 2 → 30° 对边 = 5，斜边 = <b>10</b>，60° 对边 = <b>5√3</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">分别为 10 和 5√3。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题14 · 仰角（两次 tan 共用水平距离 · 2023 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>「厦门鼓浪屿郑成功雕像」——测量点 A 与覆鼎岩底部 D 在同一水平线上。已知覆鼎岩高 CD = 24 米，在 A 处测得石像顶部 B 的仰角为 45°、石像底部 C 的仰角为 31°（参考数据：sin31° ≈ 0.52，cos31° ≈ 0.86，tan31° ≈ 0.60）。问石像 BC 的高度约为多少米？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 20 米</li>
            <li><b>B.</b> 18 米</li>
            <li><b>C.</b> 16 米</li>
            <li><b>D.</b> 14 米</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">水平距</span><div className="st-v">只用 tan（sin、cos 均为干扰）：tan31° = CD ÷ AD → AD = 24 ÷ 0.60 = <b>40</b> 米。</div></div>
              <div className="ex-step"><span className="st-k">求高差</span><div className="st-v">tan45° = BD ÷ AD = 1 → BD = AD = 40 米 → 雕像高 BC = 40 − 24 = <b>16</b> 米。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 380 330" role="img" aria-label="郑成功雕像仰角示意">
                    <text x={10} y={20} fontSize={12.5} fill="#4f7cff" fontWeight="700">看 C：31°　看 B：45°　→ 两段共用同一个 AD</text>
                    <polygon points="70,240 246,240 246,64" fill="#eef4ff" stroke="#3f4a5f" strokeWidth={1.7} />
                    <path d="M70 240 L246 134" fill="none" stroke="#c0392b" strokeWidth={1.9} />
                    <path d="M232 240 L232 226 L246 226" fill="none" stroke="#ff6b6b" strokeWidth={1.4} />
                    <path d="M125 240 A55 55 0 0 0 108.9 201.1" fill="none" stroke="#4f7cff" strokeWidth={1.3} />
                    <path d="M160 240 A90 90 0 0 0 147.1 193.6" fill="none" stroke="#c0392b" strokeWidth={1.3} />
                    <text x={118} y={200} fontSize={12} fontWeight="700" fill="#4f7cff">45°</text>
                    <text x={150} y={228} fontSize={12} fontWeight="700" fill="#c0392b">31°</text>
                    <circle cx={70} cy={240} r={3} fill="#1a1a2e" />
                    <circle cx={246} cy={240} r={3} fill="#1a1a2e" />
                    <circle cx={246} cy={64} r={3} fill="#1a1a2e" />
                    <circle cx={246} cy={134} r={3} fill="#c0392b" />
                    <text x={56} y={256} fontSize={13} fontWeight="700" fill="#1a1a2e">A</text>
                    <text x={250} y={256} fontSize={13} fontWeight="700" fill="#1a1a2e">D</text>
                    <text x={250} y={58} fontSize={13} fontWeight="700" fill="#1a1a2e">B</text>
                    <text x={250} y={130} fontSize={13} fontWeight="700" fill="#c0392b">C</text>
                    <path d="M266 70 L266 128" fill="none" stroke="#4f7cff" strokeWidth={1.3} />
                    <path d="M262 76 L266 66 L270 76 M262 122 L266 132 L270 122" fill="none" stroke="#4f7cff" strokeWidth={1.3} />
                    <text x={274} y={104} fontSize={12.5} fontWeight="700" fill="#4f7cff">BC = ?</text>
                    <path d="M266 140 L266 234" fill="none" stroke="#b8730d" strokeWidth={1.3} />
                    <path d="M262 146 L266 136 L270 146 M262 228 L266 238 L270 228" fill="none" stroke="#b8730d" strokeWidth={1.3} />
                    <text x={274} y={192} fontSize={12.5} fontWeight="700" fill="#b8730d">24</text>
                    <path d="M74 268 L242 268" fill="none" stroke="#1a7a45" strokeWidth={1.3} />
                    <path d="M80 264 L70 268 L80 272 M236 264 L246 268 L236 272" fill="none" stroke="#1a7a45" strokeWidth={1.3} />
                    <text x={96} y={286} fontSize={12.5} fontWeight="700" fill="#1a7a45">AD（共用）</text>
                    <text x={10} y={308} fontSize={12.5} fill="#4a5568">AD = 24 ÷ tan31° = 40 米</text>
                    <text x={10} y={326} fontSize={12.5} fontWeight="700" fill="#c0392b">BC = 40 − 24 = 16 米（tan45° = 1）</text>
                  </svg>
                  <figcaption>两次仰角共用水平线 AD，先算 AD 再求 BD − CD。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">石像高度约为 16 米。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>7. 直角三角形的三个常用结论</BlockTitle>
        <PointList>
          <li><b>斜边中线定理：</b>斜边上的中线 = 斜边的一半。</li>
          <li><b>30° 对边定理：</b>直角三角形中，30° 所对的直角边 = 斜边的一半（反之亦然）。</li>
          <li><b>三边关系：</b>任意两边之和 &gt; 第三边，任意两边之差 &lt; 第三边。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题15 · 直角三角形常用结论</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>直角三角形 ABC 中，∠C = 90°，∠A = 30°，斜边 AB = 12。BC 边长是多少？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 4</li>
            <li><b>B.</b> 6</li>
            <li><b>C.</b> 6√3</li>
            <li><b>D.</b> 8</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">30° 所对直角边 BC = 斜边 AB ÷ 2 = 12 ÷ 2 = <b>6</b>（另一直角边 AC = 6√3）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">BC 边长为 6。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>8. 相似三角形（核心考点）</BlockTitle>
        <figure className="fig">
          <svg viewBox="0 0 486 200" role="img" aria-label="相似三角形">
            <polygon points="60,175 300,175 180,35" fill="#eef3ff" stroke="#3f4a5f" strokeWidth={1.8} />
            <polygon points="120,105 240,105 180,35" fill="#c9dbff" stroke="#4f7cff" strokeWidth={1.8} />
            <text x={168} y={86} fontSize={15} fill="#1a1a2e">小</text>
            <text x={170} y={152} fontSize={15} fill="#1a1a2e">大</text>
            <text x={316} y={76} fontSize={15} fill="#4f7cff" fontWeight="700">小 ∶ 大 = 1 ∶ 2</text>
            <text x={316} y={104} fontSize={13.5} fill="#6b7280">边长比 1 ∶ 2</text>
            <text x={316} y={130} fontSize={13.5} fill="#6b7280">面积比 1 ∶ 4（1² ∶ 2²）</text>
            <text x={316} y={156} fontSize={13.5} fill="#6b7280">平行线一截即得相似</text>
          </svg>
          <figcaption>两角相等（或平行线截线）构成相似三角形：边长成比例，周长比 = 相似比，面积比 = 相似比²。</figcaption>
        </figure>
        <Callout variant="formula">
          <span className="formula">对应边成比例 · 周长比 = 相似比 · 面积比 = 相似比²</span>
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题16 · 相似三角形（灯下影子 · 2022 广东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>楼道上方有一盏灯，小刘径直走向这盏灯。一开始，他发现自己影子的长度为 3.2 米；前进 1 米后，发现影子缩短为 1.6 米。已知小刘身高为 1.6 米，则这盏灯的高度约为（　　）米。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 2.6</li>
            <li><b>B.</b> 2.8</li>
            <li><b>C.</b> 3.2</li>
            <li><b>D.</b> 3.4</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定距</span><div className="st-v">人高与灯高不变时，影长与「人到灯正下方的水平距离 d」成正比。影长从 3.2 减半为 1.6 → d − 1 = d ÷ 2 → 初始距离 <b>d = 2</b> 米。</div></div>
              <div className="ex-step"><span className="st-k">相似</span><div className="st-v">由「人高 ∶ 灯高 = 影长 ∶ (影长 + 距离)」得：1.6 ∶ H = 3.2 ∶ (3.2 + 2) = 3.2 ∶ 5.2 → H = 1.6 × 5.2 ÷ 3.2 = <b>2.6</b> 米。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">这盏灯高约 2.6 米。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>9. 同底 / 同高三角形面积比 &amp; 四边形对角线四块</BlockTitle>
        <Callout variant="key"><b>「拉窗帘」原理：</b>同底等高 → 面积相等；同底 → 面积比 = 高之比；同高 → 面积比 = 底之比。</Callout>
        <div className="fig-row">
          <figure className="fig">
            <svg viewBox="0 0 340 160" role="img" aria-label="等底三角形面积比等于高之比">
              <polygon points="30,120 150,120 95,40" fill="#e8efff" stroke="#4f7cff" strokeWidth={1.8} />
              <polygon points="190,120 310,120 240,85" fill="#eafaf1" stroke="#2ecc71" strokeWidth={1.8} />
              <path d="M95 120 L95 40" stroke="#ff6b6b" strokeWidth={1.4} strokeDasharray="4 3" />
              <path d="M240 120 L240 85" stroke="#ff6b6b" strokeWidth={1.4} strokeDasharray="4 3" />
              <text x={101} y={84} fontSize={14} fill="#ff6b6b" fontWeight="700">h₁</text>
              <text x={246} y={108} fontSize={14} fill="#ff6b6b" fontWeight="700">h₂</text>
              <text x={42} y={140} fontSize={13.5} fill="#6b7280">底相同（都 120）</text>
              <text x={200} y={140} fontSize={13.5} fill="#6b7280">底相同（都 120）</text>
              <text x={30} y={18} fontSize={14} fill="#4f7cff" fontWeight="700">等底 → 面积比 = 高之比</text>
              <text x={110} y={158} fontSize={13} fill="#6b7280">S₁ ∶ S₂ = h₁ ∶ h₂</text>
            </svg>
          </figure>
          <figure className="fig">
            <svg viewBox="0 0 340 160" role="img" aria-label="等高三角形面积比等于底之比">
              <polygon points="30,120 120,120 75,45" fill="#e8efff" stroke="#4f7cff" strokeWidth={1.8} />
              <polygon points="170,120 320,120 245,45" fill="#eafaf1" stroke="#2ecc71" strokeWidth={1.8} />
              <path d="M75 120 L75 45" stroke="#ff6b6b" strokeWidth={1.4} strokeDasharray="4 3" />
              <path d="M245 120 L245 45" stroke="#ff6b6b" strokeWidth={1.4} strokeDasharray="4 3" />
              <text x={30} y={38} fontSize={14} fill="#ff6b6b" fontWeight="700">h</text>
              <text x={200} y={38} fontSize={14} fill="#ff6b6b" fontWeight="700">h</text>
              <text x={62} y={138} fontSize={13.5} fill="#6b7280">底 90</text>
              <text x={222} y={138} fontSize={13.5} fill="#6b7280">底 150</text>
              <text x={30} y={18} fontSize={14} fill="#2ecc71" fontWeight="700">等高 → 面积比 = 底之比</text>
              <text x={100} y={158} fontSize={13} fill="#6b7280">S₁ ∶ S₂ = a ∶ b</text>
            </svg>
          </figure>
        </div>
        <Callout variant="key">
          <b>★ 四边形对角线四块规律（高频）：</b>两条对角线 AC、BD 交于 O，切出 4 块：<br />
          ① <b>并排传比：</b>S△ABO ∶ S△BCO = S△ADO ∶ S△CDO = AO ∶ CO（且 S△ABO ∶ S△ADO = S△BCO ∶ S△CDO = BO ∶ DO）；<br />
          ② <b>对角之积相等：</b><b>S₁ × S₃ = S₂ × S₄</b>。注意：仅相邻共用 O 一小段的两块可互传比值，斜对角两块用乘积相等。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题17 · 同高三角形面积比</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>在三角形 ABC 中，D 是边 BC 上一点，且 BD ∶ DC = 2 ∶ 3。若 S△ABD = 8，则 S△ADC 为：</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 10</li>
            <li><b>B.</b> 12</li>
            <li><b>C.</b> 14.4</li>
            <li><b>D.</b> 16</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">比例</span><div className="st-v">△ABD 与 △ADC 同高 → S△ADC = 8 × (3 ÷ 2) = <b>12</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">S△ADC 为 12。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题18 · 同底同高（四边形对角线 · 2025 浙江）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一块四边形田地 ABCD 如下图所示，已知 △AOD、△AOB 和 △COD 的面积分别为 9 平方千米、15 平方千米和 12 平方千米，CD 长 8 千米。问 B 点到 CD 的距离为多少千米？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 6</li>
            <li><b>B.</b> 7</li>
            <li><b>C.</b> 8</li>
            <li><b>D.</b> 9</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">求第四块</span><div className="st-v">对角之积相等：S△BOC × S△AOD = S△AOB × S△COD → S△BOC = 15 × 12 ÷ 9 = <b>20</b>。</div></div>
              <div className="ex-step"><span className="st-k">求距离</span><div className="st-v">S△BCD = 20 + 12 = 32 = ½ × CD × h = ½ × 8 × h → h = <b>8</b> 千米。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 312" role="img" aria-label="四边形对角线分出的四块面积关系">
                    <text x={14} y={22} fontSize={13.5} fill="#4f7cff" fontWeight="700">对角线把四边形切成 4 块，对角两块乘积相等</text>
                    <polygon points="110,55 300,75 345,225 85,235" fill="#f7f9ff" stroke="#3f4a5f" strokeWidth={1.8} />
                    <path d="M110 55 L345 225 M300 75 L85 235" stroke="#4f7cff" strokeWidth={1.8} />
                    <path d="M300 75 L305.8 226.5" stroke="#ff6b6b" strokeWidth={1.8} strokeDasharray="6 4" />
                    <circle cx={220} cy={134.6} r={4} fill="#1a1a2e" />
                    <text x={226} y={130} fontSize={13.5} fontWeight="700" fill="#1a1a2e">O</text>
                    <text x={98} y={48} fontSize={13.5} fontWeight="700" fill="#1a1a2e">A</text>
                    <text x={306} y={68} fontSize={13.5} fontWeight="700" fill="#1a1a2e">B</text>
                    <text x={352} y={236} fontSize={13.5} fontWeight="700" fill="#1a1a2e">C</text>
                    <text x={66} y={244} fontSize={13.5} fontWeight="700" fill="#1a1a2e">D</text>
                    <text x={196} y={88} fontSize={14} fontWeight="700" fill="#2b4b9b">15</text>
                    <text x={128} y={150} fontSize={14} fontWeight="700" fill="#2b4b9b">9</text>
                    <text x={204} y={204} fontSize={14} fontWeight="700" fill="#2b4b9b">12</text>
                    <text x={286} y={150} fontSize={15} fontWeight="700" fill="#ff6b6b">?</text>
                    <text x={196} y={252} fontSize={13} fontWeight="700" fill="#6b7280">CD = 8</text>
                    <text x={316} y={158} fontSize={13} fontWeight="700" fill="#ff6b6b">h</text>
                    <text x={14} y={278} fontSize={13} fill="#6b7280">S△BOC = 15 × 12 ÷ 9 = 20 → S△BCD = 32</text>
                    <text x={14} y={298} fontSize={13} fill="#6b7280">h = 32 × 2 ÷ 8 = 8 千米</text>
                  </svg>
                  <figcaption>对角之积相等一步求第四块面积，再拼出 △BCD 求高。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 到 CD 的距离为 8 千米。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题19 · 四边形对角线四块（7 : 9 传比 · 2017 广东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>公园有一块四边形的草坪，由四块三角形的小草坪组成（如图所示）。已知四边形草坪的面积为 480 平方米，其中两个小三角形草坪的面积分别为 70 平方米和 90 平方米，则四块三角形小草坪中<b>最大的一块</b>面积为多少平方米？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 120</li>
            <li><b>B.</b> 150</li>
            <li><b>C.</b> 180</li>
            <li><b>D.</b> 210</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">传比</span><div className="st-v">70 与 90 并排共用 CO → BO ∶ DO = 70 ∶ 90 = 7 ∶ 9；另一对共用 AO 同样为 7x ∶ 9x。</div></div>
              <div className="ex-step"><span className="st-k">求解</span><div className="st-v">70 + 90 + 7x + 9x = 480 → 16x = 320 → x = 20 → 另两块为 140、<b>180</b>（验算：140×90 = 70×180 ✓）。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 380 306" role="img" aria-label="四边形 ABCD 两条对角线交于 O，70与90并排，另两块为140与180">
                    <text x={8} y={20} fontSize={12.5} fill="#4f7cff" fontWeight="700">70 : 90 = 7 : 9　→　并排的另一对也是 7x : 9x</text>
                    <polygon points="40,196 176,42 340,92 300,244" fill="#f7faff" stroke="#3f4a5f" strokeWidth={1.8} />
                    <path d="M40 196 L340 92 M176 42 L300 244" fill="none" stroke="#4f7cff" strokeWidth={1.6} />
                    <circle cx={230} cy={130} r={3.4} fill="#1a1a2e" />
                    <text x={236} y={126} fontSize={12} fontWeight="700" fill="#1a1a2e">O</text>
                    <text x={24} y={206} fontSize={13} fontWeight="700" fill="#1a1a2e">A</text>
                    <text x={172} y={36} fontSize={13} fontWeight="700" fill="#1a1a2e">B</text>
                    <text x={346} y={94} fontSize={13} fontWeight="700" fill="#1a1a2e">C</text>
                    <text x={300} y={260} fontSize={13} fontWeight="700" fill="#1a1a2e">D</text>
                    <text x={118} y={122} fontSize={13.5} fontWeight="700" fill="#1a7a45">7x</text>
                    <text x={238} y={86} fontSize={13.5} fontWeight="700" fill="#2b4b9b">70</text>
                    <text x={284} y={152} fontSize={13.5} fontWeight="700" fill="#2b4b9b">90</text>
                    <text x={186} y={202} fontSize={13.5} fontWeight="700" fill="#1a7a45">9x</text>
                    <text x={8} y={256} fontSize={12.5} fill="#4a5568">70 + 90 + 7x + 9x = 480 → 16x = 320 → x = 20</text>
                    <text x={8} y={278} fontSize={12.5} fill="#4a5568">两块 = 140、180　→　四块：70 / 90 / 140 / 180</text>
                    <text x={8} y={300} fontSize={12.5} fontWeight="700" fill="#c0392b">最大 180 平方米（140 × 90 = 70 × 180 验算 ✓）</text>
                  </svg>
                  <figcaption>并排两块之比会传染到另一对并排块，设 7x、9x 即可求和。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">最大一块面积为 180 平方米。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
