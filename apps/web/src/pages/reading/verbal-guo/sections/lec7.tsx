import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

export default function Lec7(): ReactElement {
  return (
    <>
      <h3>一、逻辑填空总原则与词的辨析四维度</h3>
      <div className="vg-rule">
        <b>国考半壁江山（30 题占 15 题）：</b>多空题讲究<b>团队合作（排除“猪队友”）</b>，切忌只盯一空不顾他空；复盘时重点盯<b>正确答案的规范搭配</b>，以及<b>逆自己语感</b>的题，主动纠偏！
      </div>

      <div className="vg-grid-2">
        <div className="vg-mini">
          <strong>1. 词义侧重（基础）</strong>
          ① <b>拆字组词</b>：提取不同语素分别组词（考场速辨）；<br />
          ② <b>整体搭配</b>：如“泰然”→ 泰然处之/泰然自若（镇定）；“索然”→ 索然无味。
        </div>
        <div className="vg-mini">
          <strong>2. 固定搭配（国省考最核心！）</strong>
          <b>瞻前顾后</b>找横线搭配的核心名词/动词（动名搭配、形名搭配）；警惕<b>语义重复</b>（如“速度迅速”重“速”、“粗枝大叶的粗糙”重“粗”）。
        </div>
        <div className="vg-mini">
          <strong>3. 程度轻重</strong>
          看到<b>甚至 / 更 / 乃至</b>等递进词，必满足<b>前轻后重</b>；遇近义词先按程度<b>分组排除</b>（如“缓解/干预”轻 vs “避免/防止”重）。
        </div>
        <div className="vg-mini">
          <strong>4. 感情色彩</strong>
          看语境是<b>褒义 / 贬义 / 中性</b>。注意词性纠偏：<b>蔚然成风</b>（积极）vs <b>大行其道</b>（中性偏消极）；<b>不胜枚举</b>（中性多）vs <b>罄竹难书</b>（贬义罪行多）。
        </div>
      </div>

      <h3>二、第 7 讲高频易混词速查表（郭熙课堂重点拓展）</h3>
      <div className="vg-table-wrap">
        <table>
          <thead>
            <tr>
              <th>高频词组</th>
              <th>核心侧重与区分</th>
              <th>典型避坑提醒</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>浮光掠影 / 走马观花 / 浅尝辄止 / 蜻蜓点水 / 不求甚解</b></td>
              <td><b>浮光掠影/走马观花</b>：观察不细致、印象不深；<b>浅尝辄止</b>：尝试浅尝一下就停；<b>蜻蜓点水</b>：做事肤浅不深入；<b>不求甚解</b>：理解不深入。</td>
              <td>调查研究“粗糙”搭“走马观花”，“肤浅”搭“蜻蜓点水”；不求甚解侧重“理解”，浅尝辄止侧重“尝试动作”。</td>
            </tr>
            <tr>
              <td><b>管窥 / 窥见</b> vs <b>管中窥豹</b></td>
              <td>真题与官媒中，实词<b>管窥、窥见</b>侧重“以小见大”，<b>基本无贬义</b>。</td>
              <td>切勿把“管窥”直接等同于含贬义的成语“管中窥豹”而误排！</td>
            </tr>
            <tr>
              <td><b>遏制</b> vs <b>遏止</b></td>
              <td><b>遏制</b>：控制、压制（程度较轻，如遏制舌尖上的浪费）；<b>遏止</b>：彻底制止、停止（程度更重）。</td>
              <td>结合语境判断是“控制住”还是“彻底刹停”。</td>
            </tr>
            <tr>
              <td><b>鱼龙混杂 / 泥沙俱下</b></td>
              <td>好坏混在一起，真题中<b>既可搭人，也可搭物</b>。</td>
              <td>不要迷信旧词典说“鱼龙混杂只能搭人”而误排正确答案。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>三、第 7 讲精选真题演练</h3>

      <Example>
        <div className="example-tag">例 1 · 2024 江西 · 词义侧重（拆字组词）+ 固定搭配</div>
        <ExampleQuestion>
          <p>腾冲地震台主要采取的是监测火山地震、地表变形、火山气体这三类手段。这也是世界范围内在火山监测中应用最多的传统“地基”监测手段。不过，如果仅依赖“地基”手段，由于监测点位______、范围小、成本高、效率低等问题，无法实现整个火山区的大范围场式监测，难以为火山活动______及危险性评估提供全面、准确的信息保障。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 稀少 形态</li>
            <li><b>B.</b> 稀疏 状态</li>
            <li><b>C.</b> 稀奇 状况</li>
            <li><b>D.</b> 稀零 形状</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">拆字组词：搭配“监测点位”且对应后文“无法实现大范围场式监测”，强调分布不密集，用<b>稀疏</b>（稀奇指罕见奇特，稀零多指零散）。</div></div>
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">搭配“火山活动”：规范搭配为<b>活动状态</b>（形态/形状偏外形轮廓，不与抽象的“活动”搭配）。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">双空搭配严密。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 2025 四川 · 动名搭配 + 多空团队合作排“猪队友”</div>
        <ExampleQuestion>
          <p>通常在含水率高、粒度细、黏度大的地层上留下的恐龙足迹要深，反之则浅；但又不能太湿、太细或太黏。太湿、太细可能保存不住，马上会被踩塌的物质______；太黏则会使留下的足迹变形而难以______。但也不能太干，太干则根本留不下足迹。总而言之，恐龙足迹的保存条件比较______，需要不多不少刚刚好。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 遮盖 甄别 严格</li>
            <li><b>B.</b> 淹没 保留 苛刻</li>
            <li><b>C.</b> 掩盖 采集 刁钻</li>
            <li><b>D.</b> 掩埋 识别 严苛</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">第一空“踩塌的物质”是固体泥沙，与<b>掩埋</b>最贴切（淹没多搭水流，遮盖/掩盖偏表面遮挡）；第二空足迹“变形”导致难以<b>识别</b>（甄别侧重鉴别真伪优劣，保留/采集不符变形语境）；第三空“保存条件严苛”契合“不多不少刚刚好”。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">第三空“严格/苛刻”单看虽可，但 A、B 前两空存在明显“猪队友”，团队合作果断排除；C“刁钻”多形容问题/角度难以应对，不搭保存条件。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">三空全部精准契合。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 2024 江西 · 警惕语义重复（“速度迅速”重“速”）</div>
        <ExampleQuestion>
          <p>20 世纪下半叶兴起的信息通信技术等高新科技，有两个明显特征：一是与每个人的日常生活______，无人能须臾脱离高新科技的影响；二是高新科技发展速度______，科技风险随之增加且难以预测。科技创新活动一旦脱靶，将造成不可逆的负面影响甚至巨大灾难。为此，需努力控制科技伦理问题的出现，避免被动治理局面。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 休戚与共 惊人</li>
            <li><b>B.</b> 如影随形 迅速</li>
            <li><b>C.</b> 息息相关 迅猛</li>
            <li><b>D.</b> 一脉相连 飞快</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">形容高新科技与日常生活关系密切：<b>息息相关</b>恰当；A“休戚与共”多用于人/集体间同甘共苦，D“一脉相连”侧重血统或思想传承，先排 A、D。</div></div>
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">横线搭配的是<b>“速度”</b>而非“发展”！可以说“发展迅速”，但“速度迅速”前后重复“速”字；<b>速度迅猛</b>既无重复，又呼应后文风险激增的势头。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">避开“速度迅速”语义重复坑。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 4 · 2024 吉林 · 避免重复 + 易混成语侧重精准区分</div>
        <ExampleQuestion>
          <p>过程决定结果，结果检验过程。对于调查研究来说，如果过程是______的粗糙，或者是______的肤浅，那结果一定是不伦不类，要么脱离实际、空中楼阁，要么适得其反、危害无穷。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 粗枝大叶 浅尝辄止</li>
            <li><b>B.</b> 走马观花 蜻蜓点水</li>
            <li><b>C.</b> 马马虎虎 目睫之论</li>
            <li><b>D.</b> 不求甚解 略知皮毛</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">横线后已有“粗糙”，A“粗枝大叶”本身就含粗糙之意，语义重复；C“目睫之论”指只顾眼前、缺乏远见的言论，不搭“肤浅”；D“不求甚解”侧重读书理解，不搭调研过程粗糙。</div></div>
            <div className="ex-step"><span className="st-k">验证</span><div className="st-v"><b>走马观花</b>侧重调研观察不细致（呼应粗糙），<b>蜻蜓点水</b>侧重做事停留在表面不深入（呼应肤浅），且二者为调查研究高频固定搭配。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 完美避开重复且契合调研语境。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 2023 国考 · 程度轻重分组排除 + 感情色彩辨析</div>
        <ExampleQuestion>
          <p>在气候变暖背景下，冰川是变化最快速、最显著和最具______的地理要素之一。过去 50 年来，由于气候变暖，全球冰川加速消融，造成海平面上升、水循环变化、冰川灾害增加，引发人们高度关注。应用科学方法，______冰川消融、保持水资源的可持续利用，在当前区域迅速增温、冰川快速退缩的情境下，显得尤为重要。</p>
          <p className="q-stem">依次填入画横线部分最恰当的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 指示性 缓解</li>
            <li><b>B.</b> 直观性 避免</li>
            <li><b>C.</b> 动态性 干预</li>
            <li><b>D.</b> 通用性 防止</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">先按程度轻重分组：“缓解 / 干预”（轻）vs “避免 / 防止”（重）。冰川已经“加速消融”，人类无法完全避免或防止其消融，B、D <b>程度过重</b>先排！</div></div>
            <div className="ex-step"><span className="st-k">色彩</span><div className="st-v">对比 A“缓解”与 C“干预”：“干预”偏中性（可好可坏，甚至偏消极干涉），而<b>缓解冰川消融</b>明确为积极正向举措；且第一空“指示性”指冰川变化能直接指示气候变暖，科学准确。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">程度分组 + 色彩辨析直接锁 A。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 2024 黑龙江公安 · 感情色彩 + 动名搭配“塑造形象”</div>
        <ExampleQuestion>
          <p>儿童影视作品是家校之外培根铸魂的重要园地，是孩子们的灵魂天空和精神运动场。通过文艺的力量______，帮助未成年人锻炼出强健的人格，为民族、为未来培育全面发展的时代新人，这是所有文艺工作者的使命担当。期待当代少儿影视焕发生机，在银幕荧屏上______出有时代特色的少儿形象，为历史留下当代少年儿童的身影。</p>
          <p className="q-stem">依次填入画横线部分最正确的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 春风化雨 塑造</li>
            <li><b>B.</b> 潜移默化 渲染</li>
            <li><b>C.</b> 推波助澜 树立</li>
            <li><b>D.</b> 润物无声 凸显</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">第一空</span><div className="st-v">全段为积极褒义语境，C“推波助澜”为贬义词（助长坏事声势），直接排除。</div></div>
            <div className="ex-step"><span className="st-k">第二空</span><div className="st-v">横线搭配<b>“少儿形象”</b>：“塑造形象”是影视文学最规范的固定搭配；B“渲染”常搭气氛/情绪，D“凸显”意为本来就有而使之更明显，不与“……出少儿形象”搭配。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">色彩排贬 + 固定搭配“塑造形象”。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
