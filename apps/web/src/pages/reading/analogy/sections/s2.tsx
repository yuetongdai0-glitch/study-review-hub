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
 * 二 · 2 全异关系
 *
 * @returns 该节正文。
 */
export default function S4(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        同一大类下<b>互不相交</b>的两个概念。做题先判「是否同属一大类」，再走二级辨析（矛盾/反对、有无顺序、同/跨层级、动力来源、身份转化）。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>针对<b>同一类事物</b>的分类，两个概念<b>没有交集</b>。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　成年人：未成年人　香蕉：苹果　吸尘器：加湿器　土豆：香菜
        </Callout>
        <Callout variant="warn">
          注意：全异必须是<b>「同一大类下的分类」</b>——「卫生纸：猫」这类毫无共同大类的词不是考点中的全异。
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 全异关系<span className="src">2023 安徽事业单位</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>吸尘器：加湿器</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 土豆：香菜</li>
            <li><b>B.</b> 除螨仪：螨虫</li>
            <li><b>C.</b> 水晶：宝石</li>
            <li><b>D.</b> 牙签：牙齿</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">吸尘器与加湿器同属<b>家用电器</b>，功能独立、互不包含，构成<b>并列（反对全异）关系</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项土豆与香菜同属<b>食材</b>，互不包含，并列全异完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项除螨仪作用于螨虫（工具与作用对象）；<b>C</b> 项部分水晶是宝石，有交集（交叉关系）；<b>D</b> 项牙签作用于牙齿（工具与对象）。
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
        <BlockTitle>2. 第一层二级辨析：矛盾全异 vs 反对全异</BlockTitle>
        <DataTable>
          <thead>
            <tr>
              <th>类型</th>
              <th>判断标准</th>
              <th>典型示例</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>矛盾全异</b></td>
              <td data-label="判断标准">同一大类下<b>只有 2 种</b>情况（非此即彼，无第三者）</td>
              <td data-label="典型示例">成年人：未成年人　金属：非金属　男：女　生：死</td>
            </tr>
            <tr>
              <td><b>反对全异</b></td>
              <td data-label="判断标准">同一大类下除了这两者，<b>还有第 3 种</b>情况</td>
              <td data-label="典型示例">细菌：真菌（还有病毒）　蛾眉月：下弦月　苹果：香蕉</td>
            </tr>
          </tbody>
        </DataTable>
        <DataTable>
          <thead>
            <tr><th>构词特征</th><th>高频矛盾全异词对</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="构词特征"><b>是与非</b></td><td data-label="高频矛盾全异词对">合法收入：非法收入、常规问题：非常规问题、盈利：非盈利、金属：非金属</td></tr>
            <tr><td data-label="构词特征"><b>有与无</b></td><td data-label="高频矛盾全异词对">有形损耗：无形损耗、有理数：无理数、有机物：无机物</td></tr>
            <tr><td data-label="构词特征"><b>软硬 / 阴阳</b></td><td data-label="高频矛盾全异词对">软实力：硬实力、软件：硬件；阴：阳、阴离子：阳离子</td></tr>
            <tr><td data-label="构词特征"><b>真假 / 虚实</b></td><td data-label="高频矛盾全异词对">真：伪、真分数：假分数、实体经济：虚拟经济、自然光源：人造光源</td></tr>
            <tr><td data-label="构词特征"><b>单字对</b></td><td data-label="高频矛盾全异词对">曲：直、动：静、生：死、男：女</td></tr>
          </tbody>
        </DataTable>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 矛盾全异<span className="src">2022 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>非法收入：合法收入</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 期货交易：期权交易</li>
            <li><b>B.</b> 物质资本：人力资本</li>
            <li><b>C.</b> 国有经济：私营经济</li>
            <li><b>D.</b> 有偿服务：无偿服务</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">「收入」按是否合法划分，非合法即非法，只有这两种情况 → <b>矛盾全异</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项「服务」按是否有偿划分，只有有偿和无偿两种，同为矛盾全异。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 交易方式还有现货交易等；<b>B</b> 资本还有金融资本等；<b>C</b> 经济成分还有外资经济、个体经济等，三项均为反对全异。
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
          📝 例题 3 · 反对全异<span className="src">2025 联考（24% 正确率）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>细菌：真菌</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 鸳：鸯</li>
            <li><b>B.</b> 地下水：饮用水</li>
            <li><b>C.</b> 原子：电子</li>
            <li><b>D.</b> 蛾眉月：下弦月</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">细菌与真菌都是微生物下的不同类群，互不包含且还有第三类（如病毒）→ <b>反对全异</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项蛾眉月与下弦月都是月相的不同形态，互不包含且还有满月、新月等其他月相，同为反对全异。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项「鸳」与「鸯」是同一种鸟（鸳鸯）的雄雌个体（近乎矛盾全异/同一物种雌雄分称，非两种并列事物）；<b>B</b> 项地下水与饮用水有交集（交叉）；<b>C</b> 项电子是原子的组成部分（组成）。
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
        <BlockTitle>3. 二级辨析 ①：是否有顺序（及是否连续）</BlockTitle>
        <SubPoint>多个并列概念之间，<b>是否紧密衔接、有没有固定先后顺序</b>。</SubPoint>
        <Callout variant="formula">
          <span className="formula">无序并列</span>　锁骨：肋骨：坐骨（同一层级的人体骨骼）<br />
          <span className="formula">连续有序</span>　酉时：戌时：亥时（十二时辰顺序相连）　戊：己：庚（天干连续）
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 4 · 同层级并列（无包含、无先后）<span className="src">2024 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>锁骨：肋骨：坐骨</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 头脑：头皮：头发</li>
            <li><b>B.</b> 腹腔：口腔：鼻腔</li>
            <li><b>C.</b> 盲肠：大肠：直肠</li>
            <li><b>D.</b> 颈椎：胸椎：腰椎</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">锁骨、肋骨、坐骨是人体中三种并列的不同骨骼，互不包含。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项颈椎、胸椎、腰椎均为椎骨的不同部分（且同属脊柱分段骨骼，各自独立并列），最贴合题干。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项头皮在头脑外层、头发长在头皮上（位置与组成）；<b>B</b> 项腹腔（体腔大部）与口腔、鼻腔（局部通道）层级不对等；<b>C</b> 项盲肠、直肠是大肠的组成部分（组成关系）。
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
          📝 例题 5 · 有固定顺序的并列<span className="src">2022 联考（50% 正确率）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>酉时：戌时：亥时</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 立春：立秋：立冬</li>
            <li><b>B.</b> 颔联：颈联：尾联</li>
            <li><b>C.</b> 口琴：古琴：胡琴</li>
            <li><b>D.</b> 吴语：粤语：软语</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">酉、戌、亥是十二时辰中<b>紧密连续</b>的后三个时辰，既有并列又有固定先后顺序。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项颔联、颈联、尾联依次为律诗四联中的第二、三、四联，紧密连续且顺序固定。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项立春、立秋、立冬之间隔着多个节气，不相邻；<b>C</b> 项三种乐器无顺序；<b>D</b> 项吴语、粤语是方言并列，软语是形容吴语等柔和语言（非同一维度并列）。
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
          📝 例题 6 · 隐含连续顺序（天干）<span className="src">2021 联考（53%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>戊：己：庚</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 钠：镁：铝</li>
            <li><b>B.</b> 寅：卯：巳</li>
            <li><b>C.</b> 牛：虎：龙</li>
            <li><b>D.</b> 秦：汉：隋</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">戊、己、庚为十天干中第 5、6、7 位，顺序固定且<b>严格连续</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项钠（11 号）、镁（12 号）、铝（13 号）在元素周期表中紧挨着连续排列，完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项地支寅、卯、巳中间跳过了「辰」；<b>C</b> 项生肖牛、虎、龙中间跳过了「兔」；<b>D</b> 项朝代秦、汉、隋中间隔了三国两晋南北朝。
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

      <Example>
        <ExampleHeader>
          📝 例题 7 · 同一大类下的并列<span className="src">2024 山西纪委监委（60%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>卧室：书房：客厅</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 牙齿：牙龈：牙根</li>
            <li><b>B.</b> 川剧：蒲剧：锡剧</li>
            <li><b>C.</b> 桌面：桌布：桌腿</li>
            <li><b>D.</b> 教室：讲台：课桌</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">卧室、书房、客厅是住宅内功能各异的三类房间，彼此并列、互不包含。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项川剧、蒲剧、锡剧是我国不同地方的戏曲剧种，同属戏曲类，并列全异。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项牙龈包绕牙齿、牙根是牙齿组成部分；<b>C</b> 项桌面、桌腿是桌子部件，桌布是附属品；<b>D</b> 项讲台、课桌是教室内的陈设（位置/组成）。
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
        <BlockTitle>4. 二级辨析 ②：不同层级全异</BlockTitle>
        <SubPoint>一个概念是<b>「子类 / 个体」</b>，另一个是<b>「同一大类下的另一个大类」</b>，虽不在同一层级但外延互不相交。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　青蛙：哺乳动物（青蛙属两栖动物）　狗：植物　中国：发达国家　自行车：机动车　金星：恒星
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 8 · 不同层级全异<span className="src">2023 辽宁事业单位（58%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>青蛙：哺乳动物</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 软件：计算机</li>
            <li><b>B.</b> 钢琴：铜管乐器</li>
            <li><b>C.</b> 奇数：自然数</li>
            <li><b>D.</b> 火星：太阳系</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">青蛙属于两栖动物而非哺乳动物，二者属于「脊椎动物下的不同子类」，呈<b>不同层级全异</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项钢琴属于键盘乐器而非铜管乐器，与铜管乐器无交集，同为不同层级全异。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项软件是计算机系统的组成部分（组成）；<b>C</b> 项奇数是自然数的一种（种属）；<b>D</b> 项火星是太阳系的组成部分（组成）。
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
        <BlockTitle>5. 二级辨析 ③：动力来源</BlockTitle>
        <SubPoint>并列的交通工具或器械，看<b>动力来源是否一致</b>（人力 vs 机械/电力）。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　飞机：汽车 → 动力均来自「<b>非人力</b>」
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 9 · 动力来源<span className="src">2020 山东</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>飞机：汽车</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 电瓶车：自行车</li>
            <li><b>B.</b> 高铁：有轨电车</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">飞机和汽车都是并列交通工具，且均依靠<b>非人力</b>（发动机/燃料）驱动。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项高铁和有轨电车都依靠电力驱动，动力来源均为非人力，完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v"><b>A</b> 项电瓶车靠电力、自行车靠人力，动力来源不统一。</div>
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
        <BlockTitle>6. 二级辨析 ④：概念之间存在转化</BlockTitle>
        <SubPoint>并列的多个概念实质是<b>同一主体在不同阶段或身份下的转化</b>。</SubPoint>
        <Callout variant="formula">
          <span className="formula">示例</span>　孙子：父亲：祖父（同一人随辈分推进）　昨天：今天：明天（时间维度连续推移）
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 10 · 概念之间的转化<span className="src">2020 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>孙子：父亲：祖父</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 昨天：今天：明天</li>
            <li><b>B.</b> 上旬：中旬：下旬</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">孙子、父亲、祖父可由<b>同一个人</b>随人生阶段依次转化得到，既有先后又有转化属性。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项昨天、今天、明天会随时间流逝发生转化（今天的「明天」会变成明天的「今天」），属同一主体的动态转化。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v"><b>B</b> 项上旬、中旬、下旬是一个月内固定的三个时段，上旬永远不会变成中旬，不存在转化关系。</div>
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
