import type { ReactElement } from 'react'
import { ExerciseCard } from '@/components/content'

/**
 * 第6课 公文写作（上）：6.0~6.6 全景与六大主力文种
 *
 * @returns 该段正文。
 */
export default function S6Core(): ReactElement {
  return (
    <>
      <div className="goal"><div>🎯 <b>本课目标：</b>背熟格式五要素与"凭—事—断"正文结构，逐个吃透高频文种（含近年新文种），每个文种都能"见题就会搭骨架"。</div></div>
      
        <h3>6.0 近五年联考真题文种全景（先看清考什么）</h3>
        <div className="callout red"><b>先看清"考什么"：</b>公文写作（应用文）是综应A的<b>100% 必考题型</b>，每场 1~2 题、约占全卷 1/3 分值。下表文种都在近六年联考真题里真考过——<b>文种是"轮换出题"的，冷门文种迟早轮到</b>，每个都要会。</div>
        <div className="tbl-scroll-x">
          <table>
            <thead>
              <tr className="thead-row"><th>考试时间</th><th>事业单位主体</th><th>应用文文种</th><th>一句话要点</th></tr>
            </thead>
            <tbody>
              <tr><td data-label="考试时间" data-card-lead><b>2026.3.28</b></td><td data-label="事业单位主体">职工服务中心</td><td data-label="应用文文种"><b>视频解说词</b>（高新样本"工匠成长计划"）</td><td data-label="一句话要点">无称谓、无落款，重画面感与感染力；45 分</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2025.10.25</td><td data-label="事业单位主体">中小企业服务中心</td><td data-label="应用文文种">发言稿<b>提纲</b> ＋ 宣传稿</td><td data-label="一句话要点">"提纲"只列骨架；宣传稿题目已定</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2025.3.29</td><td data-label="事业单位主体">未成年人保护中心</td><td data-label="应用文文种"><b>致家长的一封信</b></td><td data-label="一句话要点">属公开信，对象特定、目的在"引导依法履责"</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2024.11.2</td><td data-label="事业单位主体">街道综合服务中心</td><td data-label="应用文文种">专窗<b>简介</b> ＋ 学习<b>小结</b></td><td data-label="一句话要点">简介＝告知类；小结＝经验总结类</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2024.3.30</td><td data-label="事业单位主体">融媒体中心</td><td data-label="应用文文种"><b>讲述稿</b>（Y融媒助力基层治理）</td><td data-label="一句话要点">第一人称、有故事线、面向评委</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2023.8.26</td><td data-label="事业单位主体">疾病预防控制中心</td><td data-label="应用文文种"><b>健康提示</b> ＋ 宣传稿</td><td data-label="一句话要点">提示类＝短平快、条目化、无落款</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2023.5.7</td><td data-label="事业单位主体">图书馆</td><td data-label="应用文文种">发言稿 ＋ <b>前言</b></td><td data-label="一句话要点">前言＝引入语，一般无称谓落款</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2022.9.17</td><td data-label="事业单位主体">中小学卫生保健所</td><td data-label="应用文文种">发言稿 ＋ <b>推荐材料</b></td><td data-label="一句话要点">推荐材料＝基本情况＋先进事迹（分条）</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2022.5.21</td><td data-label="事业单位主体">停车管理中心</td><td data-label="应用文文种">调研报告 ＋ 简报</td><td data-label="一句话要点">报告重分析，简报重动态</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2021.10.23</td><td data-label="事业单位主体">公园管理中心</td><td data-label="应用文文种">发言稿 ＋ <b>注意事项</b> ＋ 报告</td><td data-label="一句话要点">注意事项＝提示类；另考"谈谈对某句话的认识"</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2021.5.22</td><td data-label="事业单位主体">调解中心</td><td data-label="应用文文种">宣传稿</td><td data-label="一句话要点">面向群众、通俗易懂</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2020.10.24</td><td data-label="事业单位主体">博物馆</td><td data-label="应用文文种">报告</td><td data-label="一句话要点">基本情况＋做法＋成效＋下一步</td></tr>
              <tr><td data-label="考试时间" data-card-lead>2020.7.25</td><td data-label="事业单位主体">文化馆</td><td data-label="应用文文种">请示 ＋ 公开信 ＋ <b>方案／计划</b></td><td data-label="一句话要点">请示一事一请；方案＝指导＋目标＋任务＋步骤＋保障</td></tr>
            </tbody>
          </table>
        </div>
        <div className="callout gold"><b>三条规律（背下来就能预判）：</b><br />
        ① <b>高频五霸</b>：发言稿／讲话稿（5 次）、报告（3 次）、宣传稿（3 次）、简介／前言／小结（3 次）、方案计划（2 次）；<br />
        ② <b>冷门轮换</b>：注意事项、健康提示、推荐材料、讲述稿、学习小结、视频解说词、函——都只出现过 1 次，但<b>都出现过</b>；<br />
        ③ <b>老结构新马甲</b>：无论文种多新，正文逃不出两套骨架——「<b>缘由 → 事项 → 号召／希望</b>」或「<b>情况 → 做法 → 成效 → 下一步</b>」。</div>
        <div className="callout blue"><b>本课结构：</b>6.0 全景图（先看考什么）→ 6.1~6.6 六大主力文种 → <b>6.7~6.15 补齐真题里出现过的冷门文种</b>（通知／函／法定公文／解说词／推荐材料／讲述稿／总结／注意事项／杂项）→ 6.16 高频文种模板库（考场速用）。</div>
        <ExerciseCard>
          <div className="ex-head">例题 · 综应A风格 · 判断文种与格式骨架</div>
          <div className="ex-body">
            <div className="ex-q"><span className="ex-label">题目</span><div className="ex-block">下列 4 个题干片段出自近年联考真题，请分别判断各是什么任务、该写成什么文种、格式骨架是什么。</div></div>
            <div className="ex-m"><span className="ex-label">材料（原创仿写）</span><div className="ex-block"><b>①</b>（2024 上半年·融媒体中心）"你将作为讲述人，代表Y县融媒体中心参加"善治新力量"大赛决赛……根据材料5，撰写这份讲述稿。"<br /><b>②</b>（2025 下半年·中小企业服务中心）"近日，中心要向《A市日报》送交宣传稿件。根据材料五，以《创新服务，共筑发展梦——A市中小企业服务中心为企服务的经验做法》为题目，撰写这篇宣传稿。"<br /><b>③</b>（2025 下半年·中小企业服务中心）"中心李主任将在会上发言。根据材料四，撰写发言稿提纲供其参考。"<br /><b>④</b>（2026 上半年·职工服务中心）"根据材料，为该短片撰写一篇解说词。"要求"以文章形式呈现，紧扣主题、内容全面、重点突出、结构完整、语言有感染力"，不超过700字。</div></div>
          </div>
        </ExerciseCard>
        <div className="derive">
          <div className="derive-t">逐步解析：识题型：先抓"动词＋文种名"，再看"要不要写格式"</div>
          <div className="dstep"><div className="dn">1</div><div className="db"><b>审题</b><p>题干里的文种信号有两类：① <b>"撰写／拟写／草拟／代拟＋文种名"</b>——直接告诉你文种；② <b>"列出……思路／要点／提纲"</b>——只写骨架，不写全文。这两类的篇幅和写法完全不同。</p></div></div>
          <div className="dstep"><div className="dn">2</div><div className="db"><b>析点：4 个片段各自落到哪个文种</b><p><span className="kb">①</span>"撰写这份讲述稿"→ <b>讲述稿</b>，第一人称、面向评委。<br /><span className="kb">②</span>"以《××》为题目，撰写这篇宣传稿"→ <b>宣传稿</b>，题目已给死，直接当标题用。<br /><span className="kb">③</span>"撰写发言稿<b>提纲</b>"→ <b>发言提纲</b>，只写分点标题与要点，不是整篇发言稿。<br /><span className="kb">④</span>"为该短片撰写解说词""以文章形式呈现"→ <b>视频解说词</b>，无称谓无落款，重画面感。</p></div></div>
          <div className="dstep"><div className="dn">3</div><div className="db"><b>加工：判完文种，接着定"格式四件套"要不要写</b><p><b>法定公文</b>（通知／通报／请示／报告／函／意见／纪要）→ 标题＋主送机关＋正文＋落款（发文机关＋日期），<b>四件套必写</b>；<br /><b>讲话类</b>（发言稿／讲话稿／讲述稿／宣讲稿）→ 标题＋称谓＋正文，<b>不写落款</b>；<br /><b>宣传／告知类</b>（宣传稿／前言／简介／提示／解说词）→ 一般只写标题，格式分很轻，<b>内容分才重</b>。</p></div></div>
          <div className="dstep"><div className="dn">4</div><div className="db"><b>书写</b><p>无论哪类，都先把骨架默写出来，再把材料要点填进去——<b>格式分先拿到手，再去抢内容分</b>。</p></div></div>
        </div>
        <div className="ans">
          <div className="ans-t">答案要点</div>
          <p><b>① 讲述稿。</b>骨架＝标题（可自拟，如《Y融媒：激活基层社会治理新动能》）＋称谓（尊敬的各位评委：）＋开头（问候＋身份介绍＋讲述事由）＋主体（做法与作用，分条，带事例）＋结尾（总结展望、致谢）。<b>不写落款</b>，约 700 字。</p>
          <p><b>② 宣传稿。</b>题目已定，直接作标题；正文＝开头（单位概况／工作缘起）＋主体（经验做法分条，每条"做法＋成效"）＋结尾（展望）。面向社会读者，语言通俗、可适度生动，不超过 600 字；<b>题目已定就不要另起标题</b>。</p>
          <p><b>③ 发言稿提纲。</b>只写"标题＋称谓＋一、二、三 的分点标题及要点"，每点 2~3 句话，把逻辑层次交待清楚即可，<b>不铺陈整篇发言稿</b>，不超过 400 字。这是 2025 年下半年的新问法，"提纲"就是只搭骨架。</p>
          <p><b>④ 视频解说词。</b>标题已定为《高新样本："工匠成长计划"破局育人》；<b>无称谓、无落款</b>；正文按"开篇背景 → 问题导入 → 核心做法 → 典型场景 → 服务保障 → 成效展望"六段推进，多用短句与镜头引导语，数据要出现，不超过 700 字。</p>
        </div>
      
        <h3>6.1 格式总纲与"答案思路"</h3>
        <div className="think">
          <div className="think-t">答案思路：公文＝"格式分 + 结构分 + 内容分"三层叠加</div>
          <p>公文题是"最容易通过练习拿满分"的一类，因为它的<b>格式和结构是固定的，内容全部来自材料</b>。你要做的就是把材料要点"填"进固定骨架里。</p>
          <div className="line">格式五要素（拿稳格式分）＋ 凭—事—断（拿稳结构分）＋ 材料要点全填进去（拿稳内容分）</div>
        </div>
        <div className="tpl">
          <span className="hl">标题</span>（居中）<br />
          <span className="hl">称谓</span>（顶格 + 冒号）<br />
          <span className="hl">正文</span>（开头缘由 → 主体事项 → 结尾）<br />
          <span className="hl">落款</span>（发文单位，右下）<br />
          <span className="hl">日期</span>（落款下方，右空4格；不写真名，用××代替）
        </div>
        <div className="chips">
          <span className="chip gold">讲话稿/演讲稿 → 不写落款</span>
          <span className="chip gold">短评/编者按 → 不写落款</span>
          <span className="chip gold">回帖 → 不需要格式</span>
          <span className="chip gold">纪要 → 日期写会议当天</span>
          <span className="chip gold">前言/简介 → 一般无称谓落款</span>
        </div>
        <table>
          <tr className="thead-row"><th>正文结构</th><th>写什么</th><th>常用句式</th></tr>
          <tr><td data-label="正文结构"><b>凭（开头）</b></td><td data-label="写什么">发文背景 / 缘由 / 目的 / 依据</td><td data-label="常用句式">"为进一步××××，切实××××……""根据××××要求……"</td></tr>
          <tr><td data-label="正文结构"><b>事（主体）</b></td><td data-label="写什么">主要内容：做法 / 要求 / 倡议 / 进展（分条列项）</td><td data-label="常用句式">"一、××××　二、××××　三、××××"</td></tr>
          <tr><td data-label="正文结构"><b>断（结尾）</b></td><td data-label="写什么">总结、呼吁、号召、请示语</td><td data-label="常用句式">"以上请示妥否，请批示""让我们携手共进……"</td></tr>
        </table>
        <div className="callout red"><b>铁律：</b>骨架是死的，血肉必须来自材料——先把材料要点找全填进框架，<b>切忌脱离材料自编</b>。</div>
      
        
        <ExerciseCard>
          <div className="ex-head">例题 · 综应A风格 · 图书馆读书日活动通知</div>
          <div className="ex-body">
            <div className="ex-q"><span className="ex-label">题目</span><div className="ex-block">你是K市图书馆办公室的工作人员。为配合4月23日"世界读书日"，市图书馆拟举办系列阅读活动，<b>请以K市图书馆名义，向各分馆、各科室拟写一份通知</b>。<br />要求：格式规范，内容具体，不超过400字。</div></div>
            <div className="ex-m"><span className="ex-label">材料（原创仿写）</span><div className="ex-block">K市图书馆现有中心馆1个、分馆7个。今年"世界读书日"期间拟开展"你选书我买单"读者荐购、经典诵读比赛、"图书漂流"换书集市、名家讲座，以及面向少儿和老年人的专场故事会。活动时间为4月20日至4月26日。中心馆负责统筹协调和宣传物料制作；各分馆负责本馆场地布置和读者组织；各科室按职责承担相应任务。活动方案需提前3天报送，活动结束后3个工作日内报送总结和图片资料。</div></div>
          </div>
        </ExerciseCard>
        <div className="derive">
          <div className="derive-t">逐步解析：公文三层得分：格式分 ＋ 结构分 ＋ 内容分</div>
          <div className="dstep"><div className="dn">1</div><div className="db"><b>格式：五要素一个都不能少</b><p>标题（居中）→ 称谓（顶格＋冒号）→ 正文（缘由→事项→要求）→ 落款（发文单位，右下）→ 日期（落款下方，不写真名，用××代替）。<b>通知必须写落款和日期。</b></p></div></div>
          <div className="dstep"><div className="dn">2</div><div className="db"><b>结构：凭—事—断</b><p><span className="kb">凭</span>为迎接"世界读书日"、推动全民阅读、丰富市民精神文化生活 → 开头缘由；<br /><span className="kb">事</span>活动内容、任务分工、有关要求 → 分条列项；<br /><span className="kb">断</span>"确保活动安全有序、取得实效" → 收束。</p></div></div>
          <div className="dstep"><div className="dn">3</div><div className="db"><b>内容：全部来自材料</b><p>活动名称、时间（4月20日—26日）、分工（中心馆统筹／分馆场地与读者组织／科室按职责）、时限（提前3天报方案、结束3个工作日内报总结和图片）——<b>逐项填进骨架，不脱离材料自编</b>。</p></div></div>
          <div className="dstep"><div className="dn">4</div><div className="db"><b>书写</b><p>标题用"关于××的通知"；正文分三条；400字内完成。</p></div></div>
        </div>
        <div className="ans">
          <div className="ans-t">参考答案（不超过400字）</div>
          <p><b>关于举办2026年"世界读书日"系列阅读活动的通知</b></p>
          <p>各分馆、各科室：</p>
          <p>为迎接4月23日"世界读书日"，进一步推动全民阅读、丰富市民精神文化生活，经研究，我馆定于4月20日至26日举办系列阅读活动。现将有关事项通知如下：</p>
          <p>一、<b>活动内容。</b>开展"你选书我买单"读者荐购、经典诵读比赛、"图书漂流"换书集市、名家讲座，以及面向少儿和老年人的专场故事会。</p>
          <p>二、<b>任务分工。</b>中心馆负责统筹协调和宣传物料制作；各分馆负责本馆场地布置和读者组织；各科室结合职责承担相应任务。</p>
          <p>三、<b>有关要求。</b>请各单位于活动开始前3天报送活动方案，活动结束后3个工作日内报送活动总结和图片资料，确保活动安全有序、取得实效。</p>
          <p>K市图书馆<br />××年××月××日</p>
        </div>
        <h3>6.2 报告：向上汇报一件事的"处理全过程"</h3>
        <div className="think">
          <div className="think-t">答案思路：把材料里的"时间线"整理成"处理线"</div>
          <p>报告类材料往往是"<b>某天接到投诉 → 某天联系当事人 → 某天实地调研 → 某天整改 → 某天反馈</b>"的流水账。你要按"<b>了解情况 → 实地调研 → 整改反馈</b>"三段，把流水账合并成有层次的报告。</p>
        </div>
        <ExerciseCard>
          <div className="ex-head">真题 · 事业单位联考 · B市公园管理中心</div>
          <div className="ex-body">
            <div className="ex-q"><span className="ex-label">题目</span><div className="ex-block">假如你是B市公园管理中心服务管理科的工作人员小刘。现场会结束后，中心拟就杨先生投诉问题的处理与整改情况向市园林绿化局作书面汇报。请你根据材料1，<b>拟写这份书面报告。</b><br />要求：定位准确，考虑周全，层次分明，语言得当，不超过650字。（45分）</div></div>
            <div className="ex-m"><span className="ex-label">材料概要（材料1·时间线）</span><div className="ex-block">
              10月18日上午接到转来的杨先生投诉信（投诉：禁止私人自行车入园却出租双人自行车、儿童驾驶迷你电瓶车横冲直撞、停车场混乱、车闸故障、租车点未联网押金退还不便、巡逻车速度快不礼让）。<br />
              10月18日15:30 电话联系杨先生了解详情。<br />
              10月19日8:30 到北门实地查看（停车混乱、无人管理、儿童驾驶违规）。<br />
              9:00 访管理处范主任（说明禁止私车入园的依据是《B市公园管理条例》《游园须知》；双人车限量 50 辆、限速 10 公里、限定区域路线、有赔偿机制；停车场地紧张短期内难扩建，将增配专人维护秩序；会加强电瓶车与巡逻车管理）。<br />
              10:00 访经营单位周先生（决定增加检修次数；联网设备本周内实现通借通还）。<br />
              10:30 电话向杨先生回应解释，杨先生表示理解。<br />
              15:00 中心领导带队召开南山公园现场会，通报情况、要求立行立改。
            </div></div>
          </div>
        </ExerciseCard>
        <div className="derive">
          <div className="derive-t">逐步解析：时间线 → 处理线</div>
          <div className="dstep"><div className="dn">1</div><div className="db"><b>审题</b><p><span className="kb">文种</span>书面报告（向市园林绿化局）<span className="kb">内容</span>处理与整改情况 <span className="kb">字数</span>650字</p></div></div>
          <div className="dstep"><div className="dn">2</div><div className="db"><b>析点：按时间线把材料分成三块</b>
            <table>
              <tr className="thead-row"><th>时间段</th><th>做了什么</th><th>归入</th></tr>
              <tr><td data-label="时间段">18日 上午~15:30</td><td data-label="做了什么">接投诉信、电话联系杨先生，弄清 6 个具体问题</td><td data-label="归入">一、联系了解情况</td></tr>
              <tr><td data-label="时间段">19日 8:30~10:00</td><td data-label="做了什么">实地查看；访范主任（依据、限速限量、赔偿机制、停车整改）；访周先生（增检修、通借通还）</td><td data-label="归入">二、实地调研</td></tr>
              <tr><td data-label="时间段">19日 10:30~15:00</td><td data-label="做了什么">向杨先生反馈；召开现场会，要求立行立改</td><td data-label="归入">三、整改反馈 / 结尾</td></tr>
            </table></div></div>
          <div className="dstep"><div className="dn">3</div><div className="db"><b>加工：六大问题 → 三条整改</b>
            <p>杨先生反映的问题归纳成 6 点（禁私车却出租、儿童驾驶危险、停车混乱、车闸故障、押金退还不便、车速快不礼让）；整改措施归成 3 条：<b>规范停车秩序</b>（增配专人，远期扩建）、<b>加大巡查力度</b>（禁违规驾驶，巡逻车接驳车限速 10 公里）、<b>加强租车管理</b>（增检修、联网通借通还）。</p></div></div>
          <div className="dstep"><div className="dn">4</div><div className="db"><b>书写</b><p>标题+称谓+缘由+三段主体+结尾+落款，格式齐全。</p></div></div>
        </div>
        <div className="ans">
          <div className="ans-t">参考答案（不超过650字）</div>
          <p><b>关于杨先生投诉问题处理与整改情况的报告</b></p>
          <p>市园林绿化局：</p>
          <p>10月18日上午，我中心接到转来的市民杨先生关于南山公园管理问题的投诉信后，单位立即安排专人处理，并开展系统化整改。现将具体处理与整改情况报告如下：</p>
          <p>一、<b>联系杨先生了解情况。</b>据杨先生反映，公园存在禁止私人自行车进入却出租双人自行车、儿童驾驶迷你电瓶车横冲直撞存在危险、停车场管理混乱、租用自行车存在故障、车辆未联网押金退还不方便、巡逻车和接驳电瓶车速度快不礼让游人等问题。</p>
          <p>二、<b>展开实地调研。</b>安排服务管理科业务骨干前往公园，经调研，问题属实。同时了解到南山公园禁止私人自行车进入的原因：为保障游客安全，依据《B市公园管理条例》《南山公园游园须知》执行；园内双人自行车实行限量限速管理，安装了限速装置，限定了行驶区域与路线，明确了赔偿责任。</p>
          <p>三、<b>系统整改并向杨先生反馈。</b>1.规范停车秩序，增配专人协助保安，远期实施扩建；2.加大巡查力度，禁止违规驾驶，加强巡逻车和接驳车司机管理，时速控制在 10 公里以内；3.加强租车管理，增加检修次数，确保车况良好，安装并调试联网设备，本周实现园内租车点通借通还。随后将调研情况和整改思路向杨先生进行了电话说明，杨先生表示理解。</p>
          <p>19日下午，我中心召开南山公园全体工作人员现场会，通报本起投诉调查处理情况，并要求梳理管理中存在的问题，立行立改，为广大游客提供安全、舒适的游园环境。</p>
          <p>B市公园管理中心<br />××年××月××日</p>
        </div>
      
        
        <h3>6.3 宣传稿：面向群众的"告知式"公文</h3>
        <div className="think">
          <div className="think-t">答案思路：题干给的"三个方面"就是天然的三个小标题</div>
          <p>本题题干已经明确要求"从防疫工作的重要性、目标任务、告知事项三个方面"写——<b>这就是你的三段骨架，不用自己另编</b>。这种"题干给出结构"的题，写起来最稳。</p>
        </div>
        <ExerciseCard>
          <div className="ex-head">真题 · 事业单位联考 · A乡动物防疫站</div>
          <div className="ex-body">
            <div className="ex-q"><span className="ex-label">题目</span><div className="ex-block">假设你是A乡动物防疫站的工作人员王华。以A乡动物防疫站的名义，从"<b>防疫工作的重要性</b>""<b>目标任务</b>""<b>告知事项</b>"三个方面为各村宣传栏撰写一份宣传稿，进一步提高村民对动物防疫工作的认识。<br />要求：内容具体、针对性强、用语恰当、通俗易懂，字数500字以内。（40分）</div></div>
            <div className="ex-m"><span className="ex-label">材料概要</span><div className="ex-block">
              A乡是山区乡，农户收入主要靠生猪、黄牛和鸡鸭养殖，<b>2016 年畜牧业总收入占农业总收入的 63.9%</b>；春季是动物疫病多发季节。<br />
              <b>目标任务：</b>第一阶段 3月2日—20日完成口蹄疫猪瘟和散户禽流感免疫；第二阶段 3月21日—4月10日完成高致病性猪蓝耳病和养殖大户禽流感免疫；第三阶段 4月中旬—5月上旬完成蓝耳病强化免疫。<br />
              <b>告知事项：</b>防疫人员持证上岗、规范操作、做好免疫档案；集中免疫期间上门免费服务；使用无害化处理池、按规定处置动物尸体，私自处理依法依规处理；逃避检疫、经营加工病死动物严厉打击；参加培训、提高操作能力。
            </div></div>
          </div>
        </ExerciseCard>
        <div className="derive">
          <div className="derive-t">逐步解析：题干给骨架，材料填内容</div>
          <div className="dstep"><div className="dn">1</div><div className="db"><b>审题</b><p><span className="kb">文种</span>宣传稿（贴各村宣传栏）<span className="kb">对象</span>广大村民（要通俗易懂）<span className="kb">结构</span>题干给定三方面 <span className="kb">字数</span>500字</p></div></div>
          <div className="dstep"><div className="dn">2</div><div className="db"><b>析点：按题干三方面回材料找料</b>
            <table>
              <tr className="thead-row"><th>题干要求</th><th>材料对应内容</th></tr>
              <tr><td data-label="题干要求">防疫工作的重要性</td><td data-label="材料对应内容">农户主要靠养殖为生，畜牧业占总收入 63.9%；春季是疫病多发季，集中防疫十分重要</td></tr>
              <tr><td data-label="题干要求">目标任务</td><td data-label="材料对应内容">三阶段免疫任务的时间与对象</td></tr>
              <tr><td data-label="题干要求">告知事项</td><td data-label="材料对应内容">配合防疫员、持证上岗免费服务、无害化处理池与尸体处置、打击逃避检疫、参加培训</td></tr>
            </table></div></div>
          <div className="dstep"><div className="dn">3</div><div className="db"><b>加工</b><p>标题拟成文章式（如"提高认识 扎实推进动物防疫工作"）；开头一句交代缘由与目的；主体就是题干给的三个方面；结尾呼吁村民配合。</p></div></div>
          <div className="dstep"><div className="dn">4</div><div className="db"><b>书写</b><p>语言通俗、面向村民，避免生硬术语；分条列项；落款写"A乡动物防疫站"。</p></div></div>
        </div>
        <div className="ans">
          <div className="ans-t">参考答案（500字以内·结构示范）</div>
          <p><b>提高认识 扎实推进动物防疫工作</b></p>
          <p>广大村民朋友：</p>
          <p>为贯彻相关法规，切实做好A乡动物防疫工作，夯实动物免疫基础，确保畜牧业健康发展，维护公共卫生安全，提高大家对动物防疫工作的认识，特作如下宣传：</p>
          <p>一、<b>防疫工作的重要性。</b>我乡农户主要靠生猪、黄牛和鸡鸭养殖为生，2016 年畜牧业总收入占农业总收入的 63.9%。春季是动物疫病多发季节，开展集中防疫十分重要。</p>
          <p>二、<b>目标任务。</b>3月2日至20日全面完成口蹄疫、猪瘟和散户禽流感的免疫任务；3月21日至4月10日全面完成高致病性猪蓝耳病和养殖大户禽流感的免疫任务；4月中旬至5月上旬完成高致病性猪蓝耳病的强化免疫。</p>
          <p>三、<b>告知事项。</b>1.全程配合防疫员做好防疫工作；2.防疫人员持证上岗，免费服务；3.积极使用无害化处理池，按规定处置动物尸体，对私自处理动物尸体的依法依规处理；4.对逃避检疫、瞒报谎报重大动物疫情的依法追责；5.参加培训，学习防疫知识，提高操作能力，强化规范操作。</p>
          <p>望广大村民朋友相互转告，积极配合。</p>
          <p>A乡动物防疫站<br />××年××月××日</p>
        </div>
      
        
        <h3>6.4 公开回应 / 情况说明：舆情题的标准写法</h3>
        <div className="think">
          <div className="think-t">答案思路：不回避、不狡辩——"说明情况 + 表明处理 + 承诺改进"</div>
          <p>舆情回应类公文的材料，通常是"<b>事件的来龙去脉 + 各方说了什么</b>"。你要做的是：先把事实讲清楚（不夸大、不隐瞒），再讲已经怎么处理（该道歉道歉、该处理处理），最后承诺改进。<b>关键是"找准我方到底错在哪"</b>——本题导医确实存在态度问题，但并未还手，这两点都要写清。</p>
        </div>
        <ExerciseCard>
          <div className="ex-head">真题 · 事业单位联考 · B市人民医院</div>
          <div className="ex-body">
            <div className="ex-q"><span className="ex-label">题目</span><div className="ex-block">假如你是B市人民医院医务科新入职的工作人员小吴。现场有人拍照并以"B市人民医院歧视外地患者"为题在朋友圈发布，引发部分网友对新挂号制度的质疑。院领导要求医务科尽快在本院微信公众号平台<b>作出公开回应，消除不良影响。请你撰写公开回应的内容。</b><br />作答要求：定位准确，目的明确、语言得体、条理清晰，字数在400字以内。（35分）</div></div>
            <div className="ex-m"><span className="ex-label">材料概要（材料2）</span><div className="ex-block">
              医院开通微信预约挂号一个多月，成效明显（挂号量增加、窗口排队减少、管理成本降低），也增设自助挂号机、招募志愿者帮助老年人。<br />
              但咨询服务台压力大：病患家属因不懂办卡流程，与导医小张反复问答，双方情绪失控。小张说出"<b>外地人就是没素质</b>"等不当言论；家属辱骂并<b>动手打人</b>，小张<b>并未还手</b>，捂脸大哭，现场秩序混乱。
            </div></div>
          </div>
        </ExerciseCard>
        <div className="derive">
          <div className="derive-t">逐步解析：先厘清事实，再决定"说什么、不说什么"</div>
          <div className="dstep"><div className="dn">1</div><div className="db"><b>审题</b><p><span className="kb">身份</span>医院医务科工作人员（代表医院）<span className="kb">载体</span>微信公众号公开回应 <span className="kb">目的</span>消除不良影响 <span className="kb">字数</span>400字</p></div></div>
          <div className="dstep"><div className="dn">2</div><div className="db"><b>析点：把材料理成"五条事实"</b>
            <table>
              <tr className="thead-row"><th>事实</th><th>在回应中的用途</th></tr>
              <tr><td data-label="事实">新挂号制度提高了效率、减少了排队</td><td data-label="在回应中的用途">说明改革初衷是好的（背景）</td></tr>
              <tr><td data-label="事实">挂号方式改变导致咨询台服务紧张</td><td data-label="在回应中的用途">客观原因</td></tr>
              <tr><td data-label="事实">家属咨询过程中与导医发生言语冲突</td><td data-label="在回应中的用途">说明事件性质</td></tr>
              <tr><td data-label="事实">导医确有失耐心、态度不好、言辞不当</td><td data-label="在回应中的用途">承认错误、道歉</td></tr>
              <tr><td data-label="事实">家属辱骂并动手，导医并未还手打人</td><td data-label="在回应中的用途">澄清"歧视外地人"的不实定性</td></tr>
            </table></div></div>
          <div className="dstep"><div className="dn">3</div><div className="db"><b>加工：三段式</b>
            <p>① 情况说明（发生了什么、错在哪）；② 处理措施（道歉、安排就诊、批评教育停职检查）；③ 改进承诺（加强培训、招募志愿者、简化流程、扩大告知范围）。</p></div></div>
          <div className="dstep"><div className="dn">4</div><div className="db"><b>书写</b><p>标题"关于××的情况说明"；称谓"各位患者及家属、网友"；语言诚恳、得体；落款"B市人民医院"。</p></div></div>
        </div>
        <div className="ans">
          <div className="ans-t">参考答案（400字以内）</div>
          <p><b>关于我院门诊大厅医患纠纷的情况说明</b></p>
          <p>各位患者及家属、网友：</p>
          <p>近期，我院门诊大厅发生一起服务纠纷，此事是患者家属咨询过程中与导医发生言语冲突所致。经核实，我院导医确实存在有失耐心、态度不好、表达不当的问题，但面对患者家属谩骂和肢体侵犯，并未还手打人。虽然新挂号制度的实施提高了患者及家属的挂号效率，但此事也反映出我院在管理上还存在各种不足。</p>
          <p>对此，我院已向患者及其家属诚挚道歉并安排就诊，对相关人员进行批评教育并停职检查。同时，我院也将以公平周到为目标，加强培训，提升工作人员职业素养和业务水平，招募志愿者，简化工作流程，扩大告知范围，为患者及家属提供更好的咨询指引服务，希望我们共同打造文明和谐的诊疗环境。</p>
          <p>B市人民医院<br />××年××月××日</p>
        </div>
      
        
        <h3>6.5 活动策划 / 组织协调与活动方案</h3>
        <div className="callout red"><b>2026大纲提示：</b>新版大纲在"典型工作任务"中<b>删除了"会务安排"表述</b>，但"计划与控制能力"没有取消——组织协调、活动方案、工作安排仍会<b>融入公文写作（方案类）或对策类题目</b>考查。本课把原"会务安排"更新为"<b>组织协调与活动方案</b>"，考法不变、名称更新。</div>
        <div className="think">
          <div className="think-t">答案思路：活动类题目 = "给谁办（对象）＋ 办什么（形式内容）＋ 怎么办（做法）"</div>
          <p>题干若限定"包括活动名称、活动对象、主要形式和内容"，就老老实实按这三样逐项写；每个活动一个模块，做法要具体到"能落地"。</p>
        </div>
        <ExerciseCard>
          <div className="ex-head">真题 · 事业单位联考 · C市Y区文化馆</div>
          <div className="ex-body">
            <div className="ex-q"><span className="ex-label">题目</span><div className="ex-block">假如你是A省C市Y区文化馆综合办公室的工作人员王晨。为解决代表2提出的"宣传工作没做到位、宣传范围与对象需进一步扩大"这一问题，<b>请你策划设计两个主题活动（包括活动名称、活动对象、主要形式和内容）。</b><br />要求：活动紧扣主题，目标明确、形式新颖、合理可行；字数在300字以内。（35分）</div></div>
            <div className="ex-m"><span className="ex-label">材料概要（材料1）</span><div className="ex-block">
              非遗传承面临"青黄不接"：老版被毁、样式失传、作坊粗制滥造、弟子不多。陈先生主动与院校合作、把文化馆作为实践基地义务授课、带作品出国展出。<br />
              <b>代表1：</b>对传承技能和传承人的培训较少；应从精神物质上支持，出台荣誉评定办法、划拨专项资金；保护传承人的生存环境与生活方式。<br />
              <b>代表2：</b>很多人对非遗概念模糊、保护意识弱，说明<b>宣传没做到位、宣传范围和对象要扩大</b>；应做好数字化保护，把成果通过网络、光盘免费传播；对每个项目设置岗位、形成职业化。
            </div></div>
          </div>
        </ExerciseCard>
        <div className="derive">
          <div className="derive-t">逐步解析：先定"扩大宣传"这个目标，再设计两个活动</div>
          <div className="dstep"><div className="dn">1</div><div className="db"><b>审题</b><p><span className="kb">任务</span>策划<b>两个</b>主题活动 <span className="kb">必须项</span>活动名称 + 活动对象 + 主要形式和内容 <span className="kb">方向</span>扩大宣传范围与对象 <span className="kb">字数</span>300字</p></div></div>
          <div className="dstep"><div className="dn">2</div><div className="db"><b>析点：从材料里找"可借用的做法"</b>
            <p>陈先生"与院校合作、把文化馆作实践基地、义务为学生授课"→ <b>可设计"非遗进校园"</b>；<br />代表2"数字化保护、通过网络免费传播"→ <b>可设计"数字技术带你走进非遗"</b>。</p>
            <p className="muted">注意：设计活动不是凭空想，<b>材料里其实已经给了两个方向</b>（走进学校、数字化传播），这就是"紧扣材料"。</p></div></div>
          <div className="dstep"><div className="dn">3</div><div className="db"><b>加工：每个活动补全三要素</b>
            <table>
              <tr className="thead-row"><th>活动</th><th>对象</th><th>主要形式和内容</th></tr>
              <tr><td data-label="活动">非遗进校园</td><td data-label="对象">各大专院校师生</td><td data-label="主要形式和内容">1.通过云课堂讲解非遗传承的意义、问题与成果；2.线上线下结合讲解教授非遗技艺，带学生实操；3.介绍传承人选拔标准及职业发展</td></tr>
              <tr><td data-label="活动">数字技术带你走进非遗</td><td data-label="对象">社会大众</td><td data-label="主要形式和内容">1.用科技手段将非遗数字化，制成图片、视频免费传播；2.把优秀传承人的事迹、生存环境、生活方式拍成视频，在各大网站循环展播</td></tr>
            </table></div></div>
          <div className="dstep"><div className="dn">4</div><div className="db"><b>书写</b><p>两个活动分两块写，每块三行：活动名称 / 活动对象 / 主要形式和内容（分点）。300 字内写得清楚利落。</p></div></div>
        </div>
        <div className="ans">
          <div className="ans-t">参考答案（300字以内）</div>
          <p><b>活动一：</b>活动名称：非遗进校园。活动对象：各大专院校师生。主要形式和内容：1.通过云课堂向广大师生讲解非遗传承的意义及传承的问题和成果；2.通过线上、线下相结合的形式讲解教授非遗技艺，带领学生实际操作；3.介绍传承人的选拔标准及职业发展。</p>
          <p><b>活动二：</b>活动名称：数字技术带你走进非遗。活动对象：社会大众。主要形式和内容：1.利用科技手段将非物质文化遗产数字化，制成图片、视频等，并免费传播；2.将优秀传承人的事迹、生存环境、生活方式等拍成视频，在各大网站循环展播。</p>
        </div>
      
        
        <h3>6.6 招募启事：要素齐全，就是满分</h3>
        <div className="think">
          <div className="think-t">答案思路：启事＝"为什么招 + 招什么人 + 干什么 + 怎么报名"</div>
          <p>招募启事是"要素型"文种，<b>把该有的要素列全，就是高分</b>。材料里通常藏有岗位职责（维护秩序、劝导、协助）与背景（为什么需要），直接取用。</p>
        </div>
        <ExerciseCard>
          <div className="ex-head">真题 · 事业单位联考 · 和平小学</div>
          <div className="ex-body">
            <div className="ex-q"><span className="ex-label">题目</span><div className="ex-block">假如你是和平小学办公室工作人员。为缓解学校高峰期交通拥堵的问题，保障学生安全，学校决定面向家长招募一批志愿者组建"护学队"，<b>请拟写一份招募启事。</b>（50分，450字）</div></div>
            <div className="ex-m"><span className="ex-label">材料概要</span><div className="ex-block">
              和平小学是重点小学，40 多个教学班、2000 多名学生；位于建设西路主干道交叉口，上下学（上午 7:20—7:50、下午 4:20—5:10）时段校门口严重拥堵，存在安全隐患。曾发生摊贩与家长争执、保安处置不当的混乱场面。<br />
              座谈会上各方建议：整治流动摊贩、家长当志愿者协助维持秩序、机动车非机动车有序停放、接送孩子<b>即停即走</b>、及时疏导分散、拼车上学、增派交警等。
            </div></div>
          </div>
        </ExerciseCard>
        <div className="derive">
          <div className="derive-t">逐步解析：六大要素逐项落地</div>
          <div className="dstep"><div className="dn">1</div><div className="db"><b>审题</b><p><span className="kb">文种</span>招募启事 <span className="kb">主体</span>和平小学校长办公室 <span className="kb">对象</span>本校学生家长 <span className="kb">字数</span>450字</p></div></div>
          <div className="dstep"><div className="dn">2</div><div className="db"><b>析点：启事该有的要素</b>
            <table>
              <tr className="thead-row"><th>要素</th><th>本启事怎么写</th></tr>
              <tr><td data-label="要素">缘由目的</td><td data-label="本启事怎么写">为缓解校门口高峰期交通拥堵、保障学生上下学安全，组建"护学队"</td></tr>
              <tr><td data-label="要素">招募范围与人数</td><td data-label="本启事怎么写">本校在籍学生家长 50 名</td></tr>
              <tr><td data-label="要素">报名条件</td><td data-label="本启事怎么写">自愿、有责任心、遵纪守法、了解基本交通法规者优先、年龄 30—50 周岁、身体健康无不良嗜好</td></tr>
              <tr><td data-label="要素">主要职责</td><td data-label="本启事怎么写">上下学时段轮流执勤；规范车辆进出、维护停靠秩序；宣传劝导家长与摊贩遵守交通法规；遇到争执及时劝阻</td></tr>
              <tr><td data-label="要素">报名方式</td><td data-label="本启事怎么写">报名时间、到校办填表、校办确定名单并公示、联系电话</td></tr>
              <tr><td data-label="要素">落款</td><td data-label="本启事怎么写">和平小学校长办公室 + 日期</td></tr>
            </table></div></div>
          <div className="dstep"><div className="dn">3</div><div className="db"><b>加工</b><p>把"职责"从材料座谈会建议里取（维护秩序、劝导家长摊贩、即停即走、遇争执劝阻）；时间用材料给的拥堵时段。</p></div></div>
          <div className="dstep"><div className="dn">4</div><div className="db"><b>书写</b><p>标题"和平小学文明交通志愿者招募启事"；开头缘由；四个编号要素；落款。</p></div></div>
        </div>
        <div className="ans">
          <div className="ans-t">参考答案（450字以内·结构示范）</div>
          <p><b>和平小学文明交通志愿者招募启事</b></p>
          <p>为缓解学校门口高峰期交通拥堵的问题，保证学生上下学时段安全，本校拟组建一支"护学队"协助学校和交警维护秩序，现面向广大家长招募志愿者，具体如下：</p>
          <p>一、<b>招募范围和人数：</b>本校在籍学生家长 50 名。</p>
          <p>二、<b>报名条件：</b>1.自愿从事文明交通服务，有责任心；2.遵纪守法，了解基本交通法规者优先；3.年龄 30—50 周岁，性别不限；4.身体健康，无不良嗜好。</p>
          <p>三、<b>主要职责：</b>1.周一至周五 7:00—8:00、16:00—17:30 在学校门口轮流执勤；2.规范车辆进出和维护停靠秩序；3.宣传劝导广大家长、流动小贩遵守交通法规；4.遇到争执，及时劝阻。</p>
          <p>四、<b>招募方式：</b>1.报名时间：即日起接受报名，报名截止时间××月××日；2.请有意者本人到校办报名，填写报名表；3.由校办确定"护学队"家长名单并公示；4.联系电话：××××××。</p>
          <p>和平小学校长办公室<br />××××年××月××日</p>
        </div>
      
    </>
  )
}
