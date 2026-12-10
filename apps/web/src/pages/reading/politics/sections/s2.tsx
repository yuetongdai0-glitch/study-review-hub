import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { FrameChain, Memo, Mnemonic } from '../mem'

/**
 * 二、分论（上）：党的领导 · 人民 · 高质量发展 · 民主 · 文化民生
 *
 * @returns 该节正文。
 */
export default function S3(): ReactElement {
  return (
    <>
      <Callout variant="key">分论上下两节的考法高度统一：<b>把某个“定位词”安到另一件事上</b>。以下按“A 是 B”的精准句式梳理，重点背加粗定位词。</Callout>

      <Memo title="分论（上）五块怎么排" sub="本节按“谁领导 → 为了谁 → 干什么 → 谁做主 → 文化民生”递进展开，记住顺序与各自定位词。">
        <FrameChain
          nodes={['党的领导', '以人民为中心', '高质量发展', '人民民主', '文化民生']}
          caption="前四块是“政治—经济—民主”主干，最后一块是文化与民生落地。"
        />
        <Mnemonic
          title="党的领导三句话"
          verse={<>最本质的特征是<em>党的领导</em>，最大优势是<em>党的领导</em>，最高政治领导力量是<em>党</em>。</>}
          note={<>“党领导一切”≠包揽一切；党中央集中统一领导是党的领导的<b>最高原则</b>；党的领导制度是我国的<b>根本领导制度</b>，居于统领地位。</>}
        />
        <Mnemonic
          title="共同富裕"
          verse={<>本质要求、重要特征、最大优越性——<em>三个帽子都归它</em>。</>}
          note={<>≠同等富裕、≠同步富裕、≠平均主义；时间表：2035 取得<b>更为明显的实质性进展</b>，本世纪中叶<b>基本实现</b>。</>}
        />
        <Mnemonic
          title="高质量发展五句"
          hot
          verse={<>首要任务、主题、<em>新发展理念</em>、<em>新发展格局</em>、新质生产力。</>}
          note={<>创新是第一动力（动力）、协调是内在要求（不平衡）、绿色是必要条件（人与自然）、开放是必由之路（内外联动）、共享是本质要求（公平正义）。</>}
        />
        <Mnemonic
          title="新发展格局三句"
          verse={<>主体是<em>国内大循环</em>，特征是<em>高水平自立自强</em>，基础是<em>全国统一大市场</em>。</>}
          note={<>“先手棋，不是被迫之举和权宜之计”；“不是各地都搞自我小循环”。这两句是原话，直接背。</>}
        />
        <Mnemonic
          title="全过程人民民主"
          verse={<>本质属性是<em>全过程人民民主</em>，载体是<em>人民代表大会制度</em>，形式是<em>协商民主</em>，体现是<em>基层民主</em>。</>}
          note={<>“五个民主”＝民主选举、民主协商、民主决策、民主管理、民主监督。政协不是国家机关，是<b>爱国统一战线组织</b>。</>}
        />
        <Mnemonic
          title="民生三句"
          verse={<>就业是<em>民生之本</em>，分配是<em>民生之源</em>，社保是<em>安全网和稳定器</em>。</>}
          note={<>社会保障四层：社会保险（核心）、社会福利（最高层次）、社会救济（最低层次）、社会优抚与安置。</>}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 党的全面领导</BlockTitle>
        <PointList>
          <li>党的领导是<b>中国特色社会主义最本质的特征</b>，是<b>中国特色社会主义制度的最大优势</b>。</li>
          <li><b>中国共产党领导是中国最大的国情</b>；是实现中华民族伟大复兴的<b>根本保证</b>。</li>
          <li>党是<b>最高政治领导力量</b>；<b>党中央集中统一领导是党的领导的最高原则</b>，最关键的是坚决维护习近平同志党中央的核心、全党的核心地位。</li>
          <li><b>党的领导制度是我国的根本领导制度</b>，在中国特色社会主义制度体系中<b>居于统领地位</b>，是制度体系的<b>核心</b>。</li>
          <li>“党领导一切”≠包揽一切，不是取代国家与政府职能；领导的是<b>全方位、全过程</b>，但<b>不是具体事务</b>。</li>
          <li><b>中国共产党领导</b>是党和国家的根本所在、命脉所在，是全国各族人民的利益所系、命运所系。</li>
        </PointList>
        <Callout variant="warn"><b>两组必混：</b>根本领导制度＝党的领导制度；根本政治制度＝人民代表大会制度。制度体系的“核心/关键”＝党的领导制度，不是人大制度。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题7 · 党的领导</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于党的领导，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 中国共产党领导是中国最大的国情</li>
              <li><b>B.</b> 党中央集中统一领导是党的领导的最高原则</li>
              <li><b>C.</b> 党的领导制度是我国的根本政治制度</li>
              <li><b>D.</b> 党的领导制度在中国特色社会主义制度体系中居于统领地位</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查党的领导相关定位词区分；A（最大国情）、B（最高原则）、D（居于统领地位）均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：党的领导制度是我国的<b>根本领导制度</b>；我国的<b>根本政治制度是人民代表大会制度</b>，切勿混淆。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 以人民为中心与共同富裕</BlockTitle>
        <PointList>
          <li><b>人民性是马克思主义的本质属性</b>和鲜明品格；<b>人民立场</b>是党的<b>根本政治立场</b>，是党区别于其他政党的显著标志。</li>
          <li><b>党的最大政治优势是密切联系群众，党执政后的最大危险是脱离群众</b>（不是“腐败”）。</li>
          <li><b>坚持人民至上</b>是新时代党治国理政的<b>根本价值取向</b>；<b>增进民生福祉</b>是发展的<b>根本目的</b>。</li>
          <li><b>让群众满意</b>是我们党做好一切工作的<b>价值取向和根本标准</b>；<b>全心全意为人民服务</b>是党的宗旨；<b>群众路线</b>是党的生命线和根本工作路线（一切为了群众、一切依靠群众，从群众中来、到群众中去）。</li>
          <li><b>共同富裕是社会主义的本质要求</b>，是<b>中国式现代化的重要特征</b>；社会主义最大的优越性是共同富裕。</li>
          <li>共同富裕<b>≠同等富裕、≠同步富裕、≠平均主义</b>；是全体人民的富裕，是物质生活和精神生活都富裕。</li>
          <li>先把“蛋糕”<b>做大做好</b>，再把“蛋糕”<b>切好分好</b>；构建初次分配、再分配、三次分配协调配套的基础性制度安排；形成<b>中间大、两头小的橄榄型</b>分配结构。</li>
          <li>时间表：<b>2035 年共同富裕取得明显的实质性进展</b>；本世纪中叶<b>基本实现</b>共同富裕。</li>
          <li><b>全体人民共同富裕</b>是一个总体概念，是对全社会而言的，不要各提各的指标。</li>
          <li>加强税收、社会保障、转移支付等再分配调节，多渠道增加城乡居民财产性收入，形成有效增加低收入群体收入、稳步扩大中等收入群体规模、合理调节过高收入的制度体系。</li>
          <li><b>收入分配是民生之源</b>，分配制度是促进共同富裕的<b>基础性制度</b>。</li>
          <li><b>三次分配各是什么</b>：<b>初次分配</b>按要素（劳动、资本、土地、技术）在市场中进行，讲效率；<b>再分配</b>由政府主导（税收、社保、转移支付），讲公平；<b>第三次分配</b>是<b>自愿的慈善公益捐赠</b>，在道德力量作用下进行，是对前两次的补充（不是强制、不是政府主导）。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题8 · 共同富裕</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于共同富裕，下列说法正确的有：<br />①共同富裕是社会主义的本质要求<br />②共同富裕就是同等富裕、同步富裕<br />③2035 年共同富裕取得明显的实质性进展<br />④实现共同富裕要先切好蛋糕再做大蛋糕</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> ①③</li>
              <li><b>B.</b> ①②</li>
              <li><b>C.</b> ②④</li>
              <li><b>D.</b> ③④</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查共同富裕的内涵、时间节点与实现路径：① 是社会主义本质要求，③ 2035 年取得更为明显的实质性进展，均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">② 错，共同富裕不是同等富裕、同步富裕，更不是平均主义；④ 错，顺序颠倒，应先通过高质量发展把蛋糕<b>做大做好</b>，再通过合理制度把蛋糕<b>切好分好</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①③表述正确。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 推动高质量发展（考得最密）</BlockTitle>
        <PointList>
          <li><b>高质量发展是全面建设社会主义现代化国家的首要任务</b>，是经济社会发展的<b>主题</b>。</li>
          <li><b>新质生产力</b>：由技术革命性突破、生产要素创新性配置、产业深度转型升级而催生，以<b>劳动者、劳动资料、劳动对象及其优化组合的跃升</b>为基本内涵，以<b>全要素生产率大幅提升</b>为核心标志，特点是<b>创新</b>，关键在<b>质优</b>，本质是<b>先进生产力</b>。发展新质生产力要<b>因地制宜</b>，防止一哄而上、泡沫化。</li>
          <li><b>新发展理念</b>：<b>创新</b>是引领发展的第一动力（解决动力问题）；<b>协调</b>是内在要求（解决不平衡）；<b>绿色</b>是必要条件（人与自然和谐）；<b>开放</b>是必由之路（内外联动）；<b>共享</b>是本质要求（社会公平正义）。</li>
          <li><b>新发展格局</b>：<b>以国内大循环为主体、国内国际双循环相互促进</b>；<b>最本质特征是实现高水平的自立自强</b>；以<b>全国统一大市场</b>为基础，不是各地搞小循环；是把握发展主动权的先手棋，不是被迫之举和权宜之计；关键在于经济循环的畅通无阻。</li>
          <li><b>社会主义基本经济制度</b>：公有制为主体、多种所有制经济共同发展，按劳分配为主体、多种分配方式并存，社会主义市场经济体制。</li>
          <li><b>“两个毫不动摇”</b>：公有制与非公有制都是社会主义市场经济的重要组成部分和重要基础；<b>公有制主体地位不能动摇，国有经济主导作用不能动摇</b>。</li>
          <li><b>公有制经济</b>：包括国有经济、集体经济和混合所有制中的国有成分与集体成分，是社会主义经济制度的基础。<b>主体地位</b>体现在两方面：公有资产在社会总资产中占优势；国有经济控制国民经济命脉，对经济发展起主导作用（集中体现在控制力上）。</li>
          <li><b>非公有制经济</b>：包括个体经济、私营经济、港澳台投资经济、外商投资经济及混合所有制中的非公有制成分；是<b>国家税收的重要来源</b>、<b>技术创新的重要主体</b>、<b>就业的主要渠道</b>；<b>民营经济是非公有制经济的主要形式</b>。</li>
          <li><b>国企 vs 民企定位</b>：<b>国有企业</b>是中国特色社会主义的重要<b>物质基础和政治基础</b>；<b>民营企业</b>是推进中国式现代化的<b>生力军</b>——两句主体不能互换。</li>
          <li><b>分配方式</b>：所有制决定分配制度——按劳分配为主体、多种分配方式并存。按生产要素分配包括：劳动要素（个体劳动者、被雇于非公有制经济的劳动者）、<b>资本要素</b>（利润、利息、租金）、管理和知识产权要素（科技发明、创造、信息、专利、数据）。</li>
          <li><b>市场经济体制</b>：1992 年<b>党的十四大</b>明确经济体制改革目标是建立社会主义市场经济体制；十八届三中全会指出核心问题是<b>处理好政府和市场的关系</b>，使市场在资源配置中起决定性作用和更好发挥政府作用（用好“看不见的手”和“看得见的手”）。</li>
          <li><b>区域重大战略</b>：京津冀协同发展、长江经济带发展、粤港澳大湾区建设、长三角一体化发展、黄河流域生态保护和高质量发展；高标准高质量建设雄安新区，推动成渝地区双城经济圈建设。</li>
          <li><b>就业优先</b>：贯彻劳动者自主就业、市场调节就业、政府促进就业和鼓励创业的方针，促进就业质的有效提升和量的合理增长。</li>
          <li><b>三农四句</b>：<b>三农问题是全党工作重中之重</b>；<b>建设农业强国是战略总纲</b>；<b>乡村振兴是总抓手</b>；<b>增加农民收入是中心任务</b>；<b>保障粮食和重要农产品稳定安全供给是头等大事</b>。</li>
        </PointList>
        <Callout variant="tip"><b>“五新”口诀：</b>新阶段（全面建设现代化国家）、新理念（创新协调绿色开放共享）、新格局（国内大循环为主体）、新主线（高质量发展）、新动力（改革创新）。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题9 · 高质量发展</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于构建新发展格局，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 以国际大循环为主体</li>
              <li><b>B.</b> 最本质特征是实现高水平的自立自强</li>
              <li><b>C.</b> 以各地建设自我小循环为基础</li>
              <li><b>D.</b> 关键是处理好供给和需求的关系</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查新发展格局的核心定位：B 项正确，构建新发展格局的最本质特征是<b>实现高水平的自立自强</b>。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，应以<b>国内大循环</b>为主体、国内国际双循环相互促进；C 错，应以<b>全国统一大市场</b>为基础，而不是各地搞封闭自我小循环；D 错，新发展格局关键在于<b>经济循环的畅通无阻</b>（处理好政府和市场的关系则是经济体制改革的核心问题）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 B 项正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 现代化经济体系 · 乡村振兴 · 区域协调</BlockTitle>
        <PointList>
          <li><b>建设现代化经济体系</b>：<b>实体经济是着力点</b>（发展经济的着力点放在实体经济上）；<b>供给侧结构性改革是主线</b>；建设创新引领、协同发展的产业体系。</li>
          <li><b>新发展阶段</b>三句：① 是全面建成小康社会、实现第一个百年奋斗目标之后，全面建设社会主义现代化国家的阶段；② 是迎来从<b>站起来、富起来到强起来</b>历史性跨越的新阶段；③ 是我国<b>社会主义初级阶段</b>历史进程中的一个重要阶段（初级阶段本身没有变）。</li>
          <li><b>乡村振兴五大振兴</b>：<b>产业振兴、人才振兴、文化振兴、生态振兴、组织振兴</b>（产业振兴是首要/物质基础）。</li>
          <li>乡村振兴的总目标＝<b>农业农村现代化</b>；总方针＝<b>坚持农业农村优先发展</b>；总抓手＝<b>实施乡村振兴战略</b>；总纲＝<b>建设农业强国</b>；首要任务＝确保重要农产品特别是粮食供给。</li>
          <li><b>区域协调发展四大板块</b>：西部大开发、东北全面振兴、中部地区崛起、东部率先发展。</li>
          <li><b>主体功能区战略</b>：形成<b>城市化地区、农产品主产区、生态功能区</b>三大空间格局。</li>
          <li>新型城镇化：以<b>人为核心</b>，以<b>县城</b>为重要载体，把<b>农业转移人口市民化</b>作为首要任务。</li>
        </PointList>
        <Callout variant="tip"><b>“四总”别混：</b>总目标＝农业农村现代化｜总方针＝农业农村优先发展｜总抓手＝乡村振兴战略｜总纲＝农业强国。四个词最常在选项里互相调换。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题10 · 现代化经济体系</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于建设现代化经济体系与乡村振兴，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 发展经济的着力点放在实体经济上</li>
              <li><b>B.</b> 供给侧结构性改革是经济工作的主线</li>
              <li><b>C.</b> 乡村振兴的总目标是把我国建成农业强国</li>
              <li><b>D.</b> 乡村振兴包括产业、人才、文化、生态、组织五个振兴</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查现代化经济体系与乡村振兴定位词区分；A（实体经济为着力点）、B（供给侧结构性改革为主线）、D（五大振兴）均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：乡村振兴的<b>总目标是农业农村现代化</b>；而“建设农业强国”是新时代新征程三农工作的<b>战略总纲</b>，二者帽子不能互换。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 发展全过程人民民主</BlockTitle>
        <PointList>
          <li><b>根本政治制度＝人民代表大会制度</b>：是坚持<b>党的领导、人民当家作主、依法治国有机统一</b>的根本政治制度安排；<b>实质是人民当家作主，一切权力属于人民</b>。</li>
          <li><b>基本政治制度（三项）</b>：中国共产党领导的多党合作和政治协商制度、民族区域自治制度、基层群众自治制度。</li>
          <li><b>多党合作四句</b>：<b>核心内涵</b>＝共产党领导、多党派合作，共产党执政、多党派参政；<b>首要前提</b>＝坚持党的领导和四项基本原则；<b>基本方针</b>＝长期共存、互相监督、肝胆相照、荣辱与共；<b>重要形式</b>＝中国人民政治协商会议。</li>
          <li><b>四项基本原则（要背全）</b>：坚持<b>社会主义道路</b>、坚持<b>人民民主专政</b>、坚持<b>中国共产党的领导</b>、坚持<b>马克思列宁主义毛泽东思想</b>。它是<b>立国之本</b>，与“改革开放”（强国之路）共同构成社会主义初级阶段基本路线的<b>两个基本点</b>。</li>
          <li><b>政协</b>：性质＝爱国统一战线组织、<b>协商民主的专门协商机构</b>（<b>不是国家机关</b>）；<b>主题＝团结和民主</b>；<b>职能＝政治协商、民主监督、参政议政</b>（不是“执政议政”）。</li>
          <li><b>全过程人民民主是社会主义民主政治的本质属性</b>。</li>
          <li><b>人民代表大会制度</b>是实现全过程人民民主的<b>重要制度载体</b>，是我国的<b>根本政治制度</b>。</li>
          <li><b>协商民主</b>是实践全过程人民民主的<b>重要形式</b>；<b>基层民主</b>是全过程人民民主的<b>重要体现</b>（不是“党内民主”）。</li>
          <li><b>民族区域自治</b>：<b>核心</b>＝保障少数民族当家作主、管理本民族本地方事务的权利；<b>自治地方三级</b>＝自治区、自治州、自治县；<b>自治机关</b>＝自治地方的人民代表大会和人民政府（<b>不含法院检察院</b>）。</li>
          <li><b>基层群众自治</b>：地位＝社会主义民主政治建设的基础、社会主义民主<b>最广泛的实践</b>；形式＝村民委员会、居民委员会；<b>内容五项</b>＝民主选举、民主协商、民主决策、民主管理、民主监督。</li>
          <li>全过程人民民主实现了<b>过程民主和成果民主、程序民主和实质民主、直接民主和间接民主、人民民主和国家意志相统一</b>，是<b>全链条、全方位、全覆盖</b>的民主，是<b>最广泛、最真实、最管用</b>的社会主义民主；出发点和落脚点是<b>实现最广大人民根本利益</b>。</li>
          <li>民族工作主线：<b>铸牢中华民族共同体意识</b>（不是“保障少数民族当家作主”）。</li>
          <li><b>统一战线</b>：是党夺取革命、建设、改革事业胜利的重要法宝；<b>本质要求是大团结大联合</b>，解决的就是<b>人心和力量问题</b>；关键是<b>求同存异</b>，在尊重<b>多样性</b>中寻求<b>一致性</b>，找到<b>最大公约数、画出最大同心圆</b>；方针是<b>“团结—批评—团结”</b>；<b>党的领导</b>是最鲜明特征和最核心最根本问题，主要体现为<b>政治领导</b>，体现为<b>党委领导而不是部门领导、集体领导而不是个人领导</b>。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题11 · 全过程人民民主</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于全过程人民民主，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 全过程人民民主是社会主义民主政治的本质属性</li>
              <li><b>B.</b> 人民代表大会制度是实现全过程人民民主的重要制度载体</li>
              <li><b>C.</b> 党内民主是全过程人民民主的重要体现</li>
              <li><b>D.</b> 协商民主是实践全过程人民民主的重要形式</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查全过程人民民主的“本质属性 / 制度载体 / 重要形式 / 重要体现”对应关系；A、B、D 均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：全过程人民民主的<b>重要体现是基层民主</b>，不是“党内民主”。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>6. 文化强国与保障改善民生</BlockTitle>
        <PointList>
          <li><b>中华文明是世界上唯一绵延不断且以国家形态发展至今的伟大文明</b>；中国具有<b>百万年的人类史、一万年的文化史、五千多年的文明史</b>。</li>
          <li>中华文明<b>五个突出特性</b>：<b>连续性、创新性、统一性、包容性、和平性</b>。</li>
          <li><b>中国特色社会主义文化发展道路最本质的特征是坚持党的领导</b>；关键是坚定文化自信。</li>
          <li>坚持<b>创造性转化、创新性发展</b>，用马克思主义激活中华传统文化中的优秀因子；坚持发展社会主义先进文化，弘扬革命文化，传承中华优秀传统文化。</li>
          <li>意识形态领域指导地位的根本制度：<b>坚持马克思主义在意识形态领域指导地位</b>（不是“社会主义核心价值观”）。</li>
          <li>文化遗产保护原则：<b>保护第一、合理利用、最小干预</b>；文化发展要把<b>社会效益放在首位</b>、社会效益与经济效益相统一。</li>
          <li>中国共产党人精神谱系的源头是<b>伟大建党精神</b>（不是抗战精神）。</li>
          <li>文化强国之“强”最终体现在<b>人民的思想境界、精神状态、文化修养</b>上；宣传思想文化工作的<b>首要政治任务</b>是用党的创新理论武装全党、教育人民。</li>
          <li>深化文化体制机制改革的<b>中心环节</b>是<b>激发创新创造活力</b>；坚持<b>以人民为中心</b>的创作导向。</li>
          <li><b>为民造福是立党为公、执政为民的本质要求</b>，要把增进民生福祉作为发展的根本目的。</li>
          <li>民生之本：<b>就业是民生之本，是最基本的民生，是最大的民生工程、民心工程、根基工程</b>（不是教育）；高质量充分就业的着力点是解决<b>结构性就业矛盾</b>（不是周期性）。</li>
          <li>分配：提高<b>居民收入在国民收入分配中的比重</b>、提高<b>劳动报酬在初次分配中的比重</b>；健全<b>市场评价贡献、按贡献决定报酬</b>的初次分配机制；<b>多渠道增加城乡居民财产性收入</b>。</li>
          <li><b>社会保障</b>：<b>社会保障体系</b>是人民生活的安全网和社会运行的稳定器；包括<b>社会保险、社会福利、社会救济、社会优抚与安置</b>四项，<b>层次不能混</b>：<b>社会保险＝核心内容（基本纲领）</b>；<b>社会福利＝最高层次</b>；<b>社会救济＝最低层次</b>；<b>社会优抚＝对法定对象的抚恤优待</b>。</li>
          <li><b>人民健康是社会文明进步的基础</b>，是民族昌盛和国家富强的重要标志；健康中国坚持<b>预防为主</b>的方针。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题12 · 民生</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于保障和改善民生，下列说法正确的有：<br />①就业是民生之本，是最基本的民生<br />②提高劳动报酬在再分配中的比重<br />③社会保险是社会保障体系的核心内容<br />④健康中国坚持治疗为主的方针</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> ①③</li>
              <li><b>B.</b> ②④</li>
              <li><b>C.</b> ①②</li>
              <li><b>D.</b> ③④</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查就业、分配、社保与健康中国定位：① 就业是民生之本、最基本民生；③ 社会保险是社保体系的核心内容（基本纲领），均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">② 错，应提高劳动报酬在<b>初次分配</b>中的比重（再分配是税收、社保、转移支付）；④ 错，健康中国坚持<b>预防为主</b>的方针。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①③表述正确。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
