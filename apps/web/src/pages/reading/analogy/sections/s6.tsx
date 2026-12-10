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
  SubPoint,
} from '@/components/content'

/**
 * 二 · 6 因果关系
 *
 * @returns 该节正文。
 */
export default function S8(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        判断金句：“<b>A 导致 B</b>”。重点区分“多因一果”与“连锁因果”，二级辨析盯紧<b>人为/天然、结果好坏、是否必然</b>。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>能用“<b>导致</b>”“<b>所以</b>”造句——前者引起后者。
        </Callout>
        <DataTable>
          <thead>
            <tr>
              <th>形态</th>
              <th>结构</th>
              <th>示例</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>普通因果</b></td>
              <td data-label="结构">一因一果</td>
              <td data-label="示例">下雨：地湿　发炎：发烧</td>
            </tr>
            <tr>
              <td><b>连锁因果</b></td>
              <td data-label="结构">因 → 中间果 → 最终果</td>
              <td data-label="示例">饮酒：神志不清：车祸</td>
            </tr>
            <tr>
              <td><b>多因一果</b></td>
              <td data-label="结构">多个原因各自都能导致同一结果</td>
              <td data-label="示例">放养过密：饲喂不当：鱼病发生</td>
            </tr>
          </tbody>
        </DataTable>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 普通因果<span className="src">2025 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>发炎：发烧</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 饥饿：烧烤</li>
            <li><b>B.</b> 学习：考试</li>
            <li><b>C.</b> 祭祀：缅怀</li>
            <li><b>D.</b> 缺铁：贫血</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“发炎”会导致“发烧”，且两者均为生理病理现象 → <b>因果关系</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项“缺铁”会导致“贫血”，同样是因果关系且同属病理范畴，完全匹配。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项饥饿与烧烤无必然因果；<b>B</b> 项学习与考试非因果（可为顺承或目的）；<b>C</b> 项祭祀是为了缅怀先人（目的关系）。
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
          📝 例题 2 · 结果状态在前、原因在后<span className="src">2025 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>衰弱：噪声：听力</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 锻炼：饮食：健康</li>
            <li><b>B.</b> 杠杆：重力：质量</li>
            <li><b>C.</b> 降低：摩擦：速度</li>
            <li><b>D.</b> 气候变暖：冰层融化：环境</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“噪声”会导致“听力”“衰弱”→ 语序为“<b>结果变化 + 原因 + 作用对象</b>”。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项“摩擦”会导致“速度”“降低”→“降低（结果变化）+ 摩擦（原因）+ 速度（对象）”，词序与因果方向全同。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项锻炼与饮食都是促进健康的途径（手段+结果）；<b>B</b> 项物理要素无此因果动宾结构；<b>D</b> 项气候变暖导致冰层融化，语序为“因→果→宏观领域”。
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
        <BlockTitle>2. 二级辨析 ①：多因一果 vs 连锁因果</BlockTitle>
        <SubPoint>三词因果题先判前两个词的关系：是<b>各自都能独立导致第 3 词</b>（多因一果），还是<b>第 1 词引发第 2 词再引发第 3 词</b>（连锁因果）。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　放养过密：饲喂不当：鱼病发生　地基下沉：结构老化：房屋倾斜
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 3 · 多因一果<span className="src">2024 国考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>放养过密：饲喂不当：鱼病发生</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 任务繁重：临时加班：积劳成疾</li>
            <li><b>B.</b> 材料审核：实地考核：评估通过</li>
            <li><b>C.</b> 地基下沉：结构老化：房屋倾斜</li>
            <li><b>D.</b> 市场饱和：利润下降：分红减少</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“放养过密”和“饲喂不当”并列，二者<b>各自都能导致</b>“鱼病发生”→ <b>多因一果</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项“地基下沉”与“结构老化”各自都能导致“房屋倾斜”，属典型多因一果。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项任务繁重→临时加班→积劳成疾（连锁因果）；<b>B</b> 项材料审核→实地考核→评估通过（流程顺承）；<b>D</b> 项市场饱和→利润下降→分红减少（连锁因果）。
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
        <BlockTitle>3. 二级辨析 ②：原因是人为还是天然</BlockTitle>
        <SubPoint>起因是<b>人的主观行为</b>，还是<b>客观自然现象</b>（题干出现自然现象时常考此辨析）。</SubPoint>
        <Callout variant="formula">
          <span className="formula">天然原因</span>　温室效应：冰山融化：海面上升　连日降雪：道路结冰：出行困难<br />
          <span className="formula">人为原因</span>　博览群书：视野开阔：见解深刻　刻苦训练：技能提高：获得金牌
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 4 · 原因是人为还是天然<span className="src">2025 江苏</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>温室效应：冰山融化：海面上升</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 博览群书：视野开阔：见解深刻</li>
            <li><b>B.</b> 连日降雪：道路结冰：出行困难</li>
            <li><b>C.</b> 电闪雷鸣：狂风大作：沙尘肆虐</li>
            <li><b>D.</b> 刻苦训练：技能提高：获得金牌</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">温室效应 → 冰山融化 → 海面上升为连锁因果，且起点是<b>自然现象</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项连日降雪（自然现象）→ 道路结冰 → 出行困难，连锁因果且起因天然，完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项（博览群书）、<b>D</b> 项（刻苦训练）起点均为人的行为；<b>C</b> 项电闪雷鸣与狂风大作多为伴生/并列气象现象，并非严格连锁因果。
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
        <BlockTitle>4. 二级辨析 ③：结果是好的还是坏的</BlockTitle>
        <SubPoint>若多个选项都是因果关系，再比对<b>结果的感情色彩 / 利弊方向</b>是否一致。</SubPoint>
        <Callout variant="formula">
          <span className="formula">坏结果</span>　酒后驾车：交通事故<br />
          <span className="formula">好结果</span>　春雨绵绵：五谷丰登
        </Callout>
        <Callout variant="warn">此维度易被漏看：因果关系相同时，务必检查“好结果 vs 坏结果”是否匹配。</Callout>
      </Block>

      <Block>
        <BlockTitle>5. 二级辨析 ④：结果是否必然发生</BlockTitle>
        <SubPoint>原因出现后，结果是<b>必然发生</b>（客观规律），还是<b>或然发生</b>（不一定发生）。</SubPoint>
        <Callout variant="formula">
          <span className="formula">必然因果</span>　摩擦物体：产生热量　嗜烟酗酒：损害健康　春天播种：秋天收获　刻苦勤奋：成绩优秀<br />
          <span className="formula">或然因果</span>　认识错误：改正缺点
        </Callout>
      </Block>
    </>
  )
}
