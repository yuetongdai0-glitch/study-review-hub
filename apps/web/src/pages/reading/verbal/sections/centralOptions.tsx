import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 中心理解（下上）：264111 选项分析 —— 两出处 + 六有误。
 *
 * @returns 该段正文。
 */
export default function CentralOptions(): ReactElement {
  return (
    <>
      <h3 id="option">二、264111 选项分析</h3>

      <div className="num-grid">
        <div className="num-item"><div className="num">2</div><div className="label">两出处</div><div className="desc">出处有误的选项不选</div></div>
        <div className="num-item"><div className="num">6</div><div className="label">六有误</div><div className="desc">选项本身有错误</div></div>
        <div className="num-item"><div className="num">4</div><div className="label">四大类</div><div className="desc">四类正确选项特征</div></div>
        <div className="num-item"><div className="num">1</div><div className="label">一正确</div><div className="desc">A且B类概括全面</div></div>
        <div className="num-item"><div className="num">1</div><div className="label">一比较</div><div className="desc">具体优于宽泛</div></div>
        <div className="num-item"><div className="num">1</div><div className="label">一验证</div><div className="desc">反推文段</div></div>
      </div>

      <h4>① 两出处（出处有误 → 不选）</h4>
      <div className="danger">
        <p><b>出处一：</b>转折 /“因此”之前 → 非重点部分提炼的选项</p>
        <p><b>出处二：</b>“不是…而是…”的“不是”部分 → 被指代或被否定的部分</p>
        <p><b>出处三：</b>例子、分析论证、背景铺垫中提炼的选项</p>
      </div>

      <Example>
        <div className="example-tag">例 1 · 两出处｜转折之前不选</div>
        <ExampleQuestion>
          <p>近年来，短视频行业迅猛发展，市场规模不断扩大，用户数量持续攀升。然而，在流量红利见顶之后，内容同质化、低俗化的问题日益突出，如何实现从“流量”到“质量”的转变，成为行业必须回答的课题。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 短视频行业市场规模不断扩大</li><li><b>B.</b> 短视频行业应实现从流量到质量的转变</li>
            <li><b>C.</b> 短视频行业的发展速度已明显放缓</li><li><b>D.</b> 短视频用户数量已经接近饱和</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 出自“然而”之前，属被转折否定的背景（出处一有误）；C“速度放缓”、D“接近饱和”均无中生有。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 精准对应转折后核心课题：从流量转向质量。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 两出处｜“不是…而是…”的“不是”部分不选</div>
        <ExampleQuestion>
          <p>城市更新不是把老城区推倒重来，而是要在原有肌理上做“微创手术”。它既包括对危旧房屋的加固修缮，也包括对街巷尺度、业态结构的调整。只有尊重既有生活的连续性，更新才不会变成另一种破坏。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 城市更新应在原有肌理上做“微创手术”</li><li><b>B.</b> 老城区危旧房屋存在较大安全隐患</li>
            <li><b>C.</b> 街巷尺度和业态结构决定城市的活力</li><li><b>D.</b> 推倒重来的更新方式成本更高</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">D 出自“不是把老城区推倒重来”这一被否定部分（出处二有误），且“成本更高”无中生有；B、C 仅抓“而是”后的局部细节，片面。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 紧扣“而是”之后的核心主张。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 两出处｜例子、论证、背景提炼不选</div>
        <ExampleQuestion>
          <p>近年来，“博物馆热”持续升温。以故宫为例，其文创产品年销售额已超过 15 亿元，带动了“把博物馆带回家”的消费潮流。但这股热潮背后，真正的支撑不是文创的“萌”，而是公众对历史文化日益增长的理解需求。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> “博物馆热”的支撑是公众对历史文化的理解需求</li><li><b>B.</b> 故宫文创产品的年销售额超过 15 亿元</li>
            <li><b>C.</b> 文创产品是博物馆商业化的重要路径</li><li><b>D.</b> “把博物馆带回家”已成为消费潮流</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B 出自“以故宫为例”举例层，C 为例子延伸论证，D 为背景现象，三者均属出处三非重点；末句“不是…而是…”才是重心。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 精准对应“而是”后的核心原因。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <h4>② 六有误（选项本身有误 → 不选）</h4>
      <table>
        <thead>
          <tr><th>错误类型</th><th>错误特征</th><th>识别要点</th></tr>
        </thead>
        <tbody>
          <tr><td><span className="badge badge-red">片面</span></td><td data-label="错误特征">并列结构只说一方面，概括不全面</td><td data-label="识别要点">对策类选项可适度宽容，非对策类必须全面</td></tr>
          <tr><td><span className="badge badge-red">杂糅</span></td><td data-label="错误特征">从原文各句拼凑词语，非出自同一逻辑层次</td><td data-label="识别要点">核查选项信息是否同属一层论证</td></tr>
          <tr><td><span className="badge badge-red">下定义</span></td><td data-label="错误特征">中性客观介绍，体现不出文段问题</td><td data-label="识别要点">说理类文段不选；“A 是 B”句式正确率极低</td></tr>
          <tr><td><span className="badge badge-red">绝对化</span></td><td data-label="错误特征">“最 / 首要 / 彻底 / 越来越”等无原文支撑</td><td data-label="识别要点">最高级、比较级、必要条件须原文明确给出</td></tr>
          <tr><td><span className="badge badge-red">无中生有</span></td><td data-label="错误特征">选项关键信息原文未提及</td><td data-label="识别要点">重点盯防程度较重的形容词或成语</td></tr>
          <tr><td><span className="badge badge-red">本身有误</span></td><td data-label="错误特征">违背常识、逻辑错误或背离主流价值</td><td data-label="识别要点">无需回文比对，读完直接排除</td></tr>
        </tbody>
      </table>

      <Example>
        <div className="example-tag">例 4 · 六有误｜片面与绝对化</div>
        <ExampleQuestion>
          <p>城市更新既要“面子”，更要“里子”。一方面要改造老旧小区的外立面、道路管网等基础设施，切实改善居民的居住环境；另一方面要保留城市的历史文脉和老街巷的生活气息，避免千城一面。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 城市更新中最重要的是改造基础设施</li><li><b>B.</b> 城市更新应兼顾设施改善与文脉保留</li>
            <li><b>C.</b> 老旧小区改造是城市更新的核心任务</li><li><b>D.</b> 城市更新必须杜绝一切拆建行为</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">“一方面…另一方面…”为并列结构。A“最重要”既绝对化又片面；C 仅抓第一方面（片面）；D“杜绝一切”绝对化且曲解“避免千城一面”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 全面涵盖设施改善与文脉保留两层。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 六有误｜杂糅（跨层拼凑）</div>
        <ExampleQuestion>
          <p>某市推行“一网通办”后，企业开办时间从 5 个工作日压缩到 1 个工作日。这得益于后台数据的打通，也离不开窗口人员的业务整合。不过，部分事项仍需线下核验材料原件，企业和群众盼望“最多跑一次”能覆盖更多场景。</p>
          <p className="q-stem">这段文字旨在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> “一网通办”压缩了开办时间但仍需线下核验材料</li><li><b>B.</b> “一网通办”改革成效显著但仍有提升空间</li>
            <li><b>C.</b> 窗口人员进行了繁琐的业务整合</li><li><b>D.</b> 企业和群众希望办事速度能更快</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 把首句具体做法与第三句细节硬拼成一句，属典型跨层杂糅；C 仅为原因之一且“繁琐”无中生有；D 表述宽泛偏离“覆盖更多场景”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 对全段“成绩 + 不足/期待”做了同层提炼。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 六有误｜下定义（“A 是 B”中性句式）</div>
        <ExampleQuestion>
          <p>近年来，“陪伴经济”悄然兴起。从陪诊、陪跑，到陪聊、陪学，越来越多人愿意为“有人陪着”这件事付费。这背后既有独居人口增加、社交需求上升的原因，也反映出社会支持网络正在发生结构性变化。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> “陪伴经济”折射出社会支持网络的结构性变化</li><li><b>B.</b> “陪伴经济”是一种为陪伴服务付费的商业模式</li>
            <li><b>C.</b> 独居人口的增加直接催生了陪伴服务</li><li><b>D.</b> 陪诊、陪跑等服务越来越受到欢迎</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B 为“……是一种……模式”下定义项，体现不出“这背后……”揭示的深层变化；C 仅抓单因且“直接”绝对化；D 停留在表面现象。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 精准对应文段深层分析落点。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 7 · 六有误｜无中生有</div>
        <ExampleQuestion>
          <p>我国是世界上荒漠化面积最大的国家之一。经过几十年治理，全国荒漠化和沙化土地面积连续多年“双缩减”，重点沙区实现了从“沙进人退”到“绿进沙退”的历史性转变。不过，生态系统的稳定性仍然脆弱，已治理的土地一旦管护不到位，很容易再次退化。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 荒漠化治理成果仍需持续巩固</li><li><b>B.</b> 我国荒漠化面积已经大幅减少</li>
            <li><b>C.</b> 治沙应当大量引进外来耐旱植物</li><li><b>D.</b> 生态系统的自我修复能力很强</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">“成绩 + 不过 + 隐患”重点在转折后。C“外来耐旱植物”原文只字未提（无中生有）；B 停留在转折前成绩；D 与“稳定性仍然脆弱”相反。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 针对转折后管护隐患给出合理对策。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 8 · 六有误｜绝对化</div>
        <ExampleQuestion>
          <p>城市书房在不少城市落地后，成为市民家门口的阅读空间。它们大多依托社区、公园或商圈设立，开放时间长、借阅手续简便。不过也有读者反映，部分书房藏书更新慢、座位偏少，使用体验还有提升空间。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 城市书房的使用体验有待提升</li><li><b>B.</b> 城市书房是最受市民欢迎的阅读方式</li>
            <li><b>C.</b> 社区应当承担更多公共文化服务职能</li><li><b>D.</b> 纸质阅读在整个社会中的占比正在回升</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B“最受市民欢迎”属无依据最高级（绝对化）；C、D 无中生有。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 紧扣“不过”转折后的体验短板。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 9 · 六有误｜本身有误（违背事实或主流价值）</div>
        <ExampleQuestion>
          <p>大遗址是不可再生的文化资源。由于占地面积大、保护要求高，很多大遗址长期处于“沉睡”状态。近年来，一些地方探索“国家考古遗址公园”模式，在保护的前提下开放展示，让遗址从“看得见的荒草”变成“读得懂的历史”。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 大遗址可通过遗址公园模式实现保护与展示的统一</li><li><b>B.</b> 大遗址因为占地面积大而难以有效保护</li>
            <li><b>C.</b> 保持荒草地状态是大遗址保护的最佳形态</li><li><b>D.</b> 应当全面开发大遗址的旅游经济价值</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">D“全面开发旅游经济价值”背离不可再生文物保护原则；C 违背常理；B 停留在前文困境背景。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 准确概括遗址公园“保护 + 展示”双赢模式。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
