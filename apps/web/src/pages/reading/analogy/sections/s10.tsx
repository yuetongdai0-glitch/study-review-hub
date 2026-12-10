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
  SubPoint,
} from '@/components/content'

/**
 * 三 · 2 组成关系
 *
 * @returns 该节正文。
 */
export default function S12(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        判断金句：“<b>A 是 B 的一部分</b>”。核心易错点是与“种属（A 是 B 的一种）”混淆，做题顺序须<b>先判种属、再判组成</b>。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>整体与局部的关系，能造句“<b>A 是 B 的一部分</b>”。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　桌子：桌面　衣服：衣领　钢琴：琴键
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 整体与部分<span className="src">2023 重庆选调</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>衣服：衣领</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 窗户：窗帘</li>
            <li><b>B.</b> 火箭：飞船</li>
            <li><b>C.</b> 花瓶：瓷器</li>
            <li><b>D.</b> 钢琴：琴键</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">衣领是衣服的组成部分（整体：部分）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项琴键是钢琴的组成部分，方向与组成关系完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项窗帘挂在窗户旁，二者配套使用（非组成部分）；<b>B</b> 项火箭与飞船是不同的航天器（并列/配套）；<b>C</b> 项花瓶可以由瓷器制成（成品与材料，或与瓷器交叉）。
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
          📝 例题 2 · 两个部件同属一个整体<span className="src">2023 全国事业单位联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>弹簧秤：刻度盘：挂钩</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 乐器：口哨：歌曲</li>
            <li><b>B.</b> 灭火器：干粉：泡沫</li>
            <li><b>C.</b> 纯电车：油箱：排气管</li>
            <li><b>D.</b> 吹风机：电动机：风叶</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">刻度盘和挂钩是并列部件，均是“弹簧秤”的组成部分。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>D</b> 项电动机和风叶都是“吹风机”的核心组成部分，逻辑与常识完全成立。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项口哨是乐器的一种，歌曲不是乐器的部件；<b>B</b> 项干粉和泡沫是两种不同类型的灭火剂（非同一灭火器的并列部件）；<b>C</b> 项纯电车没有油箱和排气管（常识错误）。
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

      <Block>
        <BlockTitle>2. 二级辨析：核心部分 vs 非核心部分</BlockTitle>
        <SubPoint>
          缺少该部件事物就失去基本功能/名称 → <b>核心部分</b>（如桌面之于桌子、方向盘之于汽车）；<br />
          缺少该部件整体仍可成立 → <b>非核心部分</b>（如衣领之于衣服、倒车雷达之于汽车）。
        </SubPoint>
      </Block>

      <Block>
        <BlockTitle>3. 易错点：种属关系与组成关系必须分清</BlockTitle>
        <Callout variant="formula">
          <span className="formula">种属</span>　A 是 B（的一种 / 一个）<br />
          <span className="formula">组成</span>　A 是 B 的一部分
        </Callout>
        <Callout variant="warn">
          <b>做题顺序：先判断是不是种属关系，再判断是不是组成关系。</b>三项式最爱把“种属”与“组成”混搭出题，务必逐对核实方向。
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 3 · 种属与组成混搭（先种属、后组成）<span className="src">2021 联考（47%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>省份：河北：石家庄</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 水果：桃子：桃核</li>
            <li><b>B.</b> 亚洲：中国：北京</li>
            <li><b>C.</b> 昆虫：蜜蜂：蜂蜜</li>
            <li><b>D.</b> 企业：民企：华为</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">河北是省份的一种（<b>种属</b>），石家庄是河北的一部分（<b>组成</b>）→ 第 1 层种属、第 2 层组成。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项桃子是水果的一种（种属），桃核是桃子的一部分（组成），两层关系与方向完全对应。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项中国是亚洲的一部分（第 1 层是组成而非种属）；<b>C</b> 项蜜蜂酿造蜂蜜，蜂蜜不是蜜蜂身体的组成部分；<b>D</b> 项华为是民企的一个具体实例（第 2 层是种属/特指，非组成）。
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
          📝 例题 4 · 组成与种属搭配（注意方向）<span className="src">2022 广东</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>文字：诗词：绝句</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 笔画：隶书：汉字</li>
            <li><b>B.</b> 音符：乐谱：五线谱</li>
            <li><b>C.</b> 税收：财政：货币</li>
            <li><b>D.</b> 树木：森林：生态</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“文字”是“诗词”的组成要素（1→2 为<b>组成</b>），“绝句”是“诗词”的一种具体体裁（3→2 为<b>种属</b>）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项“音符”是“乐谱”的组成部分（1→2 组成），“五线谱”是“乐谱”的一种具体记谱形式（3→2 种属），关系与词序完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项“笔画”组成“隶书 / 汉字”，但“隶书”是“汉字”的一种（2→3 种属，第 2、3 词位置颠倒）；<b>C</b> 项税收是财政收入来源之一，非组成部分；<b>D</b> 项树木组成森林，但森林与生态不是种属关系。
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
          📝 例题 5 · 种属 + 组成（第一、三词关系）<span className="src">2024 江苏</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>期刊：月刊：目录页</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 房屋：公寓：天花板</li>
            <li><b>B.</b> 能源：电池：电子书</li>
            <li><b>C.</b> 银行：企业：理财室</li>
            <li><b>D.</b> 欧盟：法国：凯旋门</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">月刊是期刊的一种（<b>种属</b>），目录页是期刊 / 月刊的组成部分（<b>组成</b>）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项公寓是房屋的一种（种属），天花板是房屋 / 公寓的一部分（组成），结构完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项电池是储能器件，非能源本身（且电子书与前两词无关）；<b>C</b> 项银行是企业的一种（1→2 方向反了），且理财室是银行营业厅区域而非企业组成部分；<b>D</b> 项法国是欧盟成员国（组成），凯旋门在法国境内，均不构成种属+组成。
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
    </>
  )
}
