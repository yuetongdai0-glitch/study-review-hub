import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 中心理解（下中）：264111 选项分析 —— 四大类、一正确、一比较、一验证。
 *
 * @returns 该段正文。
 */
export default function CentralOptionTypes(): ReactElement {
  return (
    <>
      <h4>③ 四大类（正确选项特征）</h4>
      <table>
        <thead>
          <tr><th>正确类型</th><th>文段特征</th><th>选项特点</th></tr>
        </thead>
        <tbody>
          <tr><td><span className="badge badge-green">历程类</span></td><td data-label="文段特征">文段有清晰的时间轴</td><td data-label="选项特点">常见词语：发展历程、演变、变迁等</td></tr>
          <tr><td><span className="badge badge-green">区别比较联系类</span></td><td data-label="文段特征">双主语，地位相当、篇幅相当</td><td data-label="选项特点">选项同时涵盖两者并体现比较或联系</td></tr>
          <tr><td><span className="badge badge-green">原因类</span></td><td data-label="文段特征">果因 / 因果结构，原文在解释「为什么」</td><td data-label="选项特点">可根据「……的原因」逆推文段验证</td></tr>
          <tr><td><span className="badge badge-green">具体类</span></td><td data-label="文段特征">可拆出「12345」小点或「1→1.1/1.2/1.3」展开</td><td data-label="选项特点">选项具体、有层次感</td></tr>
        </tbody>
      </table>

      <Example>
        <div className="example-tag">例 10 · 四大类｜原因类</div>
        <ExampleQuestion>
          <p>近年来，我国不少城市的“老字号”重新焕发生机，这并非偶然。随着国潮消费的兴起，年轻消费者对传统文化的认同感不断增强，老字号承载的文化记忆恰好满足了这种需求；与此同时，电商和直播的普及，也让老字号打破了地域限制。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 老字号重新焕发生机的原因</li><li><b>B.</b> 国潮消费兴起的表现</li>
            <li><b>C.</b> 年轻消费者的消费习惯</li><li><b>D.</b> 电商直播对传统商业的影响</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">先给结果「老字号重新焕发生机」，再用「这并非偶然」引出文化认同、电商直播两条并列原因，属果因结构。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">B、C、D 各自只触及单条原因或偏离核心主体，均片面。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 精准概括果因结构核心。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 11 · 四大类｜历程类（时间轴）</div>
        <ExampleQuestion>
          <p>从二十世纪八十年代的“柜台交易”，到九十年代的连锁超市，再到今天的即时零售，我国零售业态的形态不断演进。每一次变化背后，都是消费需求、技术条件和供应链能力的共同推动。</p>
          <p className="q-stem">这段文字主要介绍的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 我国零售业态的发展演变</li><li><b>B.</b> 即时零售模式兴起的原因</li>
            <li><b>C.</b> 连锁超市的经营模式及其特点</li><li><b>D.</b> 消费需求对商业形态的影响</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">文段有明确时间轴（80 年代 → 90 年代 → 今天），属历程类。B、C 仅取单个阶段；D 仅取推动因素之一（片面）。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 命中「发展演变」历程特征。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 12 · 四大类｜区别比较联系类（双主语）</div>
        <ExampleQuestion>
          <p>水墨画讲究“计白当黑”，以留白营造意境；油画则通过色彩的层层堆叠塑造体积与光影。两者虽同属视觉艺术，却分别承载着东方“虚实相生”与西方“摹仿自然”的审美传统。</p>
          <p className="q-stem">这段文字主要说明的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 水墨画与油画在技法与审美传统上的差异</li><li><b>B.</b> 水墨画比油画更加注重意境的营造</li>
            <li><b>C.</b> 留白是中国画独有的表现手法</li><li><b>D.</b> 视觉艺术都应当兼顾色彩与构图</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">双主语「水墨画」与「油画」篇幅均衡、并列对照。B 单向拉踩且原文未比高低；C、D 无中生有。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 兼顾双主语并点明技法与审美差异。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 13 · 四大类｜具体类（「12345」流程拆解）</div>
        <ExampleQuestion>
          <p>一条公交线路的优化，要经过多个步骤：先由大数据分析客流走向，确定调整的必要性；再组织现场踏勘，核查站点周边的道路条件；随后形成方案并向社会公示，收集沿线居民意见；最后经过专家论证与主管部门审批，才正式实施。</p>
          <p className="q-stem">这段文字主要介绍的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 公交线路优化的完整流程</li><li><b>B.</b> 大数据分析在交通领域的应用</li>
            <li><b>C.</b> 公交站点设置应当遵循的原则</li><li><b>D.</b> 居民意见对公共决策的重要意义</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">全文按「先…再…随后…最后…」拆出四步流程，B、C、D 各自只占其中一个环节（片面）。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">A 完整统摄公交线路优化全流程。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <h4>④ 一正确 · ⑤ 一比较 · ⑥ 一验证</h4>
      <div className="tip">
        <p><b>一正确（A 且 B）：</b>并列结构中正确选项往往同时包含 A 与 B 两层意思，做到概括全面。</p>
        <p><b>一比较（具体优于宽泛）：</b>两项都能对应文段时，优先选贴合原文具体做法/对象的选项，不选空泛万能项。</p>
        <p><b>一验证（反推文段）：</b>两项纠结时，用选项反推文段应写什么，看哪个反推最契合原文。</p>
      </div>

      <Example>
        <div className="example-tag">例 14 · 一正确｜A 且 B 概括全面</div>
        <ExampleQuestion>
          <p>人工智能的发展，一方面极大提升了生产效率，另一方面也带来了就业结构的深刻变化。它既可能替代部分重复性岗位，也会创造出数据分析、算法维护等新职业。</p>
          <p className="q-stem">这段文字主要说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 人工智能提升了生产效率</li><li><b>B.</b> 人工智能带来了就业结构的变化</li>
            <li><b>C.</b> 人工智能对就业既替代又创造</li><li><b>D.</b> 人工智能的发展前景十分广阔</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、B 各偏一面；D「前景广阔」无中生有。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">C 用「既替代又创造」完整包圆核心阐释。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 15 · 一比较｜具体优于宽泛</div>
        <ExampleQuestion>
          <p>古籍是中华文明传承的重要载体。然而，由于年代久远，大量古籍出现虫蛀、霉变、破损等问题，传统的修复方式主要依靠人工，效率低、周期长。如今，借助数字化扫描和人工智能辅助识别，古籍修复的效率和精度都得到了显著提升。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 古籍修复应当借助科技手段</li><li><b>B.</b> 数字化与AI助力古籍修复提质增效</li>
            <li><b>C.</b> 古籍数字化保护是大势所趋</li><li><b>D.</b> 传统的人工修复方式已被淘汰</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">比较</span><div className="st-v">A「科技手段」过于宽泛；B 精准点出「数字化与 AI」及「提质增效（效率和精度提升）」，具体优于宽泛。C 偷换为「数字化保护」；D「已被淘汰」绝对化。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">选更具体贴切的 B。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 16 · 一验证｜选项反推文段</div>
        <ExampleQuestion>
          <p>乡愁是什么？对很多人来说，乡愁是村口的那棵老树，是母亲在灶台前忙碌的身影，是儿时与玩伴奔跑的田埂。留住乡愁，不能只靠情怀，更要保护好这些承载记忆的乡土风貌。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 留住乡愁需要保护好乡土风貌</li><li><b>B.</b> 乡愁是人们对故乡的情感记忆</li>
            <li><b>C.</b> 农村的乡土风貌正在逐渐消失</li><li><b>D.</b> 仅靠情怀无法留住乡愁</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">反推</span><div className="st-v">B 仅对应首句设问铺垫；D 仅复述「不能只靠情怀」，均缺核心落点。反推 A：先解释乡愁载体，再落脚「保护乡土风貌」，与原文严丝合缝。C「正在消失」无中生有。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">反推验证锁定 A。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
