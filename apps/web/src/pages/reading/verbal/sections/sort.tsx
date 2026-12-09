import type { ReactElement } from 'react'
import { Card, Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 语句排序：整体把握 → 首尾句排除 → 捆绑组合。
 *
 * @returns 该节正文。
 */
export default function S7(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>题型识别：</b>给出 4–6 个打乱顺序的句子，选出最恰当的语序。<b>核心抓手：</b>先从选项入手排除首尾错误，再用「指代词 / 关联词 / 时间轴 / 话题衔接」捆绑成块，最后通读验证。
      </p>

      <Card>
        <div className="card-title">一、解题三步法</div>
        <div className="flow">
          <span className="flow-step">1. 整体把握套结构</span>
          <span className="flow-arrow">→</span>
          <span className="flow-step">2. 判断首尾句排选项</span>
          <span className="flow-arrow">→</span>
          <span className="flow-step">3. 捆绑组合定顺序</span>
        </div>
      </Card>

      <figure className="fig">
        <svg viewBox="0 0 640 268" role="img" aria-label="语句排序的三步法与首句捆绑尾句装配示意">
          <text x={320} y={24} textAnchor="middle" fontSize={14} fontWeight="700" fill="#1e293b">
            语句排序：先定骨架，再拼细节
          </text>
          <rect x={16} y={40} width={190} height={46} rx={9} fill="#eef2ff" stroke="#6366f1" strokeWidth={1.4}></rect>
          <text x={111} y={62} textAnchor="middle" fontSize={13} fontWeight="700" fill="#3730a3">
            第一步 · 整体把握
          </text>
          <text x={111} y={80} textAnchor="middle" fontSize={12} fill="#4338ca">
            套 5 种行文结构
          </text>
          <text x={215} y={66} textAnchor="middle" fontSize={15} fill="#94a3b8">
            →
          </text>
          <rect x={225} y={40} width={190} height={46} rx={9} fill="#eef2ff" stroke="#6366f1" strokeWidth={1.4}></rect>
          <text x={320} y={62} textAnchor="middle" fontSize={13} fontWeight="700" fill="#3730a3">
            第二步 · 判首尾句
          </text>
          <text x={320} y={80} textAnchor="middle" fontSize={12} fill="#4338ca">
            下定义 / 总起做首句
          </text>
          <text x={424} y={66} textAnchor="middle" fontSize={15} fill="#94a3b8">
            →
          </text>
          <rect x={434} y={40} width={190} height={46} rx={9} fill="#eef2ff" stroke="#6366f1" strokeWidth={1.4}></rect>
          <text x={529} y={62} textAnchor="middle" fontSize={13} fontWeight="700" fill="#3730a3">
            第三步 · 捆绑组合
          </text>
          <text x={529} y={80} textAnchor="middle" fontSize={12} fill="#4338ca">
            指代 · 关联词 · 句式
          </text>
          <line x1={16} y1={112} x2={624} y2={112} stroke="#e2e8f0" strokeWidth={1.4}></line>
          <rect x={16} y={140} width={190} height={56} rx={9} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6}></rect>
          <text x={111} y={162} textAnchor="middle" fontSize={13} fontWeight="700" fill="#92400e">
            首句候选
          </text>
          <text x={111} y={182} textAnchor="middle" fontSize={12} fill="#b45309">
            下定义 · 总起 · 引出话题
          </text>
          <text x={215} y={174} textAnchor="middle" fontSize={15} fill="#94a3b8">
            →
          </text>
          <rect x={225} y={140} width={190} height={56} rx={9} fill="#d1fae5" stroke="#10b981" strokeWidth={1.6}></rect>
          <text x={320} y={162} textAnchor="middle" fontSize={13} fontWeight="700" fill="#065f46">
            捆绑块（中段）
          </text>
          <text x={320} y={182} textAnchor="middle" fontSize={12} fill="#047857">
            这/其/该 · 因为所以 · 句式一致
          </text>
          <text x={424} y={174} textAnchor="middle" fontSize={15} fill="#94a3b8">
            →
          </text>
          <rect x={434} y={140} width={190} height={56} rx={9} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6}></rect>
          <text x={529} y={162} textAnchor="middle" fontSize={13} fontWeight="700" fill="#92400e">
            尾句候选
          </text>
          <text x={529} y={182} textAnchor="middle" fontSize={12} fill="#b45309">
            因此 · 总之 · 总结对策
          </text>
          <text x={320} y={228} textAnchor="middle" fontSize={13} fontWeight="700" fill="#b45309">
            排除法优先：含指代词/关联词「半截」的句子绝不能做首句
          </text>
          <text x={320} y={252} textAnchor="middle" fontSize={12.5} fill="#475569">
            「因此、总之、可见」引导的句子通常做尾句；先排掉一片选项，再验证捆绑是否自洽
          </text>
        </svg>
        <figcaption>图：语句排序的三步骨架 + 「首句—捆绑块—尾句」装配示意</figcaption>
      </figure>

      <Example>
        <div className="example-tag">例 1 · 尾句判断 + 逻辑顺承</div>
        <ExampleQuestion>
          <p>将以下四个句子重新排列：</p>
          <p>①因此，合理安排学习时间至关重要</p>
          <p>②研究表明，人的注意力存在明显的节律波动</p>
          <p>③在注意力低谷期强行学习，往往事倍功半</p>
          <p>④上午和傍晚通常是注意力相对集中的时段</p>
          <ul className="ex-opts">
            <li><b>A.</b> ②④③①</li>
            <li><b>B.</b> ④②③①</li>
            <li><b>C.</b> ②③④①</li>
            <li><b>D.</b> ④③②①</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">首尾</span>
              <div className="st-v">②「研究表明……」总起引出「注意力节律波动」，适合做首句；①以「因此」引导总结对策，做尾句。先排除 B、D。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">顺序</span>
              <div className="st-v">对比 A（②④③①）与 C（②③④①）：先正面说明「注意力集中的时段」（④），再反面说明「低谷期强行学习的后果」（③），顺承更自然，排除 C。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">②④③① 符合「总起 → 正反分述 → 得出对策」。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">二、第一步：整体把握</div>
        <p>先扫读各句，套入五种行文结构（后对策 / 前对策 / 总分分总 / 并列 / 二层结构），快速预判哪几句在铺背景、哪句是中心或总结。</p>
      </Card>

      <Example>
        <div className="example-tag">例 2 · 套行文结构 + 指代捆绑</div>
        <ExampleQuestion>
          <p>将以下四个句子重新排列：</p>
          <p>①这些新技术的应用，为传统制造业转型升级提供了有力支撑</p>
          <p>②近年来，工业互联网、人工智能等新技术不断涌现</p>
          <p>③越来越多的企业开始将其融入生产流程</p>
          <p>④因此，推动制造业高质量发展，离不开技术的持续赋能</p>
          <ul className="ex-opts">
            <li><b>A.</b> ②③①④</li>
            <li><b>B.</b> ④②③①</li>
            <li><b>C.</b> ②①③④</li>
            <li><b>D.</b> ④③②①</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">首尾</span>
              <div className="st-v">④以「因此」开头作总结尾句，绝不能放首句，直接排除 B、D。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">捆绑</span>
              <div className="st-v">③中的「其」和①中的「这些新技术的应用」均承接②；逻辑上应先讲「技术涌现」（②）→ 再讲「企业融入生产流程」（③）→ 再讲「应用后提供支撑」（①），排除 C。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">②③①④ 为标准分总结构。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">三、第二步：判断首尾句</div>
        <table>
          <thead>
            <tr>
              <th>位置</th>
              <th>常见特征</th>
              <th>实战判据</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>适合做首句</b></td>
              <td data-label="常见特征">下定义 / 引出话题（范围由大到小）</td>
              <td data-label="实战判据">如「XX是指……」「XX是……」「近年来……」适合领起全文</td>
            </tr>
            <tr>
              <td><b>非首句特征</b></td>
              <td data-label="常见特征">含指代词、关联词后半截、总结词</td>
              <td data-label="实战判据">出现「这、那、其、该、此」或「但是、因此、也」通常不能作首句</td>
            </tr>
            <tr>
              <td><b>适合做尾句</b></td>
              <td data-label="常见特征">总结结论 / 对策收束</td>
              <td data-label="实战判据">以「因此、所以、总之、可见」引导的句子一般收尾</td>
            </tr>
          </tbody>
        </table>
      </Card>

      <Example>
        <div className="example-tag">例 3 · 首句判断 + 并列捆绑</div>
        <ExampleQuestion>
          <p>将以下 6 个句子重新排列：</p>
          <p>①缺少书籍的滋养，我们的精神世界会是一片荒芜和狼藉</p>
          <p>②读书是门槛最低的高贵举动</p>
          <p>③我们的文化也会缺乏不断向前发展的动力</p>
          <p>④读书不仅仅是为了生存，更是为了充实我们的精神世界，提升我们的生命质量</p>
          <p>⑤我想，这是对读书意义的深刻体悟和精辟总结</p>
          <p>⑥我们的社会难以传承深邃的智慧、伟大的精神</p>
          <ul className="ex-opts">
            <li><b>A.</b> ①⑥③④②⑤</li>
            <li><b>B.</b> ②④⑤①③⑥</li>
            <li><b>C.</b> ②⑤④①⑥③</li>
            <li><b>D.</b> ④⑤②①③⑥</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">捆绑</span>
              <div className="st-v">①⑥③三句并列说明「缺少书籍的后果」，③含「也」字收尾并列，故顺序必为 ①⑥③（⑥在③前），排除 B、D（两项均为 ①③⑥）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">首句</span>
              <div className="st-v">对比 A、C：①是反面假设论证，②是下定义（「读书是门槛最低的高贵举动」），下定义更适合做首句；⑤「这是对读书意义的……精辟总结」紧承②，排除 A。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">②⑤④①⑥③ 由定义总评引入意义，再反面递进论证。<span className="ans-pill">选 C</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">四、第三步：捆绑组合与避坑</div>
        <ul className="check">
          <li><b>转折词捆绑：</b>看到「但是 / 然而」，前一句必有语义相对的铺垫。</li>
          <li><b>指代词捆绑：</b>「这 / 其 / 该 / 此 / 它」必须紧跟被指代对象之后，中间不要插入无关句。</li>
          <li><b>相同关键词与并列「也」：</b>高频同词相连；多句并列时，带「也」的句子通常放在并列最后。</li>
          <li><b>时间轴与逻辑顺序：</b>按朝代/年份推进；按「提出观点 → 解释说明」或「问题 → 原因 → 对策」排列。</li>
        </ul>
        <div className="tip">
          <strong>避坑提醒：</strong>确定尾句或残余选项二选一时，务必通读验证指代链是否闭环，切忌只凭某一处顺口就草率落笔。
        </div>
      </Card>

      <Example>
        <div className="example-tag">例 4 · 指代捆绑 + 逻辑顺承</div>
        <ExampleQuestion>
          <p>关于航空母舰的 6 个句子排序（摘要）：</p>
          <p>④……航空母舰作为海上作战平台……</p>
          <p>②它不仅能够……还能……</p>
          <p>⑤因此，许多国家都在发展航母</p>
          <p>⑥众多大国的实例，都已充分证明了这一点</p>
          <ul className="ex-opts">
            <li><b>A.</b> ④②⑤⑥①③</li>
            <li><b>B.</b> ⑤④②⑥①③</li>
            <li><b>C.</b> ⑤⑥④②①③</li>
            <li><b>D.</b> ④②⑥⑤①③</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">先看指代：②含「它」，指代④中的「航空母舰」，故 ④② 相连（本题四项均保留 ④②，须进一步看首句与后续逻辑）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">⑤以「因此」开头，属总结句，不能做首句，排除 B、C；对比 A 与 D：应先介绍航母作用（④②）→ 得出结论「各国都在发展航母」（⑤）→ 再由⑥「众多大国的实例都已充分证明了这一点」印证⑤，D 把⑥放在⑤前造成因果倒置，排除 D。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">④②⑤⑥①③ 因果与指代顺承严密。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h3 id="ex-sort">实战演练</h3>

      <Example>
        <div className="example-tag">实战 1 · 首句 + 指代捆绑</div>
        <ExampleQuestion>
          <p>将以下四个句子重新排列：</p>
          <p>①数字技术正在深刻改变博物馆的展陈方式</p>
          <p>②借助 AR、VR 等设备，静态的文物被赋予了动态的生命</p>
          <p>③这种“沉浸式”体验，让观众仿佛置身于历史现场</p>
          <p>④观众不再只是隔着玻璃观看，而是可以“走进”文物背后的故事</p>
          <ul className="ex-opts">
            <li><b>A.</b> ①②④③</li>
            <li><b>B.</b> ①④②③</li>
            <li><b>C.</b> ②①③④</li>
            <li><b>D.</b> ①②③④</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">首句</span>
              <div className="st-v">①总起提出「数字技术改变博物馆展陈方式」，适合做首句，排除 C。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">捆绑</span>
              <div className="st-v">③中的「这种“沉浸式”体验」需承接②「赋予动态生命」与④「走进文物背后故事」，故③排在②④之后，排除 D；且逻辑上先有技术赋能（②），再有观众视角转变（④），排除 B。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">①②④③ 呈现「总起 → 技术手段 → 观众体验 → 总结感受」。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">实战 2 · 时间轴 + 总结尾句</div>
        <ExampleQuestion>
          <p>将以下五个句子重新排列：</p>
          <p>①19 世纪末，电影传入中国</p>
          <p>②20 世纪初，中国出现了第一家电影制片公司</p>
          <p>③此后，中国电影逐渐形成了自己的民族风格</p>
          <p>④近年来，中国电影在技术与叙事上不断取得新突破</p>
          <p>⑤可以说，中国电影的发展史，也是一部民族文化的探索史</p>
          <ul className="ex-opts">
            <li><b>A.</b> ①②③④⑤</li>
            <li><b>B.</b> ②①③④⑤</li>
            <li><b>C.</b> ①②④③⑤</li>
            <li><b>D.</b> ⑤①②③④</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">时间线清晰：①「19 世纪末」→ ②「20 世纪初」→ ③「此后」→ ④「近年来」，直接排除时间错乱的 B、C。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">⑤以「可以说」引导，是对整段发展历程的宏观总结，应置于尾句，排除 D。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">①②③④⑤ 严格按时间发展收束于⑤。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
