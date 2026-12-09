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
 * 二 · 3 种属关系
 *
 * @returns 该节正文。
 */
export default function S5(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        判断金句：「<b>A 是 B（的一种 / 一个）</b>」。高频干扰是「组成关系」，三项式需区分「层层嵌套」与「一拖二并列」。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>含义：</b>小概念的外延<b>完全包含</b>于大概念之中。<br />
          <b>判断标准：</b>能顺畅造句「<b>A 是 B（的一种 / 一个）</b>」。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　单人床：床　狗：动物　劳动者：工人：瓦工　车：机动车：货车
        </Callout>
        <Callout variant="tip">三个词时，先逐级测试包容方向，警惕「大→小」与「小→大」词序颠倒。</Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 逐级种属<span className="src">2025 山东事业单位</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>劳动者：工人：瓦工</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 动物：老虎：猫</li>
            <li><b>B.</b> 车：机动车：卡车</li>
            <li><b>C.</b> 新闻：报社：新华社</li>
            <li><b>D.</b> 语言：英语：听力</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">瓦工是工人的一种，工人是劳动者的一种 → 大→中→小<b>逐级种属</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项卡车是机动车的一种，机动车是车的一种，逐级种属方向完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项猫不是老虎（二者同属猫科，并列）；<b>C</b> 项报社、新华社是机构，非新闻的种类；<b>D</b> 项听力不是英语的一种（是英语学习项目/能力）。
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

      <Block>
        <BlockTitle>2. 二级辨析 ①：小概念是特指还是泛指</BlockTitle>
        <SubPoint>
          <b>特指</b>：专有名词，指唯一确定的某个个体（如长白山：火山、巢湖：淡水湖）。<br />
          <b>泛指</b>：指代一类事物，未锁定唯一对象（如皇陵：古建筑）。
        </SubPoint>
        <Callout variant="key">
          <b>常见特指概念：山名、河流名、名人、名胜古迹、地名、国名。</b>
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 特指 / 泛指<span className="src">2023 浙江</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>长白山：火山</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 皇陵：古建筑</li>
            <li><b>B.</b> 巢湖：淡水湖</li>
            <li><b>C.</b> 连衣裙：丝绸</li>
            <li><b>D.</b> 火箭军：军人</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">长白山是一座<b>特指</b>的山名，且属于火山（特指种属）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项巢湖是<b>特指</b>的湖泊名，且属于淡水湖，特指种属关系一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项皇陵属古建筑，但「皇陵」是泛指概念（不止一座）；<b>C</b> 项丝绸是连衣裙的材料（加工关系）；<b>D</b> 项火箭军由军人组成（组成关系）。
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

      <Block>
        <BlockTitle>3. 二级辨析 ②：叠加修饰词</BlockTitle>
        <SubPoint>题干在同一核心词上<b>逐层叠加限定修饰语</b>，做题时比对每一层修饰语的维度是否一致。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　制造 → 中国制造 → 智能化中国制造（先加地域，再加技术特征）<br />
          <span className="formula">示例</span>　批评 → 自我批评 → 剖析式自我批评（先加对象，再加方式）
        </Callout>
      </Block>

      <Block>
        <BlockTitle>4. 三项式高频结构：层层嵌套 vs 一拖二并列</BlockTitle>
        <SubPoint>
          <b>层层嵌套</b>：第 3 词 ⊂ 第 2 词 ⊂ 第 1 词（古代小说 ⊂ 古代文学 ⊂ 文学）。<br />
          <b>一拖二并列</b>：第 2、3 词并列，且均属于第 1 词的具体类别（①②③、甲乙丙都是编号）。
        </SubPoint>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 3 · 层层嵌套的逐级种属<span className="src">2023 山东（61%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>文学：古代文学：古代小说</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 花：花苞：花蕊</li>
            <li><b>B.</b> 科学：基础科学：数学</li>
            <li><b>C.</b> 地球：亚洲：中国</li>
            <li><b>D.</b> 全日制大学生：大学生：学生</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">古代文学是文学的一种，古代小说是古代文学的一种 → 大→中→小层层种属。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项基础科学是科学的一种，数学是基础科学的一门，逐级种属且顺序一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项花苞、花蕊是花的组成部分（组成）；<b>C</b> 项亚洲是地球一部分、中国是亚洲一部分（组成关系）；<b>D</b> 项为「小→中→大」，词序与题干相反。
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
          📝 例题 4 · 一拖二并列（后两词同属第一词类别）<span className="src">2024 联考（51%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>编号：①②③：甲乙丙</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 热水器：进水管：出水管</li>
            <li><b>B.</b> 定价：生产成本：营销成本</li>
            <li><b>C.</b> 字母：大写字母：小写字母</li>
            <li><b>D.</b> 防晒：室内躲避：涂防晒霜</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">①②③ 和 甲乙丙 都是「编号」的具体形式，后两词并列且分别与第 1 词构成种属关系。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项大写字母与小写字母并列，且分别是「字母」的一种，逻辑结构完全吻合。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项进水管、出水管是热水器的组成部件（组成）；<b>B</b> 项生产成本、营销成本是定价的依据/构成要素，非定价的种类；<b>D</b> 项室内躲避、涂防晒霜是防晒的方式（目的/方式，非名词种属）。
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

      <Example>
        <ExampleHeader>
          📝 例题 5 · 尾缀相同的一拖二种属<span className="src">2025 联考（60%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>购票：自助购票：窗口购票</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 卖货：寄卖货物：赊卖货物</li>
            <li><b>B.</b> 灾害：抵御灾害：躲避灾害</li>
            <li><b>C.</b> 救助：提供现金：发放实物</li>
            <li><b>D.</b> 公司：银行贷款：股票筹资</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">自助购票、窗口购票都是「购票」的方式（种属并列），且后两词均在前方加修饰语、<b>保留「购票」核心词</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项寄卖货物、赊卖货物都是「卖货」的方式，且均以「卖货」为核心拓展构词，结构一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项抵御灾害、躲避灾害是对付灾害的动宾行为，不是灾害的种类；<b>C</b> 项提供现金、发放实物是救助方式，但未保留「救助」词根；<b>D</b> 项银行贷款、股票筹资是公司融资方式，非「公司」本身种类。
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
