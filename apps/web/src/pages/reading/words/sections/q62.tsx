import type { ReactElement } from 'react'
import Q62Part2 from './q62Part2'
import { Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion } from '@/components/content'

/**
 * 高频 62 题专练（每组一题 · 覆盖 200 组索引）
 *
 * @returns 该节正文。
 */
export default function S54(): ReactElement {
  return (
    <>
      <Callout variant="key">
              这 62 道题从 200 组里挑出<b>最高频、最容易被同一道题同时考到</b>的组，每题只考一个判据（侧重 / 对象 / 褒贬 / 搭配 / 语法），做完能立刻知道自己的错在哪一维。<br />        <b>做题顺序建议：</b>先做辨析精讲区的 64 题，再来刷这一组；错题只记一句“我把 A 当成了 B”，不要抄整题。
            </Callout>
            <Example>
              <ExampleHeader>真题改编 · 潜移默化 / 耳濡目染</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>1.</b> 孩子对书法的兴趣，不是靠报班逼出来的。爷爷每天清晨磨墨写字，他在旁边看，看久了，____，握笔的姿势自然就对了。</ExampleQuestion>
                <ExampleOptions><span>A. 耳濡目染</span><span>B. 耳闻目睹</span><span>C. 言传身教</span><span>D. 春风化雨</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">A</span></b><br />解析：“<b>在旁边看，看久了</b>”是长期用眼看，结果是“握笔姿势自然就对了”——<b>技能上身</b>，正是“耳濡目染”。“耳闻目睹”只说明知道，不含“学到手”；“言传身教”主语须是施教者本人，此处空格是在说孩子受影响的过程；“春风化雨”形容教化滋润的效果，多作定语（春风化雨般的教育）。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 此消彼长 / 此起彼伏</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>2.</b> 县城里的实体书店少了，咖啡馆却多了起来；老电影院关门的同时，小剧场开到了第三家。这种____的变化，正在重塑年轻人的周末。</ExampleQuestion>
                <ExampleOptions><span>A. 此起彼伏</span><span>B. 此消彼长</span><span>C. 层出不穷</span><span>D. 日新月异</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">B</span></b><br />解析：句中给了三组“一减一增”（书店少→咖啡馆多、影院关→剧场开），是典型的<b>一方下去一方上来</b>，选“此消彼长”。“此起彼伏”强调<b>交替、轮流</b>出现，多用于声音、浪潮；“层出不穷”只说不断出现新的，不含“一减一增”；“日新月异”强调变化快而多，没有“谁取代谁”的意思。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 南辕北辙 / 背道而驰</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>3.</b> 为了让学生少做题，有的学校把教辅全部清出校园，却把练习改成了“每日线上打卡”，负担一分没少。这种做法与减负的初衷____。</ExampleQuestion>
                <ExampleOptions><span>A. 南辕北辙</span><span>B. 分道扬镳</span><span>C. 背道而驰</span><span>D. 适得其反</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">C</span></b><br />解析：空处要表达“<b>做法与初衷方向相反</b>”，且句中已给出“与……初衷”这个搭配，选“背道而驰”。“南辕北辙”虽也指行动与目的相反，但它更强调“<b>越努力离目标越远</b>”的荒谬感，多单独作谓语，不与“与……初衷”直接搭配；“分道扬镳”指各走各路；“适得其反”指结果与预期相反，侧重<b>结果</b>而非“做法”。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 未雨绸缪 / 防患未然</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>4.</b> 汛期还没到，水利部门已经把全市的泵站逐一试机、把低洼片区的排水管网清了一遍。这种____的做法，在今年的暴雨里救了急。</ExampleQuestion>
                <ExampleOptions><span>A. 临渴掘井</span><span>B. 亡羊补牢</span><span>C. 江心补漏</span><span>D. 未雨绸缪</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">D</span></b><br />解析：“<b>汛期还没到就先把事办了</b>”正是“未雨绸缪”（还没下雨先修门窗）。“临渴掘井”是渴了才挖井、“江心补漏”是船到江心才补漏，都是<b>临时抱佛脚</b>，与句意相反；“亡羊补牢”是<b>已经丢了羊之后</b>的补救，与“救了急”的预防义不符。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 不言而喻 / 显而易见</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>5.</b> 在缺水地区，节水的重要性____；但对不少城市居民来说，拧开水龙头就有水，这份“理所当然”恰恰是节水的最大障碍。</ExampleQuestion>
                <ExampleOptions><span>A. 不言而喻</span><span>B. 有目共睹</span><span>C. 一目了然</span><span>D. 昭然若揭</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">A</span></b><br />解析：空处是“重要性”＋“不用说也明白”的判断，选“不言而喻”。“有目共睹”要求<b>有可见的事实、成绩</b>（变化有目共睹），不能修饰“重要性”；“一目了然”形容<b>看得清楚</b>，多指图表、布局；“昭然若揭”是<b>贬义</b>，指坏事暴露无遗。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 司空见惯 / 屡见不鲜</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>6.</b> 在短视频平台上，一条视频火了之后，模仿者几天内就能刷出上百条同款。这种“一阵风”式的跟拍，网友早已____。</ExampleQuestion>
                <ExampleOptions><span>A. 屡见不鲜</span><span>B. 司空见惯</span><span>C. 习以为常</span><span>D. 见怪不怪</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">B</span></b><br />解析：空处是“早已____”作谓语，主语是“网友”，指<b>见得太多、已经不觉得奇怪</b>，选“司空见惯”。“屡见不鲜”侧重<b>同类事情出现频率高</b>（此类投诉屡见不鲜），主语多是“事情”；“习以为常”强调“当成平常”，与“跟拍”的负面评价不够贴合；“见怪不怪”与“早已”语义重复，且口语化过重。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 不可或缺 / 举足轻重</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>7.</b> 在芯片产业链上，光刻胶虽然只占成本的百分之一，却是____的一环——少了它，整条线都得停。</ExampleQuestion>
                <ExampleOptions><span>A. 举足轻重</span><span>B. 至关重要</span><span>C. 不可或缺</span><span>D. 无足轻重</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">C</span></b><br />解析：空后“<b>少了它整条线都得停</b>”是对空处的解释，强调<b>不能缺</b>，选“不可或缺”。“举足轻重”指<b>地位重要、一举一动影响全局</b>，侧重“影响力”，与“只占百分之一”的对比不合；“至关重要”指极重要，但不含“缺了不行”；“无足轻重”意思相反。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 一蹴而就 / 一劳永逸</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>8.</b> 基层减负不可能____：今天砍掉了报表，明天可能又冒出个“小程序打卡”。</ExampleQuestion>
                <ExampleOptions><span>A. 一劳永逸</span><span>B. 立竿见影</span><span>C. 轻而易举</span><span>D. 一蹴而就</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">D</span></b><br />解析：冒号后“<b>今天砍掉、明天又冒出</b>”说明<b>不可能一下子做成</b>，选“一蹴而就”。“一劳永逸”指<b>干一次永久省事</b>，与“反复冒头”也相关，但句中强调的是“做成的时间”而非“是否永久”；“立竿见影”指效果快；“轻而易举”指容易，都落不到“反复”这一层。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 独树一帜 / 别出心裁</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>9.</b> 这部纪录片不按时间线讲，而是用十二件器物串起一百年，叙事上____，播出后引来不少模仿。</ExampleQuestion>
                <ExampleOptions><span>A. 别出心裁</span><span>B. 独树一帜</span><span>C. 不拘一格</span><span>D. 别开生面</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">A</span></b><br />解析：空处修饰“<b>叙事</b>”，且强调“<b>用十二件器物串百年</b>”的构思巧妙，选“别出心裁”。“独树一帜”侧重<b>风格自成一家</b>，多指画风、流派、学派；“不拘一格”指<b>不限一种规格</b>，多用于选人用人；“别开生面”指开创新局面，多用于活动、场面。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 如火如荼 / 风起云涌</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>10.</b> 那几年，共享单车、社区团购、直播电商轮番登场，新赛道____，几乎每个月都有新玩家带着融资入场。</ExampleQuestion>
                <ExampleOptions><span>A. 如火如荼</span><span>B. 风起云涌</span><span>C. 方兴未艾</span><span>D. 高歌猛进</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">B</span></b><br />解析：句中“<b>轮番登场</b>”“<b>每月都有新玩家入场</b>”强调的是<b>新事物迅猛兴起、声势浩大</b>，选“风起云涌”。“如火如荼”形容<b>正在进行的活动气势旺盛、气氛热烈</b>（春耕如火如荼），不用于“新赛道不断出现”；“方兴未艾”指某个事物势头正盛、远未停止，是<b>单数</b>；“高歌猛进”指推进势头猛，多指队伍、事业。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 难以为继 / 后继无人</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>11.</b> 这家百年老厂的技术骨干平均年龄五十四岁，五年内要退掉一多半，年轻人又不愿来，手艺面临____。</ExampleQuestion>
                <ExampleOptions><span>A. 难以为继</span><span>B. 青黄不接</span><span>C. 后继无人</span><span>D. 岌岌可危</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">C</span></b><br />解析：句中“<b>骨干要退掉一多半、年轻人不愿来</b>”是明确的<b>缺接班人</b>，选“后继无人”。“难以为继”指<b>撑不下去</b>，多用于模式、经费、局面；“青黄不接”指<b>暂时接不上</b>，含“过渡期”意味，而句中说的是长期无人；“岌岌可危”指快要倾覆，多指政权、建筑，程度与对象都不合。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 比比皆是 / 不一而足</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>12.</b> 招牌挂得歪、路灯三年不亮、健身器材缺了螺丝……这些看似不起眼的小毛病____，群众却天天要面对。</ExampleQuestion>
                <ExampleOptions><span>A. 不一而足</span><span>B. 数不胜数</span><span>C. 俯拾皆是</span><span>D. 比比皆是</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">D</span></b><br />解析：空处前是<b>三项具体毛病的列举</b>，后说“群众天天要面对”，强调<b>到处都是</b>，选“比比皆是”。“不一而足”虽也用于列举之后，但它强调“<b>不止一种、很多</b>”，多作收尾，不作“到处都是”的谓语；“数不胜数”只讲数量多；“俯拾皆是”强调<b>容易得到</b>，多用于素材、例子。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 不谋而合 / 不约而同</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>13.</b> 两个课题组互不知情，却在同一年提出了几乎相同的模型；更巧的是，他们在论文致谢里____地感谢了同一位中学老师。</ExampleQuestion>
                <ExampleOptions><span>A. 不约而同</span><span>B. 不谋而合</span><span>C. 殊途同归</span><span>D. 如出一辙</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">A</span></b><br />解析：第二空修饰“<b>感谢</b>”这个<b>动作</b>，且是“互不知情却做了同样的事”，选“不约而同”。“不谋而合”侧重<b>见解、想法相同</b>（两人的方案不谋而合），不修饰具体动作；“殊途同归”指方法不同结果相同；“如出一辙”指几乎一样，多含贬义。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 置若罔闻 / 充耳不闻</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>14.</b> 工地夜间施工的投诉，居民打了三十多次热线，城管部门每次都说“已转办”，实际一次也没到现场，对这种____的态度，督察组提出了严肃批评。</ExampleQuestion>
                <ExampleOptions><span>A. 视而不见</span><span>B. 置若罔闻</span><span>C. 熟视无睹</span><span>D. 置之不理</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">B</span></b><br />解析：句中“<b>打了三十多次</b>”“<b>说已转办</b>”说明<b>听见了、也回应了，就是不办</b>，选“置若罔闻”。“视而不见”要求有“看”的动作；“熟视无睹”强调<b>长期看惯了</b>；“置之不理”只讲不理睬，不含“明知而不为”的失职意味，力度偏轻。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 因噎废食 / 矫枉过正</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>15.</b> 某地为了整治“过度留痕”，干脆把所有工作台账一律取消，结果年底考核时连基本过程都说不清。这属于____。</ExampleQuestion>
                <ExampleOptions><span>A. 因噎废食</span><span>B. 过犹不及</span><span>C. 矫枉过正</span><span>D. 因小失大</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">C</span></b><br />解析：句中“<b>为了整治“过度留痕”</b>”说明原本有偏差，“<b>一律取消</b>”说明<b>纠偏超过了限度</b>，选“矫枉过正”。“因噎废食”强调<b>因一次挫折而不敢做</b>，不含“纠正偏差”的前提；“过犹不及”只讲笼统的分寸；“因小失大”指为小利失大利，动机不符。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 束之高阁 / 无人问津</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>16.</b> 这份两万字的技术方案写得极扎实，可提交之后就被____，三年里没人翻开过。</ExampleQuestion>
                <ExampleOptions><span>A. 无人问津</span><span>B. 置之不理</span><span>C. 弃如敝屣</span><span>D. 束之高阁</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">D</span></b><br />解析：空处是“被____”的被动结构，且“<b>三年没人翻开</b>”对应“<b>捆起来放在高架上</b>”，选“束之高阁”。“无人问津”是不及物的，不能说“被无人问津”；“置之不理”的对象多是<b>意见、请求、投诉</b>，不用于“文件被搁置”；“弃如敝屣”指当作破烂扔掉，程度过重。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 层出不穷 / 屡见不鲜</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>17.</b> 从“量子波动速读”到“蒙眼识字”，各种神童培训____，家长一边质疑一边掏钱。</ExampleQuestion>
                <ExampleOptions><span>A. 层出不穷</span><span>B. 屡见不鲜</span><span>C. 五花八门</span><span>D. 比比皆是</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">A</span></b><br />解析：句中“<b>从……到……</b>”举出两个例子，句末没有收尾，要表达<b>新的名目不断冒出来</b>，选“层出不穷”。“屡见不鲜”需有“多次见到”的语境，一般说“此类现象屡见不鲜”，句中是“名目翻新”而非“同类反复”；“五花八门”强调花样多，但它形容“同一类事物的样式”，与“不断冒新的”不同；“比比皆是”强调密度高。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 各有千秋 / 平分秋色</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>18.</b> 苏绣重在水墨意境，湘绣长于狮虎毛发，两者____，很难说谁更高明。</ExampleQuestion>
                <ExampleOptions><span>A. 平分秋色</span><span>B. 各有千秋</span><span>C. 不相上下</span><span>D. 伯仲之间</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">B</span></b><br />解析：句中“<b>一个重意境、一个长毛发</b>”是各自的长处，且“<b>很难说谁更高明</b>”，选“各有千秋”（各有各的长处）。“平分秋色”“不相上下”“伯仲之间”都只讲<b>水平相当、分不出高低</b>，不含“各有所长”这层关键信息——<b>句中出现“各有各的什么”，就要选“各有千秋”。</b></ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 判若云泥 / 天壤之别</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>19.</b> 同样是做社区团购，有的平台把菜送到楼下还顺手带走垃圾，有的连烂菜都照送。服务态度之差别，用户感受____。</ExampleQuestion>
                <ExampleOptions><span>A. 天壤之别</span><span>B. 泾渭分明</span><span>C. 判若云泥</span><span>D. 大相径庭</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">C</span></b><br />解析：空处作“用户感受”的谓语，“<b>之差别</b>”已提示差别极大，且含明显的<b>高下之分</b>（一个贴心、一个敷衍），选“判若云泥”。“天壤之别”只讲差别极大，<b>不含高下</b>；“泾渭分明”指<b>界限清楚</b>，不是“差别大”；“大相径庭”多指说法、做法不一致。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 目无全牛 / 炉火纯青</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>20.</b> 老师傅修了四十年钟表，如今闭着一只眼也能把游丝装回去，这份手艺已是____。</ExampleQuestion>
                <ExampleOptions><span>A. 目无全牛</span><span>B. 巧夺天工</span><span>C. 登峰造极</span><span>D. 炉火纯青</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">D</span></b><br />解析：空处要表达“<b>功夫纯熟到完美的境界</b>”，选“炉火纯青”。“目无全牛”虽也指技艺纯熟，但它强调“<b>看透结构、下刀有据</b>”的认知层面，多用于解剖、雕刻类；“巧夺天工”只能形容<b>人工制品</b>，不能形容“手艺”；“登峰造极”程度过重，且可含贬义。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 半途而废 / 一曝十寒</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>21.</b> 学书法最怕的不是没天赋，而是____——兴致来了写一整夜，兴致走了三个月不碰笔。</ExampleQuestion>
                <ExampleOptions><span>A. 一曝十寒</span><span>B. 半途而废</span><span>C. 浅尝辄止</span><span>D. 三天打鱼</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">A</span></b><br />解析：破折号后“<b>兴致来了写一整夜，兴致走了三个月不碰</b>”是典型的<b>做一天歇十天</b>，选“一曝十寒”。“半途而废”指<b>中途彻底停止</b>，而这里是“反复开始又停下”；“浅尝辄止”指<b>不深入</b>；“三天打鱼”是俗语，与“两天晒网”连用，单用不合规范。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 事与愿违 / 适得其反</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>22.</b> 本想通过延长工时提高产量，结果工人疲劳出错、返工率上升，产量反而降了。这真是____。</ExampleQuestion>
                <ExampleOptions><span>A. 事与愿违</span><span>B. 适得其反</span><span>C. 南辕北辙</span><span>D. 得不偿失</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">B</span></b><br />解析：句中“<b>想提高产量 → 产量反而降了</b>”是<b>结果与预期正好相反</b>，选“适得其反”。“事与愿违”只讲<b>不如愿</b>，不含“反向”的强度；“南辕北辙”强调<b>方向性错误</b>（做法与目的背道而驰），本句做法方向上没错，只是产生了反效果；“得不偿失”是算总账不划算。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 融会贯通 / 举一反三</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>23.</b> 只背公式不会用，是学不好物理的。把力、热、电、光的底层逻辑打通，才能____，见一道新题就知道该用哪条规律。</ExampleQuestion>
                <ExampleOptions><span>A. 举一反三</span><span>B. 触类旁通</span><span>C. 融会贯通</span><span>D. 学以致用</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">C</span></b><br />解析：空处前是“<b>把力热电光的底层逻辑打通</b>”，正是<b>把各块知识融合成整体</b>，选“融会贯通”。“举一反三”侧重<b>由一件事推知许多</b>；“触类旁通”侧重<b>由一类推知同类</b>（横向迁移）；“学以致用”指把学到的用于实践，句中没有“用”的语境。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 无所不至 / 无微不至</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>24.</b> 这位驻村书记把全村六十八户的情况记在本子上，谁家老人吃什么药、谁家孩子几点放学，照顾得____。</ExampleQuestion>
                <ExampleOptions><span>A. 无所不至</span><span>B. 无所不为</span><span>C. 细致入微</span><span>D. 无微不至</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">D</span></b><br />解析：句中是<b>正面褒扬</b>，且“<b>吃什么药、几点放学</b>”正对应“没有一处细节不到”，选“无微不至”。“无所不至”“无所不为”都是<b>贬义</b>（什么坏事都干），用在褒扬语境里是致命的感情色彩错误——<b>这是本题最大的坑</b>；“细致入微”虽意思接近，但“照顾得无微不至”是固定搭配。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 举足轻重 / 至关重要</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>25.</b> 在县域经济里，这个产业园贡献了近四成税收、带动两万人就业，地位____。</ExampleQuestion>
                <ExampleOptions><span>A. 举足轻重</span><span>B. 至关重要</span><span>C. 不可或缺</span><span>D. 无足轻重</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">A</span></b><br />解析：空处作“<b>地位</b>”的谓语，“<b>四成税收、两万就业</b>”说明它<b>一动就影响全局</b>，选“举足轻重”。“至关重要”后面一般接“作用、意义、环节”，不直接作“地位”的谓语；“不可或缺”指不能缺少，不修饰“地位”；“无足轻重”意思相反。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 脱颖而出 / 崭露头角</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>26.</b> 在三百多人的集训队里，这个十九岁的小将连赢七场，最终____，拿到了唯一的名额。</ExampleQuestion>
                <ExampleOptions><span>A. 崭露头角</span><span>B. 脱颖而出</span><span>C. 出类拔萃</span><span>D. 大显身手</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">B</span></b><br />解析：句中有明确<b>竞争场景</b>（三百多人、连赢七场）与<b>结果</b>（唯一名额），要表达“从众人中显露出来”，选“脱颖而出”。“崭露头角”侧重<b>初次显露</b>，不强调“压倒众人”；“出类拔萃”形容<b>才能本身高出同类</b>，多作定语；“大显身手”指充分施展本领，与“拿到名额”的结果不对应。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 相形见绌 / 自惭形秽</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>27.</b> 见过真正的大师之作，再看自己那幅临摹，不免____。</ExampleQuestion>
                <ExampleOptions><span>A. 相形见绌</span><span>B. 望尘莫及</span><span>C. 自惭形秽</span><span>D. 自愧弗如</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">C</span></b><br />解析：空处的主语是“<b>自己</b>”，说的是<b>因不如别人而感到惭愧</b>，选“自惭形秽”。“相形见绌”是<b>两个事物相比，一个显得不足</b>，主语应是“作品”而非“我”，且后面不能带宾语；“望尘莫及”“自愧弗如”都只说“比不上”，不含“羞愧”的情绪。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 高屋建瓴 / 高瞻远瞩</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>28.</b> 这份报告不从单个项目说起，而是站在全国产业格局的高度，把未来十年的技术路线一次讲透，可谓____。</ExampleQuestion>
                <ExampleOptions><span>A. 高瞻远瞩</span><span>B. 深谋远虑</span><span>C. 运筹帷幄</span><span>D. 高屋建瓴</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">D</span></b><br />解析：句中“<b>站在全国格局的高度</b>”“<b>一次讲透</b>”强调的是<b>居高临下、统摄全局的气势</b>，正是“高屋建瓴”。“高瞻远瞩”侧重<b>看得远</b>（时间维度）；“深谋远虑”侧重<b>谋划周密</b>，多形容决策；“运筹帷幄”特指<b>在后方指挥调度</b>，主语应是指挥者。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 危在旦夕 / 岌岌可危</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>29.</b> 堤防出现三处管涌，下游两个村庄随时可能被淹，情况____，抢险队连夜封堵。</ExampleQuestion>
                <ExampleOptions><span>A. 危在旦夕</span><span>B. 岌岌可危</span><span>C. 危如累卵</span><span>D. 命悬一线</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">A</span></b><br />解析：句中“<b>随时可能被淹</b>”“<b>连夜封堵</b>”强调的是<b>危险就在眼前、时间上最近</b>，选“危在旦夕”。“岌岌可危”侧重<b>快要倾覆</b>，多指地位、政权、建筑；“危如累卵”侧重<b>随时会塌</b>的结构性危险；“命悬一线”<b>只能指人</b>的性命，不能指“情况”。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 分崩离析 / 土崩瓦解</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>30.</b> 几个合伙人为了股权争了半年，核心团队走了大半，公司虽还挂着牌子，实则已经____。</ExampleQuestion>
                <ExampleOptions><span>A. 土崩瓦解</span><span>B. 分崩离析</span><span>C. 一盘散沙</span><span>D. 危如累卵</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">B</span></b><br />解析：句中“<b>为了股权争了半年、核心团队走了大半</b>”是明确的<b>内部分裂、人心离散</b>，选“分崩离析”。“土崩瓦解”侧重<b>彻底崩溃</b>（制度、政权垮掉），而句中公司“还挂着牌子”，尚未完全垮；“一盘散沙”强调<b>没有组织、人心不齐</b>，不含“分裂”；“危如累卵”指危险，不指“散”。</ExampleAnswer>
              </ExampleBody>
            </Example>
            <Example>
              <ExampleHeader>真题改编 · 一视同仁 / 不偏不倚</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion><b>31.</b> 窗口办事，不管来的是熟人还是生人，都按同一套流程、同一个时限办理，这才叫____。</ExampleQuestion>
                <ExampleOptions><span>A. 不偏不倚</span><span>B. 等量齐观</span><span>C. 一视同仁</span><span>D. 一概而论</span></ExampleOptions>
                <ExampleAnswer><b>答案：<span className="correct">C</span></b><br />解析：句中“<b>熟人还是生人都一样</b>”是<b>对人同等对待</b>，选“一视同仁”。“不偏不倚”侧重<b>立场中立、不偏袒任何一方</b>，多用于裁判、调解；“等量齐观”“一概而论”都是“把不同的事物同等看待”，且多用于<b>否定句</b>（不能等量齐观），与“这才叫”的肯定语气不合。</ExampleAnswer>
              </ExampleBody>
            </Example>
      <Q62Part2 />
    </>
  )
}
