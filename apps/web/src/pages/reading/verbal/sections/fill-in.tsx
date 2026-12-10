import type { ReactElement } from 'react'
import { Card, Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 语句填入：宏观按位置定作用，微观盯语法、关联词与指代。
 *
 * @returns 该节正文。
 */
export default function S6(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>题型识别：</b>设问为“填入文中画横线部分最恰当的一项是”。<b>核心抓手：</b>宏观先看空缺站位（开头总起 / 中间过渡 / 结尾总结），微观盯紧主语一致、代词指代与关联搭配。
      </p>

      <Card>
        <div className="card-title">一、按位置判断空缺作用（宏观抓手）</div>
        <table>
          <thead>
            <tr>
              <th>位置</th>
              <th>承担作用</th>
              <th>解题重点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>在开头</b></td>
              <td data-label="承担作用">总起全段 / 引出话题（含主题词）/ 转折引出观点</td>
              <td data-label="解题重点">后文展开什么 → 首句就必须精准统领或引出什么</td>
            </tr>
            <tr>
              <td><b>在中间</b></td>
              <td data-label="承担作用">承上启下 / 前对策（后文为论证）/ 提出问题（尾句给对策）</td>
              <td data-label="解题重点">既接住前文主语/概念，又引出后文代词或逻辑方向</td>
            </tr>
            <tr>
              <td><b>在结尾</b></td>
              <td data-label="承担作用">总结全文 / 得出观点 / 提出对策</td>
              <td data-label="解题重点">概括前文并呼应首句，严禁在尾句凭空引入新话题</td>
            </tr>
          </tbody>
        </table>
      </Card>

      <figure className="fig">
        <svg viewBox="0 0 640 272" role="img" aria-label="填入句在开头、中间、结尾分别承担的作用">
          <text x={320} y={24} textAnchor="middle" fontSize={14} fontWeight="700" fill="#1e293b">
            填入句的作用由“它站在哪个位置”决定
          </text>
          <text x={115} y={56} textAnchor="middle" fontSize={14} fontWeight="700" fill="#92400e">
            填在开头
          </text>
          <text x={320} y={56} textAnchor="middle" fontSize={14} fontWeight="700" fill="#92400e">
            填在中间
          </text>
          <text x={525} y={56} textAnchor="middle" fontSize={14} fontWeight="700" fill="#92400e">
            填在结尾
          </text>
          <rect x={30} y={74} width={170} height={18} rx={5} fill="#fde68a" stroke="#f59e0b" strokeWidth={1.2}></rect>
          <rect x={235} y={74} width={170} height={18} rx={5} fill="#e2e8f0"></rect>
          <rect x={440} y={74} width={170} height={18} rx={5} fill="#e2e8f0"></rect>
          <rect x={30} y={98} width={170} height={18} rx={5} fill="#e2e8f0"></rect>
          <rect x={235} y={98} width={170} height={18} rx={5} fill="#fde68a" stroke="#f59e0b" strokeWidth={1.2}></rect>
          <rect x={440} y={98} width={170} height={18} rx={5} fill="#e2e8f0"></rect>
          <rect x={30} y={122} width={170} height={18} rx={5} fill="#e2e8f0"></rect>
          <rect x={235} y={122} width={170} height={18} rx={5} fill="#e2e8f0"></rect>
          <rect x={440} y={122} width={170} height={18} rx={5} fill="#e2e8f0"></rect>
          <rect x={30} y={146} width={170} height={18} rx={5} fill="#e2e8f0"></rect>
          <rect x={235} y={146} width={170} height={18} rx={5} fill="#e2e8f0"></rect>
          <rect x={440} y={146} width={170} height={18} rx={5} fill="#fde68a" stroke="#f59e0b" strokeWidth={1.2}></rect>
          <text x={115} y={186} textAnchor="middle" fontSize={12.5} fill="#334155">
            总起 · 概括 · 引出话题
          </text>
          <text x={115} y={205} textAnchor="middle" fontSize={12.5} fill="#334155">
            （含主题词）
          </text>
          <text x={320} y={186} textAnchor="middle" fontSize={12.5} fill="#334155">
            承上启下
          </text>
          <text x={320} y={205} textAnchor="middle" fontSize={12.5} fill="#334155">
            前后句逻辑/语法要通
          </text>
          <text x={525} y={186} textAnchor="middle" fontSize={12.5} fill="#334155">
            总结 · 概括 · 对策句
          </text>
          <text x={525} y={205} textAnchor="middle" fontSize={12.5} fill="#334155">
            与首句呼应
          </text>
          <text x={320} y={240} textAnchor="middle" fontSize={13} fontWeight="700" fill="#b45309">
            宏观：空缺在哪 → 前文/后文讲了什么
          </text>
          <text x={320} y={262} textAnchor="middle" fontSize={13} fontWeight="700" fill="#b45309">
            微观：语法结构 · 关联词搭配 · 主语一致 · 代词指代
          </text>
        </svg>
        <figcaption>图：黄色条 = 空缺句位置；同一句话放在开头、中间、结尾，承担的功能截然不同</figcaption>
      </figure>

      <Example>
        <div className="example-tag">例 1 · 真题 2023 国考｜填在开头（总起句）</div>
        <ExampleQuestion>
          <p>
            ______。我们要结合我国发展需要和可能，做好我国数字经济发展顶层设计和体制机制建设。要加强形势研判，抓住机遇，赢得主动。各级领导干部要提高数字经济思维能力和专业素质……要提高全民全社会数字素养和技能，夯实我国数字经济发展社会基础。
          </p>
          <p className="q-stem">填入文中画横线部分最恰当的一项是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 数字经济事关国家发展大局</li>
            <li><b>B.</b> 要把发展数字经济自主权牢牢掌握在自己手中</li>
            <li><b>C.</b> 数字经济影响程度之深前所未有</li>
            <li><b>D.</b> 数字经济有利于推动各级资源要素快速流动</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">站位</span>
              <div className="st-v">空缺在段首，后文分述顶层设计、领导干部思维、全社会数字素养等多维宏观做法，需要一句总起重要性/大局的句子领起全文。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 落脚“自主权”，后文并未围绕自主权展开；C 侧重“影响深”、D 侧重“资源要素流动”，均无法统摄后文“顶层设计 + 干部素质 + 社会基础”的多维度举措。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A“事关国家发展大局”与后文多维度国家层面的建设举措高度呼应。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 真题 2020 江苏｜填在结尾（关联词 + 主体一致）</div>
        <ExampleQuestion>
          <p>
            群体免疫力是一种保护整个社区免受疾病侵害的手段……但是，这个模式要真正起作用，社区中接种疫苗的人必须足够多。接种疫苗的人数必须高于一个最小的百分值（学术界称之为“阈值”），群体免疫才会生效。<b>接种的社区成员越多，______。</b>
          </p>
          <p className="q-stem">填入文中画横线部分最恰当的一项是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 整个社区就越能够避免疾病的爆发</li>
            <li><b>B.</b> 才能有效阻断疾病源感染整个社区</li>
            <li><b>C.</b> 越能保护少数拒绝接种疫苗的人群</li>
            <li><b>D.</b> 整个社区的免疫模式才能发生作用</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">微观关联词：“越……越……”表正相关联动，空前为“接种的社区成员越多”，空处须接“就越……”且与首句主体“整个社区”保持一致。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B、D 用“才能”，“越……才……”关联词搭配错误；C 主体偷换为“少数拒绝接种疫苗的人群”，偏离首句“保护整个社区”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 既满足“越……越……”句式搭配，又呼应首句“保护整个社区免受疾病侵害”。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">二、微观盯细节（六条硬尺子）</div>
        <ul className="check">
          <li><b>语法结构一致：</b>主谓宾搭配顺畅，前后分句结构尽量对称。</li>
          <li><b>逻辑关联词搭配：</b>“越…越…”“只有…才…”“只要…就…”“不是…而是…”严格配对。</li>
          <li><b>全文主语一致：</b>空缺句主语不得擅自切换成无关小主体。</li>
          <li><b>指示代词回指明确：</b>后文出现“这、其、该、两者”，空缺句里必须留出对应指代对象。</li>
          <li><b>二选一比句式：</b>意思都通时，优先选与前后文句式、节奏最接近的一句。</li>
          <li><b>前后提示不足看首句：</b>临近上下句线索不够时，必须回头呼应首句中心。</li>
        </ul>
      </Card>

      <Example>
        <div className="example-tag">例 3 · 真题 2022 国考｜填在中间（代词“两者”承上启下）</div>
        <ExampleQuestion>
          <p>
            依托数字文化资源进行新文旅业态和产品的开发，是文物古迹焕发新活力、增强吸引力的重要手段。但科技应用应有边界，即______。一旦两者有冲突，理应遵循<b>保护优先原则</b>。
          </p>
          <p className="q-stem">填入文中画横线部分最恰当的一项是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 需坚持适度开发和可持续性发展策略</li>
            <li><b>B.</b> 要把握好真实性和娱乐性之间的尺度</li>
            <li><b>C.</b> 不能过度强调沉浸式体验而忽略文化内涵</li>
            <li><b>D.</b> 不能对资源本身及其价值造成破坏或产生不良影响</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">“即”是对“科技应用应有边界”的解释；后文说“一旦两者有冲突，遵循保护优先”——“两者”指前文的“开发利用”与“文物保护”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A“适度开发”重复转折前话题；B“真实性与娱乐性”、C“沉浸式体验与文化内涵”均无法直接对应后文“保护优先”的保护底线。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">D“不能对资源本身及其价值造成破坏”正是“保护边界”，与后文“保护优先”无缝咬合。<span className="ans-pill">选 D</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h3 id="ex-fill-in">实战演练</h3>

      <Example>
        <div className="example-tag">实战 1 · 中间承上启下</div>
        <ExampleQuestion>
          <p>
            地图不仅是地理信息的载体，也是一种文化符号。______。一张老地图上，街道的名称、建筑的布局，往往记录着一座城市的变迁，承载着几代人的集体记忆。
          </p>
          <p className="q-stem">填入文中画横线部分最恰当的一项是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 它见证了一座城市的发展历程</li>
            <li><b>B.</b> 现代地图的功能则发生了转变</li>
            <li><b>C.</b> 古代地图的绘制技术十分落后</li>
            <li><b>D.</b> 人们对地图的依赖程度不断加深</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">站位</span>
              <div className="st-v">空缺在中间，前句讲“地图是文化符号”，后句紧接“老地图记录城市变迁、承载集体记忆”，须起到承上启下过渡。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 转向“现代地图”与后文“老地图”背离；C“技术落后”无中生有；D“依赖程度”脱离语境。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 用“它”承接地图，并引出下文“记录城市变迁”。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">实战 2 · 开头总起句</div>
        <ExampleQuestion>
          <p>
            ______。从敦煌莫高窟的飞天壁画，到景德镇瓷器上的青花纹样，再到江南园林的漏窗景致，这些传统元素被不断提取、重组，融入现代生活用品的设计之中。
          </p>
          <p className="q-stem">填入文中画横线部分最恰当的一项是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 传统文化正以新的形式走进现代生活</li>
            <li><b>B.</b> 中国传统艺术与西方艺术存在显著差异</li>
            <li><b>C.</b> 文化遗产保护需要法律的有力保障</li>
            <li><b>D.</b> 古代工匠的精湛技艺如今已经失传</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">站位</span>
              <div className="st-v">空缺在开头，后文“这些传统元素被提取重组、融入现代生活用品”是例证展开，首句必须总起“传统文化 + 融入现代生活”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 谈中西差异、C 谈法律保障，后文均未提及；D“已经失传”与后文“不断提取重组”矛盾。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 精准总领后文全部例证。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
