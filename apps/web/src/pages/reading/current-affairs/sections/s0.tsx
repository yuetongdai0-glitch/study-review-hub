import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Memo, Mnemonic } from '../mem'

/**
 * 一、「十五五」规划与 2026 年重要政策
 *
 * @returns 该节正文。
 */
export default function S25(): ReactElement {
  return (
    <>
      <Callout variant="key">
        本节汇总 2026 年核心政策专题：<b>「十五五」规划建议 + 2026 政府工作报告 + 中央经济/农村工作会议 + 中央一号文件 + 农业农村现代化「十五五」规划</b>。考法集中在<b>数字</b>（1.45 万亿斤、67%、4.5%–5%）和<b>定位词</b>（主题 / 根本目的 / 总抓手 / 根本动力）。
      </Callout>
      <Memo title="十五五 + 2026 政策：记数字与定位词" sub="本节考法集中在「数字 + 定位词」，直接锁定下面四组高频对照。">
        <Mnemonic
          title="十五五「五个以」"
          hot
          verse={<>以<em>经济建设为中心</em>，以<em>高质量发展</em>为主题，以<em>改革创新</em>为根本动力，以<em>满足人民美好生活需要</em>为根本目的，以<em>全面从严治党</em>为根本保障。</>}
          note={<>「一个中心、五个以」是总纲。别把「以经济建设为中心」写成「以高质量发展为中心」——<b>高质量发展是「主题」，不是「中心」</b>。</>}
        />
        <Mnemonic
          title="2030 与 2035 两组指标"
          verse={<>2030 <em>碳达峰</em>；2035 <em>基本实现现代化</em>；粮食 <em>1.45 万亿斤</em>；城镇化率 <em>67%</em>。</>}
          note={<>农业相关：<b>耕地红线 18 亿亩</b>、<b>高标准农田</b>、<b>种业振兴</b>。这四个数字是 2026 政策题的高频点。</>}
        />
        <Mnemonic
          title="2026 目标三句"
          verse={<>GDP 增长 <em>4.5%–5%</em>；CPI <em>2% 左右</em>；城镇新增就业 <em>1200 万以上</em>。</>}
          note={<>政策取向记「<b>更加积极的财政政策 + 适度宽松的货币政策</b>」——注意是「适度宽松」，这一措辞变化本身就是考点。</>}
        />
        <Mnemonic
          title="乡村振兴四句"
          verse={<>总目标<em>农业农村现代化</em>，总方针<em>优先发展</em>，总抓手<em>乡村振兴战略</em>，总纲<em>农业强国</em>。</>}
          note={<>「四总」是高频混淆点：<b>总目标、总方针、总抓手、总纲</b>四个词常在选项里互相调换。另外「增加农民收入是中心任务」。</>}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 十五五规划建议：一个中心、五个「以」</BlockTitle>
        <PointList>
          <li>文件：《关于制定国民经济和社会发展第十五个五年规划的建议》（2025 年 10 月）。</li>
          <li>五个定位词（<b>常互换设错</b>）：<b>以经济建设为中心</b>；<b>以推动高质量发展为主题</b>；<b>以满足人民日益增长的美好生活需要为根本目的</b>；<b>以改革创新为根本动力</b>；<b>以全面从严治党为根本保障</b>。</li>
          <li>主要目标：高质量发展取得显著成效、科技自立自强水平大幅提高、进一步全面深化改革取得新突破、社会文明程度明显提升、人民生活品质不断提高、美丽中国建设取得新的重大进展、国家安全屏障更加巩固。</li>
          <li>十五五末：<b>推动人的全面发展、全体人民共同富裕迈出坚实步伐</b>，<b>确保基本实现社会主义现代化取得决定性进展</b>。</li>
          <li><b>人均 GDP 达到中等发达国家水平、进入创新型国家前列，是 2035 年目标</b>，不是十五五目标。</li>
        </PointList>
        <Callout variant="warn"><b>经典避坑：</b>把「主题」写成「满足人民美好生活需要」（那是<b>根本目的</b>），或把「根本目的」写成「推动高质量发展」。<b>主题＝高质量发展，根本目的＝满足美好生活需要。</b></Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题1 · 十五五主线</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于「十五五」规划建议，下列说法正确的有：<br />①以经济建设为中心<br />②以推动高质量发展为主题<br />③以满足人民日益增长的美好生活需要为根本目的<br />④以改革创新为根本保障</ExampleQuestion>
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
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查「十五五」规划建议的「一个中心、五个以」定位词：①「以经济建设为中心」、②「以高质量发展为主题」、③「以满足人民美好生活需要为根本目的」均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">④ 偷换定位词：<b>改革创新是「根本动力」</b>，<b>全面从严治党</b>才是「根本保障」，故含 ④ 的 B、C、D 排除。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①②③表述正确。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 十五五分领域：每条只记一个定位词</BlockTitle>
        <PointList>
          <li><b>第一项战略任务</b>：<b>建设现代化产业体系，巩固壮大实体经济根基</b>。</li>
          <li>现代化产业体系是<b>中国式现代化的物质技术基础</b>；<b>以先进制造业为骨干</b>；着力点放在<b>实体经济</b>上；方向是<b>智能化、绿色化、融合化</b>。</li>
          <li>建设<b>制造强国、质量强国、航天强国、交通强国、网络强国</b>；保持制造业<b>合理比重</b>。</li>
          <li>国内市场：坚持<b>扩大内需这个战略基点</b>；<b>惠民生和促消费、投资于物和投资于人</b>紧密结合；<b>以新需求引领新供给、以新供给创造新需求</b>（不能颠倒）。</li>
          <li>分配：提高<b>居民收入在国民收入分配中的比重</b>、提高<b>劳动报酬在初次分配中的比重</b>；形成<b>橄榄型</b>分配格局。</li>
          <li>就业：着力解决<b>结构性就业矛盾</b>（不是周期性）；健全<b>终身职业技能培训</b>制度。</li>
          <li>生态：<b>以国家公园为主体</b>的自然保护地体系；<b>碳排放总量和强度「双控」</b>；<b>碳达峰</b>目标如期实现（碳中和是 2060 年）。</li>
          <li>城镇化：推行由<b>常住地</b>登记户口提供基本公共服务；坚持城市<b>内涵式</b>发展（不是外延式）。</li>
          <li>开放：<b>以服务业为重点</b>扩大市场准入和开放领域；<b>缩减</b>外资准入负面清单。</li>
          <li>区域：巩固提升<b>京津冀、长三角、粤港澳大湾区</b>高质量发展动力源作用；加大<b>差异化</b>政策支持革命老区、民族地区、边疆地区。</li>
          <li>安全：把捍卫<b>政治安全</b>摆在首位；公共安全治理向<b>事前预防</b>转型。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题2 · 十五五分领域</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于「十五五」规划建议的分领域部署，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 构建以现代农业为骨干的现代化产业体系</li>
              <li><b>B.</b> 把发展经济的着力点放在数字经济上</li>
              <li><b>C.</b> 以服务业为重点扩大市场准入和开放领域</li>
              <li><b>D.</b> 坚持城市外延式发展，建设现代化人民城市</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查「十五五」产业、实体经济、开放与城市发展定位：C 项「以服务业为重点扩大市场准入和开放领域」与规划部署一致。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，现代化产业体系以<b>先进制造业</b>为骨干；B 错，发展经济的着力点放在<b>实体经济</b>上；D 错，坚持城市<b>内涵式</b>发展，不是外延式。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">仅 C 表述准确。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 2026 政府工作报告：2025 成绩单</BlockTitle>
        <PointList>
          <li>GDP <b>增长 5%</b>，总量 <b>140.19 万亿元</b>（首次超 140 万亿）。</li>
          <li>城镇新增就业 <b>1267 万人</b>，调查失业率平均 <b>5.2%</b>。</li>
          <li>粮食产量 <b>1.43 万亿斤</b>；新能源汽车年产量超 <b>1600 万辆</b>，充电设施突破 <b>2000 万个</b>。</li>
          <li>常住人口城镇化率 <b>67.9%</b>。</li>
          <li>民生：<b>学前一年免费教育</b>惠及 <b>1400 万</b>儿童；<b>育儿补贴</b>惠及 <b>3000 多万</b>婴幼儿。</li>
          <li>科技与工程：<b>福建舰</b>入列（首艘国产电磁弹射型航母）、<b>雅下水电</b>开工、<b>天问二号</b>、国产大模型引领全球开源生态、芯片自主研发新突破。</li>
          <li>十四五收官：<b>制造业增加值连续 16 年全球第一</b>；<b>制造业领域外资准入限制全部取消</b>；<b>货物贸易第一大国</b>；劳动年龄人口平均受教育年限 <b>11.3 年</b>；人均预期寿命 <b>79.25 岁</b>；森林覆盖率 <b>25% 以上</b>；空气质量优良天数比例 <b>89.3%</b>。</li>
        </PointList>
        <Callout variant="warn"><b>三个易错：</b>① 总量是 <b>140.19 万亿</b>（不是「首次超 130 万亿」）；② 制造业增加值连续 <b>16 年</b>全球第一；③ 货物贸易是<b>第一</b>大国（不是第二）。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题3 · 2025 成绩（政府工作报告）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2025 年我国发展成果，下列说法正确的有：<br />①国内生产总值增长 5%，总量达到 140.19 万亿元<br />②城镇新增就业 1267 万人，调查失业率平均 5.2%<br />③粮食产量达到 1.43 万亿斤<br />④制造业增加值规模连续 16 年保持全球第一</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> ①②③</li>
              <li><b>B.</b> ①②④</li>
              <li><b>C.</b> ②③④</li>
              <li><b>D.</b> ①②③④</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">核对 2026 政府工作报告中的 2025 年实绩数据：① GDP 增速 5%、总量 140.19 万亿元（首次突破 140 万亿）；② 城镇新增就业 1267 万人、调查失业率 5.2%；③ 粮食产量 1.43 万亿斤；④ 制造业增加值连续 16 年全球第一。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">四项数据均与报告原文完全一致，无数字篡改，故漏选任意一项的 A、B、C 均不选。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">四项全部正确。<span className="ans-pill">答案：D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 2026 政府工作报告：目标与政策取向</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>指标</th><th>2026 年目标</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="指标"><b>经济增长</b></td><td data-label="2026 年目标"><b>4.5%–5%</b>，实际工作中争取更好结果</td></tr>
            <tr><td data-label="指标">城镇调查失业率 / 新增就业</td><td data-label="2026 年目标"><b>5.5% 左右</b> / <b>1200 万人以上</b></td></tr>
            <tr><td data-label="指标">居民消费价格涨幅</td><td data-label="2026 年目标"><b>2% 左右</b></td></tr>
            <tr><td data-label="指标">粮食产量</td><td data-label="2026 年目标"><b>1.4 万亿斤左右</b></td></tr>
            <tr><td data-label="指标">单位 GDP 二氧化碳排放</td><td data-label="2026 年目标">降低 <b>3.8% 左右</b></td></tr>
            <tr><td data-label="指标"><b>赤字率</b></td><td data-label="2026 年目标"><b>4% 左右</b>，赤字规模 <b>5.89 万亿元</b>、比上年增加 2300 亿元</td></tr>
          </tbody>
        </DataTable>
        <PointList>
          <li>财政货币：实施<b>更加积极的财政政策</b>和<b>适度宽松的货币政策</b>；<b>下调</b>政策利率和存款准备金率；<b>降低</b>融资中间费用。</li>
          <li>消费：安排<b>超长期特别国债 2500 亿元</b>支持消费品以旧换新；优化<b>入境</b>消费环境、打造「购在中国」品牌；支持有条件地方推广中小学<b>春秋假</b>。</li>
          <li>投资：提高<b>民生类</b>政府投资比重；增强<b>市场主导</b>的有效投资增长动力（不是政府主导）；引导民间投资向高技术、现代服务业拓展。</li>
          <li>产业：未来产业布局<b>未来能源、量子科技、生物制造、具身智能、脑机接口、6G</b>；新兴支柱产业为<b>集成电路、航空航天、生物医药、低空经济</b>；<b>央企国企</b>带头开放应用场景。</li>
          <li>统一大市场：出台地方政府<b>招商引资鼓励和禁止事项清单</b>；公平竞争审查<b>刚性</b>约束；整治<b>「内卷式」竞争</b>。</li>
          <li>财税：提高<b>国有资本收益收取比例</b>；深化<b>零基预算</b>改革；消费税<b>征收环节后移</b>。</li>
          <li>教育：<b>增加</b>普通高中学位供给（不是压缩）。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题4 · 2026 目标（政府工作报告）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年发展主要预期目标，下列说法正确的有：<br />①经济增长 4.5%–5%<br />②城镇调查失业率 5.5% 左右，城镇新增就业 1200 万人以上<br />③居民消费价格涨幅 2% 左右<br />④赤字率按 4% 左右安排</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> ①②③</li>
              <li><b>B.</b> ②③④</li>
              <li><b>C.</b> ①②④</li>
              <li><b>D.</b> ①②③④</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">核对 2026 政府工作报告主要预期目标：① GDP 增速 4.5%–5%；② 城镇调查失业率 5.5% 左右、新增就业 1200 万人以上；③ CPI 涨幅 2% 左右；④ 赤字率 4% 左右（规模 5.89 万亿元，同比增加 2300 亿元）。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">四项指标均准确无误，A、B、C 均漏选正确项。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">四项全对。<span className="ans-pill">答案：D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 2025 中央经济工作会议：五个「必须」+ 八项任务</BlockTitle>
        <PointList>
          <li>时间：<b>2025 年 12 月 10—11 日</b>，北京。它是 <b>2026 年经济政策的总源头</b>——政府工作报告里的财政、货币取向都来自这里。</li>
          <li><b>五个「必须」</b>（新认识）：必须充分挖掘<b>经济潜能</b>；必须坚持<b>政策支持和改革创新并举</b>；必须做到既<b>「放得活」又「管得好」</b>；必须坚持<b>投资于物和投资于人紧密结合</b>；必须以<b>苦练内功</b>来应对外部挑战。</li>
          <li><b>总体要求</b>：稳中求进；统筹<b>国内经济工作</b>和<b>国际经贸斗争</b>、统筹<b>发展和安全</b>；更加积极有为的宏观政策；持续扩大内需、优化供给，<b>做优增量、盘活存量</b>；因地制宜发展新质生产力；<b>稳就业、稳企业、稳市场、稳预期</b>；推动经济实现<b>质的有效提升和量的合理增长</b>；实现「十五五」良好开局。</li>
          <li><b>政策取向</b>：继续实施<b>更加积极的财政政策</b>（保持必要赤字、债务总规模和支出总量，兜牢基层「三保」底线）+ 继续实施<b>适度宽松的货币政策</b>（降准降息、保持流动性充裕、促进物价合理回升）；保持人民币汇率在合理均衡水平上基本稳定。</li>
        </PointList>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>八项重点任务</th><th>关键词</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="重点任务">一、内需主导</td><td data-label="关键词">建设强大国内市场；提振消费专项行动、城乡居民增收计划</td></tr>
            <tr><td data-label="重点任务">二、创新驱动</td><td data-label="关键词">培育壮大新动能；建设<b>北京（京津冀）、上海（长三角）、粤港澳大湾区</b>国际科技创新中心</td></tr>
            <tr><td data-label="重点任务">三、改革攻坚</td><td data-label="关键词">全国统一大市场建设条例；整治<b>「内卷式」竞争</b>；深化国资国企改革</td></tr>
            <tr><td data-label="重点任务">四、对外开放</td><td data-label="关键词">自贸试验区、海南自贸港；「一带一路」</td></tr>
            <tr><td data-label="重点任务">五、协调发展</td><td data-label="关键词">城乡融合、区域联动</td></tr>
            <tr><td data-label="重点任务">六、「双碳」引领</td><td data-label="关键词">能源强国建设规划纲要；新型能源体系；扩大<b>绿电</b>应用；「三北」工程攻坚战</td></tr>
            <tr><td data-label="重点任务">七、民生为大</td><td data-label="关键词">为人民群众多办实事</td></tr>
            <tr><td data-label="重点任务">八、守牢底线</td><td data-label="关键词">稳妥化解重点领域风险</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="warn"><b>高频错项预警：</b>① 把「投资于物和投资于人<b>紧密结合</b>」改成「由投资于物<b>转向</b>投资于人」；② 把「适度宽松的货币政策」改成「稳健的」或「从紧的」；③ 把「质的有效提升和量的合理增长」<b>颠倒</b>成「量的有效提升和质的合理增长」。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题5 · 经济工作会议的政策取向</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2025 年中央经济工作会议，下列说法正确的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 继续实施稳健的货币政策</li>
              <li><b>B.</b> 必须坚持投资于物和投资于人紧密结合</li>
              <li><b>C.</b> 推动经济实现量的有效提升和质的合理增长</li>
              <li><b>D.</b> 把「放得活」放在首位，不必管得住</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查 2025 中央经济工作会议「五个必须」与宏观政策取向：B 项为「五个必须」原文表述。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，货币政策取向已调整为<b>适度宽松</b>；C 错，定语顺序颠倒，应为<b>质的有效提升</b>和<b>量的合理增长</b>；D 错，要求既<b>「放得活」又「管得好」</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 B 项准确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>6. 2025 中央农村工作会议：两条底线 + 三项重点</BlockTitle>
        <PointList>
          <li>时间：<b>2025 年 12 月 29—30 日</b>，北京。讨论了《关于锚定农业农村现代化、扎实推进乡村全面振兴的意见（讨论稿）》。</li>
          <li><b>总要求</b>：锚定<b>农业农村现代化</b>，扎实推进<b>乡村全面振兴</b>，推动<b>城乡融合发展</b>。定位：农业农村现代化关系中国式现代化<b>全局和成色</b>，必须加快建设<b>农业强国</b>。</li>
          <li><b>粮食生产</b>：毫不放松，促进<b>良田良种良机良法</b>集成增效，提升农业综合生产能力和质量效益。</li>
          <li><b>政策效能</b>：促进粮食等农产品价格<b>保持在合理水平</b>（<b>不是「稳步上升」</b>），促进农民增收。</li>
          <li><b>两条底线</b>：① 确保<b>国家粮食安全</b>（新一轮<b>千亿斤</b>粮食产能提升行动、严守耕地红线、高标准农田、农业新质生产力）；② 确保<b>不发生规模性返贫致贫</b>。</li>
          <li><b>三项重点</b>：<b>乡村产业</b>（县域富民产业、联农带农机制）· <b>乡村建设</b>（人居环境、改厕、垃圾围村）· <b>乡村治理</b>（基层组织换届、文明乡风、新时代<b>「枫桥经验」</b>）。</li>
          <li><b>改革</b>：全面开展<b>第二轮土地承包到期后再延长三十年</b>整省试点。</li>
          <li><b>四个易混词</b>：<b>「千万工程」</b>经验＝乡村建设；<b>「枫桥经验」</b>＝矛盾化解；<b>五级书记</b>抓乡村振兴；农业建成<b>现代化大产业</b>。</li>
        </PointList>
        <Callout variant="warn"><b>常见挖坑点：</b>① 把「千万工程」与「枫桥经验」互换；② 把农产品价格「保持在合理水平」写成「稳步上升」；③ 偷换底线「不发生规模性返贫致贫」；④ 把「再延长三十年」写成「再延长二十年」。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题6 · 农村工作会议的两条底线</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2025 年中央农村工作会议，下列说法<b>不正确</b>的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 要确保国家粮食安全，确保不发生规模性返贫致贫</li>
              <li><b>B.</b> 促进粮食等农产品价格稳步上升</li>
              <li><b>C.</b> 学习运用「千万工程」经验推进宜居宜业和美乡村建设</li>
              <li><b>D.</b> 全面开展第二轮土地承包到期后再延长三十年整省试点</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">本题考查中央农村工作会议底线要求、价格政策与土地改革；题干要求选出<b>不正确</b>的一项。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">B 错：会议原文强调促进粮食等农产品价格<b>保持在合理水平</b>，而非「稳步上升」。A 为两条底线，C、D 均为会议正确部署。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">表述错误的是 B 项。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>7. 2026 年中央一号文件</BlockTitle>
        <PointList>
          <li>文件：《关于<b>锚定农业农村现代化</b>扎实推进乡村全面振兴的意见》。</li>
          <li>这是<b>党的十八大以来第 14 个</b>指导「三农」工作的一号文件；<b>2004 年</b>是<b>新世纪首个</b>三农主题一号文件。</li>
          <li>成绩底数：<b>连续 9 年</b>粮食产量稳定在 <b>1.3 万亿斤</b>，目前<b>已突破 1.4 万亿斤</b>；以占世界 <b>9% 的耕地</b>养活了世界近 <b>20%</b> 的人口。</li>
          <li>三个定位：<b>总抓手＝推进乡村全面振兴</b>；<b>引领＝学习运用「千万工程」经验</b>；<b>根本动力＝改革创新</b>。</li>
          <li>底线：<b>守牢国家粮食安全底线</b>，持续巩固拓展脱贫攻坚成果。</li>
          <li>产能：加力实施新一轮<b>千亿斤</b>粮食产能提升行动；坚持产量产能、生产生态、增产增收<b>一起抓</b>。</li>
          <li>价格：合理确定稻谷、小麦<b>最低</b>收购价（不是最高）；支持粮食<b>主产区</b>补充财力。</li>
          <li>土地：<b>全面开展</b>第二轮土地承包到期后再延长 <b>三十年整省试点</b>；集体经营性建设用地入市<b>严禁用于建设商品住房</b>。</li>
          <li>人口：推行由<b>常住地</b>登记户口提供基本公共服务（不是户籍地）。</li>
          <li>领导：坚持<b>五级书记</b>抓乡村振兴；公务员招录计划向县乡倾斜，<b>原则上不得从县乡借调</b>工作人员。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题7 · 一号文件</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年中央一号文件，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 这是党的十八大以来第 12 个指导「三农」工作的一号文件</li>
              <li><b>B.</b> 以推进乡村全面振兴为总抓手，以学习运用「千万工程」经验为引领，以改革创新为根本动力</li>
              <li><b>C.</b> 我国已连续 9 年粮食产量稳定在 1.4 万亿斤</li>
              <li><b>D.</b> 农村集体经营性建设用地入市可优先用于建设商品住房</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查 2026 年中央一号文件核心定位与数字：B 项准确对应「总抓手 + 引领 + 根本动力」三定位。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，是十八大以来第 <b>14 个</b>（2013—2026）；C 错，连续 9 年稳定在 <b>1.3 万亿斤</b>以上、现已突破 1.4 万亿斤；D 错，集体经营性建设用地入市<b>严禁</b>用于建设商品住房。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 B 项正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>8. 加快农业农村现代化「十五五」规划</BlockTitle>
        <PointList>
          <li>2026 年 6 月 2 日国务院印发；思路是「<b>以推进乡村全面振兴为总抓手</b>、以<b>千万工程</b>经验为引领、以<b>改革创新</b>为根本动力」。</li>
          <li><b>到 2030 年四个硬指标</b>：粮食综合生产能力 <b>1.45 万亿斤左右</b>；农业科技进步贡献率 <b>67%</b>；农作物耕种收综合机械化率<b>超过 80%</b>；农产品质量安全例行监测总体合格率 <b>98% 以上</b>。</li>
          <li><b>到 2035 年</b>：乡村全面振兴取得<b>决定性进展</b>，农业现代化<b>基本实现</b>，农村基本具备现代生活条件。</li>
          <li>高标准农田<b>优先建设范围</b>：东北黑土地区、平原地区、具备水利灌溉条件地区、粮食产量高且增产潜力大地区；把 <b>720 个</b>粮食产能提升重点县（场）具备条件的永久基本农田全部建成高标准农田。</li>
          <li>帮扶单元：把<b>乡村振兴重点帮扶县</b>作为欠发达地区的帮扶单元继续集中支持。</li>
          <li>帮扶方式：强化<b>开发式</b>帮扶，发挥<b>社会救助</b>兜底保障作用。</li>
          <li>监测体系：统一规范、精准识别、<b>动态调整</b>；帮扶对象<b>动态调整</b>（不是静态）。</li>
        </PointList>
        <Callout variant="tip"><b>三组数字对比记：</b>2025 实绩 1.43 万亿斤 → 2030 目标 1.45 万亿斤；一号文件「千亿斤」产能提升 → 规划 720 个重点县；2030「重大进展」→ 2035「决定性进展」。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题8 · 农业现代化规划</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于《加快农业农村现代化「十五五」规划》，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 到 2030 年粮食综合生产能力达到 1.45 万亿斤左右</li>
              <li><b>B.</b> 到 2030 年农业科技进步贡献率达到 67%</li>
              <li><b>C.</b> 到 2035 年乡村全面振兴取得决定性进展、农业现代化基本实现</li>
              <li><b>D.</b> 高标准农田优先在云贵地区、丘陵地带的梯田建设</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查《加快农业农村现代化「十五五」规划》指标与高标准农田建设区域；A、B（2030 年 1.45 万亿斤、67%）、C（2035 年决定性进展与基本实现）均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">D 错：高标准农田优先建设范围为<b>东北黑土地区、平原地区、具备水利灌溉条件地区、粮食产量高且增产潜力大地区</b>，而非云贵丘陵梯田。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 D 项。<span className="ans-pill">答案：D</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>9. 四个「2035」与三组数字，别混</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>正确说法</th><th>易错说法</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="正确说法">「人均 GDP 达到中等发达国家水平」是 <b>2035 年</b>远景目标（不是十五五）</td><td data-label="易错说法">误当成十五五目标</td></tr>
            <tr><td data-label="正确说法">「进入创新型国家前列」是 <b>2035 年</b>目标</td><td data-label="易错说法">误算到本世纪中叶</td></tr>
            <tr><td data-label="正确说法">「建成教育强国、科技强国、人才强国、文化强国、体育强国、健康中国」是 <b>2035 年</b>目标</td><td data-label="易错说法">误记成 2050 年</td></tr>
            <tr><td data-label="正确说法">「建成健康中国」的目标年份是 <b>2035 年</b></td><td data-label="易错说法">误记成 2030 年</td></tr>
            <tr><td data-label="正确说法">「共同富裕取得明显的实质性进展」是 <b>2035 年</b>目标（本世纪中叶才基本实现共同富裕）</td><td data-label="易错说法">把「基本实现共同富裕」放到 2035</td></tr>
            <tr><td data-label="正确说法">「基本实现社会主义现代化取得<b>决定性</b>进展」对应的是 <b>十五五末</b></td><td data-label="易错说法">误记成 2035 年</td></tr>
            <tr><td data-label="正确说法">「乡村全面振兴取得决定性进展、农业现代化基本实现」是 <b>2035 年</b>目标</td><td data-label="易错说法">误记成十五五末</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="warn"><b>防坑口诀：</b>凡是「中等发达国家水平」「创新型国家前列」「建成××强国」，对应 <b>2035 年</b>；凡是「决定性进展（现代化）」「迈出坚实步伐」，对应<b>十五五末</b>。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题9 · 时间点辨析</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>下列目标与时间节点对应正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 人均国内生产总值达到中等发达国家水平——「十五五」末</li>
              <li><b>B.</b> 基本实现社会主义现代化取得决定性进展——2035 年</li>
              <li><b>C.</b> 进入创新型国家前列——2035 年</li>
              <li><b>D.</b> 共同富裕基本实现——2035 年</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查「十五五末 / 2035 年 / 本世纪中叶」三档时间节点区分：C 项「进入创新型国家前列」确为 2035 年远景目标。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，中等发达国家水平是 <b>2035 年</b>目标；B 错，「基本实现社会主义现代化取得决定性进展」是<b>十五五末</b>目标（2035 是基本实现）；D 错，共同富裕<b>本世纪中叶</b>才基本实现，2035 年是「取得更为明显的实质性进展」。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 C 项时间对应准确。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
