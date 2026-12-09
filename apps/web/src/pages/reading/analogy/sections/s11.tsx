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
 * 三 · 3 加工关系
 *
 * @returns 该节正文。
 */
export default function S13(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        原材料与成品的转化关系。二级辨析高频考<b>物理变化 vs 化学变化</b>、<b>是否必要原材料</b>、<b>是否唯一原材料</b>。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>原材料经过加工制造成成品——能造句「<b>用原材料加工做成成品</b>」。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　树木：纸张　布：衣服　粮食：酒　面团：馒头
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 物理变化 vs 化学变化<span className="src">2021 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>布：衣服</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 牛奶：酸奶</li>
            <li><b>B.</b> 粮食：酒</li>
            <li><b>C.</b> 木材：餐桌</li>
            <li><b>D.</b> 朱古力：巧克力</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">布经剪裁缝制成衣服，属于加工关系中的<b>物理变化</b>（无新物质生成）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项木材经切割组装制成餐桌，同样属于无新物质生成的物理加工。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项牛奶发酵成酸奶、<b>B</b> 项粮食酿造成酒均涉及发酵（化学变化）；<b>D</b> 项朱古力就是巧克力（全同关系）。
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
        <BlockTitle>2. 二级辨析 ①：物理变化 vs 化学变化</BlockTitle>
        <Callout variant="formula">
          <span className="formula">物理变化（无新物质生成）</span>　雕刻、研磨、组装、拆解、剪裁、织造、晒干脱水<br />
          <span className="formula">化学变化（有新物质生成）</span>　燃烧、发酵、酿造、氧化、冶炼、生锈
        </Callout>
      </Block>

      <Block>
        <BlockTitle>3. 二级辨析 ②：是否为必要原材料</BlockTitle>
        <SubPoint>缺少该原材料是否就做不出该成品。例如面团是馒头的必要原材料、棉纱是棉布的必要原材料。</SubPoint>
      </Block>

      <Block>
        <BlockTitle>4. 二级辨析 ③：是否可以为唯一原材料</BlockTitle>
        <SubPoint>成品只能用该材料制作，还是<b>左右两种材料各自都能用来做中间的成品</b>。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　塑料：盘子：陶瓷　皮革：鞋子：布料（左右均为可选原材料，各非唯一）
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 非唯一原材料（左右各可造中间）<span className="src">2024 四川</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>塑料：盘子：陶瓷</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 面粉：馅饼：肉馅</li>
            <li><b>B.</b> 皮革：鞋子：布料</li>
            <li><b>C.</b> 纸张：证书：印章</li>
            <li><b>D.</b> 简答：试题：论述</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">塑料和陶瓷都可以单独用来制作盘子，二者是<b>同一成品的可选原材料</b>（非唯一、各自成材）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项皮革和布料都可以各自用来制作鞋子，与题干或然原材料结构完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项面粉做饼皮、肉馅做馅料，两者需搭配构成馅饼而非各自单独做；<b>C</b> 项印章是加盖在证书上的工具（非原材料）；<b>D</b> 项简答与论述是试题的两种具体题型（种属并列）。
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
          📝 例题 3 · 两种可选材料造同一成品<span className="src">2025 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>石料：木材：印章</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 毛笔：墨水：书法</li>
            <li><b>B.</b> 湘绣：蜀绣：刺绣</li>
            <li><b>C.</b> 宣纸：年画：国画</li>
            <li><b>D.</b> 搪瓷：塑料：脸盆</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">石料和木材是并列的两种材料，各自都可以雕刻制作成第 3 词「印章」。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项搪瓷和塑料是并列的两种材料，各自都可以制作成「脸盆」，位置与逻辑全同。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项毛笔与墨水是配套书写工具（非两种可选原材料）；<b>B</b> 项湘绣、蜀绣都是刺绣的一种（种属关系）；<b>C</b> 项宣纸是国画的材料，年画与国画并列/交叉。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 D</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleHeader>
          📝 例题 4 · 脱水晾晒型物理加工<span className="src">2025 江苏</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>柿子：柿饼</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 土豆：土豆泥</li>
            <li><b>B.</b> 花生：花生糖</li>
            <li><b>C.</b> 椰子：椰子汁</li>
            <li><b>D.</b> 葡萄：葡萄干</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">柿子经<b>晾晒脱水</b>制成柿饼（无需添加其他配料，形态由鲜果变为干果）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项葡萄经晾晒脱水制成葡萄干，同样是鲜果脱水成干果的物理加工，高度一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项土豆泥需蒸熟捣碎；<b>B</b> 项花生糖需加入糖熬制（添加其他原料）；<b>C</b> 项椰子汁是从椰子中提取的汁液（组成/提取，非整体脱水）。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 D</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
