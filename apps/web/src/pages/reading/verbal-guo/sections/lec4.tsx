import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

export default function Lec4(): ReactElement {
  return (
    <>
      <h3>一、中心理解收官：四类分述句与间接找重点</h3>
      <div className="vg-card">
        <div className="vg-card-title">排除非重点，剩下的就是中心句 <span className="vg-badge">考场提速核心</span></div>
        <div className="vg-grid-2">
          <div className="vg-mini">
            <strong>1. 举例子</strong>
            比如、例如、如、像、有的地方、有的人、实践中、具体人名/地名/事件。
          </div>
          <div className="vg-mini">
            <strong>2. 原因解释</strong>
            因为、由于、理由是、原因在于、之所以……是因为……
          </div>
          <div className="vg-mini">
            <strong>3. 并列分述</strong>
            观点提出后，用“一方面……另一方面……”或“个人/企业/国家”多角度展开论证（区分于无总句的纯并列）。
          </div>
          <div className="vg-mini">
            <strong>4. 背景引入与对比引入</strong>
            近年来、随着、目前、传统上……（注意：若中心句省略了主语，需回看引入句补回核心话题）。
          </div>
        </div>
        <div className="vg-tip">
          <b>两条铁律：</b>① 不能只凭篇幅长短判断重点，非重点写再长也不重要；② 当中心句有歧义或纠结两个选项时，<b>看分述句（例子/解释）在论证谁，论证谁谁就是重点</b>。
        </div>
      </div>

      <h3>二、细节判断题：常规定位 + 快速技巧 + 国考创新考法</h3>
      <div className="vg-card">
        <div className="vg-card-title">常规做题顺序与“三字一号”定位法</div>
        <ul>
          <li><b>看清问法：</b>先看清楚是选“相符 / 正确”还是“不相符 / 错误 / 未提及”。</li>
          <li><b>做题顺序：</b>文段晦涩专业或选项很短 → <b>先看选项再回文段定位</b>；文段通俗易懂 → 先快速浏览文段再比对选项。</li>
          <li><b>定位抓手：</b>优先定位<b>“三字一号”</b>（数字、名字、字母、特殊标点符号）及<b>低频专有名词</b>，不要拿全段高频词去定位。</li>
          <li><b>四大设错类型：</b>无中生有、偷换概念（一字之差如“深水/浅水”）、逻辑偷换（因果倒置/强加因果）、与文意相悖。</li>
          <li><b>快速验证优先级：</b>选错的 → 优先验证<b>绝对项</b>（一定/必定/都/最/唯一/决定）、对比项、违背常识项；选对的 → 优先验证<b>相对温和项</b>（可能/也许/往往/大概/之一）。（注意：仅作优先验证顺序，仍需回文段核实；纠结时“不确定 vs 明确错”对比择优）。</li>
        </ul>
      </div>

      <div className="vg-card">
        <div className="vg-card-title">2025 国考创新考法：“能够解释 / 无法解释下列哪一问题” <span className="vg-badge vg-badge-rose">最新趋势</span></div>
        <div className="vg-diagram" aria-label="细节判断创新题型优先验证流程图">
          <svg viewBox="0 0 740 124" role="img">
            <defs>
              <marker id="vg-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,1 L9,5 L0,9 z" fill="#be123c" />
              </marker>
            </defs>
            <rect x="12" y="16" width="210" height="90" rx="10" fill="#fff1f2" stroke="#be123c" strokeWidth="1.6" />
            <text x="117" y="40" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#9f1239">① 优先验“为何 / 为什么”</text>
            <text x="117" y="62" textAnchor="middle" fontSize="11.5" fill="#475569">标志最强！回文段找因果词：</text>
            <text x="117" y="82" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#be123c">因为/由于/使得/导致/因此</text>

            <line x1="222" y1="61" x2="262" y2="61" stroke="#be123c" strokeWidth="1.6" markerEnd="url(#vg-arr4)" />

            <rect x="266" y="16" width="210" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.6" />
            <text x="371" y="40" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#1e3a8a">② 次验“如何 / 怎么做”</text>
            <text x="371" y="62" textAnchor="middle" fontSize="11.5" fill="#475569">回文段找对策与方式手段词：</text>
            <text x="371" y="82" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#2563eb">通过/采取/利用/手段/方法</text>

            <line x1="476" y1="61" x2="516" y2="61" stroke="#be123c" strokeWidth="1.6" markerEnd="url(#vg-arr4)" />

            <rect x="520" y="16" width="208" height="90" rx="10" fill="#f8fafc" stroke="#64748b" strokeWidth="1.4" />
            <text x="624" y="40" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#334155">③ 最后验“有何 / 何种 / 来源”</text>
            <text x="624" y="62" textAnchor="middle" fontSize="11.5" fill="#475569">标志词较弱，按关键词</text>
            <text x="624" y="82" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">精确定位核对原文有无展开</text>
          </svg>
        </div>
      </div>

      <h3>三、第 4 讲精选真题演练</h3>

      <Example>
        <div className="example-tag">例 1 · 2025 国考 · 排除后文“比如”分述句 + 抓双主题词</div>
        <ExampleQuestion>
          <p>如今，文艺工作者深入挖掘传统绘画与传统舞蹈之间的内在联系，将诗、书、画、乐、舞融于一体，形成新的审美表达。比如，杭州亚运会开幕式文艺表演环节，第一个节目《水墨入诗画》便以中国画为基本元素，身着青绿色长裙的舞者在山水画卷中翩翩起舞，营造出“人在画中游”的优美意境。舞蹈诗剧《只此青绿》同样以经典山水画为灵感，通过舞蹈再现画家王希孟创作《千里江山图》的过程，并以刚柔相济的肢体语言、精心设计的舞蹈动作呈现山水神韵。在这些作品中，传统绘画与舞蹈的创意融合产生叠加效应，使传统文化与现代审美相谐适，产生了广泛的社会影响。</p>
          <p className="q-stem">最适合做这段文字标题的是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 青绿热：传统与现代的双向奔赴</li>
            <li><b>B.</b> 传统与现代：审美表达的异与同</li>
            <li><b>C.</b> 人在画中游：穿越千年的艺术盛宴</li>
            <li><b>D.</b> 画与舞：跨界融合激发艺术新活力</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">中间《水墨入诗画》《只此青绿》均为“比如”举例分述（略读）；首尾呼应的核心双主题词是<b>画</b>与<b>舞</b>的融合。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、C 均落在例子里（青绿热、人在画中游）；B 缺失核心主题词“画与舞”。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">D 精准锁定“画与舞”跨界融合。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 2024 江苏 · 排除背景引入与后文例子，锁定中间总句</div>
        <ExampleQuestion>
          <p>汉代农业生产水平逐渐提高，生活物资较为丰富，上层社会在饮食上更加考究，饮食文化随之蓬勃发展。这一时期，烹饪技艺也大幅提升，尤其是中原地区与周边民族的饮食文化交流频繁，一些新的烹饪方法如“羌煮貊炙”即被引入。“羌煮”即煮或涮羊肉、鹿肉；而“貊炙”则类似于烤全羊，较之中原烤法，所烤之物更大。《释名》中说：“貊炙，全体炙之，各自以刀割，出于胡貊之为也。”“羌煮貊炙”做出的肉食，鲜嫩味美，此类烹饪方法在黄河流域逐渐流传开来，受到人们青睐。</p>
          <p className="q-stem">这段文字重在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 社会发展是汉代饮食文化蓬勃发展的重要因素</li>
            <li><b>B.</b> “羌煮貊炙”一词是胡汉饮食文化交流的表征</li>
            <li><b>C.</b> 汉代中原地区吸收了不少其他民族的烹饪方法</li>
            <li><b>D.</b> 汉代烹饪技艺的提升与民族文化交融密切相关</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">首句背景引入（后文不再谈农业/物资，话题转向烹饪技艺）→ 第二句“尤其是”强调<b>烹饪技艺提升</b>与<b>民族饮食文化交流频繁</b> → “如‘羌煮貊炙’”直至结尾全是举例。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 停留在首句引入，缺“烹饪技艺”；B 围绕具体例子“羌煮貊炙”；C 缺失“民族文化交融”这一核心强调点。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">D 兼顾“烹饪技艺提升”与“民族文化交融”双主题词。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 2024 辽宁 · 借助后文三个例子反推中心句侧重点</div>
        <ExampleQuestion>
          <p>中国共产党人精神谱系的生成从来不是盲目冲动的，也不是主观臆想的，而是基于对社会现实的把握、对社会历史的总结，从客观现实和人民群众的伟大实践中阐发出来的。延安精神坚持实事求是的思想路线，“实事”就是客观存在的事物及其内部联系，“求是”就是去研究、探索真理。改革开放精神是中国共产党人在改革开放和建设中国特色社会主义这一特定的历史时期中所形成的解放思想、实事求是，开拓创新、勇于担当，开放包容、兼容并蓄的精神品格。至于新时代北斗精神，在尊重科学的基础上，“自主创新”“追求卓越”无疑都是制胜密码。</p>
          <p className="q-stem">这段文字所反映的中国共产党人精神谱系的特征是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 坚持党性与人民性的统一</li>
            <li><b>B.</b> 坚持理想性与现实性的统一</li>
            <li><b>C.</b> 坚持民族性与世界性的统一</li>
            <li><b>D.</b> 坚持客观规律性与主观能动性的统一</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">只看首句易在 B、D 纠结，立刻借助后文三个例子判断：延安精神（实事=客观规律 + 求是=探索真理）、改革开放精神（实事求是 + 解放思想/开拓创新）、北斗精神（尊重科学 + 自主创新/追求卓越）——三个例子全部论证<b>尊重客观规律 + 发挥主观能动性</b>。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、C 无中生有；B“理想性”在三个例子中均未论证。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">例子论证谁，谁就是答案。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 4 · 2023 深圳 · “总句 + 一方面/另一方面并列分述”识别</div>
        <ExampleQuestion>
          <p>山歌与号子不同，它不受劳动动作和劳动节奏的限制，所以节拍不规整、节奏自由而悠长。一方面，在陈述唱词的部分，音乐节奏接近自然语言的节奏，语言自然化；另一方面，在唱词词组或句读之后，即句间或句尾多出现自由延长音，自由延长音与曲首、曲尾的呼唤性衬词结合形成前腔或后腔，是山歌区别于其他民歌的独特之处。山歌的自由延长音使得节奏较密集的朗诵性曲调与抒咏性自由延长音相结合，这种悠长自由的节奏，使山歌的节奏节拍类型丰富多变，增强了山歌的抒情性。</p>
          <p className="q-stem">上文主要介绍的是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> 山歌与号子的区别</li>
            <li><b>B.</b> 山歌与自然语言的区别</li>
            <li><b>C.</b> 山歌的节奏特征</li>
            <li><b>D.</b> 山歌抒情性的由来</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">首句通过“所以”提出总观点：山歌节拍不规整、<b>节奏自由而悠长</b>；后文“一方面……另一方面……”是对首句总观点的<b>并列分述</b>。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A、B 偏离主题词（号子为引入，自然语言为分述）；D“抒情性”仅是尾句分述带来的附带效果，非中心。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">C 紧扣总句核心。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 2025 国考 · 创新细节题：优先验证“为何”</div>
        <ExampleQuestion>
          <p>相较于地球，月球上氦 -3 储量极为丰富。氦 -3 来源于太阳内部核聚变，以高能粒子形式通过太阳风向宇宙扩散。月球没有大气层，其磁场不足地球的千分之一，使得太阳风能够直射月球表面并将氦 -3 注入月壤层。同时，月表温度在月夜最低可达 –180℃，极地永久阴影区甚至可达 –250℃。极低温环境有效促进了氦 -3 被月壤层吸附，阻止其向太空逃逸，并在月表不断富集。据估算，全月氦 -3 换算储量高达 110 万吨，可作为清洁核原料供地球使用约 1 万年。</p>
          <p className="q-stem">这段文字能够解释下列哪一问题？</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 月球上的氦 -3 储量是如何换算的</li>
            <li><b>B.</b> 低温如何促进氦 -3 被月壤层吸附</li>
            <li><b>C.</b> 为何太阳风能将氦 -3 注入月壤层</li>
            <li><b>D.</b> 如何开采月球上丰富的氦 -3 资源</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">A/B/D 均问“如何”，唯独 C 问<b>“为何”</b>，优先验证 C！迅速定位原文因果标志词<b>“使得”</b>：“月球没有大气层，其磁场不足地球的千分之一，<b>使得</b>太阳风能够直射月球表面并将氦-3注入月壤层”，完美解释原因！</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 未讲换算方法；B 只说低温促进吸附，未讲“如何促进”；D 未讲如何开采。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">按“为何→如何”顺序十秒锁定。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 6 · 2025 国考 · 创新细节题：定位“由于”秒杀“为何”</div>
        <ExampleQuestion>
          <p>熔盐堆是第四代核能系统中唯一的液态燃料堆，我国研发的熔盐堆是“钍基熔盐堆”，即用钍元素作为核燃料、用熔融态的盐作为热介质进行发电。和常规铀反应堆不同，钍基熔盐堆内部循环的是液态盐。这些液态盐既可被当作核燃料的承载体，又能被当作核裂变反应的冷却剂，因此在使用时要将钍元素溶解在氟盐冷却剂里生成氟化盐，进而不断输出巨大的能量。由于钍基熔盐反应堆是用氟化盐作冷却剂，依赖的水资源较少，在缺水的干旱地区甚至沙漠地区也能建造和运行。</p>
          <p className="q-stem">这段文字解释了下列哪一问题？</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 液态盐作为反应堆核燃料承载体有何缺陷</li>
            <li><b>B.</b> 钍元素通过何种方式溶解在氟盐冷却剂中</li>
            <li><b>C.</b> 第四代核能系统为何仅有一种液态燃料堆</li>
            <li><b>D.</b> 钍基熔盐反应堆为何可以在干旱地区建造</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">先验 C、D 两个“为何”项：尾句直接出现因果标志<b>“由于”</b>——“由于钍基熔盐反应堆是用氟化盐作冷却剂，依赖的水资源较少，在缺水的干旱地区甚至沙漠地区也能建造和运行”，直接命中 D！</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 缺陷未提；B 未讲溶解方式；C 首句只陈述“唯一”事实，未解释为何唯一。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">因果标志“由于”一击命中。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
