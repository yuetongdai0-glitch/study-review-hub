import type { ReactElement } from 'react'
import {
  Block,
  BlockTitle,
  Callout,
  Example,
  ExampleAnswer,
  ExampleBody,
  ExampleHeader,
  ExampleQuestion,
  PointList,
} from '@/components/content'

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
        <PointList>
          <li>
            <b>① 常态思维</b> —— 不钻牛角尖、不考虑极端生僻义，<b>按常规常识与普遍认知做题</b>。
            <div className="sub-point">考「苹果：水果」时，不要去纠结「苹果也可以是手机品牌」这类生僻理解。</div>
          </li>
          <li>
            <b>② 先横后纵</b> —— 先看<b>横向</b>（题干词与词之间）的关系；横向选不出唯一答案时，再看<b>纵向</b>（题干与选项对应位置）的词性、范畴、色彩等特征。
            <div className="sub-point">题干「西瓜：水果」先定横向为种属关系；若多个选项均为种属，再纵向比词性、具体/抽象或所属领域。</div>
          </li>
          <li>
            <b>③ 先整体后局部</b> —— 先把<b>冒号前后各自作为整体</b>比对逻辑关系；整体看不出关系时，再考虑<b>拆字 / 拆词</b>看局部。
            <div className="sub-point">「铁路：公路」先整体看为并列关系；整体无解时再拆字比对（如「是古：非今」）。</div>
          </li>
        </PointList>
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
