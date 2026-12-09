import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Memo, Mnemonic } from '../mem'

/**
 * 三、2026 时政 · 9—10 月
 *
 * @returns 该节正文。
 */
export default function Sz2(): ReactElement {
  return (
    <>
      <Callout variant="key">9—10 月围绕<b>《求是》文章 + 主场外交 + 民生健康 + 长征 90 周年</b>三条主线：每期《求是》必考「文章标题 + 核心定位」，上合与金砖考「会议名称 + 中国主张」，10 月重点记<b>全国卫生与健康大会</b>、<b>中朝新鸭绿江大桥</b>和<b>长征胜利 90 周年</b>。</Callout>
      <Memo title="9—10 月：四条线、八个关键词" sub="重点记「文章/会议名称 + 核心定位」，避免混淆主体与定语。">
        <Mnemonic
          title="四期《求是》一条线"
          hot
          verse={<>17 期<em>管党治党</em>、18 期<em>基础研究</em>、19 期<em>民生建设</em>、20 期<em>从严治党</em>。</>}
          note={<>四期文章标题：17《坚持落实管党治党政治责任》；18《在加强基础研究座谈会上的讲话》；19《加强普惠性、基础性、兜底性民生建设》；20《以更高标准、更实举措推进全面从严治党》。</>}
        />
        <Mnemonic
          title="两场多边 + 一场双边"
          verse={<>上合<em>成员国元首理事会</em> ＋ <em>上合＋</em>会议；金砖<em>第十八次</em>会晤（两阶段）；中美<em>元首会谈</em>。</>}
          note={<>上合与金砖都在 9 月上半月；金砖第十八次会晤分<b>两个阶段</b>，两次讲话分别对应大会发言与专题讨论。9 月下旬是中美两国元首会谈。</>}
        />
        <Mnemonic
          title="10 月三件事"
          verse={<>卫生与健康大会（<em>健康中国</em>）、第 <em>140</em> 届广交会、中朝<em>新鸭绿江大桥</em>。</>}
          note={<>卫生大会 10 月 12—13 日在北京召开，关键词「医疗服务水平 / 强基工程 / 分级诊疗」；广交会 10 月 14 日贺信，创办 <b>70 年</b>；大桥 10 月 15 日开通，丹东—新义州（公路桥）。</>}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 9 月（上）：一期《求是》+ 两场主场外交</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>事件</th><th>必背关键词</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="事件">第 17 期《求是》发表重要文章<b>《坚持落实管党治党政治责任》</b></td><td data-label="必背关键词">党建工作格局：<b>党委抓、书记抓、各有关部门抓、一级抓一级、层层抓落实</b>；树立正确政绩观，<b>从巩固党的执政地位的大局看问题</b></td></tr>
            <tr><td data-label="事件">上合组织<b>成员国元首理事会</b>会议讲话</td><td data-label="必背关键词">「上海精神」；安危共担、合作共赢</td></tr>
            <tr><td data-label="事件"><b>「上海合作组织＋」</b>会议讲话</td><td data-label="必背关键词">「上合＋」是<b>扩大合作圈</b>的平台，不是正式成员国机制</td></tr>
            <tr><td data-label="事件">金砖国家领导人<b>第十八次</b>会晤（第一、第二阶段）</td><td data-label="必背关键词">两次讲话分别对应<b>大会发言</b>与<b>专题讨论</b>，别记成「一次会晤一篇讲话」</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="warn"><b>易错：</b>「管党治党」的<b>主体责任</b>在<b>党委（党组）</b>，不在纪委；纪委负<b>监督责任</b>。选项常把「主体责任」和「监督责任」对调。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题17 · 管党治党的责任</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于落实管党治党政治责任，下列说法正确的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 党委（党组）负监督责任，纪委负主体责任</li>
              <li><b>B.</b> 党委（党组）负主体责任，纪委负监督责任</li>
              <li><b>C.</b> 责任全部由党委书记个人承担</li>
              <li><b>D.</b> 只要经济工作搞上去，党建可以放一放</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查第 17 期《求是》文章《坚持落实管党治党政治责任》：明确<b>党委（党组）负主体责任，纪委负监督责任</b>，B 项表述准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，把主体责任与监督责任对调；C 错，党建格局是「党委抓、书记抓、各有关部门抓、一级抓一级」，非书记个人包揽；D 错，要树立正确政绩观，从巩固党的执政地位大局抓党建。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 B 项正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 9 月（下）：基础研究 + 先进制造 + 平安中国</BlockTitle>
        <PointList>
          <li>第 18 期《求是》文章<b>《在加强基础研究座谈会上的讲话》</b>：<b>基础研究是整个科学体系的源头</b>，是所有技术问题的总机关。</li>
          <li>习近平就<b>发展先进制造业</b>作出重要指示：制造业是立国之本、强国之基。</li>
          <li><b>中共中央政治局会议</b>（9 月）：审议文件、部署下一阶段经济工作。</li>
          <li>习近平同<b>美国总统特朗普</b>举行会谈：管控分歧、拓展合作。</li>
          <li>习近平就<b>建设更高水平平安中国</b>作出重要指示：贯彻<b>总体国家安全观</b>，坚持党的全面领导，统筹发展和安全，<b>惩防并举、标本兼治</b>，强化法治支撑、科技赋能。</li>
          <li><b>全球发展倡议 5 周年</b>高级别对话会（9 月 25 日，纽约联合国总部）贺信：倡议提出 5 年，合作项目已超 <b>120 个</b>，助力落实联合国 <b>2030 年可持续发展议程</b>。</li>
        </PointList>
        <Callout variant="warn"><b>「平安中国」核心词：</b>统筹<b>发展和安全</b>；<b>惩防并举、标本兼治</b>；<b>法治支撑、科技赋能</b>；提高公共安全治理水平、完善社会治理体系。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题18 · 基础研究的定位</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于基础研究，下列表述与重要文章精神一致的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 基础研究是整个科学体系的源头</li>
              <li><b>B.</b> 基础研究应以短期经济效益为唯一标准</li>
              <li><b>C.</b> 基础研究可以完全由市场自发投入</li>
              <li><b>D.</b> 基础研究与应用研究相互替代</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查第 18 期《求是》文章《在加强基础研究座谈会上的讲话》：A 项准确还原「<b>基础研究是整个科学体系的源头</b>、是所有技术问题的总机关」的定位。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">B 错，基础研究周期长、见效慢，不能唯短期效益；C 错，基础研究需要国家财政稳定支持为主、引导社会多渠道投入；D 错，基础研究是源头，应用研究是转化的桥梁，二者协同而非替代。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 A 项符合原文精神。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 10 月（上）：民生 · 健康 · 开放</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>事件</th><th>必背关键词</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="事件">第 19 期《求是》文章<b>《加强普惠性、基础性、兜底性民生建设》</b></td><td data-label="必背关键词"><b>坚守底线、突出重点、完善制度、引导预期</b>；统筹教育、收入分配、就业、社保、医疗卫生、住房；<b>「中国式现代化，民生为大」</b></td></tr>
            <tr><td data-label="事件"><b>全国卫生与健康大会</b>（10 月 12—13 日，北京）</td><td data-label="必背关键词">全面提高<b>医疗服务水平</b>是建成<b>健康中国</b>的重点任务；实施<b>医疗卫生强基工程</b>，优化机构功能定位和结构布局，促进<b>分级诊疗</b>，让群众就近看得上病、看得好病</td></tr>
            <tr><td data-label="事件">第 <b>140</b> 届中国进出口商品交易会（广交会）贺信（10 月 14 日）</td><td data-label="必背关键词">广交会创办 <b>70 年</b>；是中国<b>扩大高水平对外开放</b>、推动建设<b>开放型世界经济</b>的有效平台；维护<b>多边贸易体制</b>，保障<b>全球产业链供应链</b>稳定畅通</td></tr>
            <tr><td data-label="事件"><b>中朝新鸭绿江大桥</b>正式开通（10 月 15 日）</td><td data-label="必背关键词">连接辽宁<b>丹东</b>与朝鲜<b>新义州</b>；<b>公路桥</b>，双向四车道，桥面宽 <b>28.5 米</b>，双塔双索面斜拉桥；航道 <b>3000 吨级</b>；丹东口岸是我国最大的对朝边境贸易口岸</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="tip">「民生」常考「七个有所」：幼有所育、学有所教、劳有所得、病有所医、老有所养、住有所居、弱有所扶。<b>注意是「弱有所扶」，不是「残有所助」。</b></Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题19 · 广交会与大桥</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年 10 月的时政，下列说法<b>不正确</b>的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 第 140 届广交会是中国扩大高水平对外开放、推动建设开放型世界经济的有效平台</li>
              <li><b>B.</b> 广交会创办至今 70 年</li>
              <li><b>C.</b> 新鸭绿江大桥连接丹东与新义州，为铁路桥</li>
              <li><b>D.</b> 全国卫生与健康大会提出实施医疗卫生强基工程，促进分级诊疗</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查 2026 年 10 月三件要闻细节；A、B（第 140 届广交会创办 70 年及定位）、D（医疗卫生强基工程与分级诊疗）均表述准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错在桥梁性质：中朝新鸭绿江大桥连接丹东与新义州，是双向四车道的<b>公路桥</b>（双塔双索面斜拉桥），并非铁路桥。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 10 月（下）：从严治党 + 科技创新融合</BlockTitle>
        <PointList>
          <li>第 20 期《求是》文章<b>《以更高标准、更实举措推进全面从严治党》</b>：标准更高、举措更实。</li>
          <li>习近平在<b>内蒙古自治区乌兰察布市</b>考察：看产业、看民生、看生态。</li>
          <li>文件<b>《关于推动科技创新和产业创新深度融合的意见》</b>：<b>科技创新</b>与<b>产业创新</b>深度融合，破解「两张皮」。</li>
          <li>习近平在<b>党外人士座谈会</b>上的讲话：听取对经济形势和下一阶段工作的意见。</li>
        </PointList>
        <Callout variant="warn"><b>三对「融合」别混：</b>「科技创新和产业创新深度融合」＝本份意见；「数字经济和实体经济深度融合」＝数字经济提法；「城乡融合发展」＝乡村振兴/新型城镇化。选项常把三个「融合」的对象互换。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题20 · 哪个「融合」</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>2026 年 10 月印发《关于推动科技创新和产业创新深度融合的意见》，其核心是推动（　）深度融合。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> 数字经济与实体经济</li>
              <li><b>B.</b> 科技创新与产业创新</li>
              <li><b>C.</b> 城乡要素与公共资源</li>
              <li><b>D.</b> 文化与旅游</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查 2026 年 10 月科技专题文件《关于推动科技创新和产业创新深度融合的意见》：核心是推动<b>科技创新和产业创新</b>深度融合，破解成果转化「两张皮」。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 属数字经济融合提法，C 属城乡融合发展，D 属文旅融合，均与题干文件对象不符。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">对应 B 项。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 10 月 22 日 · 长征胜利 90 周年</BlockTitle>
        <PointList>
          <li><b>2026 年 10 月 22 日</b>，纪念中国工农红军长征胜利 90 周年大会隆重举行，习近平发表重要讲话。</li>
          <li><b>长征概况</b>：<b>1934 年 10 月—1936 年 10 月</b>；参加的是<b>红一、红二、红四方面军和第二十五军</b>；纵横十余省、长驱<b>二万五千里</b>、跨越近百条江河、翻越雪山、穿过草地、进行<b>600 余次</b>战役战斗。</li>
          <li><b>直接原因</b>：<b>「左」倾教条主义</b>在党内的错误领导，导致中央革命根据地<b>第五次反「围剿」失败</b>（不是右倾，这是最高频错项）。</li>
          <li><b>胜利之路四个「依靠」</b>：依靠<b>党的正确领导</b>、依靠<b>坚定的革命意志</b>、依靠<b>独立自主、实事求是</b>、依靠<b>广大人民群众支持</b>。</li>
          <li><b>遵义会议</b>（1935 年 1 月）：集中解决<b>军事和组织问题</b>，纠正博古、李德「左」倾教条主义军事错误；<b>事实上确立</b>毛泽东在党中央和红军的领导地位；<b>开启</b>党独立自主解决中国革命实际问题新阶段；<b>最危急关头挽救</b>了党、挽救了红军、挽救了中国革命。</li>
        </PointList>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>伟大长征精神（五条）</th><th>速记词</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="长征精神">把全国人民和中华民族的根本利益看得高于一切，坚定<b>理想信念</b></td><td data-label="速记词">信念</td></tr>
            <tr><td data-label="长征精神">为了救国救民，不怕任何艰难险阻，不惜付出一切牺牲</td><td data-label="速记词">牺牲</td></tr>
            <tr><td data-label="长征精神">坚持<b>独立自主、实事求是</b>，一切从实际出发</td><td data-label="速记词">求实</td></tr>
            <tr><td data-label="长征精神"><b>顾全大局、严守纪律、紧密团结</b></td><td data-label="速记词">团结</td></tr>
            <tr><td data-label="长征精神">紧紧<b>依靠人民群众</b>，同人民群众生死相依、患难与共</td><td data-label="速记词">群众</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="warn"><b>「走好新的长征路」核心要求：</b>必须坚守党的<b>理想信念宗旨</b>；必须坚定不移推动<b>高质量发展</b>、不断满足人民日益增长的美好生活需要；必须勇于进行具有许多新的历史特点的<b>伟大斗争</b>；必须<b>坚持党的领导、加强党的建设</b>。<br /><b>别把「长征 90」写成「抗战 80」</b>：抗战 80 是 2025 年 9 月 3 日，长征 90 是 2026 年 10 月 22 日。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题21 · 长征的起点与遵义会议</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于长征，下列说法正确的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 长征的直接原因是右倾机会主义错误</li>
              <li><b>B.</b> 遵义会议事实上确立了毛泽东在党中央和红军的领导地位</li>
              <li><b>C.</b> 长征从 1934 年 10 月开始，到 1935 年 10 月结束</li>
              <li><b>D.</b> 长征只由红一方面军完成</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查长征历史节点与遵义会议定位：B 项正确，遵义会议事实上确立了毛泽东在党中央和红军的领导地位。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，长征直接原因是王明等人的<b>「左」倾教条主义</b>错误导致第五次反「围剿」失败（非右倾）；C 错，长征结束于 <b>1936 年 10 月</b>三大主力会师（1935.10 是中央红军到达陕北吴起镇）；D 错，参加长征的有<b>红一、红二、红四方面军和第二十五军</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 B 项正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <div className="jingle">
        <div className="jt">9—10 月 · 一句话总结</div>
        <b>四期《求是》看标题（管党治党 / 基础研究 / 民生建设 / 从严治党），两场多边看名称（上合、金砖十八），十月记三事（卫生大会、140 届广交会、鸭绿江公路桥）+ 长征 90 周年。</b>
      </div>
    </>
  )
}
