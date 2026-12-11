import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

export default function Lec2(): ReactElement {
  return (
    <>
      <h3>一、因果关系：结论词、三种结构与双设选项</h3>
      <div className="vg-card">
        <div className="vg-card-title">高频结论标志词 <span className="vg-badge">结论是重点</span></div>
        <div className="vg-tags">
          <span className="vg-kw">所以 / 因此 / 因而 / 故而 / 故</span>
          <span className="vg-kw">可见 / 由此可见 / 看来 / 有鉴于此</span>
          <span className="vg-kw">总之 / 综上所述 / 可以说 / 简而言之 / 换言之</span>
          <span className="vg-kw">尾句指代总结：这时候 / 这些 / 正因为如此</span>
        </div>
        <ul>
          <li><b>结论在结尾：</b>前文引入/分析，尾句结论词或指代词总结，重点就在尾句（若尾句通过“通过……”引出新做法、话题发生转变，重点同样在尾句）。</li>
          <li><b>结论在中间（两种情形）：</b>① 后文接举例/原因解释 → 重点仍在中间结论（<b>例子中的转折、非重点中的高频词均不重要</b>）；② 后文接整体转折/并列 → 结合多种关联词判断，若出现“同时”则需兼顾并列两面。</li>
          <li><b>因果文段正确选项两种设计：</b>① 直接呈现结论；② <b>“……的原因 / 缘由 / 为什么 + 结论”</b>（在因果文段中，后者概括更全面，切勿因看到“原因”就误排）。</li>
        </ul>
      </div>

      <h3>二、必要条件与正面提对策</h3>
      <div className="vg-card">
        <div className="vg-card-title">必要条件“只有 A 才 B”与四类对策标志词 <span className="vg-badge vg-badge-teal">言语高频核心</span></div>
        <p><b>必要条件：</b>“只有 A 才 B”重点在<b>只有与才中间的 A</b>（若省略“只有”，看“才 / 方能”之前的做法）。</p>
        <div className="vg-grid-2">
          <div className="vg-mini">
            <strong>① 动词/情态标志</strong>
            应该、应当、必须、需要、应、要、亟须、刻不容缓、迫在眉睫
          </div>
          <div className="vg-mini">
            <strong>② 方式手段标志</strong>
            通过 / 采取……手段、途径、措施、方式、方法、渠道
          </div>
          <div className="vg-mini">
            <strong>③ 必要前提标志</strong>
            ……是前提、基础、保障、关键
          </div>
          <div className="vg-mini">
            <strong>④ 高级/官媒表达</strong>
            负有义务、必由之路、法门之一、势在必行、要领在于
          </div>
        </div>
        <div className="vg-rule">
          <b>对策三大常考脉络：</b>① 提出问题 → 分析问题 → <b>解决问题</b>（尾句对策）；② 提出问题 → <b>给出对策</b> → 解释说明/意义效果（中间对策，效果非重点）；③ <b>开门见山提对策</b> → 后文解释说明。
        </div>
        <div className="vg-pitfall">
          <b>三大高频避坑点：</b><br />
          1. <b>识别问题标志词：</b>挑战、瓶颈、软肋、难题、滞后、不足、不合理、缺陷、风险（均为铺垫，非重点）。<br />
          2. <b>“从 A 到 B 的转变 / 把 A 转化为 B / 促进 A 向 B 转变”：</b>重点在<b>后边的 B</b>（如从“智能技术赋能”到“技术融合”，重点是技术融合；从“人口红利”向“人才红利”，重点是人才红利）。<br />
          3. <b>目标 vs 对策：</b>实现目标的<b>对策做法</b>才是重点，单纯说目标或效果（“更好服务……”“提高成绩”）均非重点。
        </div>
      </div>

      <h3>三、第 2 讲精选真题演练</h3>

      <Example>
        <div className="example-tag">例 1 · 2023 北京 · 尾句“因而”+ 主题词秒排</div>
        <ExampleQuestion>
          <p>构建和完善了中国特色社会主义法律体系之后，执行实施和适用法律规范的人员就是决定因素。如何将“死”的法律制度规定变成“活”的法治社会治理效果，努力让人民群众在每一项执法决定中感受到公平正义，这就对法治队伍建设和执法人员的复合型治理能力提出了很高的要求，因而也就要系统性、渐进性地抓好法治工作人员的现代化治理能力培养。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 中国特色社会主义法治理论取得的创新</li>
            <li><b>B.</b> 加强社会主义法治队伍能力建设的意义</li>
            <li><b>C.</b> 实现法律效果与社会效果走向统一的目标</li>
            <li><b>D.</b> 以人民为中心是中国式法治现代化的根本</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">尾句“因而也就要……”总结提对策，核心主题词是<b>法治工作人员 / 法治队伍</b>的能力培养。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A（理论创新）、C（两个效果统一）、D（以人民为中心）均缺失核心主体“法治队伍/工作人员”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 唯一精准对应法治队伍能力建设。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 2024 四川 · 尾句指代词“这时候”总结</div>
        <ExampleQuestion>
          <p>对文字信息被对方立即回复的期待，移植于面对面交谈里彼此及时回应的规则。但将现实规则转换到线上双方并不容易。交流不仅需要信息，还需要双方的面部表情、肢体语言、用词停顿、语音语调等等，这些现实里的“语境”是文字信息难以传达的。这时候，作为为数不多的语境——每条信息的间隔——就显得意味深长，特别是当我们认为对方有能力支配回复时机时。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 面对面交流中的“语境”难以移植到文字交流中</li>
            <li><b>B.</b> 文字交流中每条信息的间隔对信息交流影响较大</li>
            <li><b>C.</b> 交流时的肢体语言表达比文字的信息更重要</li>
            <li><b>D.</b> 文字信息交流的“语境”是每条信息的间隔</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">引入规则 → “但”提问题（现实语境难以传达）→ 尾句“这时候”指代总结，强调<b>每条信息的间隔</b>意味深长（非常重要）。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、C 缺核心话题“信息间隔”；D 在下定义（且原文说“为数不多的语境”之一，并非唯一语境）。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 准确体现“每条信息的间隔”对文字交流的重要影响。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 2023 国考 · 结论在中间 + 避开例子转折与非重点高频词</div>
        <ExampleQuestion>
          <p>生态修复请求分为生态修复的行为请求和费用请求，前者是为了防止生态环境权益损害的发生或扩大，请求责任人停止污染破坏行为；当被破坏的生态环境无法恢复时，请求责任人进行人工修复。如果责任人不具有修复能力或意愿，可请求责任人承担修复费用。因此，修复行为请求应作为首要诉求，在责任人不能或不愿进行修复时，才能提出修复费用请求。在司法实践中，很多公益诉讼人却往往将修复费用请求作为首要诉求，但由于诉求和判决的修复费用数额不易确定，责任主体短期内难以承担修复费用，生态修复工作很难有效开展。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 应该制定生态修复费用的分级标准</li>
            <li><b>B.</b> 修复费用请求往往很难得到有效落实</li>
            <li><b>C.</b> 应根据责任人的能力确定生态修复诉求</li>
            <li><b>D.</b> 生态修复诉讼应当首先提出修复行为请求</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">前文区分两类请求 → 中间“因此”得出核心对策：<b>修复行为请求应作为首要诉求</b> → 后文“在司法实践中，很多公益诉讼人却……”是反面举例论证。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">后文虽高频出现“修复费用”并含“却/但”，但<b>非重点中的关联词和高频词均非重点</b>，A、B 掉坑；C 缺失核心主题词“修复行为请求”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">D 直接同义替换中间结论句。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 4 · 2024 国考 · “特别是”强调 + 借助后文解释破纠结</div>
        <ExampleQuestion>
          <p>我国经济已由高速增长阶段转向高质量发展阶段，这是一个重要转变。一个时期以来，传统投资驱动的经济增长模式已经难以为继，同时经济全球化遭遇逆流，大进大出的环境条件已经变化，不可能单纯依靠出口实现经济发展质的提升。因此，必须根据我国经济发展实际情况，建立起扩大内需的有效制度，特别是要更好更充分释放消费潜力。消费作用的不断强化，能有效降低我们对出口和投资的依赖，有利于经济长远发展，促进经济内外平衡发展，实现提质增效。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 高质量的经济发展需重点平衡好质与量的关系</li>
            <li><b>B.</b> 单纯依靠出口实现经济发展的模式亟待改变</li>
            <li><b>C.</b> 释放消费潜力有利于推动经济高质量发展</li>
            <li><b>D.</b> 优化扩大内需制度是经济长远发展的关键</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">双保险锁定 C：① 中心句“因此，必须……<b>特别是</b>要更好更充分释放消费潜力”，“特别是”表强调，重点在后；② 后文整句都在论证“消费作用的不断强化”，<b>解释说明论证谁，谁就是重点</b>。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 无中生有；B 停留在问题表述；D 停留在“特别是”之前的“扩大内需制度”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">C 紧扣“特别是”及后文论证核心。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 2024 宁夏 · “从 A 到 B 的转变”重点在 B</div>
        <ExampleQuestion>
          <p>随着大数据、物联网、云计算等现代智能技术的发展，人类社会进入了智慧治理时代。智慧治理对于推进国家治理体系和治理能力现代化具有重要现实意义。当前正在推进的智慧治理面临治理效率低下、数据信息安全存隐患等困境和风险。对智慧治理面临新任务新期待的理论认识不足、主动适应不够，以及过度依赖智能技术对智慧治理的定位不准是导致困境和风险的重要原因。解决智慧治理中存在的问题，需要实现从智能技术赋能到技术融合的转变，理念融合、过程融合及目标融合是实现这一转变的重要路径。</p>
          <p className="q-stem">假如这是一篇文章的摘要，那么这篇文章的标题可能是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 迈向技术融合的智慧治理</li>
            <li><b>B.</b> 理论认识不足制约智慧治理</li>
            <li><b>C.</b> 智能技术赋能的智慧治理路径</li>
            <li><b>D.</b> 智慧治理存在的问题及成因分析</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">标准“提出问题 → 分析原因 → 解决问题”结构。尾句“需要实现从智能技术赋能到<b>技术融合</b>的转变”，“从 A 到 B”重点在后边的 <b>技术融合</b>。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B、D 停留在问题与原因；C 误选“从 A 到 B”里被转变掉的 A（智能技术赋能），典型挖坑项。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 精准命中“技术融合”+“智慧治理”。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 2025 国考 · 对策并列全面概括“科学动态调整”</div>
        <ExampleQuestion>
          <p>足够的执法权限是基层治理高效运行的必要条件。权限不足，可能导致基层执法需求与实际权力配置之间存在较大张力，让基层治理陷入“看得见的管不着”的低效治理困境；但权限如果过度下放，又可能出现“接不住、管不好”的现象。因此，一方面需要进一步完善执法目录动态调整机制和制度，确保执法职能精准划转、行政职权科学配置；另一方面需要加快完善基层执法事项基准库，建立基层执法事项指导目录，确保执法事项在基层供需精准对接、有效贯通执行、全面落实落细。</p>
          <p className="q-stem">这段文字意在强调，基层治理应：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 重视“基层执法”，提升基层执法服务效果</li>
            <li><b>B.</b> 围绕“精准赋权”，科学动态调整执法权属</li>
            <li><b>C.</b> 加快“权限下放”，精准对接基层执法需求</li>
            <li><b>D.</b> 调整“执法目录”，落实落细基层执法事项</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">前文指出“权限不足”和“过度下放”两面问题 → “因此”后用“一方面需要……另一方面需要……”提出双维度对策，主题词是<b>执法权限（权属）</b>。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 缺少主题词“执法权限”；C“加快权限下放”与原文反对“过度下放”片面冲突；D 主题词跑偏为“执法目录”，未能体现“精准赋权、科学动态调整”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 全面概括两方面对策并精准锚定“执法权属”。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
