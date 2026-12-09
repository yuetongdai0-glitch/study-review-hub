import type { ReactElement } from 'react'
import { Card, Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 下文推断：把上文和下文视为整体，按三种尾句模式判断走向。
 *
 * @returns 该节正文。
 */
export default function S5(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>题型识别：</b>设问为「这段文字接下来最有可能讲的是」。<b>核心抓手：</b>把上文和下文看作一个整体，先看尾句落点，再兼顾首句与全文结构（上文讲过的不复述，原因先于对策）。
      </p>

      <Card>
        <div className="card-title">一、三种尾句模式</div>
        <table>
          <thead>
            <tr>
              <th>模式</th>
              <th>尾句特征</th>
              <th>下文内容</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>尾句有新内容</b></td>
              <td data-label="尾句特征">文末提出新概念 / 新话题</td>
              <td data-label="下文内容">重点解释或展开这个新内容（尾句起承上启下作用）</td>
            </tr>
            <tr>
              <td><b>尾句提出问题</b></td>
              <td data-label="尾句特征">文末抛出某问题或现象</td>
              <td data-label="下文内容">先<b>分析原因</b> → 再<b>解决问题</b>（若同时出现，先分析后解决）</td>
            </tr>
            <tr>
              <td><b>尾句给宏观对策</b></td>
              <td data-label="尾句特征">文末给出大方向 / 原则</td>
              <td data-label="下文内容">具体展开「怎么做」或分述落实举措</td>
            </tr>
          </tbody>
        </table>
      </Card>

      <figure className="fig">
        <svg viewBox="0 0 640 268" role="img" aria-label="下文推断的三种尾句模式及下文走向">
          <text x={320} y={24} textAnchor="middle" fontSize={14} fontWeight="700" fill="#1e293b">
            把「上文 + 下文」当成一个整体，套进行文结构
          </text>
          <rect x={16} y={48} width={176} height={44} rx={9} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.4}></rect>
          <text x={104} y={68} textAnchor="middle" fontSize={12.5} fill="#3730a3">
            尾句出现
          </text>
          <text x={104} y={86} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#3730a3">
            新概念 / 新话题
          </text>
          <text x={216} y={75} textAnchor="middle" fontSize={15} fill="#94a3b8">
            →
          </text>
          <rect x={256} y={48} width={368} height={44} rx={9} fill="#d1fae5" stroke="#10b981" strokeWidth={1.4}></rect>
          <text x={440} y={75} textAnchor="middle" fontSize={13} fontWeight="700" fill="#065f46">
            下文重点解释这个新内容（承上启下）
          </text>
          <rect x={16} y={112} width={176} height={44} rx={9} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.4}></rect>
          <text x={104} y={132} textAnchor="middle" fontSize={12.5} fill="#3730a3">
            尾句
          </text>
          <text x={104} y={150} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#3730a3">
            提出问题
          </text>
          <text x={216} y={139} textAnchor="middle" fontSize={15} fill="#94a3b8">
            →
          </text>
          <rect x={256} y={112} width={176} height={44} rx={9} fill="#d1fae5" stroke="#10b981" strokeWidth={1.4}></rect>
          <text x={344} y={139} textAnchor="middle" fontSize={13} fontWeight="700" fill="#065f46">
            ① 分析原因
          </text>
          <text x={444} y={140} textAnchor="middle" fontSize={15} fill="#94a3b8">
            →
          </text>
          <rect x={464} y={112} width={160} height={44} rx={9} fill="#d1fae5" stroke="#10b981" strokeWidth={1.4}></rect>
          <text x={544} y={139} textAnchor="middle" fontSize={13} fontWeight="700" fill="#065f46">
            ② 解决问题
          </text>
          <rect x={16} y={176} width={176} height={44} rx={9} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.4}></rect>
          <text x={104} y={196} textAnchor="middle" fontSize={12.5} fill="#3730a3">
            尾句给出
          </text>
          <text x={104} y={214} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#3730a3">
            宏观对策 / 方向
          </text>
          <text x={216} y={203} textAnchor="middle" fontSize={15} fill="#94a3b8">
            →
          </text>
          <rect x={256} y={176} width={368} height={44} rx={9} fill="#d1fae5" stroke="#10b981" strokeWidth={1.4}></rect>
          <text x={440} y={203} textAnchor="middle" fontSize={13} fontWeight="700" fill="#065f46">
            下文具体展开（怎么做）
          </text>
          <text x={320} y={246} textAnchor="middle" fontSize={13} fontWeight="700" fill="#b45309">
            「分析原因」与「解决问题」同时出现 → 先分析、后解决，不能跳步
          </text>
          <text x={320} y={264} textAnchor="middle" fontSize={12.5} fill="#475569">
            切忌只盯尾句：有时要回看首句，甚至要理解整个文段
          </text>
        </svg>
        <figcaption>图：三种尾句模式各自「接下去该讲什么」，是下文推断题的核心判断依据</figcaption>
      </figure>

      <Example>
        <div className="example-tag">例 1 · 提出问题 → 先分析原因</div>
        <ExampleQuestion>
          <p>
            据统计数据显示，因心血管疾病死亡事件中约15.8%与天气寒冷相关，而仅有1.3%与天气炎热相关。心力衰竭、心肌梗死和脑卒中在寒冷季节的发病率和死亡率均高于温暖季节。
          </p>
          <p className="q-stem">这段文字接下来最有可能讲的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 心血管疾病为何冬季高发</li>
            <li><b>B.</b> 心血管疾病的症状有哪些</li>
            <li><b>C.</b> 如何有效治疗心血管疾病</li>
            <li><b>D.</b> 如何预防冬季心血管疾病</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">文段抛出「寒冷季节心血管疾病高发且死亡率高」的问题，按「提出问题 → 分析原因 → 解决问题」顺序，紧接着应先解释原因。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B「症状」与前文衔接生硬且偏离「季节差异」焦点；C「治疗」跨度过大；D「预防」属于解决层面，顺序应在分析原因之后。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 直接分析「为何冬季高发」，承接最自然。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">二、易错避坑与二层结构识别</div>
        <ul className="cross">
          <li><b>切忌只盯尾句：</b>有时尾句承接全文，必须回看首句总起或把握全段双支结构。</li>
          <li><b>上文已讲过的不选：</b>前文已经充分展开的内容，下文一般不再重复介绍。</li>
          <li><b>先分析后解决：</b>「原因」与「对策」同时出现时，先分析原因再讲解决办法，不能跳步。</li>
        </ul>
        <div className="tip">
          <strong>不易识别的三种二层结构：</strong>
          <ul>
            <li><b>今昔对比：</b>过去不行 → 下文转向「现在的新突破」。</li>
            <li><b>总分接续：</b>总说（甲与乙）+ 分 1（甲）→ 下文接着讲分 2（乙）。</li>
            <li><b>欲抑先扬：</b>前文讲好处 → 尾句转折点出隐忧，下文接着展开问题分析。</li>
          </ul>
        </div>
      </Card>

      <Example>
        <div className="example-tag">例 2 · 真题 2022 四川｜尾句新内容展开</div>
        <ExampleQuestion>
          <p>
            我们在阅读时，大脑左右半球的分工不同：左脑先理解后记忆……右脑则会将语言变成图像……因此，语言对大脑会有更进一步的刺激，所以<b>听书有时比阅读还多出了一道工序——声音的符号化</b>。
          </p>
          <p className="q-stem">这段文字接下来最可能讲的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 听书比阅读对大脑的要求更高</li>
            <li><b>B.</b> 听书没有阅读容易集中注意力</li>
            <li><b>C.</b> 听书和阅读都是对信息的处理</li>
            <li><b>D.</b> 听书时大脑会将语言变成图像</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">抓手</span>
              <div className="st-v">尾句引出新话题：「听书有时比阅读还多出了一道工序——声音的符号化」，下文应顺着「多一道工序」展开解释。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B「难以集中注意力」无中生有；C、D 讲的是听书与阅读的相同点，而尾句核心强调两者的差异（多出工序），方向相反。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A「对大脑的要求更高」正是由「多出一道工序」顺推的合理展开。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h3 id="ex-next">实战演练</h3>

      <Example>
        <div className="example-tag">实战 1 · 总 + 分 1 → 下文接分 2</div>
        <ExampleQuestion>
          <p>
            传统戏曲的传承，需要做好“传”与“承”两篇文章。所谓“传”，是指老艺术家把技艺原原本本地教给年轻人；而“承”，则是年轻一代在掌握技艺的基础上，结合时代审美进行创新。
          </p>
          <p className="q-stem">这段文字接下来最可能讲的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 老艺术家如何系统地传授技艺</li>
            <li><b>B.</b> 年轻人如何对传统戏曲进行创新</li>
            <li><b>C.</b> 传统戏曲当前面临的发展困境</li>
            <li><b>D.</b> 戏曲观众群体正在发生的变化</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">首句总说「传」与「承」两篇文章，尾句刚刚定义完「承（年轻人创新）」，按照并列分述顺序，下文应具体展开「承」。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A「传授技艺」属于前文已经交代的「传」；C、D 属于偏离结构的无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 围绕「年轻人如何创新」展开「承」的部分，衔接紧扣。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">实战 2 · 尾句抛出问题 → 先分析原因</div>
        <ExampleQuestion>
          <p>
            近年来，“轻食”成为许多年轻人的饮食新选择。所谓轻食，通常指低油、低糖、低盐、高纤维的食物。但营养专家提醒，市面上不少所谓“轻食”其实并不健康，有的甚至存在营养不均衡的问题。
          </p>
          <p className="q-stem">这段文字接下来最可能讲的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 轻食为什么会被认为健康</li>
            <li><b>B.</b> 这些不健康的“轻食”问题出在哪里</li>
            <li><b>C.</b> 如何挑选适合自己的轻食</li>
            <li><b>D.</b> 轻食行业的市场规模有多大</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">尾句用「但」转折抛出问题：「不少轻食其实并不健康」。按「提出问题 → 分析原因 → 解决问题」，应先剖析症结所在。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 与尾句转折方向相反（前文已交代轻食的定义）；C「如何挑选」属解决措施，应在分析问题之后；D「市场规模」无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 直接回应尾句「不健康/营养不均衡」的具体成因，逻辑严密。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
