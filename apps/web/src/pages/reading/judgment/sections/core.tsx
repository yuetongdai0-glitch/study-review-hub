import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'

/**
 * 总纲 · 两个要求，一个核心词
 *
 * @returns 该节正文。
 */
export default function S2(): ReactElement {
  return (
    <>
      <div className="sec-desc">必然性推理的底层准则：做题时先切换成“符号思维”，彻底隔离生活经验与脑补习惯。</div>

      <div className="grid2">
        <Card>
          <h3><span className="dot" style={{ background: '#c0392b' }}></span>要求一 · 严谨性</h3>
          <p><b>说什么是什么，没说一律当“不知道”。</b></p>
          <ul>
            <li>严禁脑补、严禁套用生活常识做额外推断。</li>
            <li>例：“如果上岸，就给你买法拉利”只代表“上岸 → 买法拉利”，不代表没上岸就不买，也没提买什么颜色。</li>
          </ul>
        </Card>
        <Card>
          <h3><span className="dot" style={{ background: '#c0392b' }}></span>要求二 · 形式性</h3>
          <p><b>只看推理形式是否合法，不管内容是否荒诞。</b></p>
          <ul>
            <li>只要前提符合推导规则，结论在逻辑上就必然成立。</li>
            <li>例：“甲是会跑的动物，所有会跑的动物是妖怪”→ 形式为“A是B，所有B是C ⇒ A是C”，故“甲是妖怪”逻辑成立。</li>
            <li>实战动作：把中文<b>翻译成符号</b>，只在符号层面推演。</li>
          </ul>
        </Card>
      </div>

      <Card>
        <h3><span className="dot" style={{ background: '#b7791f' }}></span>核心词 · 有些（= 至少有一个）</h3>
        <table className="tight">
          <thead>
            <tr>
              <th style={{ width: '110px' }}>生活直觉（错）</th>
              <th>逻辑真意（对）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="生活直觉（错）">“有些”= 一部分，不包含全部</td>
              <td data-label="逻辑真意（对）"><b>“有些”= 至少有一个</b>（1 个、几个、甚至<b>全部</b>都叫“有些”）</td>
            </tr>
            <tr>
              <td data-label="生活直觉（错）">“有些是”⇒“有些不是”</td>
              <td data-label="逻辑真意（对）"><b>推不出！</b>知道“有些是”为真，“有些非”“所有是”“某个是”全部真假不确定</td>
            </tr>
          </tbody>
        </table>
        <div className="jingle">
          <div className="jt">✏️ 核心速记</div>
          “凡、都”＝ <b>所有</b>；“至少有一个”＝ <b>有些</b>。记住铁律：<b>已知“有些是”为真，唯一能确定为假的只有“所有非”，其余全不确定。</b>
        </div>
        <ExerciseCard>
          <ExerciseTitle>例 · 核心词“有些”</ExerciseTitle>
          <div className="q">已知“有的同学通过了考试”为真。据此，以下哪项<b>一定为假</b>？</div>
          <ul className="ex-opts">
            <li><b>A.</b> 所有同学都通过了考试</li>
            <li><b>B.</b> 张同学通过了考试</li>
            <li><b>C.</b> 所有同学都没通过考试</li>
            <li><b>D.</b> 李同学没通过考试</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">翻译</span><div className="st-v">题干为“<b>有些是</b>”为真（＝ 至少有 1 人通过，可能是 1 人，也可能是全部人）。</div></div>
              <div className="ex-step"><span className="st-k">破题</span><div className="st-v">问“一定为假”→ 找原句的<b>矛盾命题</b>。“有些是”的矛盾为“<b>所有非</b>”（所有同学都没通过）。</div></div>
              <div className="ex-step"><span className="st-k">排错</span><div className="st-v">A（所有是）、B（某个是）、D（某个非）都可能为真、也可能为假，属于<b>不确定</b>，均排除。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">仅 C 必然为假。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>
    </>
  )
}
