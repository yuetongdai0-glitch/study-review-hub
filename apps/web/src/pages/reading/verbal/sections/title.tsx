import type { ReactElement } from 'react'
import { Card, Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 标题拟定：主旨标题化、双引号高频特征与避坑要点。
 *
 * @returns 该节正文。
 */
export default function S4(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>题型识别：</b>设问出现「最适合做这段文字标题的是」。<b>核心抓手：</b>标题＝主旨精炼化（核心主体＋观点/对策＋凝练可读）。
      </p>

      <Card>
        <div className="card-title">一、好标题的五大特征</div>
        <ul className="check">
          <li><b>包含主题词：</b>必须紧扣文段核心关键词（偶有同义替换，但主体不能丢）。</li>
          <li><b>主语一致：</b>标题主语需与文段核心论述对象一致，不偷换范围。</li>
          <li><b>体现观点或对策：</b>说理类文段标题应落在观点或对策上，对策类标题通常简洁有力。</li>
          <li><b>有可读性与凝练感：</b>比普通主旨句更精炼，避免冗长啰嗦或只陈述局部细节。</li>
          <li><b>留意「双引号」选项：</b>对文段核心概念、金句或形象化对策加双引号的选项，正确概率很高。</li>
        </ul>
      </Card>

      <Example>
        <div className="example-tag">例 1 · 真题 2023 辽宁｜对策关键词 + 双引号</div>
        <ExampleQuestion>
          <p>
            近年来，踏足荒野、悠然自得的露营生活受到追捧……其中露营过程中的一些不文明现象，也引发了大家的关注，一些资深的户外爱好者呼吁，要文明出游，露营结束后应把垃圾带走，做到<b>“无痕露营”</b>。
          </p>
          <p className="q-stem">最适合作这段文字标题的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 游客出游请带上文明的行囊</li>
            <li><b>B.</b> 莫给自然环境再添“负担”</li>
            <li><b>C.</b> 践行“无痕露营”，做环保达人</li>
            <li><b>D.</b> “无痕露营”，当成文明出游标配</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">引出露营热话题 → 指出不文明现象问题 → 结尾呼吁对策「文明出游 + 无痕露营」。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A、B 均缺少核心主题词「露营」；C 中的「做环保达人」原文未提及，属于无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">D 包含关键词「无痕露营」与「文明出游」，双引号突出对策重心且表达有力。<span className="ans-pill">选 D</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">二、易错避坑清单</div>
        <ul className="cross">
          <li><b>防「标题党」：</b>有些文段开头先抛大话题吸引注意，结尾才缩小范围给出具体对策，标题必须以核心主体为准。</li>
          <li><b>并列结构防片面：</b>若文段为分总或并列结构，标题应能统摄整体逻辑，不能只抓其中一条分论点。</li>
          <li><b>看清文段性质：</b>新闻/科普类标题重在客观概括新发现或核心原理，不强行编造原文没有的对策。</li>
        </ul>
      </Card>

      <Example>
        <div className="example-tag">例 2 · 真题 2022 国考｜分总结构概括</div>
        <ExampleQuestion>
          <p>
            对于生活在浅海的硬骨鱼类来说，鱼鳔非常重要……但是对于深海鱼来说，充满气的鱼鳔像是脆弱的气球……很多深海鱼“舍弃”了鱼鳔（分1）。相比于浅海中的鱼，深海鱼的骨骼和肌肉含量都比较少，脂质和胶质相对较多（分2）。此外，深海鱼骨骼中软骨的比例也远高于浅海鱼（分3）。对于深海鱼来说，这些都是为了适应深海生活所作出的必要的“妥协”（总）。
          </p>
          <p className="q-stem">最适合做这段文字标题的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 深海鱼竟是“软骨头”</li>
            <li><b>B.</b> 抗压，从鱼鳔的“断舍离”开始</li>
            <li><b>C.</b> 精通以柔克刚的深海鱼</li>
            <li><b>D.</b> 深海压力，无法承受之痛</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">分总结构：分述深海鱼舍弃鱼鳔、少骨肉多脂质、软骨比例高等适应特征，末句总结为「适应深海高压作出的妥协」。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 仅对应分述 3，片面；C「以柔克刚」无中生有；D 只渲染压力痛点，偏离「适应进化」主题。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 以「抗压」点明深海适应背景，用「鱼鳔的“断舍离”」生动切入全文核心变化，兼具准确性与可读性。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h3 id="ex-title">实战演练</h3>

      <Example>
        <div className="example-tag">实战 1 · 对策类标题</div>
        <ExampleQuestion>
          <p>
            近年来，随着城市养宠人数增加，宠物遗弃、流浪动物伤人等事件日益凸显，引发社会关注。有专家指出，治理流浪动物问题，不能只靠爱心救助，更需要从源头规范养宠行为，完善登记、免疫、绝育等制度。
          </p>
          <p className="q-stem">最适合做这段文字标题的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 流浪动物之痛何时了</li>
            <li><b>B.</b> 规范养宠，从源头治理流浪动物</li>
            <li><b>C.</b> 爱心救助还能走多远</li>
            <li><b>D.</b> 城市养宠人数持续增加</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">背景铺垫 → 流浪动物问题凸显 → 尾句「不能只靠……更需要……」给出源头治理对策。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 只提问题无对策；C 质疑爱心救助偏离重心；D 只是开头背景。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 兼具「流浪动物」关键词与「规范养宠、源头治理」核心对策。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">实战 2 · 现象 + 对策标题</div>
        <ExampleQuestion>
          <p>
            从共享单车到共享充电宝，共享经济在便利生活的同时，也带来了押金难退、过度投放等问题。业内人士认为，共享经济的健康发展，关键不在于“共享”这个概念本身，而在于建立与之匹配的信用体系和监管规则。
          </p>
          <p className="q-stem">最适合做这段文字标题的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 共享经济遭遇成长的烦恼</li>
            <li><b>B.</b> 共享经济亟需完善信用体系与监管规则</li>
            <li><b>C.</b> 共享单车的前世今生</li>
            <li><b>D.</b> 押金难退为何屡禁不止</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">首句摆问题 → 尾句「关键不在于……而在于……」引出核心对策：建立信用体系和监管规则。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 只讲问题；C 把主体「共享经济」缩小为「共享单车」；D 只抓「押金」局部细节且未给出结论。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 完整包含主体「共享经济」与「信用体系、监管规则」核心对策。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
