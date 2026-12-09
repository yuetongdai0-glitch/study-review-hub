import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 中心理解（中）：33555 后半部分 —— 五种对策表达与五种行文结构。
 *
 * @returns 该段正文。
 */
export default function CentralPatterns(): ReactElement {
  return (
    <>
      <h4>④ 五种对策表达方式</h4>
      <table>
        <thead>
          <tr>
            <th>对策类型</th>
            <th>高频标志词</th>
            <th>典型句式示例</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span className="badge badge-red">祈使 / 建议</span></td>
            <td data-label="高频标志词">应该（应）、需要（要）、必须、可以、不妨</td>
            <td data-label="典型句式示例">「不妨用故事化语言讲述文物……」「应加强监管」</td>
          </tr>
          <tr>
            <td><span className="badge badge-red">禁止型</span></td>
            <td data-label="高频标志词">不能、禁止、不宜、切忌、要避免、如果…就不…</td>
            <td data-label="典型句式示例">「不宜盲目引入，更不能变成营销场地」</td>
          </tr>
          <tr>
            <td><span className="badge badge-red">逻辑关联词</span></td>
            <td data-label="高频标志词">只有…才…（「只有」后为重点）、必须…否则…（「必须」后为重点）</td>
            <td data-label="典型句式示例">「只有精简考核指标，基层才能减负」</td>
          </tr>
          <tr>
            <td><span className="badge badge-red">必要条件</span></td>
            <td data-label="高频标志词">基础、关键、前提、离不开、必不可少、不可或缺</td>
            <td data-label="典型句式示例">「关键在于让农民获益，离不开政策扶持」</td>
          </tr>
          <tr>
            <td><span className="badge badge-red">语义表对策</span></td>
            <td data-label="高频标志词">时代命题、必然趋势、必经之路、负有…义务、有助于</td>
            <td data-label="典型句式示例">「构建安全体系已成为高质量发展的必然趋势」</td>
          </tr>
        </tbody>
      </table>
      <div className="tip">
        <strong>注意：</strong>出现对策标志词只是「可能为对策」，仍须结合文段结构确认它是不是全文最终落脚点（避免被中间的局部对策误导）。
      </div>

      <Example>
        <div className="example-tag">例 12 · 祈使 / 建议型对策</div>
        <ExampleQuestion>
          <p>
            一些博物馆的展陈方式仍停留在“隔着玻璃看文物”的阶段。对普通观众而言，晦涩的专业术语和冰冷的展柜只会拉开距离。博物馆不妨多用故事化的语言讲述文物背后的生活，用互动装置让观众亲手触摸历史的质感。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 博物馆应改进展陈方式以拉近与观众的距离</li>
            <li><b>B.</b> 文物背后的故事更值得深入研究</li>
            <li><b>C.</b> 隔着玻璃观展是博物馆的传统做法</li>
            <li><b>D.</b> 互动装置是博物馆现代化的标志</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">「不妨」为建议型对策标志词，其后「故事化语言 + 互动装置」共同指向改善展陈、拉近距离。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 偏离为「研究故事」；C 属首句问题现状；D「现代化标志」无中生有且只抓一个手段。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 完整概括改进展陈与拉近观众距离的对策目标。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 13 · 禁止型对策</div>
        <ExampleQuestion>
          <p>
            近年来，一些地方在校园周边设置“网红打卡点”，吸引大量人流。这固然带动了周边商业，但人流聚集带来的交通拥堵、噪声干扰，已经影响到正常教学秩序。学校周边不宜盲目引入商业性项目，更不能把学生活动空间变成营销场地。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 学校周边不宜盲目引入商业性项目</li>
            <li><b>B.</b> “网红打卡点”带动了周边商业发展</li>
            <li><b>C.</b> 交通拥堵是城市治理中的普遍难题</li>
            <li><b>D.</b> 学生活动空间应当向市民免费开放</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">前文「固然……但……」引出扰乱教学秩序的问题，末句「不宜……更不能……」为禁止型对策重心。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 出自转折前让步部分；C 扩大到「城市治理普遍难题」；D「免费开放」与文意相反。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 直接对应尾句禁止型对策。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 14 · 逻辑关联词型（只有……才……）</div>
        <ExampleQuestion>
          <p>
            基层减负，减的是报表和会议，增的应该是办事的时间和精力。如果只是把纸质表格换成电子表格、把线下会议换成线上会议，负担不减反增。只有真正精简考核指标、厘清权责边界，基层干部才能从文山会海中解脱出来。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 基层减负需精简考核指标、厘清权责边界</li>
            <li><b>B.</b> 电子表格反而增加了基层的工作量</li>
            <li><b>C.</b> 线上会议的实际效果优于线下会议</li>
            <li><b>D.</b> 基层干部的业务能力有待进一步提升</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">「只有……才……」句式中，「只有」之后是必要条件，即核心对策所在：「精简考核指标、厘清权责边界」。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 只对应中间反面论证一隅；C 与「负担不减反增」相反；D「业务能力」无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 精准提取「只有」后的关键做法。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 15 · 必要条件型对策</div>
        <ExampleQuestion>
          <p>
            农业文化遗产既是先民智慧的结晶，也是当地生态系统的重要组成部分。然而，随着城镇化推进，许多农业文化遗产面临消失的风险。专家指出，保护农业文化遗产，关键在于让当地农民从中获益，这离不开产业支撑和政策扶持。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 农业文化遗产具有重要的生态价值</li>
            <li><b>B.</b> 城镇化威胁农业文化遗产的存续</li>
            <li><b>C.</b> 保护农业文化遗产需让农民获益并给予支撑</li>
            <li><b>D.</b> 应加强对农业文化遗产的普查登记</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">「关键在于……」「离不开……」均为必要条件型对策词，重点落在「让当地农民从中获益」及「产业支撑和政策扶持」。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 属首句铺垫；B 属转折问题；D「普查登记」无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">C 完整概括核心必要条件。<span className="ans-pill">选 C</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 16 · 语义表对策</div>
        <ExampleQuestion>
          <p>
            近年来，我国城市轨道交通里程快速增长，但与之匹配的安全管理能力并未同步提升。随着线网规模扩大、设备老化加剧，运营安全风险日益复杂。构建与线网规模相适应的安全管理体系，已成为城市轨道交通高质量发展的必然趋势。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 城市轨道交通需构建与之匹配的安全管理体系</li>
            <li><b>B.</b> 我国城市轨道交通的里程增长过快</li>
            <li><b>C.</b> 设备老化是运营安全的最大威胁</li>
            <li><b>D.</b> 城市轨道交通应当控制建设规模</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">虽无「应该/必须」等字眼，但尾句「成为……必然趋势」通过语义明确给出了解决前文安全短板的对策。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 偏离重心；C「最大威胁」绝对化；D「控制建设规模」无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 准确提炼尾句语义对策。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
