import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable } from '@/components/content'
import { Memo, Mnemonic } from '../mem'

/**
 * 十二、主观题 · 辨析题
 *
 * @remarks 归纳自「辨析 · 思路精讲 / 巩固提升」专项课程：
 * 覆盖考情分布、三类题型、三种出题角度、总—分—总作答框架、高频丢分避坑与 5 道全类型真题范例。
 * @returns 该节正文。
 */
export default function Cd12(): ReactElement {
  return (
    <>
      <Callout variant="key">
        辨析题考查对教育理论、观念与政策的理解判断（一般 250–400 字）。拿高分的关键是三步：先做<b>明确判断</b>，再找准<b>出题角度</b>（决定你的辩点从哪切入），最后用<b>「总—分—总」</b>把两个层次说透、不绕圈子。
      </Callout>

      <Memo title="辨析题 · 考情与答题骨架" sub="20–24 年 16 套卷中小学考 4 次、中学考 2 次，直言式占 85% 以上。">
        <Mnemonic
          title="总—分—总公式"
          hot
          verse={<>总：<em>亮正误 + 定性</em>；分：<em>辩点一 + 辩点二</em>（先主后次）；总：<em>简述做法或关系</em>。</>}
          note={<>关键词前后一致（如题干问「德育」，作答围绕「德育」展开）；两个辩点用「首先……但是…… / 同时……」清晰分层。</>}
        />
        <Mnemonic
          title="审题三问（锁定辩点）"
          verse={<>是不是<em>理论误解</em>？是不是<em>因果不成立</em>？是不是<em>夸大或贬低</em>？</>}
          note={<>只要找准出题角度，就能直接确定「分」的两层该写什么，不会写跑偏或车轱辘话反复说。</>}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 三类题型与三种出题角度</BlockTitle>
        <DataTable>
          <thead>
            <tr>
              <th className="nowrap">分类维度</th>
              <th className="nowrap">具体类型</th>
              <th>题干特征与破题切口</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="nowrap" rowSpan={3}><b>三类题型</b></td>
              <td className="nowrap"><b>直言式</b>（85%+）</td>
              <td>直接给出一句话或教育观点，拆出关键词与逻辑关系，快速定正误、找辩点</td>
            </tr>
            <tr>
              <td className="nowrap"><b>对话式</b></td>
              <td>给出甲、乙两位老师的不同观点，<b>分别评析双方</b>的合理处与局限处，再辩证统一</td>
            </tr>
            <tr>
              <td className="nowrap"><b>材料式</b></td>
              <td>给出一段育人材料和观点，务必<b>结合材料细节</b>作论据支撑，不能脱离材料空谈</td>
            </tr>
            <tr>
              <td className="nowrap" rowSpan={3}><b>三种角度</b></td>
              <td className="nowrap"><b>理论误解</b></td>
              <td>以偏概全或理解片面（如「德育＝道德认识」），阐明完整内涵，常用「除了……还包括……」</td>
            </tr>
            <tr>
              <td className="nowrap"><b>关系不成立</b></td>
              <td>因果或充要条件不成立（如「只要……就一定……」），重点指出<b>结果的其他影响因素</b></td>
            </tr>
            <tr>
              <td className="nowrap"><b>夸大或贬低</b></td>
              <td>夸大某方法作用或一夸一贬（如「一犯错就惩罚」），夸大处写<b>局限性</b>，贬低处写<b>价值</b></td>
            </tr>
          </tbody>
        </DataTable>
      </Block>

      <Block>
        <BlockTitle>2. 「总—分—总」结构与易错避坑</BlockTitle>
        <DataTable>
          <thead>
            <tr>
              <th className="nowrap">结构 / 雷区</th>
              <th>标准写法与防错要点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="nowrap"><b>总（开头约 25 字）</b></td>
              <td>「该观点正确 / 错误（两种观点均片面），是对……的准确认识 / 误解。」</td>
            </tr>
            <tr>
              <td className="nowrap"><b>分（辩点一 + 二）</b></td>
              <td>错误观点多用「<b>首先（承认合理）+ 但是（指出片面/不足）</b>」；正确观点用「<b>首先 + 其次/同时</b>」并列强化，各 110 字左右</td>
            </tr>
            <tr>
              <td className="nowrap"><b>总（结尾约 30 字）</b></td>
              <td>「因此，……」（字数充裕时简述正确做法，字数紧张时一句话收束关系）</td>
            </tr>
            <tr>
              <td className="nowrap"><b>易错 1：判断含糊</b></td>
              <td>不要写「不完全正确」「既对又错」——只要存在片面性，一律直接判<b>错误 / 片面</b>，再在「分」中肯定合理成分</td>
            </tr>
            <tr>
              <td className="nowrap"><b>易错 2：只破不立</b></td>
              <td>批完错误后必须点出<b>正确理论或完整因素</b>（如批完「单靠学校」必须补家庭、社会和学生自身）</td>
            </tr>
            <tr>
              <td className="nowrap"><b>易错 3：偷换概念</b></td>
              <td>题干问「思政教育」「惩罚」，就紧扣原词论述，不要中途滑成泛泛谈「素质教育」</td>
            </tr>
          </tbody>
        </DataTable>
      </Block>

      <Block>
        <BlockTitle>3. 全类型真题与【明哥解析】</BlockTitle>

        <div className="kp">
          <div className="kp-t">
            <span className="q-tag bian">直言式 · 理论误解</span>
            <span>例 1：德育就是提高道德认识的过程？</span>
          </div>
          <div className="q-mat">
            有的老师认为，学生的德育就是提高其道德认识的过程，学生的道德认识和判断能力增强了，其品德自然就得到了发展。请对此观点作出判断和分析。（不超过 300 字）
          </div>
          <details className="qa">
            <summary>查看破题思路与参考答案</summary>
            <div className="qa-in">
              <div className="pt">破题思路</div>
              <p><b>理论误解（以偏概全）</b>：先肯定道德认识的基础地位，再转折指出德育是知、情、意、行四要素统一发展的过程。</p>
              <div className="pt">参考答案</div>
              <p>该观点错误，是对学生德育的误解。<b>首先</b>，道德认识在德育中占据着特殊地位。它是学生品德的核心部分，是品德形成的基础，学生道德认识和判断能力的提升，确实有助于他们形成良好的品德。<b>但是</b>，学生的思想品德是知、情、意、行的统一体，不仅涉及道德认知，还包括道德情感（动力源泉）、道德意志（坚守原则）和道德行为（终极目标，需通过实践转化）。<b>因此</b>，德育应坚持知、情、意、行和谐统一发展。</p>
            </div>
          </details>
        </div>

        <div className="kp">
          <div className="kp-t">
            <span className="q-tag bian">直言式 · 关系不成立（充要条件）</span>
            <span>例 2：中小学思政教育只要上好道德与法治课就可以？</span>
          </div>
          <div className="q-mat">
            有的老师认为，中小学的思政教育只要上好道德与法治课就可以。请对此观点作出判断和分析。（不超过 300 字）
          </div>
          <details className="qa">
            <summary>查看破题思路与参考答案</summary>
            <div className="qa-in">
              <div className="pt">破题思路</div>
              <p><b>关系不成立（把必要条件当充分条件）+ 渠道片面</b>：「只要……就……」必然缺其他影响因素——先讲思政教育需多渠道合力，再肯定道法课主渠道的统一引领作用。</p>
              <div className="pt">参考答案</div>
              <p>该观点错误，是对思政教育渠道的误解。<b>首先</b>，中小学思政教育应是多渠道的。除了道德与法治课，其他学科教学、班级活动、校园文化、家庭生活、社会环境等都会对学生产生不同角度的影响，只有多渠道协同，才能实现全面育人与立德树人。<b>但是</b>，也要发挥好道德与法治课的主渠道作用：各渠道侧重点不同、见解可能存在差异，需要通过道法课统一学生认识，引导学生明德知耻、树牢社会主义核心价值观。<b>因此</b>，思政教育既要多渠道开展，也要坚持道法课的主渠道地位。</p>
            </div>
          </details>
        </div>

        <div className="kp">
          <div className="kp-t">
            <span className="q-tag bian">直言式 · 正确观点（角色转变）</span>
            <span>例 3：教师应从「倒水者」转变为「挖泉人」并注重专业发展</span>
          </div>
          <div className="q-mat">
            有人认为，现代社会教师应该从「倒水者」转变为「挖泉人」。因此，教师需要通过自己的专业发展，让自己和学生都成为永不干涸的泉水。（不超过 300 字）
          </div>
          <details className="qa">
            <summary>查看破题思路与参考答案</summary>
            <div className="qa-in">
              <div className="pt">破题思路</div>
              <p><b>正确观点</b>：遇到比喻先「翻译」内涵——「倒水者」＝灌输式教学，「挖泉人」＝引导者、发掘者；再论「专业发展」的作用（提供资源、科学引导、营造环境）；最后落脚终身学习途径。</p>
              <div className="pt">参考答案</div>
              <p>该观点正确，是对教师角色的正确理解。<b>首先</b>，「倒水者」是一种灌输式角色，把学生看成被动接受知识的容器，忽视了学生的本质特征；「挖泉人」把教师看成引导者、发掘者，学生是主动探索的主体，能更好调动学生能动性、充分开发潜力。<b>其次</b>，要成为合格的「挖泉人」，教师必须不断提升专业水平，只有自身不断发展，才能为学生提供更多资源、营造积极学习环境，促进学生全面发展。<b>所以</b>，教师要树立终身学习意识，通过观摩、反思、培训、专业阅读等方式持续促进专业发展。</p>
            </div>
          </details>
        </div>

        <div className="kp">
          <div className="kp-t">
            <span className="q-tag bian">对话式 · 过度夸大与贬低</span>
            <span>例 4：学生犯错就应该惩罚 vs 只能表扬激励</span>
          </div>
          <div className="q-mat">
            关于对学生的教育，有的人认为，「惩罚能对学生起到警示作用，因此学生犯错就应该惩罚」；有的人认为，「惩罚会伤害学生自尊，教育学生应以表扬激励为主」。请对这两种观点作出判断和分析。（不超过 300 字）
          </div>
          <details className="qa">
            <summary>查看破题思路与参考答案</summary>
            <div className="qa-in">
              <div className="pt">破题思路</div>
              <p><b>对话式 + 一夸一贬</b>：分别点出两种观点的片面性——前一种忽视学生发展特点、滥用惩罚伤自尊；后一种完全排斥合规惩戒、不利于纠偏警示；最后统一为「正面引导为主、适当惩戒为辅」。</p>
              <div className="pt">参考答案</div>
              <p>两种观点均错误，是对惩罚与表扬的片面认识。<b>首先</b>，不能学生一犯错就惩罚。学生是发展中的人，难免犯错；频繁惩罚容易伤害自尊、激化师生矛盾，甚至诱发逆反心理。对非原则性小错，应以正面引导、启发自觉为主。<b>其次</b>，也不能因担心伤自尊而完全排斥惩罚。对屡教不改或性质严重的违纪行为，在尊重人格、合规合度前提下进行适当教育惩戒，能帮助学生明晰边界、引以为戒。<b>因此</b>，教育学生应坚持表扬激励为主、合理惩戒为辅，二者有机结合。</p>
            </div>
          </details>
        </div>

        <div className="kp">
          <div className="kp-t">
            <span className="q-tag bian">材料式 · 正确观点</span>
            <span>例 5：徐老师坚信「好的教育离不开言传身教」</span>
          </div>
          <div className="q-mat">
            班主任徐老师坚信「好的教育离不开言传身教」。课间有学生说脏话，同学立刻提醒「徐老师从不说脏话」；徐老师嗓子哑了，学生悄悄放润喉糖并留卡片，正是因为徐老师曾用自备膏药细心照顾扭伤脚的学生。请对此观点作出判断和分析。
          </div>
          <details className="qa">
            <summary>查看破题思路与参考答案</summary>
            <div className="qa-in">
              <div className="pt">破题思路</div>
              <p><b>材料式正确观点</b>：结合材料中「模仿不说脏话」「学会关心他人」的细节，分两层并列论述：学生具有向师性 + 言传身教增强说服力与感染力。</p>
              <div className="pt">参考答案</div>
              <p>该观点正确，是对教育工作的准确理解。<b>首先</b>，学生天生具有向师性，会自然亲近信任老师并模仿其言行。正如材料中徐老师从不说脏话、细心照顾学生，教师注重细微言行就能成为生动的榜样示范，无声促进学生成长。<b>同时</b>，言传身教能增强教育的说服力和感染力，将语言引导与行为示范统一，助推学生知行合一，更愿意发自内心接受教导。<b>因此</b>，教师应不断提升个人修养、以身作则，提升整体育人效果。</p>
            </div>
          </details>
        </div>
      </Block>
    </>
  )
}
