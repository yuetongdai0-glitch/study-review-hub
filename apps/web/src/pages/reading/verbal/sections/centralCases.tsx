import type { ReactElement } from 'react'
import { Card, Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 中心理解（下下）：疑难点突破与综合实战例题。
 *
 * @returns 该段正文。
 */
export default function CentralCases(): ReactElement {
  return (
    <>
      <h3 id="ruidian">三、疑难点突破</h3>

      <Card>
        <div className="card-title">如何抓准对策？</div>
        <ul>
          <li>抓准对策句的<b>关键做法</b>（必要条件）：「只有努力才能考上」→ 对策是「努力」</li>
          <li>「必须…否则…」→ 「必须」后是对策重点</li>
          <li>借助<b>问题和论证</b>确定对策：文段提出问题，对策往往是针对该问题的解决方案</li>
        </ul>
      </Card>
      <Example>
        <div className="example-tag">疑难点例 1 · 抓准对策的关键做法</div>
        <ExampleQuestion>
          <p>古籍修复人才的培养，既要靠师傅的言传身教，也要靠系统的专业教育。但从根本上说，只有建立起稳定的职业发展通道，让修复师有体面的收入和清晰的成长路径，才能让更多年轻人愿意投身其中。</p>
          <p className="q-stem">这段文字意在强调：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 古籍修复人才的培养需要言传身教</li><li><b>B.</b> 应为古籍修复师建立稳定的职业发展通道</li>
            <li><b>C.</b> 古籍修复是一项需要长期积累的工作</li><li><b>D.</b> 年轻人普遍不愿意从事古籍修复工作</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">抓手</span><div className="st-v">「从根本上说，只有……才能……」中「只有」后是核心必要条件：建立稳定的职业发展通道。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 为前文并列铺垫；C 无中生有；D「普遍不愿意」与原文态度相反。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 精准命中根本对策。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">如何选择「对策」与「问题」？</div>
        <ul className="check">
          <li>原文<b>有对策</b> → 选针对性对策</li>
          <li>原文<b>只有问题</b> → 概括问题 或 延伸对策（对策要贴合问题）</li>
        </ul>
        <div className="danger"><b>注意：</b>「有问题有对策时优先选对策」的说法是<b>错误的</b>！同时出现两个，必然有一个存在致命问题。</div>
      </Card>
      <Example>
        <div className="example-tag">疑难点例 2 · 有对策优先选对策</div>
        <ExampleQuestion>
          <p>校园“小胖墩”现象日益受到关注。数据显示，我国6至17岁儿童青少年超重肥胖率持续上升，这与饮食结构不合理、身体活动不足密切相关。有专家呼吁，学校应保证学生每天在校体育活动时间不少于一小时，并开设营养健康课程。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 儿童青少年超重肥胖问题亟待重视</li><li><b>B.</b> 校园体育活动的开展面临现实困难</li>
            <li><b>C.</b> 饮食结构不合理是肥胖的主要原因</li><li><b>D.</b> 学校应保障学生的体育活动时间</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">提出问题 → 分析原因 → 专家呼吁给出具体对策；原文有明确对策时选针对性对策。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 仅概括问题；C 仅对应单条原因；B 无中生有。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">D 精准对应尾句具体对策。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">如何体现作者态度？</div>
        <p>文段结构不清晰时，从文段读懂作者态度（正面 / 负面），选择能体现作者态度的选项。</p>
      </Card>
      <Example>
        <div className="example-tag">疑难点例 3 · 依作者态度定选项</div>
        <ExampleQuestion>
          <p>打着“养生”旗号的伪科普文章，正在社交平台上大量传播。它们往往披着科学的外衣，用似是而非的说法包装产品，让不少老年人信以为真。对此，平台不能坐视不管，监管部门也应主动出击。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 伪科普文章在社交平台上广泛传播</li><li><b>B.</b> 老年人容易被伪科普文章误导</li>
            <li><b>C.</b> 平台和监管部门应联手治理伪科普乱象</li><li><b>D.</b> 提升老年人的科学素养需要长期努力</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">态度</span><div className="st-v">「打着旗号」「似是而非」「不能坐视不管」体现鲜明批判与治理诉求。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 仅客观描述现象；B 扩大为「老年人」泛指；D 偏离平台与监管主体。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">C 准确体现作者呼吁治理的态度。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <h3 id="ex-central">四、实战例题</h3>

      <Example>
        <div className="example-tag">实战例 1 · 转折 + 后对策</div>
        <ExampleQuestion>
          <p>非物质文化遗产的传承，离不开传承人的坚守，也离不开市场的支撑。然而，不少非遗项目长期面临“叫好不叫座”的窘境：有技艺、有情怀，却难以转化为市场认可的产品。近年来，一些地方尝试将非遗与现代设计相结合，开发出兼具文化内涵和实用价值的新产品，让非遗在市场中找到了新的生存空间。</p>
          <p className="q-stem">这段文字意在说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 非遗传承正面临市场困境</li><li><b>B.</b> 非遗保护需要传承人坚守</li>
            <li><b>C.</b> 非遗与市场相结合是传承的有效路径</li><li><b>D.</b> 现代设计提升了非遗的文化内涵</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">脉络</span><div className="st-v">「然而」引出「叫好不叫座」问题，末句给出「与现代设计结合、适应市场」的破局路径，属标准后对策结构。</div></div>
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A 停留在问题；B 位于转折前；D 偷换概念（提升的是实用价值与市场认可度，非文化内涵）。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">C 兼具问题与对策落点。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">实战例 2 · 并列概括</div>
        <ExampleQuestion>
          <p>数字乡村建设正在悄悄改变农村的面貌。在生产端，物联网、大数据被用于精准种植和病虫害预警，让种地更有“数”；在销售端，直播带货打通了农产品出村进城的通道，让好货卖出好价钱；在治理端，“互联网+政务服务”让村民足不出户就能办成事。</p>
          <p className="q-stem">这段文字主要说明：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 直播带货帮助农民增收致富</li><li><b>B.</b> 数字技术正重塑乡村的生产与生活</li>
            <li><b>C.</b> 农村政务服务已经实现全面数字化</li><li><b>D.</b> 物联网应用提高了农业种植效率</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">排错</span><div className="st-v">「生产端 / 销售端 / 治理端」为大并列结构，A、C、D 各偏一端（片面），且 C「全面数字化」绝对化。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">B 用「生产与生活」全面统摄三端。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
