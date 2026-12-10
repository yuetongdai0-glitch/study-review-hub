import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Frame, Memo, Mnemonic } from '../mem'

/**
 * 二、2026 时政热点（1–8 月）
 *
 * @returns 该节正文。
 */
export default function S26(): ReactElement {
  return (
    <>
      <Callout variant="key">时政复习宜<b>按主题归类</b>：会议讲话、科技工程、航天、外交、民生、经济法治、文体人物。每条只抓“事件 + 关键词”，考场上凭关键词快速排除。</Callout>
      <Memo title="2026 时政：按主题背，不按月背" sub="按七个主题归类记忆，每类只记“事件 + 核心关键词”。">
        <Frame
          cells={[
            { k: '会议讲话', v: '关键词 + 定位', hot: true },
            { k: '科技工程', v: '编号 + 第一次' },
            { k: '航天', v: '嫦娥·天问·神舟·天舟' },
            { k: '外交', v: '中美·中朝·中老·中白·中塞' },
            { k: '民生', v: '就业·社保·医疗' },
            { k: '经济法治', v: '数字 + 新法' },
            { k: '文体人物', v: '奖项 + 冠军' },
          ]}
          caption="七个主题里“科技工程”和“航天”规律最固定，重点记“编号 + 首次”。"
        />
        <Mnemonic
          title="时政三步定位法"
          hot
          verse={<>先认<em>领域</em>（航天/科技/外交），再认<em>编号</em>（几号/第几次），最后认<em>关键词</em>（首次/最多/唯一）。</>}
          note={<>时政错项主要有三种设法：<b>换编号</b>（如神舟二十二写成二十三）、<b>换次序</b>（首次写成第二次）、<b>换主体/地点</b>（如酒泉写成文昌）。按这三条即可快速排除。</>}
        />
        <Mnemonic
          title="航天最新节点"
          verse={<>神舟二十号<em>涡虫再生</em>，神舟二十一号<em>在轨</em>，神舟二十二号<em>首次应急发射</em>。</>}
          note={<>天问二号任务＝<b>小行星 2016HO3 取样返回</b>，之后再探主带彗星 311P；载人登月计划 <b>2030 年前</b>实现中国人首次登月。</>}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 重要会议与讲话</BlockTitle>
        <PointList>
          <li><b>二十届中央纪委五次全会</b>（1 月）：党的自我革命重在<b>“治权”</b>；<b>以加强监督制约强化“不能腐”</b>、<b>以保持高压震慑强化“不敢腐”</b>（两句常被互换）。</li>
          <li><b>政治局第二十四次集体学习</b>（1 月，未来产业）：坚持<b>“产业出题、科技答题”</b>；要<b>因地制宜、错位发展</b>；发挥<b>企业</b>科技创新主体作用。</li>
          <li><b>政治局第二十五次集体学习</b>（4 月，防灾减灾）：降低灾害风险重在<b>事前预防</b>；坚持<b>源头管控</b>；树牢<b>底线思维、极限思维</b>。</li>
          <li><b>全国党建工作座谈会</b>（6.15）：形成<b>习近平党建思想</b>，回答的是“建设什么样的长期执政的马克思主义政党、怎样建设”；<b>以党的政治建设为统领</b>。</li>
          <li><b>庆祝建党 105 周年大会</b>（7.1）：四个历史时期依次为<b>新民主主义革命 → 社会主义革命和建设 → 改革开放和社会主义现代化建设 → 新时代中国特色社会主义</b>；党的六条优秀特质。</li>
          <li><b>国家科学技术奖励大会</b>（7.8）：2025 年度国家最高科学技术奖授予<b>贲德</b>（机载脉冲多普勒雷达、相控阵雷达）与<b>陈立泉</b>（锂电池奠基人）；我国正从全球科技<b>参与者、贡献者向开拓者、引领者</b>加速转变。</li>
          <li><b>2026 世界人工智能大会</b>（7.17，上海）：四点意见——<b>坚持开放共赢、强化风险意识、鼓励包容并蓄、倡导和衷共济</b>；四问——机器思考/算法决策/技术伦理/鸿沟拉大。</li>
          <li><b>全国基础教育大会</b>（7 月）：基础教育是<b>基础性、先导性</b>工作；落实<b>立德树人</b>；坚持<b>“健康第一”</b>教育理念（不是“成绩第一”）。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题10 · 会议讲话</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年上半年重要会议，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 二十届中央纪委五次全会指出，党的自我革命重在“授权”</li>
              <li><b>B.</b> 政治局第二十四次集体学习强调未来产业要坚持“科技出题、产业答题”</li>
              <li><b>C.</b> 全国党建工作座谈会指出，习近平党建思想回答的是“建设什么样的长期执政的马克思主义政党、怎样建设”</li>
              <li><b>D.</b> 全国基础教育大会强调要落实“成绩第一”教育理念</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查 2026 年上半年重大会议关键词：C 项准确概括了全国党建工作座谈会提出习近平党建思想的核心时代课题。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，党的自我革命重在<b>“治权”</b>，不是“授权”；B 错，因果主次倒置，应是<b>“产业出题、科技答题”</b>；D 错，全国基础教育大会强调坚持<b>“健康第一”</b>教育理念。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">仅 C 项表述正确。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 科技与工程成就</BlockTitle>
        <PointList>
          <li><b>长征十号</b>低空演示验证 + <b>梦舟</b>载人飞船<b>最大动压逃逸</b>试验（2 月）：我国首次飞船最大动压逃逸试验、首次载人飞船返回舱和火箭一级箭体<b>海上溅落</b>；在<b>文昌</b>新建发射工位实施。</li>
          <li><b>长征十号乙</b>首发回收成功（7.10）：中国首款 <b>5 米芯级直径</b>的两级<b>可重复使用</b>商用液体运载火箭；<b>全球首次实现运载火箭海上网系回收</b>（靠回收船井字形阻拦索挂住挂钩）。</li>
          <li><b>“灵晟”超算</b>（7 月，国家超算深圳中心）：实测持续性能 <b>2.19 EFLOPS</b>，<b>世界首台持续性能超 2 EFLOPS</b> 的超算；我国自 2017 年神威·太湖之光后<b>重回全球第一</b>。</li>
          <li><b>C919</b> 首条常态化国际商业航线（8.12，北京—乌兰巴托），是我国自主干线客机首条对普通旅客开放、纳入全球售票体系的常态化国际商业航线。</li>
          <li><b>哈伊高铁</b>（哈尔滨—伊春）：我国目前<b>纬度最高、最北端</b>的在建高速铁路。</li>
          <li><b>平陆运河</b>（8.12 实船试验）：<b>西部陆海新通道骨干工程</b>、新中国成立以来<b>第一条国家层面统筹</b>的通江达海运河工程，开辟西江至<b>北部湾</b>的江海直连通道。</li>
          <li><b>《生态环境法典》</b>（8.15 施行）：<b>中国第一部以“法典”命名的法律</b>，也是<b>世界上首部以“生态环境”命名的法典</b>；以“<b>五编体</b>”搭建体系。</li>
        </PointList>
        <Callout variant="warn"><b>三个“首次”易混点：</b>① 长征十号乙＝<b>全球首次海上网系回收</b>；② 灵晟＝<b>世界首台持续性能超 2 EFLOPS</b>；③ 生态环境法典＝<b>我国第一部以“法典”命名</b>的法律（《民法典》是编纂体例的法典，名称为《中华人民共和国民法典》，而本题以“法典”命名）。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题11 · 科技工程</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年我国科技与工程成就，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 长征十号乙是全球首次实现运载火箭海上网系回收</li>
              <li><b>B.</b> “灵晟”是世界首台峰值性能超 2 EFLOPS 的超算</li>
              <li><b>C.</b> 哈伊高铁是我国海拔最高的高速铁路</li>
              <li><b>D.</b> 《生态环境法典》是世界上第一部以“法典”命名的法律</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查 2026 年重大科技与工程的“首次 / 之最”定语：A 项准确，长征十号乙实现全球首次运载火箭海上网系回收。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">B 错，“灵晟”是世界首台<b>持续性能</b>（非峰值性能）超 2 EFLOPS 的超算（实测 2.19 EFLOPS）；C 错，哈伊高铁是我国<b>纬度最高、最北端</b>的在建高铁，并非海拔最高；D 错，《生态环境法典》是<b>我国</b>第一部以“法典”命名的法律，也是<b>世界首部以“生态环境”命名</b>的法典。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 A 项正确。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 航天：2026 新节点</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>任务</th><th>时间 / 发射</th><th>核心节点与“首次”</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="任务"><b>天舟九号</b></td><td data-label="时间 / 发射">2025.7.15 · 文昌（长七遥十）</td><td data-label="核心节点与“首次”">对接<b>后向端口</b>；首发具备 3 个月应急发射能力的货运飞船</td></tr>
            <tr><td data-label="任务"><b>天舟十号</b></td><td data-label="时间 / 发射">2026.5.11 · 文昌（长七遥十一）</td><td data-label="核心节点与“首次”">常规货运补给任务</td></tr>
            <tr><td data-label="任务"><b>神舟二十号</b></td><td data-label="时间 / 发射">酒泉（长二 F）</td><td data-label="核心节点与“首次”"><b>单个乘组在轨驻留时间最长</b>；<b>陈冬</b>成首个在轨超 <b>400 天</b>航天员；乘组搭<b>神舟二十一号</b>返回</td></tr>
            <tr><td data-label="任务"><b>神舟二十二号</b></td><td data-label="时间 / 发射">酒泉（长二 F）</td><td data-label="核心节点与“首次”">中国航天史上<b>首次应急发射</b>的载人飞船，<b>无人状态发射、载人状态返回</b></td></tr>
            <tr><td data-label="任务"><b>神舟二十三号</b></td><td data-label="时间 / 发射">2026.5.24 · 酒泉（长二 F）</td><td data-label="核心节点与“首次”">乘组<b>朱杨柱、张志远、黎家盈</b>（与神二十一轮换）；朱杨柱＝<b>首位飞行工程师指令长</b>；<b>黎家盈＝首位港澳航天员、首位女性载荷专家</b></td></tr>
          </tbody>
        </DataTable>
        <Callout variant="tip"><b>固定规律：</b><b>天舟</b>在<b>文昌</b>（长征七号）发射，常规对接<b>后向</b>端口；<b>神舟</b>全系列在<b>酒泉</b>（长征二号 F）发射，常规对接<b>前向</b>端口。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题12 · 航天</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于我国航天 2026 年新进展，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 神舟二十三号在文昌由长征二号 F 火箭发射</li>
              <li><b>B.</b> 天舟货运飞船常规对接于空间站前向端口</li>
              <li><b>C.</b> 黎家盈是首位从港澳地区选拔的航天员、中国首位女性载荷专家</li>
              <li><b>D.</b> 神舟二十二号是中国首次以载人状态应急发射的飞船</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查神舟二十二/二十三号任务与对接/发射场规律：C 项准确描述了黎家盈的两项“首位”身份。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，神舟系列均在<b>酒泉</b>发射（文昌发射天舟货运飞船与深空/大吨位航天器）；B 错，天舟常规对接<b>后向</b>端口，前向端口对接神舟；D 错，神舟二十二号为<b>无人状态发射、载人状态返回</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 C 项正确。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 外交：中美、中朝、中老、中白、中塞</BlockTitle>
        <PointList>
          <li><b>中美</b>（5.14，特朗普访华）：将构建<b>“建设性战略稳定关系”</b>作为中美关系新定位。</li>
          <li>“建设性战略稳定”<b>四个内涵</b>：<b>合作为主的积极稳定、竞争有度的良性稳定、分歧可控的常态稳定、和平可期的持久稳定</b>（没有“对抗优先”）。</li>
          <li><b>“修昔底德陷阱”不是历史必然宿命</b>——大国一再战略误判才可能自造陷阱；中美经贸关系的本质是<b>互利共赢</b>（不是零和博弈）。</li>
          <li><b>中朝</b>（6.8）：习近平在朝鲜《劳动新闻》发表署名文章；中朝关系特征是<b>世代友好、命运与共、守望相助</b>；《中朝友好合作互助条约》签订 <b>65 周年</b>（7.11 互致贺电）。</li>
          <li><b>中老</b>（6.5）：老挝是<b>东南亚唯一内陆国</b>，中南半岛有<b>老挝、越南两个</b>社会主义国家；中老铁路是<b>普速铁路</b>，中国高铁出海首个标志性项目通常认为是<b>印尼雅万高铁</b>。</li>
          <li><b>中白</b>（6.29）：中白是<b>全天候全面战略伙伴</b>。</li>
          <li><b>中塞</b>（5.25）：习近平为塞尔维亚总统<b>武契奇</b>颁授<b>“友谊勋章”</b>——我国<b>对外最高荣誉勋章</b>。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题13 · 外交</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年我国外交活动，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 中美将构建“建设性战略稳定关系”作为两国关系新定位</li>
              <li><b>B.</b> “建设性战略稳定”包括合作为主的积极稳定、竞争有度的良性稳定、分歧可控的常态稳定、和平可期的持久稳定</li>
              <li><b>C.</b> “修昔底德陷阱”是大国崛起的必然宿命</li>
              <li><b>D.</b> 我国对外最高荣誉勋章是“友谊勋章”</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查 2026 年双边外交与核心外交表述；A、B（中美关系新定位及四内涵）、D（友谊勋章地位）均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：习近平多次强调，<b>世界上本无“修昔底德陷阱”</b>，所谓陷阱并非历史必然宿命，而是大国一再战略误判可能自造的陷阱。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>5. 民生与社会政策</BlockTitle>
        <PointList>
          <li><b>《社会救助法》</b>：社会救助分为<b>基本生活救助、专项社会救助、急难社会救助</b>；机制是党委领导、政府负责、<b>民政牵头</b>、部门协同、社会参与；坚持与其他社会保障制度<b>相衔接</b>（不是独立运行）。</li>
          <li><b>长期护理保险</b>（3 月）：按<b>属地管理</b>原则参保；从<b>市地级统筹</b>起步；先覆盖单位职工、退休人员、灵活就业人员，再逐步纳入未就业城乡居民。</li>
          <li><b>常住地提供基本公共服务</b>（5 月）：提高随迁子女就读<b>公办</b>学位比例；公租房覆盖<b>未落户常住人口</b>家庭；<b>全面取消</b>在就业地参加职工社保的<b>户籍限制</b>。</li>
          <li><b>服务业扩能提质</b>（4 月）：突出<b>需求牵引、改革攻坚、科技赋能、开放合作</b>；<b>生产性</b>服务业向专业化和价值链高端延伸、<b>生活性</b>服务业向高品质多样化便利化发展（二者方向常互换）。</li>
          <li><b>就业“十五五”规划</b>：方针是劳动者自主就业、<b>市场调节</b>就业、<b>政府促进</b>就业和鼓励创业；围绕<b>人力资源供需不匹配</b>的主要矛盾；着力破解<b>结构性</b>就业矛盾；坚持<b>投资于物和投资于人</b>紧密结合。</li>
          <li><b>教育</b>：2025 年学前毛入园率 <b>92.9%</b>、义务教育巩固率 <b>96.1%</b>、高中阶段毛入学率 <b>92%</b>、高等教育毛入学率 <b>61.3%</b>（<b>并非都超 90%</b>）；<b>基础教育是基点、高等教育是龙头</b>。</li>
          <li><b>健康中国</b>（2035 建成）：<b>预防为主</b>；基本医疗卫生事业坚持<b>公益性</b>；完善医疗、医保、医药<b>协同</b>发展和治理机制（不是“独立发展”）。</li>
          <li><b>城市更新“十五五”规划</b>：坚持<b>保护第一、应保尽保、以用促保</b>；<b>调高</b>层高；优化<b>保障性</b>住房供给。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题14 · 民生政策</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年民生领域政策，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 社会救助分为基本生活救助、专项社会救助和急难社会救助</li>
              <li><b>B.</b> 长期护理保险从省级统筹起步</li>
              <li><b>C.</b> 我国高等教育毛入学率已超过 90%</li>
              <li><b>D.</b> 基本医疗卫生事业应逐步从公益性向市场化转型</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查社会救助分类、长护险统筹层级、教育毛入学率与医疗卫生定位：A 项准确概括《社会救助法》三类救助。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">B 错，长期护理保险从<b>市地级</b>统筹起步，并非省级；C 错，2025 年我国高等教育毛入学率为 <b>61.3%</b>，未超 90%；D 错，基本医疗卫生事业必须坚持<b>公益性</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 A 项正确。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>6. 经济与法治</BlockTitle>
        <PointList>
          <li><b>义乌发展经验</b>：因地制宜发展<b>县域经济</b>的成功实践；<b>各地不可照搬照抄</b>、不可同质化发展。</li>
          <li><b>全国统一大市场</b>：出台地方政府<b>招商引资鼓励和禁止事项清单</b>；公平竞争审查<b>刚性</b>约束（不是柔性）；深入整治<b>“内卷式”竞争</b>。</li>
          <li><b>服务业</b>：<b>生产性</b>服务业向专业化、价值链高端延伸；<b>生活性</b>服务业向高品质、多样化、便利化发展。</li>
          <li><b>农业普查</b>：<b>每 10 年一次</b>，<b>尾数逢 6</b> 的年份为普查年度，标准时点为该年度 <b>12 月 31 日 24 时</b>；采用<b>全面调查</b>方法（可对特定内容用抽样、遥感）。</li>
          <li><b>行政法规</b>：只能由<b>国务院</b>制定（地方政府只能制定地方政府规章）；效力仅次于宪法和法律，<b>高于</b>地方性法规、部门规章、地方政府规章；名称一般为“条例”“规定”“办法”，“条例”最典型。</li>
          <li><b>《殡葬管理条例》修订</b>：推行殡葬改革，<b>稳妥有序实行火葬、改革土葬</b>（顺序常被写反）。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题15 · 经济法治</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年经济与法治领域表述，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 义乌发展经验是因地制宜发展县域经济的成功实践，各地不可照搬照抄</li>
              <li><b>B.</b> 农业普查每 10 年进行一次，尾数逢 6 的年份为普查年度</li>
              <li><b>C.</b> 行政法规由国务院制定，也可由地方人民政府制定</li>
              <li><b>D.</b> 殡葬改革要稳妥有序实行火葬、改革土葬</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查县域经济、农业普查周期、行政法规制定主体及殡葬管理条例；A、B、D 均为准确原文表述。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：行政法规的制定主体<b>只能是国务院</b>；省、自治区、直辖市和设区的市人民政府制定的是<b>地方政府规章</b>，二者立法位阶不同。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>7. 文体与人物</BlockTitle>
        <PointList>
          <li><b>米兰冬奥会</b>（2 月）：中国代表团 <b>5 金 4 银 6 铜、共 15 枚</b>，创造我国<b>境外</b>参加冬奥会历史最好成绩（<b>不是冬奥会最好成绩</b>——2022 北京冬奥 9 金 4 银 2 铜更好）。</li>
          <li>米兰冬奥人物：<b>苏翊鸣</b>单板滑雪坡面障碍技巧夺金，是中国代表团本届<b>首金</b>；<b>谷爱凌</b>本届 3 枚、累计 <b>6 枚</b>，成为中国冬奥奖牌最多的运动员；<b>宁忠岩</b>破速度滑冰男子 1500 米奥运纪录。</li>
          <li><b>菲尔兹奖</b>（7.23）：被誉为“数学界诺贝尔奖”，<b>只授予当年未满 40 岁</b>的数学家，奖章正面刻<b>阿基米德</b>头像；<b>王虹</b>（调和分析、几何测度论）、<b>邓煜</b>（偏微分方程）获奖。</li>
          <li><b>世界杯</b>（6 月）：<b>美国、加拿大、墨西哥三国</b>联合举办，是历史上<b>首次由三个国家</b>共同承办，<b>首次采用 48 队</b>赛制，揭幕战<b>墨西哥 vs 南非</b>。</li>
          <li><b>足球起源</b>：世界足球起源地是<b>山东淄博临淄</b>（国际足联认定）；蹴鞠最早记载于《战国策·齐策》。</li>
          <li><b>“七一勋章”获得者</b>：<b>李连成</b>（村党支部书记、乡村振兴样板村）、<b>陈俊武</b>（石油石化，流化催化裂化）、<b>马善祥</b>（“金牌调解员”）、<b>吴亚琴</b>（社区工作、“社区工作 36 法”）、<b>赵亚夫</b>（农技、戴庄经验）、<b>王於昌</b>（老兵、击落 U-2）、<b>吾哈斯·苏来曼</b>（边疆医疗）、<b>钟掘</b>（机械工程）。</li>
        </PointList>
        <Callout variant="warn"><b>高频挖坑点：</b>① 米兰冬奥 15 枚是<b>境外</b>最好成绩，别写成“冬奥会最好成绩”；② 菲尔兹奖<b>有 40 岁年龄限制</b>，别选“不区分年龄”。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题16 · 文体人物</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年文体领域，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 中国代表团在米兰冬奥会夺得 5 金 4 银 6 铜共 15 枚奖牌，创造冬奥会历史最好成绩</li>
              <li><b>B.</b> 菲尔兹奖被誉为数学界诺贝尔奖，只授予获奖当年未满 40 岁的数学家</li>
              <li><b>C.</b> 2026 年世界杯是历史上首次由两个国家共同承办</li>
              <li><b>D.</b> 国际足联认定的世界足球起源地是河南开封</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查米兰冬奥、菲尔兹奖、2026 世界杯与足球起源地常识：B 项准确描述了菲尔兹奖的“未满 40 岁”年龄限制。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，漏掉关键限定词“<b>境外</b>”，应为境外参加冬奥会历史最好成绩；C 错，2026 世界杯由<b>美国、加拿大、墨西哥三国</b>联合承办，且首次 48 队；D 错，世界足球起源地是<b>山东淄博临淄</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 B 项正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
