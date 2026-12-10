import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 中心理解（中下）：33555 第五部分 —— 五种行文结构。
 *
 * @returns 该段正文。
 */
export default function CentralFlows(): ReactElement {
  return (
    <>
      <h4>⑤ 五种行文结构</h4>

      <details open>
        <summary>结构一：后对策 / 后观点</summary>
        <p><b>行文脉络：</b>引出话题或问题 → 分析论证 → 尾段给出对策或观点（转折/因果后常为此类）。</p>
        <p><b>正确选项：</b>针对核心问题的对策或结论句（最佳选项兼具问题靶向与具体措施）。</p>
      </details>

      <Example>
        <div className="example-tag">例 17 · 结构一｜后对策（转折引问题 → 尾句给对策）</div>
        <ExampleQuestion>
          <div className="source">【2022 联考真题】</div>
          <p>
            目前，我国自主选育品种播种面积占 95% 以上，良种对粮食增产贡献率已超过 45%……<b>然而</b>，我国种业自主创新水平与发达国家还有差距，一些品种、领域和环节会影响农业发展速度、质量和效益。<b>这就要求我们</b>加强农业种质资源保护利用，加快推进关键核心技术攻关……让一粒粒好种子长成农民的致富希望。
          </p>
          <p className="q-stem">最适合做这段文字标题的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 打造种子这枚农业“芯片”</li>
            <li><b>B.</b> 要让创新为中国农业赋能</li>
            <li><b>C.</b> 种出农民致富的新希望</li>
            <li><b>D.</b> 种业产业化发展的启示</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">标准“后对策”结构：成绩铺垫 → “然而”转折摆出种业自主创新差距 → “这就要求我们”在文末给出保护资源、核心攻关等一揽子对策。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 丢失核心主体“种子”；C 偏向农业收益结果，未体现核心技术攻关；D“启示”侧重已总结出的经验，与文末正在推进的对策不符。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 保留主体“种子”，并用双引号“芯片”精准概括其关键核心技术地位，对策号召感强。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 17b · 结构一变体｜后观点（转折直指问题隐患）</div>
        <ExampleQuestion>
          <p>
            在大数据时代之前，人们做出决策和构建制度，大多建立在匮乏的数据基础上。简单地说，在过去网络还不甚普及的时候，人们在做出一些决策行为和数据分析的过程中，更多的是凭借个人经验和直觉。而现在，大数据时代的来临，为人们提供了一种全新的思路，通过大量的数据分析得出的结果将更加现实和准确。<b>但是</b>，值得注意的是，过去，我们手头上仅有的一些数据都是相对准确的，有参考价值的。而大数据由于信息量更多更大，<b>信息品质参差不齐</b>，并非所有数据都有参考价值，相对过去来说，这些数据更加杂乱。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 大数据使得科学研究更加便捷和准确</li>
            <li><b>B.</b> 大数据时代人们的决策过程更加科学</li>
            <li><b>C.</b> 不同时期数据的准确性存在着巨大差别</li>
            <li><b>D.</b> 应注意信息品质对数据分析结果的影响</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">前三句背景铺垫大数据优势，第四句“但是，值得注意的是”转折点出后端隐患——大数据信息品质参差不齐、并非都有参考价值。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A、B 均在“但是”之前（出处有误）；C 只陈述表层对比现象，未落到作者提醒的重点上。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">D 基于转折后问题合理提醒关注“信息品质”，符合说理意在强调的作答原则。<span className="ans-pill">选 D</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <details open>
        <summary>结构二：前对策 / 前观点</summary>
        <p><b>行文脉络：</b>引出话题或问题 → <b>立即给出核心对策 / 观点</b> → 后文全部围绕它做原因解释或举例论证。</p>
        <p><b>正确选项：</b>中前段的对策或中心观点（后文举例论证部分切忌当主旨选）。</p>
      </details>

      <Example>
        <div className="example-tag">例 18 · 结构二｜前对策（先出对策，后文展开解释）</div>
        <ExampleQuestion>
          <p>
            随着老旧小区改造向纵深推进，电梯加装、管线更新等项目越来越涉及邻里利益协调。解决基层改造中的分歧，<b>必须健全居民全过程参与的民主协商机制</b>。只有把方案公示、意见征集和后续监管都摆在明面上，居民才会从“旁观者”变成“主人翁”。实践中，凡是前期沟通充分的小区，施工阻力往往大幅下降，后期运维也更顺畅。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 老旧小区改造主要面临资金短缺难题</li>
            <li><b>B.</b> 破解老旧小区改造分歧重在健全民主协商机制</li>
            <li><b>C.</b> 公示方案能够彻底消除施工中的所有矛盾</li>
            <li><b>D.</b> 基层小区后期运维应当交由居民自行承担</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">首句引出老旧小区利益协调背景 → 第二句“必须健全……”直接亮出核心对策 → 后两句“只有……才……”与“实践中……”均是对该对策的道理论证与效果佐证，属标准“前对策”结构。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A“资金短缺”无中生有；C“彻底消除所有矛盾”绝对化；D“自行承担”过度推论。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 精准锁定第二句前置核心对策。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <details open>
        <summary>结构三：总分 / 分总</summary>
        <p><b>总分：</b>首句总括观点 → 后文分点解释或举例。<b>“总”在段首</b>，选项紧盯首句概括。</p>
        <p><b>分总：</b>分述现象或原因 → “因此 / 可见 / 这些表明”总结收尾。<b>“总”在段尾</b>，选项紧盯总结句。</p>
      </details>

      <details open>
        <summary>结构四：并列 / 大并列</summary>
        <p><b>并列（分分）：</b>出现“一方面…另一方面”“同时”“此外”“也”“还”或排比同构句，各句地位平等。</p>
        <p><b>大并列（分分分）：</b>按时间、地区、环节或对象分块平铺，无总起也无总结句。</p>
        <p><b>分堆概括法：</b>先给每个并列块贴标签再合并（常见“A 且 B”或上位词统摄全段），只提其中一块必为<b>片面</b>。</p>
      </details>

      <details open>
        <summary>结构五：二层结构（A + B）</summary>
        <table>
          <thead>
            <tr>
              <th>二层子类型</th>
              <th>行文特征</th>
              <th>重点与选项方向</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>对比</b></td>
              <td data-label="行文特征">古今时间对比、国内外对比</td>
              <td data-label="重点与选项方向">重点在“当今”“我国”的现实转变或优势</td>
            </tr>
            <tr>
              <td><b>转折</b></td>
              <td data-label="行文特征">“但是 / 然而 / 不过 / 却”连接两层</td>
              <td data-label="重点与选项方向">重点常在转折后；若前有肯定后有保留，须兼顾重心判断</td>
            </tr>
            <tr>
              <td><b>因果 / 果因</b></td>
              <td data-label="行文特征">先果后因（原因在于 / 并非偶然）或先因后果</td>
              <td data-label="重点与选项方向">果因常选“……的原因”；因果常选总结出的结论</td>
            </tr>
            <tr>
              <td><b>设问回答</b></td>
              <td data-label="行文特征">首句提问，下文集中作答</td>
              <td data-label="重点与选项方向">答案围绕对问题的直接回应</td>
            </tr>
            <tr>
              <td><b>背景 + 正文</b></td>
              <td data-label="行文特征">前文宏观/历史背景 + 正文我国新突破/新变化</td>
              <td data-label="重点与选项方向">略读背景，突出正文里的“我国 + 新动态”</td>
            </tr>
          </tbody>
        </table>
      </details>

      <Example>
        <div className="example-tag">例 19 · 结构三｜总分（“总”在首句）</div>
        <ExampleQuestion>
          <p>
            城市治理的精细化，往往体现在对“小事”的态度上。井盖是否平整、路灯是否明亮、盲道是否通畅，这些看似琐碎的细节直接关系到市民的日常体验；而一处积水、一处破损长期无人处理，也会迅速耗损人们对城市的信任。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 城市治理的精细化体现在对“小事”的态度上</li>
            <li><b>B.</b> 井盖和路灯的日常维护成本很高</li>
            <li><b>C.</b> 市民对城市的信任很容易建立起来</li>
            <li><b>D.</b> 城市治理应当优先解决积水和破损问题</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">典型总分结构：首句亮明总观点，后文从正反两方面用井盖、路灯、积水等具体“小事”做分述例证。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B“维护成本高”无中生有；C 与“迅速耗损信任”相悖；D 只抓分述举例之一，属于片面。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 完整复现首句总论点。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 20 · 结构三｜分总（“因此”收尾）</div>
        <ExampleQuestion>
          <p>
            在一些农村地区，快递“最后一公里”仍然不畅：网点少、派送慢、取件要跑几公里。电商下乡带来了大量订单，但因为物流成本高，不少网点难以为继。因此，要让农村消费真正“活”起来，必须先把物流网络的“毛细血管”打通。
          </p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 农村消费的活力取决于物流网络是否通畅</li>
            <li><b>B.</b> 农村快递网点的经营普遍困难</li>
            <li><b>C.</b> 电商下乡为农村带来了大量订单</li>
            <li><b>D.</b> 农村居民取件不便影响购物体验</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">分总结构：前两句陈述农村快递瓶颈与网点困难，末句用“因此”引出结论与对策：“必须打通物流网络毛细血管，才能让农村消费活起来”。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B、C、D 均停留在“因此”之前的分述事实（非重点出处）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 对应尾句“让农村消费活起来”与“打通物流网络”的核心条件关系。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 21 · 结构四｜并列（概括全面防片面）</div>
        <ExampleQuestion>
          <p>
            城市绿地的作用是多方面的。它能够调节微气候，缓解城市热岛效应；它为鸟类和昆虫提供栖息地，维护城市生物多样性；它也为市民提供了休憩与社交的场所，有助于缓解心理压力。
          </p>
          <p className="q-stem">这段文字主要说明的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 城市绿地具有生态与社会等多重功能</li>
            <li><b>B.</b> 城市绿地能够有效缓解城市热岛效应</li>
            <li><b>C.</b> 城市绿地是鸟类和昆虫的重要栖息地</li>
            <li><b>D.</b> 城市绿地有助于缓解市民的心理压力</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">脉络</span>
              <div className="st-v">首句总领“作用是多方面的”，随后分号并列三层：①调节微气候、②维护生物多样性（均属生态功能）+ ③提供休憩社交场所（属社会服务功能）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B、C、D 各自只对应并列中的单一分句，犯了“片面”错误。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 用“生态与社会等多重功能”把三层分述全部包圆。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <figure className="fig">
        <svg viewBox="0 0 640 326" role="img" aria-label="言语中心理解题的五种行文结构">
          <text x={320} y={24} textAnchor="middle" fontSize={14} fontWeight="700" fill="#1e293b">
            结构决定重点在哪：★ 标的就是正确答案的来源
          </text>
          <circle cx={26} cy={72} r={11} fill="#e2e8f0"></circle>
          <text x={26} y={77} textAnchor="middle" fontSize={12} fontWeight="700" fill="#334155">1</text>
          <text x={46} y={77} fontSize={13} fontWeight="700" fill="#1e293b">后对策/后观点</text>
          <rect x={190} y={56} width={124} height={32} rx={7} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.2}></rect>
          <text x={252} y={77} textAnchor="middle" fontSize={12.5} fill="#3730a3">引出话题·问题</text>
          <text x={314} y={78} textAnchor="middle" fontSize={14} fill="#94a3b8">→</text>
          <rect x={331} y={56} width={124} height={32} rx={7} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.2}></rect>
          <text x={393} y={77} textAnchor="middle" fontSize={12.5} fill="#3730a3">分析论证</text>
          <text x={455} y={78} textAnchor="middle" fontSize={14} fill="#94a3b8">→</text>
          <rect x={472} y={56} width={124} height={32} rx={7} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6}></rect>
          <text x={534} y={77} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#92400e">对策·观点 ★</text>
          <circle cx={26} cy={124} r={11} fill="#e2e8f0"></circle>
          <text x={26} y={129} textAnchor="middle" fontSize={12} fontWeight="700" fill="#334155">2</text>
          <text x={46} y={129} fontSize={13} fontWeight="700" fill="#1e293b">前对策/前观点</text>
          <rect x={190} y={108} width={124} height={32} rx={7} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.2}></rect>
          <text x={252} y={129} textAnchor="middle" fontSize={12.5} fill="#3730a3">引出话题·问题</text>
          <text x={314} y={130} textAnchor="middle" fontSize={14} fill="#94a3b8">→</text>
          <rect x={331} y={108} width={124} height={32} rx={7} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6}></rect>
          <text x={393} y={129} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#92400e">对策·观点 ★</text>
          <text x={455} y={130} textAnchor="middle" fontSize={14} fill="#94a3b8">→</text>
          <rect x={472} y={108} width={124} height={32} rx={7} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.2}></rect>
          <text x={534} y={129} textAnchor="middle" fontSize={12.5} fill="#3730a3">论证解释</text>
          <circle cx={26} cy={176} r={11} fill="#e2e8f0"></circle>
          <text x={26} y={181} textAnchor="middle" fontSize={12} fontWeight="700" fill="#334155">3</text>
          <text x={46} y={181} fontSize={13} fontWeight="700" fill="#1e293b">总分</text>
          <rect x={190} y={160} width={193} height={32} rx={7} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6}></rect>
          <text x={286} y={181} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#92400e">总概括 ★（总重要）</text>
          <text x={394} y={182} textAnchor="middle" fontSize={14} fill="#94a3b8">→</text>
          <rect x={403} y={160} width={193} height={32} rx={7} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.2}></rect>
          <text x={499} y={181} textAnchor="middle" fontSize={12.5} fill="#3730a3">分论点 ① ② ③</text>
          <circle cx={26} cy={228} r={11} fill="#e2e8f0"></circle>
          <text x={26} y={233} textAnchor="middle" fontSize={12} fontWeight="700" fill="#334155">4</text>
          <text x={46} y={233} fontSize={13} fontWeight="700" fill="#1e293b">分总</text>
          <rect x={190} y={212} width={193} height={32} rx={7} fill="#eef2ff" stroke="#a5b4fc" strokeWidth={1.2}></rect>
          <text x={286} y={233} textAnchor="middle" fontSize={12.5} fill="#3730a3">分析介绍</text>
          <text x={394} y={234} textAnchor="middle" fontSize={14} fill="#94a3b8">→</text>
          <rect x={403} y={212} width={193} height={32} rx={7} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6}></rect>
          <text x={499} y={233} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#92400e">总结 ★（因此/这些）</text>
          <circle cx={26} cy={280} r={11} fill="#e2e8f0"></circle>
          <text x={26} y={285} textAnchor="middle" fontSize={12} fontWeight="700" fill="#334155">5</text>
          <text x={46} y={285} fontSize={13} fontWeight="700" fill="#1e293b">并列/大并列</text>
          <rect x={190} y={264} width={124} height={32} rx={7} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6}></rect>
          <text x={252} y={285} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#92400e">分论点 ①</text>
          <text x={314} y={286} textAnchor="middle" fontSize={14} fill="#94a3b8">+</text>
          <rect x={331} y={264} width={124} height={32} rx={7} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6}></rect>
          <text x={393} y={285} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#92400e">分论点 ②</text>
          <text x={455} y={286} textAnchor="middle" fontSize={14} fill="#94a3b8">+</text>
          <rect x={472} y={264} width={124} height={32} rx={7} fill="#fef3c7" stroke="#f59e0b" strokeWidth={1.6}></rect>
          <text x={534} y={285} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#92400e">分论点 ③</text>
          <text x={320} y={318} textAnchor="middle" fontSize={12.5} fill="#475569">
            并列结构没有唯一重点 → 正确选项必须“概括全面”，常见 A 且 B 型
          </text>
        </svg>
        <figcaption>图：五种行文结构的“重点位置”—— 先套结构，再抓重点，最后才比对选项</figcaption>
      </figure>
    </>
  )
}
