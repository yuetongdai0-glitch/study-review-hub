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
} from '@/components/content'

/**
 * 三 · 5 特征（属性）关系
 *
 * @returns 该节正文。
 */
export default function S15(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        识别信号：题干出现「<b>XX 性 / XX 化 / XX 式</b>」或形容词描述事物固有特点。核心区分：<b>必然特征 vs 或然特征</b>、<b>特征 vs 功能</b>。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>后者是事物<b>自身固有的特性</b>，能造句「<b>A 是……的</b>」。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　盐：咸　汽车：快　花：美
        </Callout>
        <Callout variant="tip">
          <b>高频信号词：</b>出现「<b>XX 性 / XX 化 / XX 式</b>」时，大概率考查特征（属性）关系。
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 「XX 性」特征属性<span className="src">2025 国考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>直观性：即时性：网络直播</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 等边性：对称性：等腰梯形</li>
            <li><b>B.</b> 公开性：权威性：行政法律</li>
            <li><b>C.</b> 周期性：延展性：机械钟摆</li>
            <li><b>D.</b> 挥发性：保温性：石棉纤维</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">「直观性」和「即时性」均是「网络直播」<b>自身必然具备的双重特征属性</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项「公开性」和「权威性」均是「行政法律」必然具备的特征属性，二者且需同时成立。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项等腰梯形只有两腰相等，不具备「等边性」；<b>C</b> 项机械钟摆具有周期性，但不具备「延展性」；<b>D</b> 项石棉纤维阻燃保温，但不具备「挥发性」。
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
        <BlockTitle>2. 二级辨析：必然特征 vs 或然特征</BlockTitle>
        <Callout variant="formula">
          <span className="formula">必然特征（一定成立）</span>　太阳：东升西落　珠峰：高耸入云<br />
          <span className="formula">或然特征（不一定成立）</span>　桃树：花团锦簇　江面：风平浪静　道路：车水马龙
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 必然特征<span className="src">2024 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>太阳：东升西落</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 珠峰：高耸入云</li>
            <li><b>B.</b> 桃树：花团锦簇</li>
            <li><b>C.</b> 江面：风平浪静</li>
            <li><b>D.</b> 道路：车水马龙</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">东升西落是太阳在地球视角下的<b>必然特征</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项高耸入云是珠穆朗玛峰的<b>必然特征</b>，完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项桃树只在花期开花、<b>C</b> 项江面也可能波涛汹涌、<b>D</b> 项道路也可能冷清畅通，三项均为<b>或然特征</b>。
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
        <BlockTitle>3. 易错点：特征与功能的区别</BlockTitle>
        <Callout variant="formula">
          <span className="formula">特征</span>　事物<b>自身具有</b>的属性（汽车：快　灯光：亮）<br />
          <span className="formula">功能</span>　<b>能用来做什么</b>——能用「用 X 来……」（汽车：载人　灯光：照明）
        </Callout>
        <Callout variant="tip">
          快速区分法：花：美（特征）vs 花：装饰（功能）；灯光：亮（特征）vs 灯光：照明（功能）。<b>能加「用…来」的是功能，加不进去的是特征。</b>
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 3 · 特征与功能辨析<span className="src">2022 联考（57%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>潮汐能：生物质能：可再生</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 洗手液：消毒液：可除菌</li>
            <li><b>B.</b> 手套：围巾：可防寒</li>
            <li><b>C.</b> 易拉罐：塑料瓶：可回收</li>
            <li><b>D.</b> 小米：核桃：可助眠</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">潮汐能与生物质能并列，「可再生」是两者<b>自身具备的属性特征</b>（不能说「用潮汐能来再生」）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项易拉罐与塑料瓶并列，「可回收」是二者自身材质带来的特征属性，而非使用功能。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项「可除菌」、<b>B</b> 项「可防寒」、<b>D</b> 项「可助眠」均可表述为「用来除菌 / 防寒 / 助眠」，均属于<b>功能</b>而非特征属性。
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
    </>
  )
}
