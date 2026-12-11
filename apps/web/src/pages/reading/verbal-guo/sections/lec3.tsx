import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

export default function Lec3(): ReactElement {
  return (
    <>
      <h3>一、反面提对策与文段无对策（只提问题）</h3>
      <div className="vg-card">
        <div className="vg-card-title">对策两大延伸考法 <span className="vg-badge vg-badge-rose">对策不万能</span></div>
        <div className="vg-grid-2">
          <div className="vg-mini">
            <strong>1. 反面提对策</strong>
            句式：<b>如果 / 若 / 一旦 + 不（缺乏）…… + 负面后果</b>（如“9点不回家就整死你”）。解题时直接<b>反推正面做法</b>即可。
          </div>
          <div className="vg-mini">
            <strong>2. 文段无对策，只阐述问题</strong>
            ① 有<b>针对性、能解决问题</b>的对策 → <b>优选</b>；<br />
            ② 若没有针对性对策 → 选<b>问题本身的准确概括</b>。
          </div>
        </div>
        <div className="vg-pitfall">
          <b>对策何时不能选（三大红线 + 选项反推法）：</b><br />
          1. <b>提问明确找问题</b>（如“文段强调的主要问题是”）→ 绝不选对策；<br />
          2. <b>对策主题词与文段不符</b> → 跑题排除；<br />
          3. <b>无中生有的万能假对策</b> → 用<b>选项反推法</b>检验：若选项说“应加强监管”，文段必须提过“监管缺失”或“加强监管”，没提过就果断排除！<br />
          ※ 隐性转折提醒：看到<b>“遗憾的是”</b>直接当作转折看，重点在后面。
        </div>
      </div>

      <h3>二、并列关系：识别标志与两大解题绝招</h3>
      <div className="vg-card">
        <div className="vg-card-title">无重点 = 都是重点 <span className="vg-badge">全面概括 / 提取共性</span></div>
        <div className="vg-tags">
          <span className="vg-kw">此外 / 另外 / 同时 / 以及 / 也 / 还</span>
          <span className="vg-kw">分号（；）</span>
          <span className="vg-kw">句式相同或相近</span>
          <span className="vg-kw">时间顺序 / 无标志多角度</span>
        </div>
        <ul>
          <li><b>高频陷阱“而”：</b>“而”既可表转折，也可表<b>并列</b>，必须结合前后内容判断（例如按时间顺序展开的多阶段认知，不能看到“而”就只看尾句）。</li>
          <li><b>常见概括用词：</b>时间顺序并列常用<b>“变迁 / 历程 / 发展”</b>；多角度并列常用<b>“多种 / 不同 / 一系列 / 各美其美”</b>。</li>
          <li><b>难题双绝招：</b><br />
            ① <b>反向排除法：</b>直接概括难时，先干掉<b>主题词错误</b>和<b>只说一面的片面项</b>，剩下的即为最优；<br />
            ② <b>“A 与 B / A 及 B”双定位法：</b>专业文段若四个选项都是“A 与 B”结构，先看选项找不同，再带着差异去文段前半段、后半段精准定位！
          </li>
        </ul>
      </div>

      <h3>三、第 3 讲精选真题演练</h3>

      <Example>
        <div className="example-tag">例 1 · 2024 浙江 · 反面提对策 + 选项紧迫词“刻不容缓”</div>
        <ExampleQuestion>
          <p>对于珊瑚礁来说，海水温度的上升会导致与之共生并提供食物的藻类的大量丧失，从而导致珊瑚礁“白化”甚至死亡。更糟糕的是，由于海洋吸收了大量的二氧化碳，海水酸化严重，珊瑚礁的生长进一步减缓。健康的珊瑚礁是 25% 以上的海洋生物的家园，并且可以保护海岸线免受风暴和侵蚀，还可以为当地社区提供经济收入和就业机会（比如旅游业）。虽然珊瑚礁在不受干扰的环境下具有较快的恢复能力，但在全球变暖的大进程下，珊瑚礁的总体数量呈现出逐年下降的趋势。据联合国环境规划署估计，世界上 25% 至 50% 的珊瑚礁已经遭到破坏，如果不大幅减少温室气体排放，到 2100 年，所有海域内的珊瑚礁都将死亡。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 导致海洋热浪发生的直接原因是温室气体排放</li>
            <li><b>B.</b> 海水温度上升将严重威胁所有海洋生物的生存</li>
            <li><b>C.</b> 减少温室气体排放以保护珊瑚礁已经刻不容缓</li>
            <li><b>D.</b> 珊瑚礁对海洋环境和人类社会都具有重大影响</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">尾句“如果不大幅减少温室气体排放，到 2100 年所有海域内的珊瑚礁都将死亡”，标准反面提对策，反推正面：必须大幅减少温室气体排放以保护珊瑚礁。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 缺失核心主题词“珊瑚礁”；B 停留在问题且“所有海洋生物”绝对化；D 停留在中间铺垫的珊瑚礁意义。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">C 用“刻不容缓”精准承接反面紧迫对策。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 2025 国考 · 反面提对策 + 宏观概括“理论高度”</div>
        <ExampleQuestion>
          <p>如果一味沉湎于琐碎的日常事务，缺乏大局观念和政治远见，不分轻重缓急，不从原则高度想问题，就会陷入事务主义。习近平总书记指出：“如果忙忙碌碌，只是机械做事，陷入事务主义，是很难提高认识和工作水平的。”这就意味着，要提高认识水平，必须走出事务主义的泥潭。毛泽东曾经指出：“庸俗的事务主义家不是这样，他们尊重经验而看轻理论，因而不能通观客观过程的全体，缺乏明确的方针，没有远大的前途，沾沾自喜于一得之功和一孔之见。”这为如何走出事务主义提供了指南针和路线图。</p>
          <p className="q-stem">这段文字认为，为避免陷入事务主义，应该：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 具有清晰明确的工作方案</li>
            <li><b>B.</b> 坚持从理论高度看待问题</li>
            <li><b>C.</b> 不断从实践中总结经验教训</li>
            <li><b>D.</b> 通过学习补齐能力素质短板</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">首句反面提对策“不从原则高度想问题就会陷入事务主义”，后文毛主席的话再从反面点透“看轻理论”不行，合起来强调要站在<b>理论高度</b>通观全局。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A“具体工作方案”格局太小；C“总结经验”与文段批评“重经验轻理论”相悖；D 无中生有。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 高度概括全段核心对策。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 2024 四川 · 隐性转折“遗憾的是”+ 针对性对策</div>
        <ExampleQuestion>
          <p>文学翻译是个复杂的工程，不能单纯追求信达雅，有时候需要译者主动求变，需要译者根据不同的文化语境，根据具体的语汇与词义及其背后的文化背景，对原文做出必要的调整。而这种必要的调整，对于译者来说，既是其主体性的体现，也是翻译的责任所在，在某种程度上，它是与原作者所进行的一种精神对话。遗憾的是，目前的情况是，一旦有翻译家被发现在其翻译作品中出现了“错误”，就会被批得一塌糊涂。这样的批评生态，实在不利于翻译家的工作以及新的翻译家的出现。</p>
          <p className="q-stem">作者通过这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 译者和译著需要读者们和评论家的宽容</li>
            <li><b>B.</b> 文学翻译有不同于一般著作的评价标准</li>
            <li><b>C.</b> 不同的文化背景给文学翻译带来障碍</li>
            <li><b>D.</b> 文学翻译需根据文化语境做必要调整</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">“遗憾的是”相当于转折！转折前说翻译需要做调整，转折后指出问题：一旦出现“错误”就被批得一塌糊涂，批评生态不利于翻译家工作。文段无对策，优选针对该批评生态的合理对策。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">D 在“遗憾的是”之前，非重点；B 未针对“批评苛刻”的问题；C 无中生有。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 精准针对“被批得一塌糊涂”提出“宽容”。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 4 · 2023 国考 · 转折提问题 + 排除并列片面项</div>
        <ExampleQuestion>
          <p>我国在改革开放后逐渐认识到保护民间文学艺术作品的重要性，并在 1990 年著作权法规定保护办法另行规定。但时隔三十余年，保护办法仍未出台。尽管如此，在著作权法颁布后，学界就民间文学艺术作品法律保护展开研究讨论，提出多种保护方案，涉及权利客体、权利主体、权利内容、保护期限、权利限制等方面的问题。当然，也有个别学者反对用著作权法保护民间文学艺术作品，主张通过公法加以保护。与此同时，国家版权局也加快推进相关立法，但因质疑声音过大而夭折。</p>
          <p className="q-stem">作者可能赞同下列哪一观点？</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 通过公法保护民间文学艺术作品是最可行的路径</li>
            <li><b>B.</b> 围绕民间文学艺术作品法律保护的争议流于表面</li>
            <li><b>C.</b> 国家版权局应就民间文学保护倾听多方面意见</li>
            <li><b>D.</b> 民间文学艺术作品法律保护缺位状态亟须改变</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">“但时隔三十余年，保护办法仍未出台”点明核心问题（保护缺位）；后文分三路并列（学界、个别学者、国家版权局）说明至今仍未落地。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 只对应个别学者（片面且绝对）；C 只对应国家版权局（片面）；B“流于表面”无中生有，且重点不是争议而是缺位。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">D“保护缺位状态亟须改变”精准呼应核心问题与针对性对策。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 2023 事业单位 · 时间顺序并列 + 识破“而”表并列</div>
        <ExampleQuestion>
          <p>从 17 世纪到 20 世纪中叶，怀旧心理一直被学界认为是由思乡病带来的痛苦甚至病理性的体验。直到 20 世纪末，西方学者才将怀旧和思乡病区分开来，他们开始注意到怀旧的积极作用，并将怀旧定义为一种正面情绪。而现代心理学对怀旧的普遍理解是：对过去的渴望和喜爱。心理学家维尔德舒特认为，怀旧是正面情绪的“储藏室”，它储藏了快乐、幸福、宁静等正面情绪。而心理学家威尔曼则认为怀旧是一种喜忧参半的情绪，它既包含回忆往昔带来的快乐，又包含“再也回不去”的失落与忧伤。</p>
          <p className="q-stem">这段文字主要说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 学界对“怀旧心理”认知的变迁</li>
            <li><b>B.</b> 以前排斥“怀旧”，如今追求“怀旧”</li>
            <li><b>C.</b> 怀旧不只有消极情绪，还有正面情绪</li>
            <li><b>D.</b> 思乡病折射出现代人的怀旧心理与真实生活</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">三个时间节点清晰呈现时间顺序并列：17 世纪到 20 世纪中叶 → 20 世纪末 → 现代心理学。此处的“而”表并列而非转折！</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B“排斥 / 追求”偷换学界认知；C 只停留在最后阶段，概括不全；D 把引入概念“思乡病”当主角。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">时间顺序并列典型概括词“变迁”。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 2024 国考 · “A 及 B”并列选项双定位法</div>
        <ExampleQuestion>
          <p>目录链主要依托区块链技术进行搭建，可将政府部门、职能机构的数据共享关系和流程上链锁定，建构起数据共享的新规则。所有的政务数据共享、业务协同行为在链上共建共管，无数据的职责会被调整，未上链的系统将被关停，从而建立起部门业务、数据、履职的全新“闭环”，解决应用与数据脱节、技术与管理失控等问题。在具体技术应用上，目录链通过数据协调机制实现数据信息高效交互，通过多点共识确保数据存储不可篡改，通过交互验证对数据计算和结果的可信度审计追溯，从而实现对数据资源目录进行全面管理和监控。</p>
          <p className="q-stem">这段文字主要介绍了目录链的：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 产生背景及共享规则</li>
            <li><b>B.</b> 数据存储及监管流程</li>
            <li><b>C.</b> 适用场景及流程体系</li>
            <li><b>D.</b> 技术依托及应用价值</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">专业文段 + 四个选项全为“A 及 B”结构，先看选项前半部分差异：产生背景 / 数据存储 / 适用场景 / 技术依托。回看文段前半段，开头直指“主要依托区块链技术进行搭建”，全段紧扣区块链技术。</div></div>
            <div className="ex-step"><span className="st-k">验证</span><div className="st-v">再看后半段“在具体技术应用上……从而实现对数据资源目录进行全面管理和监控”，恰好对应“应用价值”。A、B、C 前半段均偏离核心“区块链技术依托”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">双定位一击命中。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
