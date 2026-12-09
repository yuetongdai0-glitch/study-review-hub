import type { ReactElement } from 'react'
import {
  Block,
  BlockTitle,
  Callout,
  DataTable,
  Example,
  ExampleAnswer,
  ExampleBody,
  ExampleHeader,
  ExampleQuestion,
  SubPoint,
} from '@/components/content'

/**
 * 二 · 8 条件关系
 *
 * @returns 该节正文。
 */
export default function S10(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        做题铁律：有明显提示词（则、就、必、不…不、才）时<b>优先</b>判条件；无明显提示词时<b>不要硬找隐含条件</b>。
      </div>

      <Block>
        <BlockTitle>1. 含义（充分条件 / 必要条件）</BlockTitle>
        <DataTable>
          <thead>
            <tr>
              <th>类型</th>
              <th>一句话理解</th>
              <th>例子</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>充分条件</b></td>
              <td data-label="一句话理解"><b>有它就行</b>——有 A 一定有 B（A → B）</td>
              <td data-label="例子">考试：试题　拔罐：杯罐</td>
            </tr>
            <tr>
              <td><b>必要条件</b></td>
              <td data-label="一句话理解"><b>没它不行</b>——没 A 一定没 B（B → A）</td>
              <td data-label="例子">氧气：生命　水：生命</td>
            </tr>
          </tbody>
        </DataTable>
        <Callout variant="warn">
          <b>做题纪律（优先级）：</b>题干出现明显条件提示词 → <b>优先</b>考虑条件关系；无明显提示词时<b>不要硬找隐含条件</b>，看出什么关系就用什么关系；选项中也优先匹配明确的条件关系。
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 必要条件<span className="src">2024 成都事业单位</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>水：生命</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 玩耍：海豚</li>
            <li><b>B.</b> 空气：人</li>
            <li><b>C.</b> 动物：食物</li>
            <li><b>D.</b> 咖喱：西方人</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">没有「水」就没有「生命」→ 前者是后者生存的<b>必要条件</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项没有「空气」就没有「人」，空气是人生存的必要条件，方向完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项玩耍不是海豚存活的必要条件；<b>C</b> 项应为「食物是动物生存的必要条件」，词序方向与题干相反；<b>D</b> 项咖喱与西方人无必然条件关系。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 B</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 必要条件（事物配套必须项）<span className="src">2025 山东事业单位（46%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>考试：试题</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 办公：电脑</li>
            <li><b>B.</b> 拔罐：杯罐</li>
            <li><b>C.</b> 航海：帆船</li>
            <li><b>D.</b> 治疗：药品</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">只要进行「考试」就一定少不了「试题」（考试 → 试题，即试题是考试的必要条件）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项只要进行「拔罐」就一定少不了「杯罐」（拔罐 → 杯罐），逻辑方向完全吻合。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项办公未必需要电脑（可纸质办公）；<b>C</b> 项航海未必使用帆船（可用轮船）；<b>D</b> 项治疗未必使用药品（可物理或手术治疗），三项均为或然工具。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 B</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 常见考查形式 ①：成语俗语</BlockTitle>
        <DataTable>
          <thead>
            <tr><th>条件类型</th><th>提示词</th><th>高频成语俗语</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="条件类型"><b>充分条件</b></td><td data-label="提示词">必 / 则 / 就 / 便</td><td data-label="高频成语俗语">受人滴水之恩：必当涌泉相报、小不忍：则乱大谋、锲而舍之：朽木不折、水至清：则无鱼</td></tr>
            <tr><td data-label="条件类型"><b>必要条件</b></td><td data-label="提示词">不…不 / 焉得 / 才</td><td data-label="高频成语俗语">不入虎穴：焉得虎子、无风：不起浪、知己知彼：百战百胜、不经一事：不长一智</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="tip">见到「则、就、必」先想充分条件；见到「不…不」「才」先想必要条件。</Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 3 · 含「则」的充分条件<span className="src">2023 联考（28%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>小不忍：则乱大谋</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 不鸣则已：一鸣惊人</li>
            <li><b>B.</b> 知己知彼：百战百胜</li>
            <li><b>C.</b> 锲而舍之：朽木不折</li>
            <li><b>D.</b> 未雨绸缪：临渴掘井</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">「小不忍则乱大谋」意为「如果不能忍耐小事，就会扰乱大计划」→ 反面假设型<b>充分条件</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项「锲而舍之，朽木不折」意为「如果中途放弃，连朽木也折不断」，同样是反面假设型充分条件（未做到→出后果）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项「不鸣则已，一鸣惊人」表示要么不鸣、一鸣就惊人的转折对比，非条件推出；<b>B</b> 项「知己知彼：百战百胜」多作必要条件（或正向条件），与题干反面假设结构不符；<b>D</b> 项未雨绸缪与临渴掘井构成反义。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 C</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleHeader>
          📝 例题 4 · 「不…不」的必要条件<span className="src">2022 联考（52%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>不经一事：不长一智</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 宁为玉碎：不为瓦全</li>
            <li><b>B.</b> 不入虎穴：安得虎子</li>
            <li><b>C.</b> 桃李不言：下自成蹊</li>
            <li><b>D.</b> 有福同享：有难同当</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">「不经历一事，就不能增长一智」→ 「不 A 就不能 B」的<b>必要条件</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项「不入虎穴，安得虎子」（不进入虎穴，怎么得到虎子）同样是「不 A 就不能 B」的必要条件。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项宁可玉碎也不瓦全（取舍选择关系）；<b>C</b> 项桃李虽不说话，人自会走成小路（因果关系）；<b>D</b> 项有福同享、有难同当（并列关系）。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 B</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 常见考查形式 ②：日常生活事件</BlockTitle>
        <Callout variant="formula">
          <span className="formula">必要条件（没前者没后者）</span>　水：生命　空气：人<br />
          <span className="formula">充分条件（有前者有后者）</span>　移动：跑步（跑步一定在移动）　考试：试题（考试必然用试题）
        </Callout>
        <SubPoint>造句验证必须先定清箭头方向：「有 A 必有 B」（A→B）还是「没 A 必没 B」（B→A）。</SubPoint>
      </Block>
    </>
  )
}
