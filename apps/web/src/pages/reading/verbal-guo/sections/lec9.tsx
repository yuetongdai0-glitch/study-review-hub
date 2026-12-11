import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

export default function Lec9(): ReactElement {
  return (
    <>
      <h3>一、有标志对应（二）：形象表达（国省考热门）</h3>
      <div className="vg-card">
        <div className="vg-card-title">修辞对应：比喻、拟人与双引号 <span className="vg-badge vg-badge-amber">顺着意象找搭档</span></div>
        <div className="vg-tags">
          <span className="vg-kw">如同 / 犹如 / 就像 / 类似 / 有异曲同工之妙</span>
          <span className="vg-kw">双引号（“”）</span>
          <span className="vg-kw">隐性拟人动作（如“制服”配“桀骜不驯”）</span>
        </div>
        <ul>
          <li><b>经典心法：</b>“人生如戏，全靠演技”（不是努力），所填词必须与文段的<b>比喻意象</b>精准契合（如“像一条红线”配“贯穿”，“靠山吃山、靠海吃海”配“水土不服”，“安全根基”配“空中楼阁”）。</li>
          <li><b>两大避坑点：</b>① <b>多比喻各对应各自</b>（如前有“像种子种在头脑”，后有“如红线般____于工作”，不能拿“根植”去配红线）；② <b>警惕形式陷阱</b>（看到后文有“适合的才是最好的”就无脑选“削足适履”，必须先看前文主意象）。</li>
        </ul>
      </div>

      <h3>二、无标志对应（逻辑填空压轴难点）</h3>
      <div className="vg-card">
        <div className="vg-card-title">没有关联词和标志词时，靠这两把钥匙破局 <span className="vg-badge vg-badge-rose">难度最高</span></div>
        <div className="vg-grid-2">
          <div className="vg-mini">
            <strong>1. 抓文段主题词</strong>
            和中心理解一脉相承！提炼全段高频核心话题（如“报得准/准确率高”→ 选“有的放矢”；“铁路交通变迁史”→ 选强调变的“嬗变”而非空间“贯通”）。
          </div>
          <div className="vg-mini">
            <strong>2. 前后呼应（句内 + 跨句）</strong>
            ① <b>句内分句呼应</b>（同一句前后分句互为提示）；<br />
            ② <b>跨句上下文呼应</b>（本句线索不足时，一定往后看下一句的解释或事例）。
          </div>
        </div>
        <div className="vg-tip">
          <b>高频中性词语感纠偏（第 9 讲重点）：</b><b>“介入”</b>与<b>“沉浸”</b>本身都是<b>中性词</b>！不要因为日常习惯误以为“介入”是贬义、“沉浸”是褒义而误杀正确答案。
        </div>
      </div>

      <h3>三、第 9 讲精选真题演练</h3>

      <Example>
        <div className="example-tag">例 1 · 2024 江西 · 转折逻辑 + 形象表达“鸡尾酒”配“调配”</div>
        <ExampleQuestion>
          <p>蜱虫具有恐怖的吸血能力，它会找到皮肤上隐蔽的角落______地吸血好几天，人却无法察觉。这是因为蜱虫的唾液就像鸡尾酒一样，由各种蛋白质“______”而成，其中一些让人不痛不痒，一些让血液不会凝固，还有一些保证不会______人的免疫系统。多种病原体便会趁机入侵人体。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 不声不响 搅拌 启动</li>
            <li><b>B.</b> 堂而皇之 调配 惊扰</li>
            <li><b>C.</b> 明目张胆 凝结 触发</li>
            <li><b>D.</b> 有恃无恐 混合 唤醒</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">后文“人<b>却</b>无法察觉”表转折，A“不声不响”与“无法察觉”构成因果而非转折，先排 A！</div></div>
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">抓住比喻标志<b>“就像鸡尾酒一样”</b>+ 双引号：鸡尾酒由多种原料“<b>调配</b>”而成，C“凝结”不搭鸡尾酒，D“混合”缺乏鸡尾酒精准配比的形象感。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">第三空“不惊扰免疫系统”同样拟人传神。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 2021 国考 · 拟人对抗语境 + 双引号形象呼应</div>
        <ExampleQuestion>
          <p>随着各种侦察手段的不断演进，可视侦察、红外侦察、雷达侦察等“______”，现代坦克在战场上越来越难以藏身。对此，现代坦克当然不会“______”。在讲求“发现即摧毁”的现代战场上，坦克必须实现对侦察手段的“免疫”，见招拆招，______，让对手对自己庞大的身躯“视若无睹”。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 齐头并进 束手就擒 对症下药</li>
            <li><b>B.</b> 大显身手 自暴自弃 见机行事</li>
            <li><b>C.</b> 虎视眈眈 坐以待毙 有的放矢</li>
            <li><b>D.</b> 明察秋毫 知难而退 多管齐下</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">切忌只看前文“不断演进”就误选 A、B！紧盯后文落脚点“坦克越来越难以藏身”与“发现即摧毁”，双方是对立对抗的拟人关系，各种侦察手段如猛兽盯着猎物——<b>虎视眈眈</b>最形象传神！</div></div>
            <div className="ex-step"><span className="st-k">验证</span><div className="st-v">第二空面对威胁不会“坐以待毙”，第三空对应“见招拆招”选“有的放矢”，三空浑然一体。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">拟人对抗意象精准锁定。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 2021 国考 · 形象对应“靠山吃山”vs 形式陷阱“削足适履”</div>
        <ExampleQuestion>
          <p>发展扶贫产业不能眉毛胡子一把抓，必须立足当地自然禀赋，挖掘地方特色资源，按照“宜种则种、宜养则养”的原则，注重发展山地农业、生态农业、观光农业等特色产业，学会“靠山吃山唱山歌，靠海吃海念海经”，谨防产业“______”。应该看到，适合的才是最好的。</p>
          <p className="q-stem">填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 急功近利</li>
            <li><b>B.</b> 水土不服</li>
            <li><b>C.</b> 削足适履</li>
            <li><b>D.</b> 千篇一律</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">紧盯前文核心意象：“立足当地自然禀赋”“宜种则种、宜养则养”“靠山吃山、靠海吃海”——强调产业必须适应当地自然水土环境，反面正是谨防产业<b>“水土不服”</b>（加双引号凸显形象表达）。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">C“削足适履”是高频诱敌坑（很多考生因后句出现“适合”二字按形式误选），若要选削足适履，前文应讲“量身定制、不盲目套用模板”，而非“靠山吃山、自然禀赋”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">意象对应大于字面形式。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 4 · 2024 山东 · 无标志对应：抓主题词“变迁”锁“嬗变”</div>
        <ExampleQuestion>
          <p>铁路是国民经济大动脉。一条铁路线的______，往往折射出一个地区发展变迁和现代化的崛起步伐。在山东发展史上，百廿胶济，就是这样一条担纲主动脉的铁路线。可以说，一部百廿胶济发展史，是一部铁路交通变迁史，更是一部______的沿线经济文化发展史。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 贯通 气势磅礴</li>
            <li><b>B.</b> 延展 活力四射</li>
            <li><b>C.</b> 演变 流光溢彩</li>
            <li><b>D.</b> 嬗变 波澜壮阔</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">切忌看到“铁路线”就凭语感盲选“贯通”！抓全段主题词：“发展<b>变迁</b>”“交通<b>变迁</b>史”——强调的是随时代而<b>变化</b>（时间维度），A“贯通”、B“延展”均偏向空间维度，先排 A、B。</div></div>
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">搭配“沿线经济文化发展史”：C“流光溢彩”多形容光影色彩绚丽，不搭历史；D“波澜壮阔”形容历史进程宏伟壮阔，且“嬗变”意为彻底蜕变，高度契合百年崛起。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">紧扣主题词“变”+ 规范搭配。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 2024 江西 · 句内前后呼应 + 中性词“介入”语感纠偏</div>
        <ExampleQuestion>
          <p>中国汉字经历岁月洗礼，______，如今已发展出成熟而多样的字体系统。随着科学技术的______，激光照排技术替代活字印刷，让汉字的传播方式发生了革命性变化，而数字媒体的______使汉字字体的设计迎来了质的飞跃。当我们以全新的视角重新审视汉字时，会发现其创新的设计方法如万花筒般千姿百态、绚丽多彩。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 久久为功 提升 创新</li>
            <li><b>B.</b> 历久弥新 增长 融合</li>
            <li><b>C.</b> 薪火相传 更迭 介入</li>
            <li><b>D.</b> 厚积薄发 普及 应用</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">句内后分句给出直接提示：“激光照排技术<b>替代</b>活字印刷，发生了革命性变化”——强调新技术替代老技术的更新换代，精准对应<b>更迭</b>！A“提升”、B“增长”、D“普及”均体现不出“替代/换代”。</div></div>
            <div className="ex-step"><span className="st-k">纠偏</span><div className="st-v">第三空“数字媒体的<b>介入</b>”：记住“介入”是<b>中性词</b>（参与其中），不要误当贬义词排除 C！第一空“薪火相传”呼应“经历岁月洗礼”传承至今。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">第二空精准破题 + 纠偏中性词“介入”。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 2023 广东 · 跨句呼应“有为政府+有效市场”+ 搭配“项目载体”</div>
        <ExampleQuestion>
          <p>政府部门要制定政策、营造环境，发挥宣传发动、组织协调、引导扶持作用，但绝不能______。要坚持有为政府和有效市场相促进，充分发挥市场机制作用，调动市场主体积极性，以重点产业项目为______，促进资源要素更多向乡村流动，以产业“活水”变输血为造血。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 置身事外 核心</li>
            <li><b>B.</b> 越俎代庖 根本</li>
            <li><b>C.</b> 大包大揽 载体</li>
            <li><b>D.</b> 袖手旁观 导向</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">后文强调“发挥市场机制作用、调动市场主体积极性”，说明政府不能手伸太长把市场的事全包了（而非不管），故排 A“置身事外”、D“袖手旁观”。</div></div>
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">瞻前顾后看搭配对象是<b>“重点产业项目”</b>（具体项目），具体项目不是“根本”，而是承载资源要素流动的<b>载体</b>（以项目为载体，高频规范搭配）！</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">双空搭配与政务常识双验证。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
