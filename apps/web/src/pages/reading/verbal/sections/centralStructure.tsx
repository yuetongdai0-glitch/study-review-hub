import type { ReactElement } from 'react'
import { Card, Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 中心理解（上）：33555 前半部分 —— 三类文段、三个关键信息、五种引出话题。
 *
 * @returns 该段正文。
 */
export default function CentralStructure(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>题型识别：</b>设问为「这段文字主要说明 / 意在强调 / 主旨是」。<b>核心抓手：</b>「33555」定结构位置（先判文段类型与关键信息，再找话题与对策落点），「264111」排选项验真伪。
      </p>

      <div className="highlight">
        <strong>核心口诀：33555 + 264111</strong>
        <br />
        33555 ＝ 3 类文段 + 3 关键信息 + 5 引出话题 + 5 对策表达 + 5 行文结构
        <br />
        264111 ＝ 2 出处 + 6 有误 + 4 大类 + 1 正确 + 1 比较 + 1 验证
      </div>

      <h3 id="structure">一、33555 结构分析</h3>

      <div className="num-grid">
        <div className="num-item">
          <div className="num">3</div>
          <div className="label">三类文段</div>
          <div className="desc">说理类 / 科普类 / 新闻类</div>
        </div>
        <div className="num-item">
          <div className="num">3</div>
          <div className="label">三个关键信息</div>
          <div className="desc">高频词 / 主体 / 首句</div>
        </div>
        <div className="num-item">
          <div className="num">5</div>
          <div className="label">五种引出话题</div>
          <div className="desc">开门见山 / 转折对比 / 背景引出 / 由大引小 / 设问引出</div>
        </div>
        <div className="num-item">
          <div className="num">5</div>
          <div className="label">五种对策表达</div>
          <div className="desc">祈使建议 / 禁止型 / 逻辑关联词 / 必要条件 / 语义表对策</div>
        </div>
        <div className="num-item">
          <div className="num">5</div>
          <div className="label">五种行文结构</div>
          <div className="desc">后对策 / 前对策 / 总分分总 / 并列大并列 / 二层结构</div>
        </div>
      </div>

      <h4>① 三类文段及解题原则</h4>
      <div className="tbl-scroll-x">
        <table>
          <thead>
            <tr>
              <th>文段类型</th>
              <th>特征</th>
              <th>常见问法</th>
              <th>解题原则</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="badge badge-orange">说理类</span></td>
              <td data-label="特征">阐述作者观点、态度或解决措施</td>
              <td data-label="常见问法">主旨是什么、意在说明 / 强调什么</td>
              <td data-label="解题原则">原文有对策优先选对策；有观点选观点；纯问题则概括问题或合理延伸对策</td>
            </tr>
            <tr>
              <td><span className="badge badge-green">科普类</span></td>
              <td data-label="特征">客观介绍原理、现象、科学知识</td>
              <td data-label="常见问法">主要介绍 / 讲了什么、最适合的概括是</td>
              <td data-label="解题原则">选<b>中性、客观</b>的概括项，不硬选无依据的对策项</td>
            </tr>
            <tr>
              <td><span className="badge badge-blue">新闻类</span></td>
              <td data-label="特征">报道新事件、新突破、新发现</td>
              <td data-label="常见问法">主要讲了什么、意在强调什么</td>
              <td data-label="解题原则">突出一个<b>「新」</b>：抓住新状况、新成绩、新发现</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Example>
        <div className="example-tag">例 1 · 说理类（有对策选对策）</div>
        <ExampleQuestion>
          <p>
            一些地方在推进政务服务改革时，热衷于开发 APP、上线小程序，却忽视了后台数据的打通。群众办事依然要在多个系统之间反复注册、重复提交材料。这种“指尖上的形式主义”，表面看是技术问题，根子在于部门之间的数据壁垒。要让数字化真正便民，就必须打破部门本位，推动数据共享。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 政务 APP 存在重复注册的问题</li>
            <li><b>B.</b> 推进政务服务数字化需打破数据壁垒</li>
            <li><b>C.</b> “指尖上的形式主义”表现多样</li>
            <li><b>D.</b> 群众对政务服务改革抱有很高期待</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">前文指出「数据不通、重复注册」的问题根源，末句用「要……就必须……」给出针对性对策，属说理类文段。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A、C 停留在「问题表现」层面（非重点出处）；D「期待很高」无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 精准对应尾句「打破部门本位，推动数据共享」的对策。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 科普类（选中性客观概括）</div>
        <ExampleQuestion>
          <p>
            蜜蜂的“8 字舞”是一种独特的交流方式。研究表明，工蜂通过舞蹈的方位角指示蜜源相对于太阳的方向，通过舞蹈持续的时间和摆动频率传递距离信息。在黑暗的蜂巢中，同伴依靠触角和体表感受器接收这些振动信号，从而准确定位蜜源。
          </p>
          <p className="q-stem">这段文字主要介绍的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 蜜蜂如何通过舞蹈传递蜜源信息</li>
            <li><b>B.</b> 蜜蜂应该进一步提高采蜜效率</li>
            <li><b>C.</b> 蜜蜂的舞蹈是自然界最复杂的语言</li>
            <li><b>D.</b> 蜂群分工对蜂蜜产量的影响</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">定性</span>
              <div className="st-v">全文客观介绍蜜蜂「8 字舞」传递方向与距离信息的机制，属科普说明类，应选中性客观概括。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 为主观对策项，与科普文无关；C「最复杂」绝对化且无中生有；D「蜂蜜产量」原文未提。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 客观准确概括蜜蜂通过舞蹈传递蜜源方向与距离的机制。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 新闻类（突出「新」）</div>
        <ExampleQuestion>
          <p>
            长期以来，深海被视为生命的禁区。近日，我国“奋斗者”号载人潜水器在马里亚纳海沟完成多次下潜，科研人员首次在万米海底发现了多种此前未被记录的深海生物，并成功获取了珍贵的样品。这一发现为研究深海生命的适应机制提供了全新线索。
          </p>
          <p className="q-stem">这段文字主要介绍的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 深海生物面临的极端生存环境</li>
            <li><b>B.</b> 我国深海探测取得的新发现</li>
            <li><b>C.</b> 深海生命适应极端环境的机制</li>
            <li><b>D.</b> 马里亚纳海沟的形成原因</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">新闻类抓「新」字：导语「近日……首次在万米海底发现了……提供了全新线索」即为核心信息。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 属首句背景；C「适应机制」只是未来研究的线索方向，文中并未介绍具体机制；D「形成原因」无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 突出我国深海探测「新发现」这一新闻核心。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h4>② 三个关键信息</h4>
      <Card>
        <table>
          <thead>
            <tr>
              <th>关键信息</th>
              <th>识别方法</th>
              <th>实战作用</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>高频词</b></td>
              <td data-label="识别方法">文段中反复出现的实词或核心短语</td>
              <td data-label="实战作用">锁定主题词，正确选项通常紧贴高频词</td>
            </tr>
            <tr>
              <td><b>主体</b></td>
              <td data-label="识别方法">句子主语与核心论述对象（讲谁、说什么事）</td>
              <td data-label="实战作用">选项主体必须与文段一致，防止扩大或偷换主体</td>
            </tr>
            <tr>
              <td><b>首句</b></td>
              <td data-label="识别方法">首句定下的谈论范围（谁的什么事）</td>
              <td data-label="实战作用">把握全文话题方向，区分背景与正题</td>
            </tr>
          </tbody>
        </table>
      </Card>

      <Example>
        <div className="example-tag">例 4 · 高频词定主题</div>
        <ExampleQuestion>
          <p>
            城市的地下管网被称为“城市的良心”。近年来，多地遭遇暴雨内涝，暴露出管网建设的短板：标准偏低、老化严重、雨污混流。补齐管网短板，需要摸清家底、提高标准，也需要改变“重地上、轻地下”的政绩观。只有把管网真正当成城市的生命线，城市才能在极端天气面前站稳脚跟。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 城市地下管网建设亟待补齐短板</li>
            <li><b>B.</b> 暴雨内涝是城市面临的普遍问题</li>
            <li><b>C.</b> 政绩观是影响城市发展的根本因素</li>
            <li><b>D.</b> “城市生命线”的概念正在发生变化</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">高频词「管网」「短板」「城市」反复出现，末尾用「只有……才……」给出对策。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 仅对应首句背景；C「根本因素」绝对化且偏离「管网建设」主题；D 偷换概念。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 同时命中高频词「城市地下管网」「短板」与对策重心。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 首句定方向</div>
        <ExampleQuestion>
          <p>
            长期以来，人们习惯把“记忆”看作存储在大脑某个区域的静态档案。然而，神经科学的研究显示，每次回忆都是一次重构：大脑会根据当下的情境和信息，重新拼装出这段经历。这意味着记忆并不可靠，目击者证词出现偏差也就并不奇怪。
          </p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 记忆是一种动态重构的过程</li>
            <li><b>B.</b> 目击者证词的取证程序存在漏洞</li>
            <li><b>C.</b> 长期以来的记忆理论已被完全推翻</li>
            <li><b>D.</b> 大脑不同区域分别承担不同的记忆功能</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">首句围绕「记忆」性质展开，随后用「然而」转折否定静态档案说，点明核心新知：每次回忆都是一次重构。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 属末句延伸例子（非主旨），且「取证程序漏洞」无中生有；C「完全推翻」绝对化；D 退回被否定的旧认知。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 准确提炼转折后的核心论断。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 主体与高频词一致</div>
        <ExampleQuestion>
          <p>
            在数字化浪潮下，许多传统手工艺面临传承困境，一些老手艺甚至后继无人。近年来，不少非遗项目借助短视频平台重新走进大众视野。短视频不仅降低了传播门槛，也让年轻一代参与到非遗的再创作中，这种“活态传承”正在为传统手艺注入新的生命力。
          </p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 传统手工艺的传承正面临严峻挑战</li>
            <li><b>B.</b> 短视频平台助力非遗的活态传承</li>
            <li><b>C.</b> 年轻一代是非遗传承的主要力量</li>
            <li><b>D.</b> 数字化浪潮改变了大众的审美</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">高频主体为「短视频」与「非遗/传统手艺传承」，首句困境只是引入背景，后两句展开短视频平台对非遗活态传承的积极作用。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 停留在首句背景；C 把「参与再创作」偷换为「主要力量」；D「改变大众审美」无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 主体与重点均贴合后两句中心。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h4>③ 五种引出话题方式</h4>
      <table>
        <thead>
          <tr>
            <th>引出方式</th>
            <th>语言特征</th>
            <th>阅读策略</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>开门见山</b></td>
            <td data-label="语言特征">首句直接抛出论述对象与核心话题</td>
            <td data-label="阅读策略">精读首句关键词，预判下文围绕其展开</td>
          </tr>
          <tr>
            <td><b>转折对比引出</b></td>
            <td data-label="语言特征">用「过去…如今… / 虽然…但…」对比导入</td>
            <td data-label="阅读策略">重点常在转折后，直接引出观点、问题或前对策</td>
          </tr>
          <tr>
            <td><b>背景知识引出</b></td>
            <td data-label="语言特征">先铺陈历史/宏观背景，再切入正题</td>
            <td data-label="阅读策略"><b>背景不重要可略读</b>，选项出自背景层直接排</td>
          </tr>
          <tr>
            <td><b>由大引小</b></td>
            <td data-label="语言特征">从大集合（全球/行业）收束到特定小对象</td>
            <td data-label="阅读策略">被引出的具体对象并非例子，而是全文唯一主体</td>
          </tr>
          <tr>
            <td><b>设问引出</b></td>
            <td data-label="语言特征">开头提出疑问（为什么… / 如何…）</td>
            <td data-label="阅读策略">重点盯紧下文对设问的直接回答</td>
          </tr>
        </tbody>
      </table>

      <Example>
        <div className="example-tag">例 7 · 开门见山引出话题</div>
        <ExampleQuestion>
          <p>
            算法推荐正在重塑人们获取信息的方式。它通过分析用户的浏览记录，把用户可能感兴趣的内容推到眼前，从而大幅降低了信息获取的成本。但与此同时，用户也被困在了由自己偏好编织的“信息茧房”之中。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 算法推荐带来了“信息茧房”问题</li>
            <li><b>B.</b> 信息获取成本正在不断降低</li>
            <li><b>C.</b> 用户浏览记录属于个人隐私</li>
            <li><b>D.</b> 算法技术是信息时代的基础设施</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">首句开门见山锁定话题「算法推荐」，次句说便利，末句用「但与此同时」转折指向核心问题：「信息茧房」。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 出自转折前铺垫；C、D 原文未提及，属于无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 兼顾主体「算法推荐」与转折后重点「信息茧房」。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 8 · 转折对比引出观点</div>
        <ExampleQuestion>
          <p>
            过去，我们评价一座城市，往往看它的高楼大厦和 GDP 增速；而现在，越来越多的城市开始把“15 分钟生活圈”、口袋公园、社区食堂写进规划。这种转变说明，城市发展的评价标尺正在从“规模”转向“人的感受”。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 城市评价标尺正从规模转向人的感受</li>
            <li><b>B.</b> 高楼大厦不再是城市发展的标志</li>
            <li><b>C.</b> 口袋公园能满足居民的休闲需求</li>
            <li><b>D.</b> 城市规划应当避免盲目追求 GDP</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">用「过去……而现在……」对比引出转变，尾句「这种转变说明」直接亮明核心观点。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B「不再是」绝对化；C 只抓例证中「口袋公园」一项；D 属主观引申，非文段直接观点。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 同义转述尾句核心论断。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 9 · 背景铺垫可略读</div>
        <ExampleQuestion>
          <p>
            从殷商甲骨到战国简帛，从敦煌写卷到明清方志，中华文明留下了浩如烟海的文献遗产。然而，纸张酸化、虫蛀霉变、战火兵燹，让大量古籍处于损毁边缘。近年来，随着古籍数字化工程的推进，这些脆弱的文明载体正以另一种方式获得新生。
          </p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 古籍数字化让文献遗产得以重生</li>
            <li><b>B.</b> 中华文献遗产的数量浩如烟海</li>
            <li><b>C.</b> 纸质文献很难实现长期保存</li>
            <li><b>D.</b> 古籍保护应主要依靠物理修复</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">前两句为文献数量与损毁隐患的背景铺垫，可快速略读；重点落在末句新态势：「古籍数字化工程让文献载体获得新生」。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B、C 均出自背景铺垫层；D「主要依靠物理修复」与文中「数字化获得新生」背道而驰。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 精准抓住末句重点。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 10 · 由大引小定主体</div>
        <ExampleQuestion>
          <p>
            当前，全球能源结构正在经历深刻调整，可再生能源占比持续提升。在这一进程中，光伏产业成为各国竞相布局的重点领域。我国光伏产业从“三头在外”起步，经过十余年攻关，如今在硅片、电池片等环节均占据全球领先地位。
          </p>
          <p className="q-stem">这段文字主要介绍的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 我国光伏产业由弱到强的发展历程</li>
            <li><b>B.</b> 全球能源结构调整的整体趋势</li>
            <li><b>C.</b> 可再生能源占比持续提升的原因</li>
            <li><b>D.</b> 各国在光伏领域的竞争格局</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">从「全球能源结构」大背景逐步收束至「各国光伏」再到「我国光伏产业」，由大引小锁定的特定对象「我国光伏产业」才是全文主体。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 停留在引子背景；C 无中生有；D「各国竞争格局」文中未对比展开。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 紧扣「我国光伏产业」这一真正主语及其从弱到强的过程。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 11 · 设问引出（重点看回答）</div>
        <ExampleQuestion>
          <p>
            为什么有些人明明睡够了八小时，白天依然昏昏欲睡？睡眠医学研究发现，睡眠质量并不完全取决于时长，还与睡眠周期的完整性密切相关。如果频繁在深睡阶段被打断，即便睡满八小时，大脑也无法得到充分修复。
          </p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 睡眠时长并非衡量睡眠质量的唯一标准</li><li><b>B.</b> 现代人普遍存在睡眠周期紊乱的问题</li>
            <li><b>C.</b> 深睡阶段被打断会直接导致失眠</li><li><b>D.</b> 睡眠医学研究取得了重要进展</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">首句设问，紧接第二句直接作答：「睡眠质量并不完全取决于时长，还与睡眠周期的完整性密切相关」。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B「普遍存在」无中生有；C「导致失眠」偷换概念（原文是「无法得到充分修复」）；D 范围过泛，偏离解答重心。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 正是对设问核心回答的精准转述。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
