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
  SubPoint,
} from '@/components/content'

/**
 * 二 · 5 顺承关系
 *
 * @returns 该节正文。
 */
export default function S7(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        多个行为或环节按<b>时间先后</b>依次推进。第一步永远是<b>先验顺序</b>，顺序错直接排除；再比<b>主体是否一致</b>、<b>流程是否闭环</b>。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>题干出现<b>多个有先后顺序的行为或环节</b>（缺一不可，不可倒置）。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　提交：审核：批准　确认汇率：兑换外币：支付本币
        </Callout>
        <Callout variant="warn">第一遍读选项先卡<b>时间顺序</b>——顺序颠倒的干扰项可以直接秒排。</Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 顺承关系（先卡时间顺序）<span className="src">2025 国考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>群众来访：窗口接访：调查督办</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 地面试验：点火飞行：燃料加注</li>
            <li><b>B.</b> 支付本币：兑换外币：确认汇率</li>
            <li><b>C.</b> 建造堤坝：潮汐发电：送电入户</li>
            <li><b>D.</b> 重启谈判：临时休战：边境冲突</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">先群众来访，再窗口接访，最后调查督办 → 严格按工作流程<b>先后顺承</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项先建造堤坝，再利用潮汐发电，最后送电入户，时间顺序完全合理。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项须先「燃料加注」再「点火飞行」；<b>B</b> 项须先「确认汇率」再「兑换外币」；<b>D</b> 项须先「边境冲突」再「临时休战」「重启谈判」——三项顺序全部颠倒。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 C</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 二级辨析 ①：主体是否一致</BlockTitle>
        <SubPoint>流程各环节的<b>动作发出者是不是同一个人 / 同一方</b>。</SubPoint>
        <Callout variant="formula">
          <span className="formula">主体一致</span>　学习菜谱：下厨烹饪：总结经验　通过安检：车站候车：登上列车<br />
          <span className="formula">主体不同</span>　投寄稿件：编辑排版：读者阅读　发布公告：制作标书：签订合同
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 主体是否一致<span className="src">2023 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>学习菜谱：下厨烹饪：总结经验</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 通过安检：车站候车：登上列车</li>
            <li><b>B.</b> 投寄稿件：编辑排版：读者阅读</li>
            <li><b>C.</b> 发布公告：制作标书：签订合同</li>
            <li><b>D.</b> 撰写邮件：发送邮件：回复邮件</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">学菜谱、烹饪、总结三步按时间先后发生，且均由<b>同一人</b>完成（主体一致）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项过安检、候车、登车依次顺承，且全程均为旅客同一主体，完全匹配。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项发出者依次为作者、编辑、读者（主体不同）；<b>C</b> 项通常应先发布公告再投标制作标书（且招标方与投标方主体不同）；<b>D</b> 项「回复邮件」的主体是收件对方，主体切换。
                </div>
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

      <Block>
        <BlockTitle>3. 二级辨析 ②：事情是否圆满结束</BlockTitle>
        <SubPoint>整个流程是<b>走完完整闭环</b>，还是<b>中途终止 / 变卦</b>。</SubPoint>
        <Callout variant="formula">
          <span className="formula">圆满结束</span>　预约：核实：兑换　设想：实践：总结<br />
          <span className="formula">未圆满结束</span>　招聘：培训：辞职
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 3 · 事情是否圆满结束<span className="src">2022 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>预约：核实：兑换</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 设想：实践：总结</li>
            <li><b>B.</b> 招聘：培训：辞职</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">预约 → 核实 → 兑换依次推进，且最终完成了业务目标（<b>流程圆满闭环</b>）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项设想 → 实践 → 总结同样有始有终，形成完整闭环。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v"><b>B</b> 项招聘、培训后以「辞职」告终，属于流程中途破裂、未圆满收尾。</div>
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

      <Example>
        <ExampleHeader>
          📝 例题 4 · 围绕同一对象走完全程<span className="src">2025 事业单位联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>议案提出：审议通过：公布生效</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 危险预警：紧急避让：安全驾驶</li>
            <li><b>B.</b> 按需采购：产品验收：登记入库</li>
            <li><b>C.</b> 市场监管：执法检查：责令整改</li>
            <li><b>D.</b> 问卷调查：设计量表：收集数据</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">议案提出 → 审议通过 → 公布生效，围绕<b>同一核心对象（议案）</b>依次走完标准流程。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项按需采购 → 产品验收 → 登记入库，围绕同一批采购产品依次走完入库流程，结构严密。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项「安全驾驶」是常态驾驶要求而非前两步之后的具体工序；<b>C</b> 项执法检查包含于市场监管之中，非严格先后三段；<b>D</b> 项应先设计量表再问卷调查，顺序倒置。
                </div>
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
          📝 例题 5 · 双方互动的顺承<span className="src">2023 江苏</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>挑战：应战</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 报考：录取</li>
            <li><b>B.</b> 观察：评估</li>
            <li><b>C.</b> 抚养：扶养</li>
            <li><b>D.</b> 超速：限速</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">先一方「挑战」，后另一方「应战」 → 存在先后顺序，且<b>两个动作分属不同主体、互为呼应</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项先考生「报考」，后院校「录取」，既有先后顺序又是双方互动呼应，结构一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项观察与评估通常为同一主体完成；<b>C</b> 项抚养（长辈对晚辈）与扶养（平辈）为并列法律义务；<b>D</b> 项限速是管理规定，并非在超速之后才出现。
                </div>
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
