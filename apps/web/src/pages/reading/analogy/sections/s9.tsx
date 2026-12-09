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
 * 三 · 1 功能关系
 *
 * @returns 该节正文。
 */
export default function S11(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        题干出现<b>人造物品</b>时优先想功能（用 X 来干……）。高频考法包含<b>主次功能区分、反向功能、配套使用、古今先后、功能相反与单一/多重</b>。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>事物及其<b>功能用途</b>，能造句「<b>用 X 来（干）……</b>」。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　碘伏：消毒　灯：照明　台灯：装饰　棉签：碘伏：消毒
        </Callout>
        <Callout variant="tip">题干出现<b>人造产物</b>时，优先从功能、材料、组成、命名等经验常识切入。</Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 正向功能<span className="src">2025 浙江</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>消毒水：消毒</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 部队锅：部队</li>
            <li><b>B.</b> 橄榄球：橄榄</li>
            <li><b>C.</b> 葡萄酒：葡萄</li>
            <li><b>D.</b> 减脂餐：减脂</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">「用消毒水来消毒」→ 物品与<b>正向功能</b>，且功能词直接体现在名称中。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项「用减脂餐来减脂」，同样是物品与核心功能，且构词方式一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项部队锅只因历史起源得名，功能不是部队；<b>B</b> 项橄榄球因外形似橄榄命名（命名方式）；<b>C</b> 项葡萄是葡萄酒的原材料（加工关系）。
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

      <Block>
        <BlockTitle>2. 二级辨析 ①：主要功能 vs 次要功能</BlockTitle>
        <SubPoint>一物多用时，区分题干考查的是设计初衷的<b>主要功能</b>，还是衍生出来的<b>次要功能</b>。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　台灯：装饰（主要功能照明，装饰为次要）　食醋：除垢（主要功能调味，除垢为次要）
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 次要功能<span className="src">2025 浙江（68%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>台灯：装饰</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 脸盆：洗漱</li>
            <li><b>B.</b> 空调：风扇</li>
            <li><b>C.</b> 食醋：除垢</li>
            <li><b>D.</b> 蜡烛：氛围</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">台灯的主要功能是照明，「装饰」是其衍生出来的<b>次要功能</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项食醋的主要功能是调味，「除垢」是日常衍生出的次要功能，完全匹配。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项洗漱是脸盆的主要功能；<b>B</b> 项空调与风扇是两种并列家电（全异）；<b>D</b> 项蜡烛如今常用于照明或直接营造氛围，次要功能特征不如食醋除垢明确。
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
          📝 例题 3 · 次要功能经典考法<span className="src">2017 国考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>白醋：消毒</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 热水器：加热</li>
            <li><b>B.</b> 汽油：去渍</li>
            <li><b>C.</b> 白糖：调味</li>
            <li><b>D.</b> 人参：滋补</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">白醋的主要功能是调味，「消毒」属于衍生出来的<b>次要功能</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项汽油的主要功能是作燃料，「去渍」（溶解油污）属于衍生次要功能，完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项加热是热水器的主要功能；<b>C</b> 项调味是白糖的主要功能；<b>D</b> 项滋补是人参的主要功能。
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
        <BlockTitle>3. 二级辨析 ②：反向功能（针对要消除的对象）</BlockTitle>
        <SubPoint>题干不直接写功能动词，而是给工具<b>要驱除 / 阻隔 / 消除的对象</b>。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　灯：黑暗（驱散黑暗）　耳塞：噪音（阻隔噪音）　肥皂：污渍（去除污渍）
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 4 · 反向功能<span className="src">2022 广东</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>耳塞：噪音</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 书籍：知识</li>
            <li><b>B.</b> 蜡烛：光明</li>
            <li><b>C.</b> 肥皂：污渍</li>
            <li><b>D.</b> 风扇：低温</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">耳塞的功能是<b>隔绝 / 消除</b>噪音 → 工具与消除对象的<b>反向功能</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项肥皂的功能是<b>去除 / 消除</b>污渍，同样是反向功能对应。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项书籍传播/带来知识、<b>B</b> 项蜡烛带来光明，均是「正向带来」而非消除；<b>D</b> 项风扇只是加速空气流动促散热，本身不直接产生低温。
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
        <BlockTitle>4. 形式二：多个工具配套使用</BlockTitle>
        <SubPoint>两个工具<b>相互配合</b>，共同完成第 3 词所指的功能。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　棉签：碘伏：消毒　眼镜框：眼镜片　炭火：烤架：烧烤
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 5 · 配套使用实现功能<span className="src">2025 四川</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>炭火：烤架：烧烤</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 扳手：电钻：修理</li>
            <li><b>B.</b> 鞋柜：皮鞋：收纳</li>
            <li><b>C.</b> 酒精：棉签：消毒</li>
            <li><b>D.</b> 手枪：子弹：击发</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">炭火与烤架配合使用（炭火架在烤架上，前者消耗、后者承载），共同用于「烧烤」。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项酒精配合棉签（酒精蘸在棉签上）共同用于「消毒」，功能与耗材配套关系完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项扳手与电钻是各自独立使用的修理工具（无需彼此配合）；<b>B</b> 项皮鞋是被鞋柜收纳的对象；<b>D</b> 项子弹装入手枪完成「击发」（击发是工作动作本身，且多为手枪击发子弹，非「用两者完成某外部用途」）。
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
        <BlockTitle>5. 形式三：功能相似 + 时代先后</BlockTitle>
        <SubPoint>两项物品承担相同功能，但<b>前者古代出现、后者现代迭代</b>。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　马车：汽车　刻漏（水钟）：钟表　煤：石油　青铜：黄金　刺绣：缂丝
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 6 · 功能相似、古今先后<span className="src">2022 黑龙江</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>马车：汽车</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 煤：石油</li>
            <li><b>B.</b> 刻漏：钟表</li>
            <li><b>C.</b> 青铜：黄金</li>
            <li><b>D.</b> 刺绣：缂丝</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">马车与汽车功能相同（都是陆上交通工具），且<b>马车在古代、汽车在现代</b>（时代迭代）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项刻漏（古代计时水钟）与钟表（现代计时器）功能相同，且存在明确的古今替代先后顺序。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项煤与石油同为现代常用化石燃料，无古今替代关系；<b>C</b> 项青铜与黄金均为金属材料，黄金出现并不晚于青铜；<b>D</b> 项刺绣与缂丝都是传统丝织工艺，并非古今替代。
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
        <BlockTitle>6. 形式四：功能相反 vs 功能单一与多重</BlockTitle>
        <Callout variant="formula">
          <span className="formula">功能相反</span>　电风扇：电暖机　火炉：蒲扇　油门：刹车<br />
          <span className="formula">功能单一</span>　火炉：蒲扇　油门：刹车<br />
          <span className="formula">功能多重 vs 单一</span>　伞：雨衣（伞遮雨+遮阳，雨衣只防雨）　空调：暖气（空调制冷+制热，暖气只制热）
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 7 · 功能相反<span className="src">2025 四川（50%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>火炉：蒲扇</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 斗笠：蓑衣</li>
            <li><b>B.</b> 暖气：空调</li>
            <li><b>C.</b> 油门：刹车</li>
            <li><b>D.</b> 出租车：私家车</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">火炉用于取暖、蒲扇用于纳凉，二者<b>功能相反</b>，且功能单一。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项油门用于加速、刹车用于减速，功能相反且各自单一，完全对应。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项斗笠与蓑衣均主要用来防雨（功能相近）；<b>B</b> 项暖气只制热、空调可制热也可制冷（功能非纯相反）；<b>D</b> 项出租车与私家车均用于乘车出行（运营性质不同）。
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
          📝 例题 8 · 功能多重 vs 功能单一<span className="src">二级辨析拓展</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>伞：雨衣</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 空调：暖气</li>
            <li><b>B.</b> 蚊香：蚊帐</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">伞与雨衣都可防雨，但伞还能遮阳（<b>功能多重</b>），雨衣只能防雨（<b>功能单一</b>）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项空调与暖气都可制热，且空调还能制冷（多重）、暖气只能制热（单一），完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v"><b>B</b> 项蚊香与蚊帐都是防蚊用具，不存在一多重一单一的功能对比。</div>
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
          📝 例题 9 · 种属 + 功能（三项式）<span className="src">2025 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>车辆：货车：运输</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 温室气体：甲烷：二氧化碳</li>
            <li><b>B.</b> 未来产业：量子信息：研究监管</li>
            <li><b>C.</b> 自我意识：人格：心理调节</li>
            <li><b>D.</b> 绿色能源：太阳能：发电</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">货车是车辆的一种（种属），运输是货车的核心功能（功能）→ <b>种属 + 功能</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项太阳能是绿色能源的一种（种属），发电是太阳能的主要功能（功能），完全吻合。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项甲烷与二氧化碳并列，均为温室气体；<b>B</b> 项量子信息属未来产业，但「研究监管」是治理动作而非其功能；<b>C</b> 项人格与自我意识非典型种属+功能组合。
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
