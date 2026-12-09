import type { ReactElement } from 'react'
import {
  Block,
  BlockTitle,
  Callout,
  DataTable,
  Example,
  ExampleAnswer,
  ExampleBody,
  ExampleHeader,
  ExampleQuestion,
  PointList,
  SubPoint,
} from '@/components/content'

/**
 * 备考认知 · 考查形式 · 做题流程
 *
 * @returns 该节正文。
 */
export default function S1(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        题型定位：题干短小易读、作答节奏快，但<b>考点细碎且常结合常识考查</b>。核心破题路径：<b>先定关系 → 造句兜底 → 二级辨析</b>。
      </div>

      <Block>
        <BlockTitle>1. 提分必须突破的 3 件事</BlockTitle>
        <PointList>
          <li>
            <b>务必明确核心原则</b>——常态思维、先横后纵、先整体后局部。
          </li>
          <li>
            <b>弱化主观语感，强化常考考点识别</b>——先认准「关系类型」，不凭第一印象猜答案。
          </li>
          <li>
            <b>边做题边积累常识</b>——地名别称、历史人物、成语典故、动植物分类，积累得越多越稳。
          </li>
        </PointList>
      </Block>

      <Block>
        <BlockTitle>2. 考查形式（三种出题壳子）</BlockTitle>
        <DataTable>
          <thead>
            <tr>
              <th>形式</th>
              <th>样子</th>
              <th>要点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>两项式</b></td>
              <td data-label="样子">龋齿 : 嗜食甜品</td>
              <td data-label="要点">最常见，两个词直接比</td>
            </tr>
            <tr>
              <td><b>三项式</b></td>
              <td data-label="样子">路由器 : 连接 : 网络</td>
              <td data-label="要点">三个词两两看，先定 A 与 B、再看 B 与 C</td>
            </tr>
            <tr>
              <td><b>括号式</b></td>
              <td data-label="样子">桌子 之于（　）相当于 车轮 之于（　）</td>
              <td data-label="要点">把选项代入变成两个两项式，验证前后关系对称</td>
            </tr>
          </tbody>
        </DataTable>
        <Callout variant="tip">三项式与括号式本质都是「两项式的组合」—— 拆成两两配对逐个验证即可。</Callout>
      </Block>

      <Block>
        <BlockTitle>3. 做题流程（顺序固定，别乱）</BlockTitle>
        <Callout variant="formula">
          <span className="formula">① 先用常考关系解题</span>（直接定关系 ／ 通过造句辅助定关系）<br />
          <span className="formula">② 无关系、或判断不出关系 → 再用造句法</span><br />
          <span className="formula">③ 关系定下来后 → 才轮到二级辨析</span>
        </Callout>
        <Callout variant="warn">
          <b>两条纪律（最容易踩坑）：</b><br />
          ① <b>不能跳过基础考点直接用二级辨析</b>——一定要先用基础考点解题，<b>无唯一项</b>时再走二级辨析。<br />
          ② <b>条件关系有优先级</b>——题干出现明显条件提示词（则、就、必、不…不、才），<b>优先</b>考虑条件关系；无明显提示词时，<b>不要硬找隐含条件</b>，看出什么关系就用什么关系。
        </Callout>
      </Block>

      <Block>
        <BlockTitle>4. 考点家族速览</BlockTitle>
        <DataTable>
          <thead>
            <tr>
              <th>家族</th>
              <th>包含考点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>核心原则</b></td>
              <td data-label="包含考点">常态思维 · 先横后纵 · 先整体后局部</td>
            </tr>
            <tr>
              <td><b>逻辑关系（8 类）</b></td>
              <td data-label="包含考点">全同 · 全异 · 种属 · 交叉 · 顺承 · 因果 · 目的 · 条件</td>
            </tr>
            <tr>
              <td><b>经验常识（8 类）</b></td>
              <td data-label="包含考点">功能 · 组成 · 加工 · 命名 · 特征 · 职业 · 位置 · 依据</td>
            </tr>
            <tr>
              <td><b>言语关系（7 类）</b></td>
              <td data-label="包含考点">近反义 · 结合逻辑关系 · 词句结构 · 释义 · 指代象征 · 成语拆分 · 长诗句</td>
            </tr>
            <tr>
              <td><b>造句法</b></td>
              <td data-label="包含考点">看不出常考关系时的兜底办法（少加字、对齐方向）</td>
            </tr>
          </tbody>
        </DataTable>
        <Callout variant="key">
          <b>名词集合信号：</b>题干出现多个名词 → 优先往<b>全同、全异、种属、交叉</b>四个外延关系里想。
        </Callout>
        <Callout variant="tip">
          考前刷题时按「逻辑 → 常识 → 言语」三线归类错题，结合高频考点清单回看，熟练度会快速提升。
        </Callout>
      </Block>

      <Block>
        <BlockTitle>5. 补充考点：纯常识（公式类）</BlockTitle>
        <SubPoint>
          题干看不出语义关系、而是考查<b>初高中基础公式</b>（物理、经济、数学）时，先还原公式，再比对运算结构（积 / 差 / 商）。
        </SubPoint>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 纯常识（公式）<span className="src">2024 浙江事业单位</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>质量：密度：体积</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 利润：售价：进价</li>
            <li><b>B.</b> 位移：速度：时间</li>
            <li><b>C.</b> 浓度：溶液：溶质</li>
            <li><b>D.</b> 集合：子集：元素</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">物理量公式关系：质量 = 密度 × 体积，即「第一项 = 第二项 × 第三项」（两侧相乘）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项「位移 = 速度 × 时间」，同样满足第一项等于后两项之积，结构完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 利润 = 售价 − 进价（差值关系）；<b>C</b> 浓度 = 溶质 ÷ 溶液（商的关系，且顺序不符）；<b>D</b> 集合、子集、元素为包含与组成关系，无数学运算公式。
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
    </>
  )
}
