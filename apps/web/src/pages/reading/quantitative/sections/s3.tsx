import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList, SubPoint } from '@/components/content'

/**
 * 三、周期问题
 *
 * @returns 该节正文。
 */
export default function S5(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 周期余数</BlockTitle>
        <Callout variant="formula">
          <span className="formula">总数 ÷ 周期 = 商 …… 余数</span><br />
          余几就是周期中第几个，余 0 则是周期最后一个
        </Callout>
        <Callout variant="warn">审题看清「第几天」还是「过几天」（过 n 天需要往后加 n）。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题1 · 周期余数</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>「红十字会」四个字按顺序循环排列：红十字会红十字会红……第 2025 个字是什么？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 红</li>
            <li><b>B.</b> 十</li>
            <li><b>C.</b> 字</li>
            <li><b>D.</b> 会</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定周期</span><div className="st-v">循环节「红十字会」长度为 4。</div></div>
              <div className="ex-step"><span className="st-k">求余</span><div className="st-v">2025 ÷ 4 = 506 …… 余 1 → 周期第 1 个字为「红」。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">第 2025 个字是「红」。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 周期相遇</BlockTitle>
        <Callout variant="key"><b>核心：找最小公倍数</b></Callout>
        <Callout variant="tip">注意区分：「每隔 n 天」= 「每 (n + 1) 天」。</Callout>
        <SubPoint>多个主体各有周期，同时出发，下次同时出现 → 求各周期的最小公倍数。</SubPoint>
        <SubPoint>分数求公倍数：① 分母通分；② 求分子最小公倍数；③ 分子最小公倍数 ÷ 分母。</SubPoint>
        <SubPoint><b>「过几加几」：</b>求出最小公倍数（间隔天数）后，<b>从起始日往后直接加这个天数</b>（例：4 月 1 日相遇，周期 lcm = 12 天 → 下次 = 4 月 1 日 + 12 = <b>4 月 13 日</b>）。</SubPoint>
      </Block>
      <Example>
        <ExampleHeader>📝 例题2 · 周期问题（轮流值班 · 2023 广东）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某单位共有 8 名安保队员，并根据序号每天安排 2 名队员轮流值班：第一天由队员 1、2 负责值班；第二天由队员 3、4 负责值班……以此类推。如果队员 3 今天负责了值班，则他将在（　　）天后再次负责值班。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 4</li>
            <li><b>B.</b> 5</li>
            <li><b>C.</b> 6</li>
            <li><b>D.</b> 7</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">周期</span><div className="st-v">共 8 人、每天 2 人 → 轮转周期 = 8 ÷ 2 = <b>4 天</b>（第 1 天 1/2、第 2 天 3/4、第 3 天 5/6、第 4 天 7/8、第 5 天回到 1/2）。</div></div>
              <div className="ex-step"><span className="st-k">计算</span><div className="st-v">队员 3 在第 2 天值班，下次仍在第 2 + 4 = 6 天值班，间隔 <b>4 天</b>。</div></div>
              <div className="ex-step"><span className="st-k st-warn">避坑</span><div className="st-v">问的是「几天后再次」，对应周期长度 4，而非组内序号 2。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">将在 4 天后再次值班。<span className="ans-pill">选 A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 星期日期问题</BlockTitle>
        <PointList>
          <li><b>平闰年判定：</b>一般年份能被 4 整除为闰年；整百年份需被 400 整除（如 2000 是、1900 不是）。</li>
          <li><b>整年推算：</b>过一个平年星期 +1（365 = 52×7 + 1），过一个闰年星期 +2（366 = 52×7 + 2）。</li>
          <li><b>大月小月：</b>一三五七八十腊（12 月）31 天，余 3 天；四六九冬（11 月）30 天，余 2 天。</li>
          <li><b>连续天数规律：</b>每连续 7 天必有周一到周日各 1 天；每连续 28 天必有周一到周日各 4 天。</li>
        </PointList>
        <Callout variant="key">
          <b>速记口诀：平年 +1，闰年 +2，大月 +3，小月 +2。</b><br />
          含义：完整经过这样一个时间段，星期数往后推对应的天数。
        </Callout>
        <SubPoint><b>圈 28 天法（「求月初圈月末、求月末圈月初」）：</b><br />
          · 问月初某天星期 → 从月末往前圈 28 天（含周一到周日各 4 次），再分析剩余几天；<br />
          · 问月末某天星期 → 从月初往后圈 28 天；若问「某自然月内最多有几个星期几」，按大月 31 天算。</SubPoint>
      </Block>
      <Example>
        <ExampleHeader>📝 例题3 · 星期日期问题（闰年推算）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>2024 年 1 月 1 日是星期一，问 2024 年 12 月 31 日是星期几？（2024 是闰年）</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 星期一</li>
            <li><b>B.</b> 星期二</li>
            <li><b>C.</b> 星期三</li>
            <li><b>D.</b> 星期四</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">间隔</span><div className="st-v">闰年共 366 天，1 月 1 日到 12 月 31 日相隔 <b>365 天</b>（365 = 52 × 7 + 1）。</div></div>
              <div className="ex-step"><span className="st-k">推算</span><div className="st-v">星期一往后推 1 天 = <b>星期二</b>。（也可记：闰年 366 = 52 周 + 2 天，第 366 天与第 2 天同星期，即星期二）</div></div>
              <div className="ex-step"><span className="st-k st-warn">避坑</span><div className="st-v">闰年「+2」是指过完一整年到下年 1 月 1 日；当年最后一天只隔 365 天，应 +1。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">12 月 31 日是星期二。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题4 · 星期日期（53 个星期几 · 2024 吉林）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某一年的元旦是星期二，这一年共有 53 个星期三，则 3 月 27 日这一天为（　　）。</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 星期二</li>
            <li><b>B.</b> 星期三</li>
            <li><b>C.</b> 星期四</li>
            <li><b>D.</b> 星期五</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">判闰</span><div className="st-v">平年 52 周 + 1 天（仅多出元旦那天的星期二）；闰年 52 周 + 2 天（多出星期二、星期三）。题干有 53 个星期三 → 该年必为<b>闰年</b>（2 月 29 天）。</div></div>
              <div className="ex-step"><span className="st-k">计日</span><div className="st-v">1 月 1 日到 3 月 27 日间隔 = (31 − 1) + 29 + 27 = <b>86 天</b>；86 ÷ 7 = 12 周余 <b>2</b> 天。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">星期二 + 2 = <b>星期四</b>。<span className="ans-pill">选 C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 周期余数的最值</BlockTitle>
        <Callout variant="key"><b>识别：</b>问「循环周期中，<b>某主体最多</b>」有多少天 / 个。</Callout>
        <Callout variant="formula"><span className="formula">方法：把该主体放在周期最前面</span></Callout>
        <SubPoint>完整周期内该主体个数固定；把它放在周期开头，就能让「余数部分」优先落在它身上，从而取到最大值（例：甲乙轮流每人 1 天共 11 天，乙放第 1 天则第 1/3/5/7/9/11 天共 6 天）。</SubPoint>
      </Block>
      <Example>
        <ExampleHeader>📝 例题5 · 周期余数的最值（2016 国考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>某新建小区计划在小区主干道两侧种植银杏树和梧桐树绿化环境。一侧每隔 3 棵银杏树种 1 棵梧桐树，另一侧每隔 4 棵梧桐树种 1 棵银杏树，最终两侧各种植了 35 棵树。问最多栽种了多少棵银杏树？</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 33</li>
            <li><b>B.</b> 34</li>
            <li><b>C.</b> 36</li>
            <li><b>D.</b> 37</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">一侧</span><div className="st-v">周期为 4（3 银杏 + 1 梧桐）：35 ÷ 4 = 8 余 3。把 3 棵银杏放周期开头，余 3 全算银杏 → 8 × 3 + 3 = <b>27</b> 棵。</div></div>
              <div className="ex-step"><span className="st-k">另侧</span><div className="st-v">周期为 5（4 梧桐 + 1 银杏）：35 ÷ 5 = 7（无余数）→ 7 × 1 = <b>7</b> 棵。</div></div>
              <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">合计 27 + 7 = <b>34</b> 棵。<span className="ans-pill">选 B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
