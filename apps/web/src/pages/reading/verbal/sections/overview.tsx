import type { ReactElement } from 'react'
import { Card, Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 整体概述：做题顺序、句号分层法与三大核心原则。
 *
 * @returns 该节正文。
 */
export default function S1(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>抓手总纲：</b>先读设问定题型 → 句号处划斜线分层 → 套入文段结构锁重点 → 用选项分析验证择优。
      </p>

      <Card>
        <div className="card-title">一、标准化做题顺序</div>
        <div className="flow">
          <span className="flow-step">1. 先读问题</span>
          <span className="flow-arrow">→</span>
          <span className="flow-step">2. 再读文段</span>
          <span className="flow-arrow">→</span>
          <span className="flow-step">3. 分析选项</span>
        </div>
        <p style={{ fontSize: '13.5px', color: 'var(--text-light)', marginTop: '6px' }}>
          先看设问判定题型（说理 / 科普 / 新闻 / 细节 / 推断），带着预期读文段并预判重点位置，最后结合选项特征快速排错。
        </p>
      </Card>

      <Example>
        <div className="example-tag">例 1 · 做题顺序｜先读设问定题型</div>
        <ExampleQuestion>
          <p>
            城市公园是市民休闲的重要场所。近年来，许多城市在公园建设中大量铺设草坪，却忽视了遮阴乔木的种植。夏季高温时段，缺少树木遮阴的公园几乎无人问津。可见，公园建设不能只追求视觉上的开阔，还要考虑市民的实际使用体验。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 城市公园是市民休闲的重要场所</li>
            <li><b>B.</b> 公园建设应兼顾视觉美观与使用体验</li>
            <li><b>C.</b> 夏季高温时段城市公园游人稀少</li>
            <li><b>D.</b> 城市公园应大量种植遮阴乔木</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">定题</span>
              <div className="st-v">设问为「意在强调」，属说理类中心理解，重点找作者观点或对策。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">前文摆出「重草坪轻乔木导致高温无人问津」的现象，尾句「可见」引出核心观点：不能只追求视觉开阔，还要考虑使用体验。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 是首句背景引入；C 是论证现象的例子/论据（出处有误）；D 只针对「种乔木」这一局部措施，概括片面。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 准确对应尾句「兼顾开阔美观与实际使用体验」的主张。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">二、阅读文段方法：句号划斜线分层</div>
        <p>
          读长文段时在<b>句号处划斜线</b>（① / ② / ③ / ④），把每一句的角色标出来（背景 / 论证 / 转折 / 总结），从宏观上抓结构，避免「只见树木不见森林」。
        </p>
      </Card>

      <Example>
        <div className="example-tag">例 2 · 句号划斜线分层</div>
        <ExampleQuestion>
          <p>
            ①人工智能的训练需要海量数据。②数据的数量固然重要，质量同样不可忽视。③低质量的数据会让模型学到错误的规律。④因此，构建人工智能模型，必须建立严格的数据清洗机制。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 人工智能的训练需要海量数据</li>
            <li><b>B.</b> 数据质量对人工智能模型同样重要</li>
            <li><b>C.</b> 构建人工智能模型必须建立数据清洗机制</li>
            <li><b>D.</b> 低质量的数据会影响模型判断</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">分层</span>
              <div className="st-v">按句号切分：①②③均在铺垫分析（数据量 → 质量 → 低质量后果），④由「因此」引出总结性对策，为全文重点。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A、B、D 均出自「因此」之前的铺垫论证层，属于非重点出处（出处有误）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">C 精准对应④句「必须建立严格的数据清洗机制」。<span className="ans-pill">选 C</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">三、三大解题方法</div>
        <table>
          <thead>
            <tr>
              <th>方法</th>
              <th>核心操作与适用时机</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>结构分析</b></td>
              <td data-label="核心操作与适用时机">套入五种常见行文结构（后对策 / 前对策 / 总分分总 / 并列 / 二层结构），快速锁定文段中心位置。</td>
            </tr>
            <tr>
              <td><b>选项分析</b></td>
              <td data-label="核心操作与适用时机">运用 264111 口诀（两出处、六有误、四大类、一正确、一比较、一验证）排除干扰项并反推文段。</td>
            </tr>
            <tr>
              <td><b>抓关键信息</b></td>
              <td data-label="核心操作与适用时机">盯紧高频词、主语对象与首句方向，直接提速或规避主体偷换等低级失误。</td>
            </tr>
          </tbody>
        </table>
      </Card>

      <Example>
        <div className="example-tag">例 3 · 结构分析 + 选项分析</div>
        <ExampleQuestion>
          <p>
            “共享办公空间”曾被视为办公方式的革新。它通过整合资源，降低了初创企业的办公成本。然而，随着入驻企业增多，噪音、隐私等问题日益突出，一些团队开始重新选择独立办公。可见，共享办公要想持续发展，就必须在开放与私密之间找到平衡。
          </p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 共享办公空间降低了企业的办公成本</li>
            <li><b>B.</b> 共享办公需要平衡开放与私密</li>
            <li><b>C.</b> 独立办公重新受到了团队青睐</li>
            <li><b>D.</b> 共享办公空间的经营面临倒闭风险</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">先说好处 → 「然而」转折引出噪音、隐私问题 → 「可见」收尾提出对策，属典型「后对策」结构，重点在尾句。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 出自转折之前（出处有误）；C 是问题引发的现象，非对策本身；D「面临倒闭风险」无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 对应尾句「必须在开放与私密之间找到平衡」。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">四、三大实战原则</div>
        <ul className="check">
          <li>抓住关键信息并确定文段结构后，若选项干扰弱，<b>直接锁定答案</b>，不反复犹豫。</li>
          <li>套入行文结构找准主旨或对策所在句，<b>优先比对核心句对应项</b>。</li>
          <li>二选一纠结时，用选项分析排掉有硬伤的干扰项，让正确选项自己<b>「跳出来」</b>。</li>
        </ul>
      </Card>

      <Example>
        <div className="example-tag">例 4 · 先定题型再落结构</div>
        <ExampleQuestion>
          <p>
            传统村落是农耕文明的重要载体，承载着丰富的历史信息和文化景观。然而，随着城镇化进程加快，大量传统村落面临空心化、无人居住的困境。保护传统村落，既要改善基础设施留住村民，也要发展特色产业，让村落具备持续自我发展的能力。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 传统村落承载着丰富的历史信息</li>
            <li><b>B.</b> 城镇化使传统村落走向衰败</li>
            <li><b>C.</b> 保护传统村落需留人兴业以增强内生动力</li>
            <li><b>D.</b> 应加大对传统村落的资金投入</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">背景引入 → 「然而」引出空心化困境 → 尾句用「既要……也要……」给出并列对策。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 是转折前背景；B 只停留在问题层面（原文已有明确对策）；D「资金投入」原文未提，无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">C 将「留住村民 + 发展产业 + 自我发展能力」准确概括为「留人兴业以增强内生动力」。<span className="ans-pill">选 C</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
