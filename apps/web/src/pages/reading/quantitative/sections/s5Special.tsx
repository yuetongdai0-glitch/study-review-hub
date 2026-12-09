import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList, SubPoint } from '@/components/content'

/**
 * 五、几何问题（第四阶：最值、路径、根号与最优构造）
 *
 * @returns 第四阶正文。
 */
export default function S5Special(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>15. 几何最值理论</BlockTitle>
        <PointList>
          <li>平面：<b>周长一定 → 越接近圆，面积越大</b>；<b>面积一定 → 越接近圆，周长越小</b>。</li>
          <li>立体：<b>表面积一定 → 越接近球，体积越大</b>；<b>体积一定 → 越接近球，表面积越小</b>。</li>
        </PointList>
        <Callout variant="key">
          <b>常考特殊结论：</b><br />
          · 四边形周长一定时<b>正方形</b>面积最大；面积一定时<b>正方形</b>周长最小；<br />
          · 椭圆（长半轴 a、短半轴 b）的<b>内接矩形</b>最大面积 = <b>2ab</b>（椭圆自身面积 = πab）。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题27 · 几何最值（周长一定求面积最大）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>用一根长 12 米的铁丝围成一个平面图形，围成什么图形面积最大？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 正方形</li>
            <li><b>B.</b> 长方形</li>
            <li><b>C.</b> 圆形</li>
            <li><b>D.</b> 三角形</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">结论</span><div className="st-v">周长一定，平面图形中圆形面积最大。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">围成圆形面积最大。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题28 · 几何最值（体积一定求表面积最小）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>用同样体积的材料做成一个立体，做成下面哪种形状时<b>表面积最小</b>（最省材料）？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 正方体</li>
            <li><b>B.</b> 长宽高不等的长方体</li>
            <li><b>C.</b> 球体</li>
            <li><b>D.</b> 圆柱体</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">结论</span><div className="st-v">体积一定，越接近球体表面积越小。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">做成球体最省材料。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>16. 最短路径</BlockTitle>
        <figure className="fig">
          <svg viewBox="0 0 460 250" role="img" aria-label="镜面反射求最短路径">
            <line x1={30} y1={140} x2={430} y2={140} stroke="#3f4a5f" strokeWidth={1.8} />
            <text x={436} y={145} fontSize={13} fill="#6b7280">l</text>
            <path d="M195 140 L300 64" stroke="#9fb2d8" strokeWidth={1.4} strokeDasharray="5 4" />
            <path d="M90 70 L195 140 L300 90" stroke="#4f7cff" strokeWidth={2.2} fill="none" />
            <path d="M195 140 L300 210" stroke="#ff6b6b" strokeWidth={1.6} strokeDasharray="5 4" />
            <circle cx={90} cy={70} r={5} fill="#4f7cff" />
            <circle cx={300} cy={90} r={5} fill="#4f7cff" />
            <circle cx={300} cy={210} r={5} fill="#ff6b6b" />
            <circle cx={195} cy={140} r={5} fill="#2ecc71" />
            <text x={66} y={64} fontSize={15} fill="#1a1a2e" fontWeight="700">A</text>
            <text x={308} y={86} fontSize={15} fill="#1a1a2e" fontWeight="700">B</text>
            <text x={308} y={218} fontSize={15} fill="#ff6b6b" fontWeight="700">B′</text>
            <text x={182} y={132} fontSize={15} fill="#2ecc71" fontWeight="700">P</text>
            <text x={30} y={30} fontSize={14} fill="#4f7cff" fontWeight="700">把 B 翻折成 B′，连 AB′ 交 l 于 P，AP + PB 最短</text>
          </svg>
          <figcaption>两点在直线同侧：作对称点 B′ 后直接连线 AB′；两点异侧则直接连接。</figcaption>
        </figure>
        <Callout variant="key">
          <b>两点同侧：</b>做其中一点关于直线的对称点，连线交点即为最优落点；<b>两点异侧：</b>直接连线段。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题29 · 最短路径（镜像翻折）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>在公路 l 的同侧有 A、B 两个村庄，A 到公路的距离为 3 千米，B 到公路的距离为 5 千米，两村在公路上的投影相距 6 千米。要在公路上建一个车站 P，使 PA + PB 最短，最短距离是多少千米？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 8</li>
            <li><b>B.</b> 9</li>
            <li><b>C.</b> 10</li>
            <li><b>D.</b> 12</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻折</span><div className="st-v">将 B 对称翻折为 B′，最短距离 AB′ 为直角三角形斜边：水平 6，竖直 3 + 5 = 8。</div></div>
              <div className="ex-step"><span className="st-k">勾股</span><div className="st-v">AB′ = √(6² + 8²) = <b>10</b> 千米。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">最短距离为 10 千米。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>17. 常用根号（背）</BlockTitle>
        <DataTable className="tbl-matrix" numeric>
          <tbody>
            <tr><td>√2 ≈ 1.414</td><td>√3 ≈ 1.732</td></tr>
            <tr><td>√5 ≈ 2.236</td><td>√6 ≈ 2.449</td></tr>
            <tr><td>√7 ≈ 2.646</td><td>√8 ≈ 2.828</td></tr>
            <tr><td>√10 ≈ 3.162</td><td>π ≈ 3.14</td></tr>
          </tbody>
        </DataTable>
      </Block>
      <Example>
        <ExampleHeader>📝 例题30 · 常用根号（估算）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>一个直角三角形的两条直角边分别为 2 和 3，则斜边长约为多少？（√13 ≈ 3.61）</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 3.4</li>
            <li><b>B.</b> 3.6</li>
            <li><b>C.</b> 3.9</li>
            <li><b>D.</b> 4.2</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">估算</span><div className="st-v">斜边 = √(2² + 3²) = √13；因 3.6² = 12.96、3.7² = 13.69，故 √13 ≈ <b>3.6</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">斜边长约为 3.6。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Callout variant="tip">考场几何画图题若来不及算，可带直尺（或标准证件边长比例）辅助测量比对，且答案多数集中在居中数值选项。</Callout>

      <Block>
        <BlockTitle>18. 几何最优构造（手工操作题）</BlockTitle>
        <Callout variant="key">
          <b>两类拼摆模型：</b><br />
          · <b>覆盖型：</b>半径 R 的圆能完全盖住的最大正方形边长 = <b>R√2</b>（半对角线为 R）。<br />
          · <b>裁剪型（留间隔）：</b>单排 n 片占 n × 边长 + (n − 1) × 间隔 ≤ 板长；<b>务必验证「横竖混排」</b>。
        </Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题31 · 几何最优构造（覆盖型 · 2025 江苏）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某单位在边长为 200 米的正方形广场上组织一场招聘会，计划安排若干名工作人员提供咨询服务，每名工作人员入场后将分别随机站在一个位置上，其服务半径不超过 50√2 米。若要确保咨询服务全覆盖，则至少需要安排工作人员（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 4 名</li>
            <li><b>B.</b> 5 名</li>
            <li><b>C.</b> 6 名</li>
            <li><b>D.</b> 7 名</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">单人区</span><div className="st-v">半径 R = 50√2 的圆可覆盖最大正方形边长 = R√2 = 50√2 × √2 = <b>100</b> 米。</div></div>
              <div className="ex-step"><span className="st-k">划分</span><div className="st-v">200 × 200 广场正好分成 2 × 2 = <b>4</b> 块 100 × 100 小正方形。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 460 300" role="img" aria-label="边长200的正方形广场用4个半径50根号2的圆覆盖">
                    <text x={14} y={22} fontSize={13.5} fill="#4f7cff" fontWeight="700">半径 50√2 的圆 → 恰好盖住一块 100 × 100 的正方形</text>
                    <rect x={130} y={60} width={200} height={200} fill="#fbfcff" stroke="#3f4a5f" strokeWidth={2} />
                    <path d="M230 60 L230 260 M130 160 L330 160" stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="5 4" />
                    <circle cx={180} cy={110} r={70.7} fill="#4f7cff" fillOpacity="0.12" stroke="#4f7cff" strokeWidth={1.6} />
                    <circle cx={280} cy={110} r={70.7} fill="#2ecc71" fillOpacity="0.12" stroke="#2ecc71" strokeWidth={1.6} />
                    <circle cx={180} cy={210} r={70.7} fill="#f39c12" fillOpacity="0.12" stroke="#f39c12" strokeWidth={1.6} />
                    <circle cx={280} cy={210} r={70.7} fill="#ff6b6b" fillOpacity="0.12" stroke="#ff6b6b" strokeWidth={1.6} />
                    <circle cx={180} cy={110} r={3.4} fill="#4f7cff" />
                    <circle cx={280} cy={110} r={3.4} fill="#2ecc71" />
                    <circle cx={180} cy={210} r={3.4} fill="#f39c12" />
                    <circle cx={280} cy={210} r={3.4} fill="#ff6b6b" />
                    <text x={344} y={112} fontSize={13} fill="#6b7280">圆心即各块</text>
                    <text x={344} y={130} fontSize={13} fill="#6b7280">中心位置</text>
                    <text x={120} y={282} fontSize={12.5} fill="#6b7280">200×200 的广场 → 恰需 4 块</text>
                  </svg>
                  <figcaption>每个圆心管一块 100×100 正方形，200×200 广场共需 4 名。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">至少需要安排 4 名工作人员。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题32 · 几何最优构造（裁剪型 · 2025 四川）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某工匠计划在 700 × 115 厘米的钢板上裁剪若干大小为 70 × 40 厘米的钢片，且在裁剪时，每块钢片之间还应保留至少 5 厘米的间隔。问最多能裁剪出多少块？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 23</li>
            <li><b>B.</b> 24</li>
            <li><b>C.</b> 25</li>
            <li><b>D.</b> 26</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">单一排</span><div className="st-v">横排 9×2 = 18 片（宽余 30 厘米浪费）；竖排 15×1 = 15 片。</div></div>
              <div className="ex-step"><span className="st-k">混排</span><div className="st-v">① 下排竖放（40 宽 × 70 高）：40n + 5(n−1) ≤ 700 → n = <b>15</b> 片，占高 70；<br />② 上排留高 115 − 70 − 5 = 40，刚好横放（70 宽 × 40 高）：70m + 5(m−1) ≤ 700 → m = <b>9</b> 片。</div></div>
              <div className="ex-step"><span className="st-k">图解</span><div className="st-v">
                <figure className="fig">
                  <svg viewBox="0 0 482 180" role="img" aria-label="700乘115钢板上横竖混排裁出24片">
                    <text x={14} y={26} fontSize={13.5} fill="#4f7cff" fontWeight="700">700 × 115 的钢板，裁 70 × 40 的钢片，片间留 5 厘米</text>
                    <rect x={20} y={60} width={380} height={62.4} fill="#fbfcff" stroke="#3f4a5f" strokeWidth={1.8} />
                    <g fill="#dbe4ff" stroke="#4f7cff" strokeWidth={1}>
                      <rect x={20} y={60} width={38} height={21.7} /><rect x={60.71} y={60} width={38} height={21.7} />
                      <rect x={101.42} y={60} width={38} height={21.7} /><rect x={142.13} y={60} width={38} height={21.7} />
                      <rect x={182.84} y={60} width={38} height={21.7} /><rect x={223.55} y={60} width={38} height={21.7} />
                      <rect x={264.26} y={60} width={38} height={21.7} /><rect x={304.97} y={60} width={38} height={21.7} />
                      <rect x={345.68} y={60} width={38} height={21.7} />
                    </g>
                    <g fill="#d9f2e3" stroke="#2ecc71" strokeWidth={1}>
                      <rect x={20} y={84.4} width={21.7} height={38} /><rect x={44.41} y={84.4} width={21.7} height={38} />
                      <rect x={68.82} y={84.4} width={21.7} height={38} /><rect x={93.23} y={84.4} width={21.7} height={38} />
                      <rect x={117.64} y={84.4} width={21.7} height={38} /><rect x={142.05} y={84.4} width={21.7} height={38} />
                      <rect x={166.46} y={84.4} width={21.7} height={38} /><rect x={190.87} y={84.4} width={21.7} height={38} />
                      <rect x={215.28} y={84.4} width={21.7} height={38} /><rect x={239.69} y={84.4} width={21.7} height={38} />
                      <rect x={264.1} y={84.4} width={21.7} height={38} /><rect x={288.51} y={84.4} width={21.7} height={38} />
                      <rect x={312.92} y={84.4} width={21.7} height={38} /><rect x={337.33} y={84.4} width={21.7} height={38} />
                      <rect x={361.74} y={84.4} width={21.7} height={38} />
                    </g>
                    <text x={406} y={76} fontSize={12.5} fill="#4f7cff" fontWeight="700">上排 9 片</text>
                    <text x={406} y={108} fontSize={12.5} fill="#1a7a45" fontWeight="700">下排 15 片</text>
                    <text x={20} y={146} fontSize={13} fill="#6b7280">横竖混排：15 + 9 = 24 片（70 + 5 + 40 = 115 刚好卡满）</text>
                  </svg>
                  <figcaption>裁剪型务必验证横竖混排，70 + 5 + 40 = 115 刚好无余料浪费。</figcaption>
                </figure>
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">最多能裁出 15 + 9 = <b>24</b> 块。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>19. 补充考点 7：切长最短（秒杀技巧）</BlockTitle>
        <Callout variant="key"><b>特征：</b>沿长方体<b>表面</b>从一顶点爬到对角顶点，求最短距离。</Callout>
        <Callout variant="formula">
          <span className="formula">最短距离 = √( a² + (b + c)² )</span>（a 为最长棱，两短边 b、c 相加）
        </Callout>
        <SubPoint>展开成平面有三种可能：√(a²+(b+c)²)、√(b²+(a+c)²)、√(c²+(a+b)²)，最长边单独平方和一定最小。</SubPoint>
      </Block>
      <Example>
        <ExampleHeader>📝 例题33 · 切长最短（2006 江西）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>右图为长、宽、高分别是 4cm、3cm、5cm 的长方体，如果一只小虫从顶点 A 爬到顶点 B（对角顶点），其爬行的最短距离为：</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 4√5</li>
            <li><b>B.</b> √74</li>
            <li><b>C.</b> 3√10</li>
            <li><b>D.</b> √70</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">公式</span><div className="st-v">最长棱 a = 5，另两条短棱 4 + 3 = 7 → 最短距离 = √(5² + 7²) = √(25 + 49) = <b>√74</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">最短距离为 √74。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
