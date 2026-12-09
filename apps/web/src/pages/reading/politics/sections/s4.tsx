import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Frame, Memo, Mnemonic, Skeleton } from '../mem'

/**
 * 四、马克思主义基本原理 · 哲学
 *
 * @returns 该节正文。
 */
export default function S5(): ReactElement {
  return (
    <>
      <Callout variant="key">马原哲学高频考「概念归属」：<b>这句话属于哪个原理、哪个规律、哪一哲学派别</b>。学习时重点给每个原理配一个「标志词」。</Callout>
      <Memo title="哲学一张图：两特征、三规律、四问题" sub="马原哲学只有四块内容，考法集中在「概念归属」。先钉住四块位置，再记对应标志词。">
        <Frame
          cells={[
            { k: '唯物论', v: '物质与意识' },
            { k: '辩证法', v: '两大总特征 + 三大规律', hot: true },
            { k: '认识论', v: '实践 → 认识 → 真理' },
            { k: '唯物史观', v: '社会存在与社会意识' },
          ]}
          caption="四块分工：唯物论回答「世界是什么」，辩证法回答「世界怎么样」，认识论回答「能不能认识」，史观回答「社会怎么变」。"
        />
        <Mnemonic
          title="辩证法两句总纲"
          hot
          verse={<>两大总特征＝<em>联系</em>+<em>发展</em>；三大规律＝<em>对立统一</em>、<em>量变质变</em>、<em>否定之否定</em>。</>}
          note={<>对立统一是<b>实质和核心</b>（揭示源泉动力）；量变质变揭示<b>形式和状态</b>；否定之否定揭示<b>方向和道路</b>。三个「揭示」不能互换。</>}
        />
        <Mnemonic
          title="三对「谁决定谁」"
          verse={<>物质<em>决定</em>意识；实践<em>决定</em>认识；社会存在<em>决定</em>社会意识。</>}
          note={<>三句后面都要接「<b>反作用</b>」：意识对物质有能动反作用、认识对实践有反作用、社会意识有相对独立性并反作用于社会存在。<b>只说决定不说反作用，容易漏项。</b></>}
        />
        <Mnemonic
          title="五对概念别混"
          verse={<>运动 vs 静止、量变 vs 质变、感性 vs 理性、主要矛盾 vs 主要方面、内因 vs 外因。</>}
          note={<>① 运动绝对、静止相对，世界是二者的统一；② 量变质变的标志是<b>是否超出度</b>；③ 感性＝感觉知觉表象，理性＝概念判断推理；④ 主要矛盾定「做什么」，主要方面定「性质」；⑤ 内因是<b>根据</b>，外因是<b>条件</b>，外因通过内因起作用。</>}
        />
        <Mnemonic
          title="两大发现"
          verse={<>唯物史观 + 剩余价值学说 ＝ 社会主义从空想变科学。</>}
          note={<>别写成「认识论」或「辩证法」——这两大发现是马克思一生的两大贡献，也是马原常见归属考点。</>}
        />
        <Skeleton
          rows={[
            ['唯物论', <>物质唯一特性＝<b>客观实在性</b>；意识本质＝人脑对客观存在的主观映象</>],
            ['辩证法', <>联系四性＝客观、普遍、多样、条件；发展实质＝<b>新事物产生、旧事物灭亡</b></>],
            ['认识论', <>实践三形式＝物质生产（最基本）、社会政治、科学文化；两次飞跃中<b>第二次更重要</b></>],
            ['史观', <>生产力三要素（劳动者主导 + 劳动资料 + 劳动对象）；生产关系基础＝<b>生产资料所有制</b></>],
          ]}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 马克思主义概述与两大哲学派别</BlockTitle>
        <PointList>
          <li><b>1848 年《共产党宣言》发表</b>，标志马克思主义的诞生（不是《资本论》）。</li>
          <li><b>三大组成部分</b>：马克思主义哲学、马克思主义政治经济学、科学社会主义。</li>
          <li>三个直接理论来源：<b>德国古典哲学</b>（黑格尔辩证法 + 费尔巴哈唯物主义）、<b>英国古典政治经济学</b>、<b>英法空想社会主义</b>。</li>
          <li><b>理论特征</b>：以实践为基础的<b>科学性和革命性的统一</b>；<b>理论品质</b>：<b>与时俱进</b>；<b>活的灵魂</b>：<b>具体问题具体分析</b>。</li>
          <li>学习马克思主义的<b>根本方法</b>：理论联系实际。</li>
          <li><b>哲学的基本问题</b>：思维与存在的关系问题，即意识与物质的关系问题，包含以下<b>两个方面</b>（考法完全不同，务必分开记）。</li>
          <li><b>第一方面：物质和意识何者是第一性的问题</b>（也叫「谁先谁后、谁决定谁」）。「第一性」＝<b>谁是本原、谁在先、谁起决定作用</b>。回答「物质第一性、意识第二性」的就是<b>唯物主义</b>；回答「意识第一性、物质第二性」的就是<b>唯心主义</b>。这是唯物主义与唯心主义的<b>根本分歧</b>。</li>
          <li><b>第二方面：物质和意识是否具有同一性的问题</b>（也叫「思维能不能认识存在」）。「同一性」在这里不是「完全相同」，而是<b>思维能否正确反映、认识存在</b>。回答「能」的是<b>可知论</b>；回答「不能，或不能完全认识」的是<b>不可知论</b>。这是可知论与不可知论的根本分歧。</li>
          <li><b>两问别混</b>：第一性划分<b>唯物 / 唯心</b>（问「谁决定谁」）；同一性划分<b>可知 / 不可知</b>（问「能不能认识」）。<b>「可知论」不等于「唯物论」</b>——有的唯心主义者也承认世界可知（如黑格尔），不能说「唯心主义都是不可知论」。</li>
          <li><b>马克思主义的回答</b>：物质第一性、意识第二性（唯物）；同时世界是可知的，人能够正确认识世界（可知论），实践是检验认识真理性的唯一标准——这就是<b>辩证唯物主义</b>的立场。</li>
          <li><b>两大发现</b>：<b>唯物史观</b>和<b>剩余价值学说</b>，使社会主义从空想变为科学（不是「认识论」「辩证法」）。</li>
          <li>马克思主义的<b>鲜明特征</b>：科学性、革命性、实践性、人民性、发展性；其中<b>以实践为基础的科学性和革命性的统一</b>是它区别于其他理论的<b>显著特征</b>。</li>
          <li><b>唯物主义三形态</b>：古代朴素（归结为具体实物）、近代形而上学（归结为原子）、辩证唯物主义（唯一特性是客观实在性）。</li>
          <li>唯心主义两形态：<b>主观唯心</b>（人的精神是本原，如「心外无物」）、<b>客观唯心</b>（客观精神是本原，如「理」「绝对精神」）。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题21 · 马原概述</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于马克思主义，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 1848 年《共产党宣言》的发表标志着马克思主义的诞生</li>
              <li><b>B.</b> 马克思主义的直接理论来源包括德国古典哲学、英国古典政治经济学、英法空想社会主义</li>
              <li><b>C.</b> 马克思的两大发现是唯物史观和剩余价值学说</li>
              <li><b>D.</b> 马克思主义的理论品质是以实践为基础的科学性和革命性的统一</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查马克思主义诞生的标志、理论来源、两大发现及特征品质；A、B、C 均表述准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">D 错：把「理论特征」安到了「理论品质」头上。正确对应为<b>理论特征（显著特征）是以实践为基础的科学性与革命性的统一</b>，<b>理论品质是与时俱进</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 D 项。<span className="ans-pill">答案：D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 物质与意识</BlockTitle>
        <PointList>
          <li>物质是标志<b>客观实在</b>的哲学范畴；<b>客观实在性是物质的唯一特性</b>。</li>
          <li><b>运动是物质的根本属性和存在方式</b>；静止是运动的特殊状态。</li>
          <li>运动<b>绝对、无条件、永恒</b>；静止<b>相对、有条件、暂时</b>。世界是绝对运动和相对静止的统一。</li>
          <li>意识的本质：<b>人脑对客观存在的主观映象</b>（不是「人脑的分泌物」）。</li>
          <li>意识对物质具有<b>能动的反作用</b>（不是决定作用）。</li>
          <li>方法论：<b>尊重客观规律是正确发挥主观能动性的前提</b>（顺序不能反）。</li>
          <li>物质和意识的辩证关系：<b>物质决定意识，意识对物质具有能动的反作用</b>——正确的意识促进事物发展，错误的意识阻碍事物发展。</li>
          <li><b>人工智能与意识</b>：① 人工智能是人的意识的<b>延伸和补充</b>，是意识具有主观能动性的体现；② 人的意识是<b>精神活动过程</b>，人工智能是<b>机械物理过程</b>；③ 人工智能<b>无法完全取代</b>人的意识；④ 人工智能不具备意识独有的特点（<b>自觉能动性、揭示规律</b>等）。</li>
        </PointList>
        <Callout variant="key"><b>一句话区分：</b>物质决定意识（唯物论），意识反作用于物质（辩证法）。凡出现「意识决定物质」「意识第一性」，直接判错。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题22 · 物质与意识</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于物质与意识，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 物质的唯一特性是客观实在性</li>
              <li><b>B.</b> 物质的根本属性和存在方式是运动</li>
              <li><b>C.</b> 意识对物质起决定作用</li>
              <li><b>D.</b> 尊重客观规律是正确发挥主观能动性的前提</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查唯物论核心命题；A（唯一特性＝客观实在性）、B（根本属性＝运动）、D（尊重规律是发挥主观能动性的前提）均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：物质第一性、意识第二性，<b>物质决定意识</b>，意识对物质只能起<b>能动的反作用</b>，不能起决定作用。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 唯物辩证法：两大总特征 + 三大规律</BlockTitle>
        <PointList>
          <li>总特征：<b>联系的观点和发展的观点</b>（唯物辩证法是关于<b>普遍联系和永恒发展</b>的科学）。</li>
          <li>联系的特征：<b>客观性、普遍性、多样性、条件性</b>（不是「直接性」——万事万物都处于直接联系中是错的）。</li>
          <li>整体与部分：整体居<b>主导</b>地位、统率部分；<b>关键部分</b>的功能及变化甚至对整体起决定作用（不是任何部分）。</li>
          <li>发展的实质：<b>新事物的产生和旧事物的灭亡</b>；区分新旧事物的根本标志是<b>是否符合事物发展的必然趋势</b>。</li>
          <li><b>对立统一规律</b>（矛盾规律）揭示发展的<b>源泉和动力</b>，是唯物辩证法的<b>实质和核心</b>。</li>
          <li><b>矛盾的基本属性</b>：<b>同一性</b>（相互依存、相互贯通）和<b>斗争性</b>（相互排斥、相互分离）——不是普遍性和特殊性。</li>
          <li><b>矛盾的普遍性与特殊性</b>：普遍性（共性，无条件、绝对）→ 坚持矛盾分析法、全面看问题；特殊性（个性，有条件、相对）→ <b>具体问题具体分析</b>。</li>
          <li><b>矛盾发展的不平衡性</b>：主要矛盾（居支配地位、对事物发展过程起决定作用）与次要矛盾；矛盾的主要方面（居支配地位）与次要方面。事物性质由<b>主要矛盾的主要方面</b>决定。</li>
          <li><b>两点论与重点论</b>：看问题既要全面（两点），又要善于抓住重点（重点论），坚持二者统一。</li>
          <li><b>内因与外因</b>：<b>内因是事物发展的根据（第一位原因），外因是事物发展的条件</b>，外因通过内因起作用。</li>
          <li><b>量变质变规律</b>揭示发展的<b>形式和状态</b>；区分量变与质变的根本标志是<b>是否超出度的范围</b>；方法论：重视量的积累、不失时机促成飞跃、坚持适度原则。</li>
          <li><b>否定之否定规律</b>揭示发展的<b>方向和道路</b>；辩证否定观：① 事物的自我否定（内部矛盾运动的结果）；② 发展的环节；③ 联系的环节；④ 实质是<b>「扬弃」</b>（既克服又保留）；发展表现为<b>螺旋式上升、波浪式前进</b>。</li>
        </PointList>
        <Callout variant="formula"><span className="formula">源泉动力 = 对立统一 ｜ 形式状态 = 量变质变 ｜ 方向道路 = 否定之否定</span><br />这三句是马原最经典的「三对三」对应。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题23 · 三大规律</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于唯物辩证法的基本规律，下列说法正确的有：<br />①对立统一规律揭示了事物发展的源泉和动力<br />②量变质变规律揭示了事物发展的方向和道路<br />③辩证否定的实质是「扬弃」<br />④矛盾的基本属性是同一性和斗争性</ExampleQuestion>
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
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查唯物辩证法三大规律的对应关系与矛盾属性：①（对立统一＝源泉动力）、③（辩证否定实质＝扬弃）、④（矛盾基本属性＝同一性和斗争性）均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">② 错：量变质变规律揭示的是事物发展的<b>形式和状态</b>，揭示发展<b>方向和道路</b>的是<b>否定之否定规律</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①③④表述正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 认识论：实践、认识、真理</BlockTitle>
        <PointList>
          <li>两大发现：<b>唯物史观</b>和<b>剩余价值学说</b>（不是认识论）。</li>
          <li>实践是<b>人类能动地改造世界</b>的社会性的客观物质活动；三种基本形式：<b>物质生产实践</b>（最基本、首要）、<b>社会政治实践</b>、<b>科学文化实践</b>。</li>
          <li><b>实践对认识的决定作用（四点 + 例句）</b>：<b>来源</b>（「近水知鱼性，近山识鸟音」——直接经验与间接经验都来自实践）、<b>动力</b>（「社会一旦有技术上的需要，比十所大学更能把科学推向前进」）、<b>目的</b>（「精通的目的全在于应用」）、<b>检验认识真理性的唯一标准</b>（「路遥知马力，日久见人心」）。</li>
          <li><b>认识反作用于实践</b>：正确的认识起积极促进作用，错误的认识起消极阻碍作用；认识具有<b>主体差异性</b>（不同主体对同一对象认识可能不同）。</li>
          <li><b>两次飞跃</b>：由感性认识到理性认识（第一次）、由理性认识到实践（<b>第二次，更为重要、更有意义</b>）。</li>
          <li><b>感性认识与理性认识</b>：感性认识是<b>初级阶段</b>（<b>感觉、知觉、表象</b>三种形式）；理性认识是<b>高级阶段</b>（<b>概念、判断、推理</b>三种形式）。关系：理性认识依赖于感性认识；感性认识有待于发展和深化为理性认识；二者相互渗透、相互包含。</li>
          <li><b>真理的含义</b>：标志主观与客观相符合的范畴，是人们对客观事物及其规律的正确认识；真理<b>内容客观、形式主观</b>。</li>
          <li><b>真理的绝对性与相对性</b>：<b>绝对性</b>＝真理的内容是客观的、且人能够认识无限发展的世界；<b>相对性</b>＝任何真理都只是对客观世界一定范围、一定层次的正确反映，需要继续发展。二者是<b>同一客观真理的两种属性，不是两个真理</b>，也不是「有的真理绝对、有的相对」。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题24 · 认识论</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于认识论，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 物质生产实践是最基本的实践活动</li>
              <li><b>B.</b> 直接经验是认识的来源</li>
              <li><b>C.</b> 实践是检验认识真理性的唯一标准</li>
              <li><b>D.</b> 感性认识有待于发展和深化为理性认识</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查实践的地位与认识的来源；A（物质生产实践最基本）、C（实践是唯一检验标准）、D（感性有待上升到理性）均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">B 错：认识的<b>来源是实践</b>（归根到底一切真知都源于实践）；直接经验与间接经验只是获取认识的两种<b>途径</b>，不能把途径说成来源。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 B 项。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 唯物史观</BlockTitle>
        <PointList>
          <li>社会历史观的基本问题：<b>社会存在与社会意识的关系</b>，据此划分<b>唯物史观</b>与<b>唯心史观</b>。</li>
          <li><b>社会存在</b>包括自然地理环境、人口因素、<b>物质生产方式</b>；<b>物质生产方式是社会存在和发展的基础及决定力量</b>。</li>
          <li>社会意识分<b>意识形态</b>（政治法律思想、道德、艺术、宗教、哲学、大部分社会科学，<b>有阶级性</b>）与<b>非意识形态</b>（自然科学、语言学、逻辑学、心理学等，<b>无阶级性</b>）。</li>
          <li>社会意识具有<b>相对独立性</b>（不是绝对独立）：与社会存在发展不完全同步、不平衡；有历史继承性；对社会存在有能动反作用。</li>
          <li>社会基本矛盾：<b>生产力与生产关系、经济基础与上层建筑</b>；其中<b>生产力与生产关系的矛盾更根本</b>。</li>
          <li><b>生产力</b>：人类社会的最终决定力量，衡量社会进步的最高最根本标准；三要素＝<b>劳动者（主导作用）、劳动资料、劳动对象</b>；<b>生产工具</b>是生产力发展水平的客观标志；<b>科学技术</b>是生产力中的重要因素。</li>
          <li><b>生产关系</b>：由<b>生产资料所有制形式（基础、区分社会制度的根本标志）</b>、人们在生产中的地位和相互关系、产品分配形式构成；生产力决定生产关系，生产关系反作用于生产力。</li>
          <li><b>经济基础与上层建筑</b>：经济基础是生产关系的总和（决定意义的是生产资料所有制）；上层建筑分为观念上层建筑（意识形态）与<b>政治上层建筑</b>（政治法律制度设施和政治组织）；<b>政治上层建筑居主导地位，国家政权是核心</b>；经济基础决定上层建筑，上层建筑反作用于经济基础。</li>
          <li><b>人民群众</b>：社会历史的主体，是历史的创造者，对社会发展起<b>决定性</b>作用；是社会物质财富、精神财富的创造者，是社会变革的<b>决定力量</b>（不是领导力量）。</li>
          <li><b>两种历史观的对立</b>：<b>英雄史观</b>把历史发展归于少数统治者或社会精英；<b>群众史观</b>认为人民群众起决定作用，同时<b>承认</b>个人特别是历史人物的作用（不是否认）。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题25 · 唯物史观</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于唯物史观，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 物质生产方式是社会存在和发展的决定力量</li>
              <li><b>B.</b> 生产资料所有制形式是生产关系的基础</li>
              <li><b>C.</b> 生产工具是衡量生产力水平的标志</li>
              <li><b>D.</b> 人民群众是社会变革的领导力量</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查唯物史观基本概念归属；A（物质生产方式＝决定力量）、B（所有制＝生产关系基础）、C（生产工具＝生产力水平客观标志）均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">D 错：人民群众是社会变革的<b>决定力量</b>（主力军），而领导力量是先进阶级及<b>无产阶级政党</b>，二者定位不可混淆。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 D 项。<span className="ans-pill">答案：D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
