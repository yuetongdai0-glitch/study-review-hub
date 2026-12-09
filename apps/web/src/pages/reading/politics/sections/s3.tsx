import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Frame, Memo, Mnemonic } from '../mem'

/**
 * 三、分论（下）：生态 · 改革 · 法治 · 治党 · 科教 · 安全 · 国防 · 统一 · 外交
 *
 * @returns 该节正文。
 */
export default function S4(): ReactElement {
  return (
    <>
      <Callout variant="key">本节考题多为「判断题改一个词」。重点熟记每条加粗的<b>定位词</b>（主体、首位、抓手、方式、时间节点）。</Callout>

      <Memo title="分论（下）八块怎么排" sub="用「四个全面 + 四个支撑」记：生态、改革、法治、治党在前，后面教育、科技人才、安全、国防统一外交在后。">
        <Frame
          cells={[
            { k: '生态', v: '两山 · 双碳 · 三条控制线' },
            { k: '改革', v: '总目标 · 三个支点', hot: true },
            { k: '法治', v: '十六字方针 · 法治体系', hot: true },
            { k: '治党', v: '政治建设首位 · 自我革命' },
            { k: '教育', v: '先导任务 · 立德树人' },
            { k: '科技人才', v: '第一生产力 · 第一资源' },
            { k: '安全', v: '政治安全首位 · 总体' },
            { k: '国防统一外交', v: '强军目标 · 一国两制 · 命运共同体' },
          ]}
          caption="八块里「改革—法治—治党」最容易混淆，务必看清下面「总目标 / 总抓手 / 总要求」对照。"
        />
        <Mnemonic
          title="改革 / 法治 / 治党 定位词别混"
          hot
          verse={<>改革<em>总目标</em>，法治<em>总抓手</em>，治党<em>总要求</em>。</>}
          note={<>改革总目标＝完善和发展中国特色社会主义制度、推进国家治理体系和治理能力现代化；<br />法治总目标＝建设中国特色社会主义法治体系、建设社会主义法治国家（<b>总抓手</b>＝建设中国特色社会主义法治体系）；<br />治党总要求＝以党的政治建设为统领 + 长期执政能力建设、先进性纯洁性建设<b>主线</b>。</>}
        />
        <Mnemonic
          title="法治十六字"
          verse={<>科学立法、严格执法、公正司法、全民守法。</>}
          note={<>配套定位：法治政府是<b>重点任务和主体工程</b>；法治社会是<b>基础</b>；公正司法是<b>最后一道防线</b>；严格执法是<b>关键</b>。</>}
        />
        <Mnemonic
          title="治党「两大建设」"
          verse={<>政治建设是<em>根本性建设</em>（摆首位），思想建设是<em>基础性建设</em>。</>}
          note={<>这两个极易写反。另外：组织建设重点是<b>组织体系</b>；作风建设核心是<b>血肉联系</b>；纪律建设是<b>治本之策</b>；反腐败是<b>最彻底的自我革命</b>。</>}
        />
        <Mnemonic
          title="科教人才三个第一"
          verse={<>科技是<em>第一生产力</em>，人才是<em>第一资源</em>，创新是<em>第一动力</em>。</>}
          note={<>顺序必考，别换位。教育强国是「先导任务、坚实基础、战略支撑」；「四唯」＝唯论文、唯职称、唯学历、唯奖项。</>}
        />
        <Mnemonic
          title="总体国家安全观"
          verse={<>宗旨是<em>人民安全</em>，根本是<em>政治安全</em>，基础是<em>经济安全</em>，保障是<em>军事科技文化社会安全</em>，依托是<em>国际安全</em>。</>}
          note={<>关键和灵魂是「<b>总体</b>」；政治安全的核心是<b>政权安全和制度安全</b>；每年 4 月 15 日是全民国家安全教育日。</>}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 社会主义生态文明</BlockTitle>
        <PointList>
          <li><b>生态文明建设</b>是关系中华民族<b>永续发展的根本大计</b>（千年大计）。</li>
          <li><b>推动经济社会发展绿色化、低碳化是实现高质量发展的关键环节</b>；尊重自然、顺应自然、保护自然是全面建设社会主义现代化国家的内在要求。</li>
          <li>方针：<b>节约优先、保护优先、自然恢复为主</b>（不是「人工修复为主」）。</li>
          <li><b>三条控制线</b>：生态保护红线、永久基本农田、城镇开发边界。</li>
          <li><b>生态环境问题归根到底是经济发展方式和生活方式问题</b>。</li>
          <li><b>绿色低碳发展</b>是解决生态环境问题的<b>治本之策</b>。</li>
          <li>双碳目标：<b>2030 年前碳达峰、2060 年前碳中和</b>。</li>
          <li>自然保护地体系：<b>以国家公园为主体、自然保护区为基础、各类自然公园为补充</b>（三层，顺序不能换）。</li>
          <li>「两山」理念：绿水青山就是金山银山；山水林田湖草沙一体化保护和系统治理。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题13 · 生态文明</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于生态文明建设，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 坚持节约优先、保护优先、人工修复为主的方针</li>
              <li><b>B.</b> 绿色低碳发展是解决生态环境问题的治本之策</li>
              <li><b>C.</b> 我国力争 2030 年前实现碳达峰、2060 年前实现碳中和</li>
              <li><b>D.</b> 构建以国家公园为主体的自然保护地体系</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查生态文明方针、双碳时间与保护地体系；B（绿色低碳为治本之策）、C（2030/2060 双碳）、D（以国家公园为主体）均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错：生态保护和修复方针是「节约优先、保护优先、<b>自然恢复为主</b>」，把「自然恢复」改为「人工修复」即错。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 A 项。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 全面深化改革</BlockTitle>
        <PointList>
          <li><b>党的十一届三中全会是划时代的</b>；<b>党的十八届三中全会</b>开创了新时代全面深化改革新局面。</li>
          <li>改革开放的性质：<b>社会主义制度的自我完善和发展</b>（不是改弦易张）。</li>
          <li>改革开放的地位四句话：<b>重要法宝、关键一招、根本动力、必由之路</b>。</li>
          <li><b>全面深化改革总目标</b>：完善和发展中国特色社会主义制度、推进国家治理体系和治理能力现代化。</li>
          <li>全面深化改革以<b>经济体制改革为牵引</b>，以<b>制度建设为主线</b>。</li>
          <li>出发点和落脚点：<b>促进社会公平正义、增进人民福祉</b>。</li>
          <li>根本标准：<b>有利于坚持和改善党的全面领导、有利于坚持和完善中国特色社会主义制度</b>。</li>
          <li>改革与法治如<b>鸟之两翼、车之两轮</b>；把改善人民生活作为处理改革发展稳定关系的<b>结合点</b>。</li>
          <li><b>改革发展稳定</b>是我国社会主义现代化建设的<b>三个重要支点</b>：改革是动力、发展是目的、稳定是前提。</li>
          <li>进一步全面深化改革原则：坚持党的全面领导、坚持以人民为中心、坚持守正创新、坚持以制度建设为主线、坚持全面依法治国、坚持系统观念。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题14 · 全面深化改革</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于全面深化改革，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 以政治体制改革为牵引</li>
              <li><b>B.</b> 以经济建设为主线</li>
              <li><b>C.</b> 以促进社会公平正义、增进人民福祉为出发点和落脚点</li>
              <li><b>D.</b> 改革与开放如鸟之两翼、车之两轮</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查全面深化改革的牵引、主线、出发点落脚点：C 项准确表述了出发点和落脚点（促进社会公平正义、增进人民福祉）。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，以<b>经济体制改革</b>为牵引；B 错，以<b>制度建设</b>为主线；D 错，「鸟之两翼、车之两轮」指的是<b>改革与法治</b>，不是「改革与开放」。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 C 项正确。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 全面依法治国</BlockTitle>
        <PointList>
          <li><b>全面依法治国</b>是国家治理的一场深刻革命，是坚持和发展中国特色社会主义的<b>本质要求和重要保障</b>。</li>
          <li><b>总目标</b>：建设中国特色社会主义法治体系、建设社会主义法治国家。</li>
          <li><b>总抓手</b>：<b>建设中国特色社会主义法治体系</b>（包括完备的法律规范体系、高效的法治实施体系、严密的法治监督体系、有力的法治保障体系，形成完善的党内法规体系）。</li>
          <li><b>依法治国是党领导人民治理国家的基本方式</b>；<b>法治国家是法治建设的目标</b>。</li>
          <li>十六字方针：<b>科学立法、严格执法、公正司法、全民守法</b>。</li>
          <li>依宪治国、依宪执政的<b>首要任务：全面贯彻实施宪法</b>；坚持宪法确定的中国共产党领导地位不动摇，坚持人民民主专政的国体和人民代表大会制度的政体不动摇。</li>
          <li>法治政府是<b>重点任务和主体工程</b>；法治社会是<b>构筑法治国家的基础</b>。</li>
          <li><b>公正司法</b>是维护社会公平正义的<b>最后一道防线</b>；严格执法是关键；坚持依法治国、依法执政、依法行政共同推进，法治国家、法治政府、法治社会一体建设。</li>
          <li>国体＝<b>人民民主专政</b>，政体＝<b>人民代表大会制度</b>（二者常互换）。</li>
          <li>制度基础与理论指导：中国特色社会主义制度是法治体系的根本制度基础和保障；中国特色社会主义法治理论是理论指导、学理支撑和行动指南。</li>
          <li>法治道路的<b>核心要义</b>：坚持党的领导、坚持中国特色社会主义制度、贯彻中国特色社会主义法治理论。</li>
          <li><b>党的领导是中国特色社会主义法治之魂</b>，是我国法治与西方法治最大的区别。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题15 · 依法治国</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于全面依法治国，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 人民民主专政是中国特色社会主义法治之魂</li>
              <li><b>B.</b> 全面推进依法治国的总抓手是推进国家治理体系现代化</li>
              <li><b>C.</b> 法治社会建设是全面依法治国的重点任务和主体工程</li>
              <li><b>D.</b> 党的领导是中国特色社会主义法治之魂</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查全面依法治国的本质、总抓手与一体建设分工：D 项准确指出<b>党的领导是中国特色社会主义法治之魂</b>。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，人民民主专政是我国的<b>国体</b>，法治之魂是党的领导；B 错，依法治国总抓手是<b>建设中国特色社会主义法治体系</b>；C 错，<b>法治政府</b>建设才是重点任务和主体工程，法治社会是基础。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 D 项正确。<span className="ans-pill">答案：D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 全面从严治党</BlockTitle>
        <PointList>
          <li><b>全面从严治党</b>是新时代党的建设的<b>鲜明主题</b>。</li>
          <li><b>新时代党的建设总要求</b>：坚持和加强党的全面领导，坚持党要管党、全面从严治党，以加强党的<b>长期执政能力建设、先进性和纯洁性建设为主线</b>，以党的<b>政治建设为统领</b>，以坚定理想信念宗旨为根基，以调动全党积极性、主动性、创造性为着力点，全面推进政治建设、思想建设、组织建设、作风建设、纪律建设，把<b>制度建设贯穿其中</b>，深入推进反腐败斗争。</li>
          <li><b>政治建设</b>：是党的<b>根本性建设</b>，决定方向和效果，<b>摆在首位</b>；首要任务是保证全党服从中央，坚持党中央权威和集中统一领导；坚决做到「两个维护」是最高政治原则和根本政治规矩。</li>
          <li><b>思想建设</b>：是党的<b>基础性建设</b>；首要任务是坚定理想信念（精神上的「钙」）；根本任务是<b>用党的创新理论武装全党</b>。</li>
          <li><b>组织建设</b>：坚持德才兼备、以德为先、任人唯贤；加强基层组织建设；从严治党关键抓<b>领导干部</b>这个「关键少数」。</li>
          <li><b>作风建设</b>：核心是<b>保持党同人民群众的血肉联系</b>；党的最大政治优势是密切联系群众，执政后的最大危险是脱离群众；锲而不舍落实<b>中央八项规定</b>精神，纠治「四风」（形式主义、官僚主义、享乐主义、奢靡之风）。</li>
          <li><b>纪律建设与制度建设</b>：加强纪律建设是全面从严治党的<b>治本之策</b>；党性是根本、党风是表现、党纪是保障；制度建设是长远之策、根本之策。</li>
          <li><b>自我革命与反腐败</b>：<b>自我革命</b>是跳出历史周期率的<b>第二个答案</b>（第一个答案是毛泽东在延安窑洞提出的「让人民监督政府」）；<b>勇于自我革命</b>是党最大的优势、最鲜明的品格；<b>反腐败是最彻底的自我革命</b>（不是批评与自我批评）；主攻方向是<b>解决大党独有难题</b>；一体推进不敢腐、不能腐、不想腐；以引领伟大社会革命为根本目的，以自我监督和人民监督相结合为强大动力。</li>
        </PointList>
        <Callout variant="warn"><b>顺序题：</b>政治建设（根本性，首位）→ 思想建设（基础性）→ 组织建设 → 作风建设 → 纪律建设 → 制度建设（贯穿其中）→ 反腐败斗争。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题16 · 从严治党</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于全面从严治党，下列说法正确的有：<br />①政治建设是党的根本性建设，要摆在首位<br />②思想建设是党的基础性建设<br />③党执政后的最大危险是腐败<br />④反腐败是最彻底的自我革命</ExampleQuestion>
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
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查党的建设布局与定位：① 政治建设是根本性建设、摆在首位；② 思想建设是基础性建设；④ 反腐败是最彻底的自我革命，均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">③ 错：党执政后的最大危险是<b>脱离群众</b>（最大政治优势是密切联系群众），不能偷换为「腐败」。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①②④表述正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 教育强国</BlockTitle>
        <PointList>
          <li><b>根本问题（也是核心课题）</b>：培养什么人、为谁培养人、怎样培养人；培养的是<b>社会主义建设者和接班人</b>（「社会主义」是定语，是本质规定）。</li>
          <li><b>科技是第一生产力、人才是第一资源、创新是第一动力</b>（三个「第一」顺序常考）。</li>
          <li><b>建设教育强国</b>是全面推进强国建设、民族复兴伟业的<b>先导任务、坚实基础、战略支撑</b>。</li>
          <li>三个定位：以<b>坚持党对教育事业的全面领导</b>为根本保证，以<b>立德树人</b>为根本任务，以<b>为党育人、为国育才</b>为根本目标。</li>
          <li>教育公益性：把<b>教育公平</b>作为国家基本教育政策，以教育公平促进社会公平正义。</li>
          <li><b>高质量发展是教育的生命线</b>；<b>基础教育是基点，高等教育是龙头</b>。</li>
          <li><b>教育大计，教师为本</b>——教师队伍建设是建设教育强国<b>最重要的基础工作</b>；<b>人民满意是发展教育的根本尺度</b>。</li>
        </PointList>
        <Callout variant="warn"><b>两个必错：</b>①「基础教育是龙头、高等教育是基点」×（基点/龙头不能换）；②「人民满意是教育的根本任务」×（根本任务是立德树人，人民满意是<b>根本尺度</b>）。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题17 · 教育强国</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于建设教育强国，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 建设教育强国是强国建设、民族复兴伟业的先导任务、坚实基础、战略支撑</li>
              <li><b>B.</b> 要把高等教育作为基点，基础教育作为龙头</li>
              <li><b>C.</b> 培养什么人、为谁培养人、怎样培养人是教育的根本问题</li>
              <li><b>D.</b> 人民满意是发展教育的根本尺度</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查教育强国的战略定位与各级教育地位；A、C、D 均与教育强国原文表述一致。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">B 错：颠倒了「基点」与「龙头」，正确表述应为<b>基础教育是基点，高等教育是龙头</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 B 项。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>6. 科技强国与人才强国</BlockTitle>
        <PointList>
          <li>实现<b>高水平科技自立自强</b>是国家强盛和民族复兴的<b>战略基石</b>。</li>
          <li>加大研发投入，健全<b>政府投入为主、社会多渠道投入</b>机制，为打赢<b>关键核心技术攻坚战</b>提供有力保障。</li>
          <li>抓住了<b>自主创新</b>，就抓住了科学技术发展的<b>战略基点</b>，就抓住了结构调整和增长方式转变的<b>中心环节</b>，就抓住了把握战略机遇期、实现经济长期稳定较快发展的<b>关键</b>。</li>
          <li><b>基础研究是科技创新的源头</b>，<b>应用研究</b>是基础研究转化为实际应用的<b>桥梁</b>；<b>企业是科技创新的主体</b>；高水平研究型大学是基础研究的<b>主力军</b>和重大科技突破的<b>生力军</b>。</li>
          <li>人才是实现<b>民族振兴、赢得国际竞争主动的战略资源</b>；要建设<b>规模宏大、结构合理、素质优良</b>的人才队伍。</li>
          <li><b>坚持党对人才工作的全面领导</b>，是我国人才体系的鲜明政治优势，也是建设人才强国的<b>「纲」和「本」</b>。</li>
          <li>破除<b>唯论文、唯职称、唯学历、唯奖项</b>的「四唯」现象，建立以<b>创新能力、质量、贡献</b>为导向的评价体系（政府工作报告拓展为「创新能力、质量、<b>实效</b>、贡献」）。</li>
          <li>以<b>国家发展需要和社会需求</b>为导向，以培养人才<b>创新精神和创新能力</b>为重点；教育、科技、人才是全面建设社会主义现代化国家的基础性、战略性支撑。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题18 · 科技与人才</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于建设科技强国、人才强国，下列说法正确的有：<br />①实现高水平科技自立自强是国家强盛和民族复兴的战略基石<br />②基础研究是科技创新的源头，应用研究是转化的桥梁<br />③建设人才强国的「纲」和「本」是坚持党对人才工作的全面领导<br />④人才评价要破除「四唯」，建立以论文、职称、学历、奖项为导向的评价体系</ExampleQuestion>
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
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查科教兴国与人才强国重要表述：①（高水平科技自立自强＝战略基石）、②（基础研究＝源头、应用研究＝桥梁）、③（坚持党对人才工作的全面领导＝「纲」和「本」）均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">④ 错：前半句说破除「四唯」，后半句却反过来说建立以论文、职称、学历、奖项为导向的评价体系——正确导向是<b>创新能力、质量、实效、贡献</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①②③表述正确。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>7. 总体国家安全观</BlockTitle>
        <PointList>
          <li>总体国家安全观是<b>建国以来首个</b>被确立为国家安全工作<b>指导思想</b>的战略思想。</li>
          <li>它是<b>总体的、系统的、相对的大安全</b>；以<b>国家利益</b>为准则，以<b>政治安全为根本</b>，以<b>经济安全为基础</b>，以<b>人民安全为宗旨</b>，以军事、科技、文化、社会安全为保障，以促进国际安全为依托。</li>
          <li><b>关键和灵魂是「总体」</b>，突出大安全理念（不是「安全」）。</li>
          <li>坚守维护国家利益准则是国家安全的基本要求；<b>中国核心利益五项</b>＝国家政权、主权、统一和领土完整、人民福祉、经济社会可持续发展。</li>
          <li>践行<b>人民安全</b>宗旨，是新时代中国国家安全的<b>根本立场</b>。</li>
          <li>防范化解国家安全风险是<b>中心任务</b>，重点是防控那些可能<b>迟滞或中断中华民族伟大复兴进程的全局性风险</b>（不是「所有风险、确保零风险」）。</li>
          <li>加强<b>党对国家安全工作的绝对领导</b>，是新时代中国国家安全的<b>根本保证</b>。</li>
          <li>完善公共安全体系，推动公共安全治理模式向<b>事前预防</b>转型。</li>
          <li>每年 <b>4 月 15 日</b>是<b>全民国家安全教育日</b>。</li>
          <li>坚持把<b>政治安全摆在首位</b>，这是新时代中国国家安全的生命线；政治安全的核心是<b>政权安全和制度安全</b>，最根本的是维护中国共产党的领导和执政地位、维护中国特色社会主义制度。</li>
        </PointList>
        <Callout variant="warn"><b>三组易错：</b>① 关键和灵魂是「<b>总体</b>」不是「安全」；② 摆在首位的是<b>政治安全</b>不是国土安全；③ 中心任务的重点是防控<b>全局性风险</b>，不是「零风险」。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题19 · 总体国家安全观</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于总体国家安全观，下列说法正确的有：<br />①以国家利益为准则，以政治安全为根本，以经济安全为基础<br />②政治安全的核心是政权安全和制度安全<br />③防范化解国家安全风险，重点是防控所有可能发生的风险，确保零风险<br />④每年 4 月 15 日是全民国家安全教育日</ExampleQuestion>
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
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查总体国家安全观体系与时间节点：①（准则、根本、基础）、②（政治安全核心＝政权安全和制度安全）、④（4 月 15 日全民国家安全教育日）均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">③ 错：「所有风险」「确保零风险」表述绝对化，重点是防控可能迟滞或中断中华民族伟大复兴进程的<b>全局性风险</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①②④表述正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>8. 国防军队 · 一国两制 · 大国外交</BlockTitle>
        <PointList>
          <li>强军目标：建设一支<b>听党指挥、能打胜仗、作风优良</b>的人民军队，把人民军队建成世界一流军队。</li>
          <li>国防和军队现代化「三步走」：<b>2027 年建军一百年奋斗目标</b>；<b>2035 年基本实现</b>国防和军队现代化；<b>本世纪中叶全面建成</b>世界一流军队。</li>
          <li>「五个强军」：<b>政治建军、改革强军、科技强军、人才强军、依法治军</b>；<b>政治建军是立军之本</b>，<b>依法治军是我们党建军治军的基本方式</b>。</li>
          <li>党对军队绝对领导是<b>建军之本、强军之魂</b>；<b>军委主席负责制</b>是坚持党对人民军队绝对领导的根本制度和根本实现形式，在党领导军队的一整套制度体系中<b>处于最高层次、居于统领地位</b>。</li>
          <li>党对军队绝对领导的根本原则和制度：<b>发端于南昌起义、奠基于三湾改编、定型于古田会议</b>。</li>
          <li>唯一根本标准：<b>战斗力</b>。</li>
          <li>一国两制：在统一的国家之内，国家主体实行社会主义制度，个别地区依法实行资本主义制度；<b>「一国」是实行「两制」的前提和基础</b>；最高原则是<b>维护国家主权、安全、发展利益</b>；构想最早是为解决<b>台湾问题</b>提出的，首先运用于香港、澳门问题。</li>
          <li><b>全面管治权是授权特别行政区高度自治的前提和基础</b>。</li>
          <li><b>对台总体方略六句</b>：党中央集中统一领导是<b>根本保证</b>；<b>「和平统一、一国两制」是基本方针（大政方针）</b>；一个中国原则和「九二共识」是<b>政治基础</b>；推动两岸关系和平发展、<b>融合发展</b>是<b>实践途径</b>；团结台湾同胞、争取台湾民心是<b>根本动力</b>；<b>决不承诺放弃使用武力</b>是<b>战略支撑</b>。</li>
          <li>外交：大国构建<b>和平共处、总体稳定、均衡发展</b>的关系格局；周边坚持<b>亲诚惠容</b>、与邻为善以邻为伴；发展中国家坚持<b>真实亲诚</b>和正确义利观；政党秉持求同存异、相互尊重、互学互鉴理念，构建<b>新型政党关系</b>。</li>
          <li>中国特色大国外交的<b>总目标</b>是推动构建人类命运共同体；致力于建设<b>持久和平、普遍安全、共同繁荣、开放包容、清洁美丽</b>的世界。</li>
          <li>人类命运共同体：以<b>构建新型国际关系</b>为实现路径，以<b>全人类共同价值</b>为普遍遵循，以<b>高质量共建「一带一路」</b>为实践平台。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题20 · 国防与外交</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于强军目标与祖国统一，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 到 2035 年把人民军队全面建成世界一流军队</li>
              <li><b>B.</b> 政治建军是人民军队的立军之本</li>
              <li><b>C.</b> 「一国」是实行「两制」的前提和基础</li>
              <li><b>D.</b> 党对军队绝对领导的原则发端于南昌起义</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查强军「三步走」时间节点与「一国两制」定位；B（政治建军为立军之本）、C（「一国」为前提和基础）、D（发端于南昌起义）均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错：强军时间表为 2027 年实现建军一百年奋斗目标、<b>2035 年基本实现国防和军队现代化</b>、<b>本世纪中叶</b>才全面建成世界一流军队。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 A 项。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
