import type { ReactElement } from 'react'
import { Card, Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 逻辑填空：四大解题维度、做题技巧与常考近义词口诀表。
 *
 * @returns 该节正文。
 */
export default function S3(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>题型识别：</b>文段留 1–3 个空，选出最恰当实词或成语。<b>核心抓手：</b>“技巧”是法，“词语积累”是根——生词不要只看简短解析，务必查清词典释义与地道例句，结合语境逻辑做排除。
      </p>

      <h3 id="lf-dims">一、四大解题维度</h3>

      <div className="framework-box" data-label="维度一 · 词义辨析">
        <table>
          <thead>
            <tr>
              <th>辨析角度</th>
              <th>考察落点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>固定用法</b></td>
              <td data-label="考察落点">动宾、主谓或介词搭配习惯（如“热衷于”“音素流失”）</td>
            </tr>
            <tr>
              <td><b>程度轻重</b></td>
              <td data-label="考察落点">近义词语义强弱需匹配“甚至 / 更 / 略微”等程度提示</td>
            </tr>
            <tr>
              <td><b>感情色彩</b></td>
              <td data-label="考察落点">褒义 / 中性 / 贬义须与作者态度保持一致</td>
            </tr>
            <tr>
              <td><b>语法正确</b></td>
              <td data-label="考察落点">词性（名词/形容词/副词）、及物不及物、主被动与句法位置</td>
            </tr>
            <tr>
              <td><b>近义/反义</b></td>
              <td data-label="考察落点">同素近义词重在“不同字”的语义侧重点</td>
            </tr>
            <tr>
              <td><b>主体数量</b></td>
              <td data-label="考察落点">区分单一主体还是多方双向互动（如“并驾齐驱”须双主体）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Example>
        <div className="example-tag">例 1 · 真题 2012 国考｜词义辨析 + 语境</div>
        <ExampleQuestion>
          <p>
            怀特海说：科学研究的概率是 999 个想法会没有任何结果，可是，第 1000 个想法也许会改变世界。可见，好想法的产生不是______的。
          </p>
          <ul className="ex-opts">
            <li><b>A.</b> 随心所欲</li>
            <li><b>B.</b> 轻而易举</li>
            <li><b>C.</b> 一蹴而就</li>
            <li><b>D.</b> 信手拈来</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">语境</span>
              <div className="st-v">“999 个想法无结果，第 1000 个才可能改变世界”说明好想法需要漫长挫折与积累，不可能一下子成功。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A“随心所欲”含贬义；D“信手拈来”多形容写诗文时取材随手自如，不搭“科学想法”；B“轻而易举”仅指容易，未体现“经过漫长反复过程”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">C“一蹴而就”强调踏一步就成功，否定后与“999 次失败积累”形成严密对照。<span className="ans-pill">选 C</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <div className="framework-box" data-label="维度二 · 词句逻辑对应">
        <ul>
          <li><b>关联词提示对应：</b>“甚至”表程度递进，顿号/分号表并列，转折词前后语义反向。</li>
          <li><b>词句解释对应：</b>空前后的破折号、冒号、分句往往直接给出空缺词的定义或反例。</li>
          <li><b>深层逻辑对应：</b>不要只机械找字面重复，要找语义和逻辑上的呼应关系。</li>
        </ul>
      </div>

      <Example>
        <div className="example-tag">例 2 · 真题 2012 国考｜程度轻重 + 递进关系</div>
        <ExampleQuestion>
          <p>
            持之以恒的精神固然可贵，但如果我们所坚持、所固守的是______甚至错误的，那坚持到底的结果只能是一错再错。人生允许______，敢于放弃不切实际的理想，也是一种生存智慧。
          </p>
          <ul className="ex-opts">
            <li><b>A.</b> 消极 无功而返</li>
            <li><b>B.</b> 盲目 知错就改</li>
            <li><b>C.</b> 反面 偃旗息鼓</li>
            <li><b>D.</b> 偏颇 改弦易辙</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">切入</span>
              <div className="st-v">第二空紧接解释句“敢于放弃不切实际的理想”，强调及时调整方向，最贴“改弦易辙”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A“无功而返”、C“偃旗息鼓”含被动失败或停止活动意味，非主动转向；B“知错就改”程度过重，“不切实际的理想”不是道德或原则性错误。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">验证第一空：“偏颇”程度轻于“错误”，构成“偏颇甚至错误”的合理递进。<span className="ans-pill">选 D</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <div className="framework-box" data-label="维度三 · 揣摩意图与对象特征">
        <ul>
          <li><b>揣摩作者意图：</b>换位思考作者想传达什么判断，避免凭语感“读着顺”而选错。</li>
          <li><b>对象本质特征：</b>选项必须符合描述对象的固有属性（状态 vs 动作、人 vs 物）。</li>
          <li><b>符合客观实际：</b>语义、搭配、常识三者同时成立。</li>
        </ul>
        <div className="tip">
          <strong>示例：</strong>“中国文化是博大精深的”，不能写成“推陈出新的”——因为“博大精深”描述静态特质，“推陈出新”表示动态创新动作。
        </div>
      </div>

      <Example>
        <div className="example-tag">例 3 · 真题 2012 国考｜对象特征 + 固定搭配</div>
        <ExampleQuestion>
          <p>
            语言在代代相传的过程中会发生改变。在人口众多的族群中，语言倾向于保持______，原因很简单，因为有更多的人能记住上一辈说话的方式，然而在规模较小的族群中，语言有可能更快地发生变化，在世代交替中有些音素将会______。
          </p>
          <ul className="ex-opts">
            <li><b>A.</b> 稳定 流失</li>
            <li><b>B.</b> 传统 异化</li>
            <li><b>C.</b> 活力 消亡</li>
            <li><b>D.</b> 原貌 式微</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">对应</span>
              <div className="st-v">“然而”构成前后对比：小族群“更快地发生变化”，大族群则相反，即倾向于保持“稳定”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">“音素流失”是语言学常见固定搭配；B“异化”侧重性质变质；C“消亡”程度绝对，仅说“有些音素”在世代交替中丢失用“流失”更准确；D“式微”多指文化、势力的衰落，不搭“音素”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A“稳定 / 流失”前后对比与固定搭配双成立。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <div className="framework-box" data-label="维度四 · 实用技巧">
        <ul>
          <li><b>比喻一致：</b>文段使用比喻时，选项喻体或动作必须和前文喻体一致（如“病症”配“开方”）。</li>
          <li><b>语体得体：</b>政论、公文语境优先规范积极、庄重书面词汇，避开口语或网络词。</li>
          <li><b>熟语提示：</b>留心空前后的成语、俗语提示（状态句 vs 动作句）。</li>
        </ul>
      </div>

      <Example>
        <div className="example-tag">例 4 · 语境对比 + 搭配</div>
        <ExampleQuestion>
          <p>
            基础研究是整个科学体系的源头。它不像应用研究那样______，往往需要数十年甚至几代人的持续投入，才能结出硕果。因此，对基础研究的支持，不能______，而应当着眼长远。
          </p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 立竿见影 急功近利</li>
            <li><b>B.</b> 一蹴而就 立竿见影</li>
            <li><b>C.</b> 事半功倍 急于求成</li>
            <li><b>D.</b> 行之有效 一劳永逸</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">切入</span>
              <div className="st-v">从第二空入手：“不能……而应当着眼长远”，“着眼长远”的反面正是指只图眼前利益的“急功近利”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">第一空对比“数十年甚至几代人才结出硕果”，侧重“应用研究见效快”，选“立竿见影”；C“事半功倍”只谈效率高，不体现周期短；D“行之有效”重在有效而非见效快；B 两空搭配均偏。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A“立竿见影 / 急功近利”与前后文时间与价值对照精准匹配。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h3 id="lf-skill">二、做题技巧总结</h3>
      <Card>
        <ul className="check">
          <li>多空题优先从<b>提示最明确、最容易判断的空</b>切入，直接淘汰干扰项。</li>
          <li>不要孤立看局部“顺不顺”，要联系整句甚至全段逻辑再做取舍。</li>
          <li>选项出现两个极近义词时，命题点通常就在这两个词的<b>细微差别</b>（对象/程度/侧重/语法）。</li>
          <li>复盘时不仅看错因，更要看清正确选项<b>为什么精准契合语境</b>，遇到生词务必查词典。</li>
        </ul>
      </Card>

      <Example>
        <div className="example-tag">例 5 · 从易空切入</div>
        <ExampleQuestion>
          <p>
            珊瑚礁虽然只占海洋面积不到 1%，却养育了全球约四分之一的海洋生物。然而，随着海水温度升高，珊瑚大规模白化，这片“海洋中的热带雨林”正面临______的危机。保护珊瑚礁，需要全球______。
          </p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 前所未有 齐心协力</li>
            <li><b>B.</b> 空前绝后 团结一心</li>
            <li><b>C.</b> 无与伦比 众志成城</li>
            <li><b>D.</b> 刻不容缓 同心同德</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">切入</span>
              <div className="st-v">从第一空即可快速排错：“空前绝后”“无与伦比”均为褒义，不能修饰“危机”；“刻不容缓”修饰行动/形势，较少作“……的危机”定语；“前所未有的危机”搭配自然。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">验证</span>
              <div className="st-v">第二空“全球齐心协力”搭配流畅，主语覆盖各国共同行动。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 两空搭配与感情色彩全对。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h3 id="lf-syn">三、常考近义词辨析（口诀速记）</h3>
      <Card>
        <table>
          <thead>
            <tr>
              <th>口诀</th>
              <th>词组</th>
              <th>核心区别</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>主观要求用必须，客观需要用必需</td>
              <td data-label="词组">必须 / 必需</td>
              <td data-label="核心区别">主观要求（副词）/ 客观需要（形容词·名词修饰）</td>
            </tr>
            <tr>
              <td>没有尽力用不力，无益不顺用不利</td>
              <td data-label="词组">不力 / 不利</td>
              <td data-label="核心区别">没有尽力（措施不力）/ 无益不顺（于事不利）</td>
            </tr>
            <tr>
              <td>不愿提及用不齿，不以为耻用不耻</td>
              <td data-label="词组">不齿 / 不耻</td>
              <td data-label="核心区别">极端鄙视不愿提及 / 不认为可耻（不耻下问）</td>
            </tr>
            <tr>
              <td>品行不好用不肖，不敬父母用不孝</td>
              <td data-label="词组">不肖 / 不孝</td>
              <td data-label="核心区别">品行不良（不肖子孙）/ 不敬父母</td>
            </tr>
            <tr>
              <td>考虑决定用裁决，法律程序用裁定</td>
              <td data-label="词组">裁决 / 裁定</td>
              <td data-label="核心区别">仲裁或权衡决定 / 法院就程序等问题作出决定</td>
            </tr>
            <tr>
              <td>管理财产用财务，钱财物资用财物</td>
              <td data-label="词组">财务 / 财物</td>
              <td data-label="核心区别">管理钱财的事务或人员 / 钱财与物资实体</td>
            </tr>
            <tr>
              <td>调查打听用查访，观察访问用察访</td>
              <td data-label="词组">查访 / 察访</td>
              <td data-label="核心区别">调查打听案情 / 实地观察访问民情</td>
            </tr>
            <tr>
              <td>人事交往用处世，处理事务用处事</td>
              <td data-label="词组">处世 / 处事</td>
              <td data-label="核心区别">在社会上待人接物 / 处理具体事务</td>
            </tr>
            <tr>
              <td>创立建造用创建，独到见解用创见</td>
              <td data-label="词组">创建 / 创见</td>
              <td data-label="核心区别">创立建造 / 独创的见解</td>
            </tr>
            <tr>
              <td>无表决权用列席，正式参加用出席</td>
              <td data-label="词组">列席 / 出席</td>
              <td data-label="核心区别">旁听无表决权 / 有发言与表决权的正式参会</td>
            </tr>
            <tr>
              <td>一年到头用长年，经常终年用常年</td>
              <td data-label="词组">长年 / 常年</td>
              <td data-label="核心区别">一年到头、长期（长年累月）/ 经常或终年（常年坚持）</td>
            </tr>
            <tr>
              <td>行之已久用成规，过时规章用陈规</td>
              <td data-label="词组">成规 / 陈规</td>
              <td data-label="核心区别">既定通行的规章（墨守成规）/ 陈旧过时的规章（陈规陋习）</td>
            </tr>
            <tr>
              <td>恭敬送上用呈献，显露出来用呈现</td>
              <td data-label="词组">呈献 / 呈现</td>
              <td data-label="核心区别">恭敬献上 / 显露出来（呈现新气象）</td>
            </tr>
            <tr>
              <td>先后次序看排列，稳定规则看秩序</td>
              <td data-label="词组">次序 / 秩序</td>
              <td data-label="核心区别">事物排列先后 / 有条理不混乱的规范状态</td>
            </tr>
            <tr>
              <td>生命旺盛用长青，四季叶绿用常青</td>
              <td data-label="词组">长青 / 常青</td>
              <td data-label="核心区别">基业或精神长久旺盛 / 植物四季常绿</td>
            </tr>
          </tbody>
        </table>
      </Card>

      <Example>
        <div className="example-tag">例 6 · 近义词辨析｜必须 vs 必需</div>
        <ExampleQuestion>
          <p>
            做好基层工作，既要有“功成不必在我”的境界，也要有“功成必定有我”的担当。面对群众的急难愁盼，干部______第一时间回应；同时也要认识到，制度的健全是解决问题的______条件。
          </p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 必须 必需</li>
            <li><b>B.</b> 必需 必须</li>
            <li><b>C.</b> 必要 必须</li>
            <li><b>D.</b> 必需 必要</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">口诀</span>
              <div className="st-v">主观要求用“必须”（修饰动词），客观需要用“必需”（修饰名词）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">比对</span>
              <div className="st-v">第一空后为动词“回应”，属干部主观工作要求，用“必须”；第二空修饰名词“条件”，表客观离不开，用“必需”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">只有 A 两空词性与语义均匹配。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h3 id="ex-logic-fill">实战演练</h3>

      <Example>
        <div className="example-tag">实战 1 · 搭配 + 语义对照</div>
        <ExampleQuestion>
          <p>
            考古工作是一项重要的文化事业。它需要研究者耐得住寂寞，在______的田野中寻找历史的蛛丝马迹。许多重大发现，往往不是______的结果，而是源于数十年如一日的坚守。
          </p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 广袤 灵光一现</li>
            <li><b>B.</b> 浩瀚 守株待兔</li>
            <li><b>C.</b> 广阔 一蹴而就</li>
            <li><b>D.</b> 浩大 投机取巧</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">第一空修饰“田野”，“浩瀚”多指海洋/星海/文献，“浩大”多指工程/声势，排除 B、D。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">对照</span>
              <div className="st-v">第二空与“源于数十年如一日的坚守”构成“不是……而是……”反义对比，“一蹴而就”（一下子成功）直接对应时间上的长期积累；A“灵光一现”指灵感闪现，与“长期坚守”对应不够直接。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">C“广阔 / 一蹴而就”搭配与逻辑对照最严谨。<span className="ans-pill">选 C</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">实战 2 · 语境照应 + 搭配</div>
        <ExampleQuestion>
          <p>
            任何一项改革都不可能______，也不可能一劳永逸。改革越是向纵深推进，越会触及深层次的利益格局，遇到的阻力也就越______。唯有迎难而上，才能不断打开新局面。
          </p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 顺风顺水 强大</li>
            <li><b>B.</b> 一帆风顺 巨大</li>
            <li><b>C.</b> 轻而易举 沉重</li>
            <li><b>D.</b> 一蹴而就 微弱</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">搭配</span>
              <div className="st-v">第二空修饰“阻力”：“阻力巨大”为标准搭配；“阻力强大”“阻力沉重”搭配不当；“阻力微弱”与“触及深层次利益格局”逻辑相反。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">验证第一空：“不可能一帆风顺，也不可能一劳永逸”与后文“遇到阻力、迎难而上”严丝合缝。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
