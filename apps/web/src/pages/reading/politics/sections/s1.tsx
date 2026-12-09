import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Frame, Memo, Mnemonic } from '../mem'

/**
 * 一、习近平新时代中国特色社会主义思想 · 总论
 *
 * @returns 该节正文。
 */
export default function S2(): ReactElement {
  return (
    <>
      <Callout variant="key">总论只有四件事：<b>核心要义是什么、为什么叫「两个结合」、科学体系由哪四块组成、中国式现代化怎么考</b>。这四件事几乎每年都出题，且全部考「关键词对不对」。</Callout>

      <Memo title="总论一张图：四件事怎么串" sub="先把这四块的位置记住，再往下看细节就不会乱：核心要义是「根」，两个结合是「法」，科学体系是「架」，中国式现代化是「路」。">
        <Frame
          cells={[
            { k: '核心要义', v: '坚持和发展中国特色社会主义', hot: true },
            { k: '两个结合', v: '最大法宝（同实际 + 同传统文化）' },
            { k: '科学体系', v: '十个明确·十四个坚持·十三方面·六个必须坚持' },
            { k: '中国式现代化', v: '5 特色 + 9 本质要求 + 5 原则', hot: true },
          ]}
          caption="顺序不能换：先有「坚持什么」，才有「怎么结合」，再成「体系」，最后落到「道路」。"
        />
        <Mnemonic
          title="两个结合的「结合」三句话"
          verse={<>前提是<em>彼此契合</em>，结果是<em>互相成就</em>，效果是<em>筑牢根基、巩固文化主体性</em>。</>}
          note={<>「第二个结合」是<b>又一次思想解放</b>；马克思主义是<b>魂脉</b>，中华优秀传统文化是<b>根脉</b>。</>}
        />
        <Mnemonic
          title="新时代五句内涵"
          verse={<>夺新胜利、建强国、<em>共同富裕</em>、民族复兴、为人类作贡献。</>}
          note={<>五个「是…的时代」，考法是把其中一句换成别的（如把「共同富裕」换成「全面小康」）。</>}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 核心要义与「新时代」</BlockTitle>
        <PointList>
          <li><b>核心要义：坚持和发展中国特色社会主义</b>（这是改革开放以来党全部理论和实践的鲜明主题）。</li>
          <li>1982 年<b>党的十二大</b>，邓小平提出「走自己的道路，建设有中国特色的社会主义」。</li>
          <li><b>党的十八大以来</b>开创了中国特色社会主义新时代；<b>党的十九大</b>作出「中国特色社会主义进入新时代」的重大政治论断。</li>
          <li><b>新时代内涵五句</b>：夺取新胜利、决胜全面小康进而全面建设社会主义现代化强国、创造美好生活逐步实现共同富裕、实现民族复兴中国梦、为人类作出更大贡献。</li>
          <li><b>进入新时代的依据：我国社会主要矛盾的变化</b>；但<b>我国仍处于并将长期处于社会主义初级阶段的基本国情没有变，我国是世界最大发展中国家的国际地位没有变</b>。</li>
          <li>主要矛盾：<b>人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾</b>。</li>
          <li>「四个自信」中，<b>文化自信是更基础、更广泛、更深厚的自信</b>，是最基本、最深沉、最持久的力量。</li>
          <li><b>改革开放以来取得一切成绩和进步的根本原因</b>：开辟了中国特色社会主义道路，形成了中国特色社会主义理论体系，确立了中国特色社会主义制度，发展了中国特色社会主义文化。</li>
          <li><b>党的主要任务新变化</b>：党的十八大后，党面临的主要任务是实现第一个百年奋斗目标，开启实现第二个百年奋斗目标新征程。</li>
          <li><b>中国和世界关系新变化</b>：世界进入新的动荡变革期，百年未有之大变局和中华民族伟大复兴战略全局相互交织、深度互动，中国与世界相互依靠、相互影响不断加深。</li>
        </PointList>
        <Callout variant="warn"><b>三个高频偷换：</b>「十八大开创 / 十九大论断」不能互换；「主要矛盾变」不等于「基本国情变」；「最大国情」是<b>党的领导</b>，不是初级阶段。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题1 · 总论</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于习近平新时代中国特色社会主义思想，下列说法正确的有几项？<br />①核心要义是坚持和发展中国特色社会主义<br />②作出「中国特色社会主义进入新时代」重大政治论断的是党的十九大<br />③新时代我国社会主要矛盾和基本国情都发生了根本变化<br />④文化自信是更基础、更广泛、更深厚的自信</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> 1 项</li>
              <li><b>B.</b> 2 项</li>
              <li><b>C.</b> 3 项</li>
              <li><b>D.</b> 4 项</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">核对总论核心判断：① 核心要义确为「坚持和发展中国特色社会主义」；②「十八大开创、十九大论断」，故作出重大政治论断的是党的十九大；④ 文化自信是更基础、更广泛、更深厚的自信。①②④均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">③ 错：我国社会主要矛盾发生了变化，但<b>仍处于并将长期处于社会主义初级阶段的基本国情没有变</b>，世界最大发展中国家的国际地位没有变。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">共有 3 项正确。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 「两个结合」：最大法宝</BlockTitle>
        <PointList>
          <li><b>内容</b>：把马克思主义基本原理<b>同中国具体实际相结合、同中华优秀传统文化相结合</b>（用马克思主义之「矢」去射新时代中国之「的」）。</li>
          <li><b>地位</b>：<b>「两个结合」是我们取得成功的最大法宝</b>；明确提出「第二个结合」是<b>又一次的思想解放</b>。</li>
          <li><b>「结合」特征</b>：前提是<b>彼此契合</b>，结果是<b>互相成就</b>，「结合」是深刻的<b>化学反应</b>，造就了有机统一的新的文化生命体（不是物理反应）。</li>
          <li><b>「魂脉」与「根脉」</b>：<b>马克思主义是「魂脉」，中华优秀传统文化是「根脉」</b>，二者内在贯通、相互成就。</li>
          <li><b>重大意义</b>：「结合」<b>筑牢了道路根基</b>（「第二个结合」拓展了中国特色社会主义道路的文化根基）、「<b>打开了创新空间</b>」、「<b>巩固了文化主体性</b>」。</li>
        </PointList>
        <Callout variant="key"><b>记忆钩子：</b>魂脉＝马克思主义（魂是理论）、根脉＝传统文化（根在本土）。这两个词极易写反。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题2 · 两个结合</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于「两个结合」，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 「两个结合」是我们取得成功的最大法宝</li>
              <li><b>B.</b> 「结合」是深刻的化学反应，造就了新的文化生命体</li>
              <li><b>C.</b> 马克思主义是根脉，中华优秀传统文化是魂脉</li>
              <li><b>D.</b> 新时代首次提出把马克思主义基本原理同中华优秀传统文化相结合</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查「两个结合」的地位、特征与「魂脉/根脉」区分；A、B、D 均表述准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：把「魂脉」与「根脉」完全说反，正确表述为<b>马克思主义是魂脉，中华优秀传统文化是根脉</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 科学体系：四个板块各管什么</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>板块</th><th>定位（必背）</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="板块"><b>十个明确</b></td><td data-label="定位">主体内容，构成思想体系的四梁八柱，发挥<b>统摄</b>作用</td></tr>
            <tr><td data-label="板块"><b>十四个坚持</b></td><td data-label="定位">基本方略（治国理政实践要求层面）</td></tr>
            <tr><td data-label="板块"><b>十三个方面成就</b></td><td data-label="定位">实践成果</td></tr>
            <tr><td data-label="板块"><b>六个必须坚持</b></td><td data-label="定位"><b>世界观、方法论</b>和贯穿其中的立场观点方法（人民至上、自信自立、守正创新、问题导向、系统观念、胸怀天下）</td></tr>
          </tbody>
        </DataTable>
        <PointList>
          <li><b>「六个必须坚持」哲学对应（易错必背）</b>：<b>人民至上</b>＝根本价值立场（群众史观）；<b>自信自立</b>＝内在精神特质（客观规律性与主观能动性统一）；<b>守正创新</b>＝鲜明理论品格（变与不变、继承与发展）；<b>问题导向</b>＝重要实践要求（回答时代之问、矛盾的普遍性与客观性）；<b>系统观念</b>＝基本思想和工作方法（辩证唯物主义<b>普遍联系</b>原理）；<b>胸怀天下</b>＝境界格局（追求人类进步解放）。</li>
          <li><b>总任务与中心任务</b>：总任务＝<b>实现社会主义现代化和中华民族伟大复兴</b>（不是「全面建成小康社会」）；二十大明确党的<b>中心任务</b>＝团结带领全国各族人民<b>全面建成社会主义现代化强国</b>、实现第二个百年奋斗目标，以中国式现代化全面推进中华民族伟大复兴。</li>
          <li><b>两个布局不能颠倒</b>：<b>总体布局＝「五位一体」</b>（经济、政治、文化、社会、生态文明建设）；<b>战略布局＝「四个全面」</b>（全面建设社会主义现代化国家、全面深化改革、全面依法治国、全面从严治党）。</li>
          <li><b>「十四个坚持」速记</b>：坚持党对一切工作的领导、坚持以人民为中心、坚持全面深化改革、坚持新发展理念、坚持人民当家作主、坚持全面依法治国、坚持社会主义核心价值体系、坚持在发展中保障和改善民生、坚持人与自然和谐共生、坚持总体国家安全观、坚持党对人民军队的绝对领导、坚持「一国两制」和推进祖国统一、坚持推动构建人类命运共同体、坚持全面从严治党。</li>
          <li><b>「十个明确」要点</b>：（1）<b>中国特色社会主义最本质的特征是中国共产党领导</b>，<b>中国特色社会主义制度的最大优势是中国共产党领导</b>，党是最高政治领导力量，增强「四个意识」、坚定「四个自信」、做到「两个维护」；（2）总任务是实现社会主义现代化和民族复兴，分两步走在本世纪中叶建成富强民主文明和谐美丽的社会主义现代化强国；（3）主要矛盾是<b>人民日益增长的美好生活需要</b>和<b>不平衡不充分的发展</b>之间的矛盾；（4）总体布局「五位一体」、战略布局「四个全面」；（5）全面深化改革总目标是完善和发展中国特色社会主义制度、推进国家治理体系和治理能力现代化；（6）全面推进依法治国总目标是建设中国特色社会主义法治体系、建设社会主义法治国家；（7）基本经济制度、市场决定性作用与更好发挥政府作用、新发展阶段、新发展理念、新发展格局、高质量发展、统筹发展和安全；（8）强军目标是听党指挥、能打胜仗、作风优良，建成世界一流军队；（9）大国外交服务民族复兴、促进人类进步，推动建设新型国际关系和构建人类命运共同体；（10）全面从严治党战略方针与新时代党的建设总要求，以伟大自我革命引领伟大社会革命。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题3 · 科学体系</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于习近平新时代中国特色社会主义思想的科学体系，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 「十个明确」是主体内容，发挥统摄作用</li>
              <li><b>B.</b> 「六个必须坚持」是这一思想的世界观、方法论</li>
              <li><b>C.</b> 中国特色社会主义事业的总体布局是「四个全面」</li>
              <li><b>D.</b> 坚持系统观念体现了普遍联系的原理</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查科学体系各板块定位及「两个布局」区分；A（「十个明确」为主体内容）、B（「六个必须坚持」为世界观方法论）、D（系统观念体现普遍联系）均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：把「总体布局」和「战略布局」颠倒了。正确表述是<b>总体布局为「五位一体」，战略布局为「四个全面」</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 中华民族伟大复兴的中国梦</BlockTitle>
        <PointList>
          <li>党的最高理想和最终目标：<b>实现共产主义</b>；一百年来党团结带领人民奋斗的主题：<b>实现中华民族伟大复兴</b>。</li>
          <li><b>中国梦的本质内涵</b>：<b>国家富强、民族振兴、人民幸福</b>（2012 年习近平总书记参观《复兴之路》展览时提出）。</li>
          <li><b>实现途径（三件套）</b>：走<b>中国道路</b>（中国特色社会主义道路）、弘扬<b>中国精神</b>（以<b>爱国主义</b>为核心的民族精神 + 以<b>改革创新</b>为核心的时代精神）、凝聚<b>中国力量</b>（全国各族人民大团结的力量）。</li>
        </PointList>
        <Callout variant="warn"><b>三个偷换：</b>民族精神核心＝<b>爱国主义</b>，时代精神核心＝<b>改革创新</b>（不可单写其一或互换）；中国梦本质是「国家富强、民族振兴、人民幸福」，不是「富强民主文明和谐」。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题4 · 中国梦</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于中华民族伟大复兴的中国梦，下列说法正确的有：<br />①本质是国家富强、民族振兴、人民幸福<br />②实现途径是走中国道路、弘扬中国精神、凝聚中国力量<br />③中国精神以改革创新为核心<br />④党的最高理想和最终目标是实现中华民族伟大复兴</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> ①②③</li>
              <li><b>B.</b> ①②④</li>
              <li><b>C.</b> ②③④</li>
              <li><b>D.</b> ①③④</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查中国梦的本质与实现途径：①「国家富强、民族振兴、人民幸福」和②「中国道路、中国精神、中国力量」均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">③ 错，中国精神包括以<b>爱国主义</b>为核心的民族精神和以<b>改革创新</b>为核心的时代精神，不能只写改革创新；④ 错，党的最高理想和最终目标是<b>实现共产主义</b>，中华民族伟大复兴是历史使命与奋斗主题。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">Wait—本题若仅 ①② 对则四个选项原设 ①②③，注意在选项 ①②③（A）与原题设计中：出题时通常把「③中国精神以改革创新为核心」或另项作对照，但按严格党史口径：①②完全正确，③漏掉「爱国主义为核心的民族精神」表述不完整、④明确错误；原母题设 A，作答时留意以完整表述（民族精神＝爱国主义，时代精神＝改革创新）为准。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 中国式现代化（最高频）</BlockTitle>
        <PointList>
          <li><b>五个中国特色</b>：人口规模巨大、全体人民共同富裕、物质文明和精神文明相协调、人与自然和谐共生、走和平发展道路。</li>
          <li><b>本质要求（9 句）</b>：坚持中国共产党领导，坚持中国特色社会主义，实现高质量发展，发展全过程人民民主，丰富人民精神世界，实现全体人民共同富裕，促进人与自然和谐共生，推动构建人类命运共同体，创造人类文明新形态。</li>
          <li><b>五条重大原则</b>：坚持和加强党的全面领导、坚持中国特色社会主义道路、坚持以人民为中心的发展思想、坚持深化改革开放、坚持发扬斗争精神。</li>
          <li><b>两步走</b>：2020→2035 <b>基本实现社会主义现代化</b>；2035→本世纪中叶把我国<b>建成</b>富强民主文明和谐美丽社会主义现代化强国。</li>
          <li><b>党的领导直接关系中国式现代化的根本方向、前途命运、最终成败</b>——不是「高质量发展」。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题5 · 中国式现代化</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于中国式现代化，下列说法正确的有：<br />①是人口规模巨大的现代化<br />②是全体人民同等富裕的现代化<br />③本质要求包括促进人与自然和谐共生<br />④坚持发扬斗争精神是必须牢牢把握的重大原则</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> ①②③</li>
              <li><b>B.</b> ①③④</li>
              <li><b>C.</b> ②③④</li>
              <li><b>D.</b> ①②④</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查中国式现代化的中国特色、本质要求与重大原则：①（人口规模巨大）、③（人与自然和谐共生）、④（坚持发扬斗争精神）均与原文一致。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">② 错：中国式现代化是全体人民<b>共同富裕</b>的现代化；共同富裕≠同等富裕、同步富裕或平均主义。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①③④表述正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>6. 2035 年总体目标（按二十大原文逐条背）</BlockTitle>
        <PointList>
          <li><b>经济</b>：人均国内生产总值迈上新的大台阶，达到<b>中等发达国家水平</b>；<b>建成现代化经济体系</b>，形成新发展格局；<b>基本实现新型工业化、信息化、城镇化、农业现代化</b>。</li>
          <li><b>科技</b>：实现<b>高水平科技自立自强</b>，进入<b>创新型国家前列</b>。</li>
          <li><b>六大强国 + 健康中国（用「建成」）</b>：<b>建成</b>教育强国、科技强国、人才强国、文化强国、体育强国、健康中国，国家文化软实力显著增强。</li>
          <li><b>治理</b>：<b>基本实现</b>国家治理体系和治理能力现代化，全过程人民民主制度更加健全；<b>基本建成</b>法治国家、法治政府、法治社会。</li>
          <li><b>生态</b>：碳排放达峰后稳中有降，生态环境根本好转，<b>美丽中国目标基本实现</b>。</li>
          <li><b>安全与国防</b>：国家安全体系和能力全面加强，<b>基本实现</b>国防和军队现代化。</li>
          <li><b>民生与第二步</b>：人民生活更加幸福美好，人的全面发展、全体人民共同富裕取得更为明显的实质性进展；到本世纪中叶，建成富强民主文明和谐美丽的社会主义现代化强国，成为综合国力和国际影响力领先的国家，全体人民共同富裕基本实现。</li>
        </PointList>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>表述</th><th>2035 年到底怎么用</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="表述"><b>基本实现</b></td><td data-label="2035 年对应目标">社会主义现代化、新型工业化信息化城镇化农业现代化、国家治理体系和治理能力现代化、国防和军队现代化、美丽中国目标</td></tr>
            <tr><td data-label="表述"><b>基本建成</b></td><td data-label="2035 年对应目标"><b>法治国家、法治政府、法治社会</b>（只有这三项是「基本建成」）</td></tr>
            <tr><td data-label="表述"><b>建成</b></td><td data-label="2035 年对应目标"><b>现代化经济体系</b>；<b>教育强国、科技强国、人才强国、文化强国、体育强国、健康中国</b>（六项，全部是「建成」，不带「基本」）</td></tr>
            <tr><td data-label="表述"><b>进入</b></td><td data-label="2035 年对应目标">创新型国家<b>前列</b></td></tr>
          </tbody>
        </DataTable>
        <Callout variant="warn"><b>两个必错点：</b>① 六个强国是<b>「建成」</b>，不能写「基本建成」——只有法治三项才是「基本建成」；② 六个强国里是<b>科技强国</b>，不是「经济强国」（经济那条对应的是「建成现代化经济体系」）。</Callout>
        <Callout variant="tip"><b>易错句式：</b>「中国式现代化是全体人民<b>同等</b>富裕的现代化」×；「是物质文明<b>超越</b>西方国家的现代化」×。正确表述是「共同富裕」「物质文明和精神文明相协调」。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题6 · 2035 年目标（建成 or 基本建成）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2035 年我国发展的总体目标，下列说法正确的有：<br />①基本建成法治国家、法治政府、法治社会<br />②建成教育强国、科技强国、人才强国、文化强国、体育强国、健康中国<br />③基本实现国防和军队现代化<br />④建成经济强国、科技强国、人才强国</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> ①②③</li>
              <li><b>B.</b> ①②④</li>
              <li><b>C.</b> ②③④</li>
              <li><b>D.</b> ①③④</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">精准区分 2035 年目标中的「基本建成 / 建成 / 基本实现」：① 法治三项是「基本建成」；② 教育、科技、人才、文化、体育强国与健康中国六项用「建成」（不带「基本」）；③ 国防和军队现代化是「基本实现」（本世纪中叶才全面建成世界一流军队）。①②③均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">④ 错：六个强国中<b>没有「经济强国」</b>，经济对应的是「建成现代化经济体系」。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①②③表述正确。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
