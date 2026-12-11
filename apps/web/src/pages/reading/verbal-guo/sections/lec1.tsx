import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

export default function Lec1(): ReactElement {
  return (
    <>
      <h3>一、中心理解题总体解题路径</h3>
      <div className="vg-card">
        <div className="vg-card-title">提问识别与双路径找重点</div>
        <p><b>常见提问词：</b>主要说明 / 旨在说明 / 重在说明 / 意在说明 / 主旨 / 主题 / 观点 / 概括文章内容 / 表达作者意图或态度；<b>变形问法：</b>最适合做标题、论文摘要推断标题。</p>
        <div className="vg-grid-2">
          <div className="vg-mini">
            <strong>路径一：直接确定重点</strong>
            逻辑层面抓<b>关联词</b>（转折、因果、必要条件、并列）；内容层面抓<b>主题词</b>（文段核心话题）。
          </div>
          <div className="vg-mini">
            <strong>路径二：间接确定重点（考场更常用）</strong>
            把背景引入、举例子、原因分析等<b>非重点分述句</b>排除掉，剩下的句子就是中心句。
          </div>
        </div>
      </div>

      <h3>二、转折关系：标志词、四种结构与多重转折</h3>
      <div className="vg-card">
        <div className="vg-card-title">标志词敏感度 <span className="vg-badge">转折之后是重点</span></div>
        <div className="vg-tags">
          <span className="vg-kw">虽然……但是……</span>
          <span className="vg-kw">尽管……可是……</span>
          <span className="vg-kw">不过 / 然而 / 却</span>
          <span className="vg-kw">其实 / 事实上 / 实际上（易忽略）</span>
        </div>
        <div className="vg-table-wrap">
          <table>
            <thead>
              <tr>
                <th>常考结构类型</th>
                <th>文段脉络</th>
                <th>重点位置与解题提醒</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>1. 尾句转折型</b></td>
                <td>背景引入 / 铺垫 → 尾句转折提观点</td>
                <td>重点在<b>尾句转折之后</b>，前文铺垫略读。</td>
              </tr>
              <tr>
                <td><b>2. 中间转折型</b></td>
                <td>引入 / 举例 → 中间转折提观点 → 解释 / 举例</td>
                <td>重点在<b>中间转折之后</b>；后文“比如 / 不少人 / 正如”均略读。</td>
              </tr>
              <tr>
                <td><b>3. 转折提问+回答型</b></td>
                <td>引入 → 转折提出问题 → 后文给出回答 / 解决</td>
                <td>不能只看问题本身，需综合把握<b>回答与解决</b>。</td>
              </tr>
              <tr>
                <td><b>4. 转折后并列型</b></td>
                <td>引入 → 转折后出现“同时 / 也需要”两方面</td>
                <td>重点包含<b>并列两方面</b>，只说一面的选项必片面，双双排除。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="vg-pitfall">
          <b>多重转折与易错陷阱：</b>① <b>举例 / 原因解释中的转折不重要</b>（如“因为我性格奔放……可你家里没有草原”，重点仍在前面“咱俩不合适”）；② 多个转折并存时按整体结构判主次，后者对前文整体转折才看后者。
        </div>
      </div>

      <h3>三、主题词：快速锁答案的金钥匙</h3>
      <div className="vg-card">
        <div className="vg-card-title">判定方法、进阶变形与五大干扰项</div>
        <ul>
          <li><b>有中心句：</b>抓中心句围绕的核心名词话题；若中心句含两个主题词，正确答案必须<b>找全</b>。</li>
          <li><b>无中心句：</b>抓每句话高频出现的实义名词或指代词（注意：<b>非重点里的高频词不是主题词</b>）。</li>
          <li><b>中心句纠结破局法：</b><b>解释说明论证谁，谁就是重点</b>（回看后文例子到底在支撑哪一句话）。</li>
          <li><b>难题变形：</b>① 内容上<b>同义替换</b>（如“石刻资料数字化”→“石刻资料数据库”）；② 形式上<b>形象表达</b>（如“原野田间开展耕读教育”→“大自然里”）。</li>
        </ul>
        <div className="vg-tip">
          <b>五大高频干扰项（出题人挖坑套路）：</b>① 转折之前的内容；② 围绕例子 / 原因等解释说明；③ 无中生有；④ 与文意相悖；⑤ 主题词偷换 / 范围扩大或缩小 / 并列片面。
        </div>
      </div>

      <h3>四、第 1 讲精选真题演练</h3>

      <Example>
        <div className="example-tag">例 1 · 2022 福建 · 尾句转折 + 对比选项关键词</div>
        <ExampleQuestion>
          <p>传统戏曲具有悠久的发展历史，并以其独特的表演风格和大众审美取向，在很长一段时期都有着深厚的群众基础。随着社会的快速发展，人们的娱乐方式发生了较大变化，在多元文化形态的冲击下，传统戏曲自身存在的不足也被放大，致使观众群不断减少，剧目创作逐渐萎缩，优秀演员也逐渐流失，传统戏曲受到极大冲击，一度生存艰难，尽管近些年来在政府和社会各界的帮助与扶持下，传统戏曲艺术的生存状况有所好转，但仍旧比较弱势。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 传统戏曲面临的生存困境</li>
            <li><b>B.</b> 传统戏曲发展的制约因素</li>
            <li><b>C.</b> 传承传统戏曲的现实意义</li>
            <li><b>D.</b> 传统戏曲生存状况的好转</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">开头引入群众基础 → 中间指出受冲击、一度生存艰难 → 尾句“尽管……但仍旧比较弱势”转折落点在生存状况依然弱势。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">C、D 对应转折前好的方面；B“发展的制约因素”对应中间转折前的不足与冲击，且对比 A/B，文段紧扣“生存”而非“发展”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">精准对应尾句转折后的生存弱势。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 2023 吉林 · 隐性转折“其实”+ 标题变形题</div>
        <ExampleQuestion>
          <p>蝴蝶大都有觅食花卉的习性，一般来说，大型蝶种喜欢花朵大的花卉，而小型蝶种则喜欢低矮草质茎植物的花卉。翠凤蝶、蓝凤蝶喜欢觅食百合科植物的花卉。菜粉蝶、红襟粉蝶喜欢觅食十字花科植物的花卉。小豹蛱蝶则喜欢在菊花科植物的花卉觅食，它们也会偶尔换个口味，吸食发酵性食物。其实，取食花蜜、汲食树汁、嗜食发酵水果、吮吸动物尸体……蝴蝶的口味，因蝶种不同，取食也大相径庭，或是单一口味，或是五味俱全。有的还会从水中觅食，吸收自己所需“营养”，如在小溪两侧的沙滩处，人们总会看到一堆堆蝴蝶在吸水、喷水。</p>
          <p className="q-stem">最适合做这段文字标题的是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 花为蝶开，蝶为花来</li>
            <li><b>B.</b> 蝴蝶对花卉也有选择</li>
            <li><b>C.</b> 蝴蝶的生活习性</li>
            <li><b>D.</b> 众口难调——蝴蝶不只为花来</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">前文列举各种蝴蝶爱吃不同花（略读）→ 中间“其实”隐性转折，点明“蝴蝶的口味因蝶种不同而大相径庭” → 尾句“有的……如……”继续举例（略读）。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、B 均停留在转折前“觅食花卉”；C“生活习性”涵盖饮食、作息、社交，范围扩大。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">“众口难调”呼应口味大相径庭，“不只为花来”紧扣转折核心。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 2024 重庆 · 中间转折 + 后文“不少人 / 正如”略读</div>
        <ExampleQuestion>
          <p>新农人，不同于传统农民，也异于新型职业农民，他们多是从城市回流农村的新群体。如果说过去大部分年轻人以跳出农门为奋斗目标之一的话，近年来，跳回农门正在成为新时尚。新农人带来了新技术、新商业模式和运营理念，创造了新的就业机会和空间，丰富并拓展了农村经济业态。但在现实中，新农人融入农村社会网络，激活产业网络并没有那么容易。不少人虽然在物理意义上返乡回乡了，但在社会关系上仍是“异乡人”。正如不少调研所显示的，新农人不了解农村，不知道如何与农民打交道，难以有效嵌入当地产业网络开展分工合作。</p>
          <p className="q-stem">这段文字主要说明了：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 新农人，回得去并不等于融得进</li>
            <li><b>B.</b> 新农人需补短板，否则创业难成</li>
            <li><b>C.</b> 新农人具备新理念，掌握新技术</li>
            <li><b>D.</b> 时代呼唤更多新农人回农村创业</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">前文引出新农人并谈积极意义 → 中间“但在现实中”转折指出融入农村与产业网络不易 → 后文“不少人”“正如”均为举例论证。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">C 在转折前；B、D 均把范围窄化为“创业”（新农人回乡并非只为创业）。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 精准同义替换“返乡但融入不易”。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 4 · 2022 天津 · 多重转折（举例中转折不重要）</div>
        <ExampleQuestion>
          <p>慈善是一个历史变动中的概念，所含内容在不同历史时期并不完全一致。譬如古代慈善事业多系直接性物质救济，呈现出重养轻教的特征。但近代以来，愈发重视慈善教育的功能，强调教养并重。当代中国慈善事业更是朝着社会公益服务的多元化方向发展。但是，不管如何变化，慈善的根本内涵没有改变，即民间社会各界秉持人道善心，救助、关怀社会弱势群体与困难群众，这也是慈善本义内容所在。至于慈善的外延表现，则会随着时代的变化而变化，譬如慈善动机、慈善形式、慈善流程等。我们在讨论慈善概念的时候，应该对其内涵与外延予以区分，在此基础上考察慈善发展的历史。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 公益服务慈善的核心要义</li>
            <li><b>B.</b> 教养并重是当代慈善的主要特点</li>
            <li><b>C.</b> 慈善的社会教育功能越来越受到重视</li>
            <li><b>D.</b> 慈善的内涵并不随外延的变化而变化</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">“譬如”后按古代→近代→当代举例，其中的“但近代以来”属于<b>举例中的转折，不重要</b>；真正对前文整体转折的是后面的“但是，不管如何变化，慈善的根本内涵没有改变”。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、B、C 分别对应“但是”之前举例里的某一个历史时期，既非重点又片面；且 A 未体现“不变”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">D 准确概括“内涵不变，外延随时代变”。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 2023 吉林 · 转折后并列两方面 + 排除片面项</div>
        <ExampleQuestion>
          <p>在关于灵活就业的讨论中，还有一种论调认为，灵活就业门槛过低、技能要求不高，年轻人投身其中是短视行为，不利于个人以及社会整体人力资本的积累。这种忧虑的初衷可以理解，但事实上，灵活就业进入的门槛确实不高，但要留存的门槛却并不低，也需要一定的技能支撑，灵活就业并不一定意味着“低能”。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 并非所有灵活就业都是低门槛</li>
            <li><b>B.</b> 应摒弃对灵活就业形式的偏见</li>
            <li><b>C.</b> 灵活就业在职越久越要技能傍身</li>
            <li><b>D.</b> 年轻人对灵活就业无须过度忧虑</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">“但事实上”转折后包含并列两方面：① 留存门槛并不低；② 也需要一定的技能支撑，整体反驳前文“短视/低能”的片面论调。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 只说门槛、C 只说技能（且“在职越久越要”无中生有），并列各偏一面双双排除；D 将社会大众的忧虑缩小为“年轻人”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 全面概括反驳偏见的主旨。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 2024 国考 · 高频主题词锁定“大模型赋能”</div>
        <ExampleQuestion>
          <p>大模型赋能，生成式人工智能正在引发新一轮智能化浪潮。得益于拥有庞大的数据、参数以及较好的学习能力，大模型增强了人工智能的通用性。从与人顺畅聊天到写合同、剧本，从检测程序安全漏洞到辅助创作游戏甚至电影，生成式人工智能本领加速进化。随着技术迭代，更高效、更“聪明”的大模型将渗透到越来越多的领域，有望成为人工智能技术及应用的新基座，变成人们生产生活的基础性工具，进而带来经济社会发展和产业的深刻变革。人工智能大模型强大的创新潜能，使其成为全球竞争的焦点之一。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 人工智能在大模型赋能下正在快速发展</li>
            <li><b>B.</b> 加快发展新一代人工智能势在必行</li>
            <li><b>C.</b> 生成式人工智能的创新潜能亟待挖掘</li>
            <li><b>D.</b> 生成式人工智能已成为全球研究的焦点</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">全段贯穿始终的核心主题词是<b>大模型</b>（大模型赋能 → 大模型增强通用性 → 大模型渗透各领域 → 大模型强大创新潜能）。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B、C、D 全部缺失核心主题词“大模型”（生成式人工智能 ≠ 大模型，第二句明确二者不是等号关系）；且 D 偷换“全球竞争”为“全球研究”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">有且仅有 A 包含核心主题词“大模型”。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
