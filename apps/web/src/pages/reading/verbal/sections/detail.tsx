import type { ReactElement } from 'react'
import { Card, Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

/**
 * 细节判断：无需分析结构，逐项回文断句比对七大设错类型。
 *
 * @returns 该节正文。
 */
export default function S8(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>题型识别：</b>设问为「下列说法与文段意思相符/不相符的是」「根据这段文字，下列表述正确的是」。<b>核心抓手：</b>不需要分析宏观结构，先看选项定位关键词，再回文段断句一一比对。
      </p>

      <Card>
        <div className="card-title">一、七大高频设错类型</div>
        <table>
          <thead>
            <tr>
              <th>设错类型</th>
              <th>常见手法与排查重点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="badge badge-red">偷换概念</span></td>
              <td data-label="常见手法与排查重点">悄悄扩大/缩小范围（如「酒精」→「工业酒精」）、替换主语或混搭修饰语</td>
            </tr>
            <tr>
              <td><span className="badge badge-red">偷换时态</span></td>
              <td data-label="常见手法与排查重点">混淆将来时（将/拟）、进行时（正在/日益）、完成时（已/已经）</td>
            </tr>
            <tr>
              <td><span className="badge badge-red">偷换逻辑</span></td>
              <td data-label="常见手法与排查重点">强加因果（并列/相关写成「因为」）、因果倒置、充分/必要条件互换</td>
            </tr>
            <tr>
              <td><span className="badge badge-red">无中生有</span></td>
              <td data-label="常见手法与排查重点">出现文段完全未涉及的新原因、新措施、新对象或比较关系</td>
            </tr>
            <tr>
              <td><span className="badge badge-red">绝对化</span></td>
              <td data-label="常见手法与排查重点">原文是「之一/可能/部分」，选项改写为「最/唯一/必然/所有/全部」</td>
            </tr>
            <tr>
              <td><span className="badge badge-red">杂糅拼凑</span></td>
              <td data-label="常见手法与排查重点">把原文不同句子、不同条件下的词语硬拼成一句</td>
            </tr>
            <tr>
              <td><span className="badge badge-red">本身有误</span></td>
              <td data-label="常见手法与排查重点">违背客观事实或基本常识，选项自身逻辑即不成立</td>
            </tr>
          </tbody>
        </table>
      </Card>

      <Example>
        <div className="example-tag">例 1 · 偷换概念（扩大范围）</div>
        <ExampleQuestion>
          <p>文段大意：酒精可以酿酒。可食用酒精和工业酒精在酿造工艺上有区别……</p>
          <p className="q-stem">下列说法与文段意思相符的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 酒精可以酿酒</li>
            <li><b>B.</b> 可食用酒精和工业酒精都可以酿酒</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">比对</span>
              <div className="st-v">原文仅说「酒精可以酿酒」，随后提到食用酒精与工业酒精工艺有区别，并未说工业酒精可以酿酒。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">B 把「酒精」偷换并扩大为「可食用酒精和工业酒精都可以」，且违背常识。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">A 与原文表述完全一致。<span className="ans-pill">选 A</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 偷换时态（将来 → 已完成）</div>
        <ExampleQuestion>
          <p>文段大意：目前人脸识别技术已广泛应用于安防领域，未来还将在医疗、教育等领域拓展应用……</p>
          <p className="q-stem">下列说法与文段意思不相符的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 人脸识别技术目前在安防领域已有应用</li>
            <li><b>B.</b> 人脸识别技术已在医疗和教育领域广泛应用</li>
            <li><b>C.</b> 人脸识别技术的应用范围将不断扩大</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">比对</span>
              <div className="st-v">注意选「不相符」。原文对医疗、教育的表述是「未来还将拓展应用」（将来时）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A、C 分别对应「目前安防已有应用」和「未来拓展」，均符合原文；B 偷换为「已在医疗和教育领域广泛应用」（完成时）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 时态偷换错误，符合设问要求。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Card>
        <div className="card-title">二、难题处理：抓住致命问题，对比择优</div>
        <div className="tip">
          正确率较低的细节题中，有时正确选项也会有轻微的概括瑕疵。此时不要钻牛角尖，而是<b>抓「致命错误」</b>（与原文直接矛盾、无中生有、偷换核心概念或逻辑），排掉硬伤项后对比择优。
        </div>
      </Card>

      <Example>
        <div className="example-tag">例 3 · 难题处理｜对比择优</div>
        <ExampleQuestion>
          <p>
            研究人员对 2000 名成年人进行了为期三年的跟踪调查，发现每晚睡眠时间在 7 小时左右的人，认知能力测试得分最高；睡眠不足 6 小时或超过 9 小时的人，得分明显偏低。研究者提醒，这一结论并不意味着睡眠时间越长越好。
          </p>
          <p className="q-stem">根据这段文字，下列说法正确的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 睡眠时间越长，认知能力越强</li>
            <li><b>B.</b> 睡眠 7 小时左右的人认知测试得分最高</li>
            <li><b>C.</b> 睡眠不足 6 小时的人一定会出现认知障碍</li>
            <li><b>D.</b> 这一研究结论适用于所有年龄段人群</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 与「并不意味着睡眠时间越长越好」直接矛盾；C「一定」「认知障碍」既绝对化又偷换概念（原文仅说「得分明显偏低」）；D「所有年龄段」无中生有（调查样本为 2000 名成年人）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 与原文调查发现完全吻合，无任何致命硬伤。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <h3 id="ex-detail">实战演练</h3>

      <Example>
        <div className="example-tag">实战 1 · 绝对化与无中生有</div>
        <ExampleQuestion>
          <p>
            竹子是生长最快的植物之一，某些品种在生长旺季一天可以长高将近一米。竹子的这种特性与其特殊的维管束结构有关，使其能够在短时间内输送大量水分和养分。不过，竹子的开花周期很长，有的品种甚至几十年才开一次花。
          </p>
          <p className="q-stem">根据这段文字，下列表述正确的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 竹子是所有植物中生长最快的</li>
            <li><b>B.</b> 竹子的生长速度与其维管束结构有关</li>
            <li><b>C.</b> 竹子开花之后很快就会枯死</li>
            <li><b>D.</b> 竹子的水分主要储存在叶片中</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A 把「之一」绝对化为「所有植物中最快」；C「开花后枯死」、D「储存在叶片」原文均未提及，属于无中生有。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 与原文「与其特殊的维管束结构有关」完全对应。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">实战 2 · 偷换逻辑（强加因果）</div>
        <ExampleQuestion>
          <p>
            调查显示，经常参加体育锻炼的青少年，学习成绩普遍优于不锻炼的同龄人。研究者认为，体育锻炼能够促进大脑分泌多巴胺，改善注意力和记忆力，从而提高学习效率。
          </p>
          <p className="q-stem">根据这段文字，下列表述正确的是：</p>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 学习成绩好都是因为参加了体育锻炼</li>
            <li><b>B.</b> 体育锻炼有助于提高学习效率</li>
            <li><b>C.</b> 不锻炼的青少年成绩一定很差</li>
            <li><b>D.</b> 多巴胺直接决定了学习成绩的高低</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step">
              <span className="st-k">排错</span>
              <div className="st-v">A「都是因为」强加因果且绝对化；C「一定很差」绝对化；D「直接决定」既绝对化又偷换逻辑（原文为「分泌多巴胺 → 改善注意力和记忆力 → 提高效率」）。</div>
            </div>
            <div className="ex-step">
              <span className="st-k st-ans">答案</span>
              <div className="st-v">B 准确概括研究者观点。<span className="ans-pill">选 B</span></div>
            </div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
