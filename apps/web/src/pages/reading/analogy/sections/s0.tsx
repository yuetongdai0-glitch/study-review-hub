import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 一、三条核心原则
 *
 * @returns 该节正文。
 */
export default function S2(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        做题总原则：先用<b>常态思维</b>锁定高频语义，再依<b>先横后纵、先整体后局部</b>的顺序逐层排除。
      </div>

      <Block>
        <BlockTitle>1. 三条原则（做题前先入脑）</BlockTitle>
        <DataTable>
          <thead>
            <tr><th>核心原则</th><th>操作要求</th><th>避坑示例</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="核心原则"><b>① 常态思维</b></td><td data-label="操作要求">按常规常识与普遍认知做题，不钻生僻义牛角尖</td><td data-label="避坑示例">「苹果：水果」别纠结手机品牌义</td></tr>
            <tr><td data-label="核心原则"><b>② 先横后纵</b></td><td data-label="操作要求">先看横向（词间逻辑）；选不出唯一再看纵向（词性/范畴/色彩）</td><td data-label="避坑示例">「西瓜：水果」先定种属，再纵向比具体领域</td></tr>
            <tr><td data-label="核心原则"><b>③ 先整体后局部</b></td><td data-label="操作要求">先把冒号前后当整体比逻辑；无解再拆字/拆词</td><td data-label="避坑示例">「铁路：公路」先看并列；无解才拆词（如「是古：非今」）</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="tip">
          <b>横向定不出唯一答案怎么办？</b>→ 走「<b>纵向对比</b>」：比同一范畴（抽象/具体、同一领域、内/外、积极/消极）、比人工与自然、比词性与语法结构（详见文末「易错点与做题纪律」）。
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 先横后纵（反义维度）<span className="src">核心原则真题示范</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>吝啬：大方</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 贪婪：善良</li>
            <li><b>B.</b> 节约：浪费</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">横向看，「吝啬」与「大方」是<b>反义关系</b>，且两者都在评价「对待财物的态度」同一维度。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项「节约」与「浪费」围绕同一维度（用度/财物）构成反义，且同为常见评价词。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v"><b>A</b> 项「贪婪」强调贪求无厌，「善良」强调品德仁厚，二者不在同一语义维度上，构不成反义。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 B</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 先整体后局部<span className="src">核心原则真题示范</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>声东：击西</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 围魏：救赵</li>
            <li><b>B.</b> 说东：道西</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">先整体看：「声东」（制造假象）是为了「击西」（真实攻击），前者是手段、后者是<b>目的</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项「围魏」是手段、「救赵」是目的（围攻魏国以解赵国之围），整体目的关系一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v"><b>B</b> 项「说东」「道西」仅是两个并列动作（东拉西扯），不存在手段与目的关系（不可因字面含「东/西」就误选）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 A</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
