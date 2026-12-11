import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

export default function Lec5(): ReactElement {
  return (
    <>
      <h3>一、接语选择题：通读全文 + 话题一致连贯</h3>
      <div className="vg-card">
        <div className="vg-card-title">切忌“只看尾句”！用中心理解的思维读全文</div>
        <ul>
          <li><b>为什么不能只看尾句？</b>难题常在前文铺垫或在尾句通过转折/“表面上看…更深一层…”切换核心话题，必须通读全文找准文段重点与尾句落脚点。</li>
          <li><b>尾句三大高频走向：</b>① 尾句提出<b>问题/挑战</b> → 下文优先讲<b>解决对策/探索方法</b>；② 尾句提出<b>对策</b> → 下文围绕<b>对策如何落地/系统推进</b>展开（不再回头讲问题）；③ 尾句引出<b>新概念/内部原因</b> → 下文解释该新概念的内涵与影响。</li>
          <li><b>干扰项排除：</b>① <b>前文已经详细论述过</b>的内容（下文不会重复讲）；② 偏离尾句核心话题（无中生有/范围扩大）。</li>
          <li><b>反向问法“最不可能讲的是”：</b>先看清题干避免看反！双解法：① 把下文<b>可能讲的 3 项排除</b>；② 直接找<b>前文已经讲过</b>的那一项。</li>
        </ul>
      </div>

      <h3>二、语句填空题：内容衔接 + 话题一致 + 三大位置作用</h3>
      <div className="vg-card">
        <div className="vg-card-title">不要只靠语感！分句看句内，整句看前后 <span className="vg-badge vg-badge-teal">话题一致原则</span></div>
        <div className="vg-grid-3">
          <div className="vg-mini">
            <strong>1. 横线在结尾</strong>
            多为<b>总结前文</b>（常有因此/所以）或<b>针对问题提对策</b>；纠结时死盯前文每句都出现的<b>核心主题词</b>，缺主题词必排！
          </div>
          <div className="vg-mini">
            <strong>2. 横线在开头</strong>
            多为<b>总括后文</b>或<b>话题引入</b>；若横线后紧跟<b>冒号</b>，优先与冒号后的现状/解释严密衔接（先现状后未来，防时态提前）。
          </div>
          <div className="vg-mini">
            <strong>3. 横线在中间</strong>
            起<b>承上启下</b>作用：只承上或只启下的选项不如<b>既承上又启下</b>的选项；若前文已有否定限制（如“外部力量不好使”），所填内容不得与之矛盾。
          </div>
        </div>
      </div>

      <h3>三、第 5 讲精选真题演练</h3>

      <Example>
        <div className="example-tag">例 1 · 2024 国考 · 接语选择：尾句转折提问题 → 下文提对策</div>
        <ExampleQuestion>
          <p>获得“低损伤、高分辨、动态实时”的功能图像是医学影像技术研究的核心目标之一。医学电阻抗成像技术因无创、无损、无辐射等优势备受关注，并在对急性呼吸窘迫综合征的治疗中发挥了积极作用。由于人体不同组织和器官的电特性不同，从中获得的电特性图像也会存在差异，这些图像包含丰富的解剖学信息，也能反映组织和器官的生理、病理状态和功能变化，对疾病诊断具有重要的临床价值。然而实现高质量的图像重建是电阻抗成像技术领域的巨大挑战，获取功能医学影像大数据在临床上也极其困难。</p>
          <p className="q-stem">这段文字接下来最可能讲的是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 对医学图像重建方法的探索</li>
            <li><b>B.</b> 共享功能影像大数据的意义</li>
            <li><b>C.</b> 电阻抗成像技术的实际应用</li>
            <li><b>D.</b> 图像对疾病诊疗的重要作用</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">尾句“然而”转折抛出核心挑战：<b>实现高质量的图像重建</b>是巨大挑战，下文顺理成章探索解决图像重建的方法。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">C、D 为前文已论述内容；B 未紧扣尾句“图像重建”的核心难题且偏离“获取困难”谈“共享意义”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 紧承尾句问题引出探索方法。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 2023 深圳 · 接语选择：尾句“而实际上”转折引新话题</div>
        <ExampleQuestion>
          <p>任何系统要想得以发展，都离不开正确的决策。影响决策的因素有很多，其中最重要的就是决策赖以做出的信息。无论对国家治理，还是对组织管理，信息质量往往决定决策质量的高低。问题是，如何才能获得正确决策所需的信息？最容易令人想到的是影响信息获取的外部原因，比如科技发展水平、事物的复杂性、突发事件的随机性等。而实际上，影响有效信息获取的，除了技术原因，还有内部的组织原因。</p>
          <p className="q-stem">这段文字接下来最有可能谈论的内容是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 技术原因和组织原因的区别</li>
            <li><b>B.</b> 组织原因的内涵和对决策的影响</li>
            <li><b>C.</b> 获取正确决策所需信息的途径</li>
            <li><b>D.</b> 作出正确决策所必需的内部条件</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">尾句“而实际上”表转折，“除了技术原因，还有内部的<b>组织原因</b>”，核心名词落在“组织原因”上，且已撇开技术原因。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 重新拉回“技术原因”错；C、D 均缺失核心话题“组织原因”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 精准衔接尾句新话题“组织原因”。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 2024 国考 · 引言题：抓准核心制度创新“科举制”</div>
        <ExampleQuestion>
          <p>隋唐盛世的形成主要得益于制度创新。东晋南朝以来，世家大族把持朝政，皇权极不稳定。隋文帝取代北周后，为防止关陇集团等势力过分强大，威胁大一统的中央集权，废除了察举制这一士族赖以维系的选举工具，打破了以门第和军功为主的选拔标准，通过考核治理国家的专门知识，选拔人才参与新政权的管理，实现了贵族官僚政治向文官政治的转变，为成就隋唐盛世打下了坚实基础，奠定了后世王朝选官的基本格局，在中国选举制史上具有重大意义。</p>
          <p className="q-stem">这是一篇文章的引言，文章标题应该是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 科举制度在唐代政治中的利与弊</li>
            <li><b>B.</b> 贵族官僚政治瓦解的制度原因探析</li>
            <li><b>C.</b> 中国古代选官制度的变迁及启示</li>
            <li><b>D.</b> 科举制度创建对选官制度变革的影响</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">首句点题“制度创新”，后文指出隋文帝废察举制、通过考核专门知识选拔人才（即<b>科举制度创建</b>），奠定后世王朝选官基本格局。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 范围缩小到“唐代”且“弊”无中生有；B 仅为其中一小作用（片面）；C“中国古代选官制度”范围扩大。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">D 精准概括科举制创建对选官制度变革的重大意义。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 4 · 2024 江苏 · 语句填空（尾句）：死盯前文主题词“文物”</div>
        <ExampleQuestion>
          <p>博物馆研学，要“研之有物”“学而广博”。博物馆研学不是“打卡”拍照的旅游，也不仅是提供托管服务，而是要让年轻一代明白，生而为中国人，最根本的是有中国人独特的精神世界，有百姓日用而不觉的价值观。近年来，中华文明探源工程等重大工程的研究成果，进一步证实了我国悠久的人类史和璀璨的文化史，其中也包含着中华优秀传统文化、革命文化和社会主义先进文化。这些都被缩影于文物当中。因此，博物馆研学，就是要____________。</p>
          <p className="q-stem">填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 从文物中学习这些文化</li>
            <li><b>B.</b> 深入了解中华文明的独特性</li>
            <li><b>C.</b> 不断提高自身文化素养</li>
            <li><b>D.</b> 有的放矢地学习历史和文化</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">首句“研之有物”埋下伏笔，横线前一句点明“这些（文化）都被缩影于<b>文物</b>当中”，“因此”总结对策必须包含核心主题词“文物”。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B、C、D 全部缺失“文物”这一核心落脚点，脱离“博物馆研学”特色。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 严密呼应“文物”与“这些文化”。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 2024 江西 · 语句填空（尾句）：警惕假对策，坚守话题一致</div>
        <ExampleQuestion>
          <p>经济活动的可持续性和相关金融资产的价值依赖于生物多样性和环境提供的生态系统服务。与气候变化类似，生物多样性丧失也是本世纪面临的最大危机之一。导致环境恶化和气候变化的罪魁祸首是大量不考虑环境影响、破坏生物多样性、只顾赚钱的投资活动。因此，____________。</p>
          <p className="q-stem">填入画横线部分最恰当的一句是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 在保护生物多样性方面金融业有着不可推卸的责任</li>
            <li><b>B.</b> 人类将面临气候变化和生物多样性丧失的巨大危机</li>
            <li><b>C.</b> 应逐步建立对金融机构管理的监管框架和稳定机制</li>
            <li><b>D.</b> 导致环境恶化的根本原因是大量经济活动的可持续性</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">前文三句话句句紧扣<b>生物多样性</b>（依赖生物多样性 → 生物多样性丧失 → 破坏生物多样性的投资活动），尾句“因此”总结绝不能丢掉核心话题“生物多样性”！</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">C 虽有“应”像对策，但完全缺失“生物多样性”（范围扩大，典型诱敌项）；B 重复前文；D 与文意相悖。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 兼顾“金融业”与“保护生物多样性”双话题。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 2025 国考 · 语句填空（中间）：紧承“可以说”总结前文定义</div>
        <ExampleQuestion>
          <p>相对于狭义的农业即种植业而言，大农业是指广义的农业，不仅包括种植业、林草业、畜牧业和渔业，还包括产前的技术研发、品种繁育与推广、水利建设、农机生产与销售、农资储备与供应等，产后的烘干、储藏、运输、加工、营销与进出口贸易等，由此形成一个与农业发展有关、为农业发展服务的庞大产业体系。可以说，____________。发展现代化大农业就是要构建一个现代化的大农业产业体系，这也是当前我国构建现代乡村产业体系的核心所在。</p>
          <p className="q-stem">填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 大农业是对农业及其紧密联系的相关产业的高度概括</li>
            <li><b>B.</b> 农村产业融合化发展是当今乡村产业发展的必然趋势</li>
            <li><b>C.</b> 大农业是在当前技术条件下实现的对小农经济的超越</li>
            <li><b>D.</b> 发展现代化大农业应该因地制宜推进农业规模化经营</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">横线前“可以说”表总结，前文给<b>大农业</b>下定义（涵盖农业及产前产后相关产业体系）；横线后讲“发展现代化大农业就是要构建大农业产业体系”。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B 缺失“大农业”且谈趋势；C“超越小农经济”无中生有；D 讲具体对策，不符合“可以说”对前文定义的总结定位。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 严密承接前文大农业定义并自然过渡到后文产业体系。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
