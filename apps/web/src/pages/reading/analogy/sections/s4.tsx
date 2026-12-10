import type { ReactElement } from 'react'
import {
  Block,
  BlockTitle,
  Callout,
  Example,
  ExampleAnswer,
  ExampleBody,
  ExampleHeader,
  ExampleQuestion,
  PointList,
} from '@/components/content'

/**
 * 二 · 4 交叉关系
 *
 * @returns 该节正文。
 */
export default function S6(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        识别信号：<b>同尾缀不同分类角度</b>、<b>人的多重身份</b>。验证金标准：“既有 A 又是 B，也有 A 不是 B，还有 B 不是 A”。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准（金标准）</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>两个概念外延<b>部分重合</b>——既存在“既是 A 又是 B”，也存在“是 A 不是 B”和“是 B 不是 A”。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　布鞋：童鞋（既有布做的童鞋，也有布做的成人鞋、非布童鞋）　男性：护士
        </Callout>
        <Callout variant="warn">
          <b>难点在识别：</b>交叉关系藏在表面相似或无关的概念中，需熟练掌握下方三条识别信号。
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 交叉关系（同尾缀不同角度）<span className="src">2025 浙江</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>铁皮桶：油桶</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 汤勺：漏勺</li>
            <li><b>B.</b> 金饰：手镯</li>
            <li><b>C.</b> 党费：工资</li>
            <li><b>D.</b> 章鱼：鱿鱼</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“铁皮桶”按材质命名、“油桶”按用途命名，<b>尾缀同为“桶”但划分角度不同</b> → 交叉关系。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项“汤勺”按用途、“漏勺”按结构特征，尾缀同为“勺”且可交叉（有盛汤用的漏勺），特征完全匹配。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项金饰与手镯虽有交集但尾缀不同（优先纵向匹配同尾缀构词）；<b>C</b> 项党费按工资比例交纳，非交叉名词；<b>D</b> 项章鱼与鱿鱼是并列软体动物（全异）。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 A</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 初步识别思路（三条信号）</BlockTitle>
        <PointList>
          <li>
            <b>① 尾缀相同，从不同角度描述</b>：酒杯：玻璃杯（功能 / 材质）、素菜：热菜、童鞋：布鞋、铁皮桶：油桶
          </li>
          <li>
            <b>② 人的不同身份或头衔</b>：女性：作家、编剧：博士、专家：教授：博士、学生：顾客
          </li>
          <li>
            <b>③ 两个概念词且非全同/全异/种属</b>：瓷器：茶杯、果汁：冷饮、金饰：手镯、蛋糕：礼物
          </li>
        </PointList>
        <Callout variant="tip">
          <b>考场取舍：</b>前两种信号大概率是交叉关系，第三种必须用“有的 A 是 B、有的 A 不是 B、有的 B 不是 A”双向验算。
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 三个概念两两交叉<span className="src">2023 河北事业单位</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>上市企业：大型企业：民营企业</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 专家：教授：博士</li>
            <li><b>B.</b> 上旬：中旬：下旬</li>
            <li><b>C.</b> 足球：篮球：排球</li>
            <li><b>D.</b> 海鱼：淡水鱼：海鲜</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“上市”“大型”“民营”是企业的三个不同划分角度，三个概念<b>两两交叉</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项专家、教授、博士是学者评价的三个不同维度（身份/职称/学位），两两之间均存在交叉关系。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项上中下旬互不相交（并列全异）；<b>C</b> 项三种球类互不相交（全异）；<b>D</b> 项海鱼与淡水鱼全异（海鱼与海鲜为种属）。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 A</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleHeader>
          📝 例题 3 · 三个词“两同一异”角度交叉<span className="src">2024 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>陶瓷杯：玻璃杯：咖啡杯</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 摇篮曲：催眠曲：钢琴曲</li>
            <li><b>B.</b> 柳叶剑：桃木剑：长柄剑</li>
            <li><b>C.</b> 牡丹园：芍药园：百花园</li>
            <li><b>D.</b> 羊皮鞋：棉布鞋：儿童鞋</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“陶瓷杯”“玻璃杯”均按<b>材质</b>分（前两词全异），“咖啡杯”按<b>用途</b>分（与前两词均交叉），呈“两同一异”角度结构。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项“羊皮鞋”“棉布鞋”均按材质划分（全异），“儿童鞋”按适用对象划分（与前两词交叉），位置与角度结构完全对应。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项摇篮曲、催眠曲多按功能/体裁且几乎同义，钢琴曲按演奏乐器，非“材质+用途”类清晰两同一异；<b>B</b> 项“柳叶剑”“长柄剑”按外形、中间“桃木剑”按材质，顺序为“一二不同、一三相同”；<b>C</b> 项按种植品种单一/丰富划分。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 D</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleHeader>
          📝 例题 4 · 尾缀相同的两角度交叉<span className="src">2022 事业单位联考（38%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>民营企业：制造企业</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 原生灾害：次生灾害</li>
            <li><b>B.</b> 遗嘱继承：法定继承</li>
            <li><b>C.</b> 三元函数：二次函数</li>
            <li><b>D.</b> 雕版印刷：非物质文化遗产</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“民营企业”按所有制分、“制造企业”按行业分，同尾缀“企业”但角度不同 → 交叉关系。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项“三元函数”按自变量个数分、“二次函数”按最高次数分（如 z = x² + y 既是三元函数又是二次函数），同尾缀不同角度交叉。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项原生灾害与次生灾害有因果/时序且互不包含（全异）；<b>B</b> 项遗嘱继承与法定继承为两种互斥继承方式（矛盾/反对全异）；<b>D</b> 项雕版印刷是非物质文化遗产的一种（种属）。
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
    </>
  )
}
