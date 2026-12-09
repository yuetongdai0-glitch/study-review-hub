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
 * 三 · 4 命名方式
 *
 * @returns 该节正文。
 */
export default function S14(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        考察事物<b>得名依据</b>（功能、外形、颜色、材料、产地、人物等），常作为全异或交叉关系的<b>二级辨析</b>出现。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>拆解事物名称的修饰语，看它<b>为什么叫这个名字</b>（命名依据）。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　办公桌（用途）　放大镜（功能）　蝴蝶结（外形）　蒲公英（特征）
        </Callout>
      </Block>

      <Block>
        <BlockTitle>2. 高频考查场景</BlockTitle>
        <PointList>
          <li>
            <b>① 全异关系的二级辨析</b>：清蒸鲈鱼：凉拌黄瓜（均按「烹饪方式 + 食材」命名）
          </li>
          <li>
            <b>② 交叉关系的二级辨析</b>：国产灯：蘑菇灯：护眼灯（来源 / 外形 / 功能三种命名角度）
          </li>
          <li>
            <b>③ 无直接逻辑联系的事物</b>：花生壳：核桃仁（均为「所属整体植物 + 天然部位」）
          </li>
        </PointList>
      </Block>

      <Block>
        <BlockTitle>3. 高频命名依据清单（直接记）</BlockTitle>
        <div className="pair">
          <span>外形 → 蝴蝶结</span>
          <span>功能 → 护城河</span>
          <span>行为 → 啄木鸟</span>
          <span>颜色 → 绿豆</span>
          <span>制作方法 → 水煮鱼</span>
          <span>制作工具 → 小笼包</span>
          <span>所属整体事物 → 苹果皮</span>
          <span>材料 → 羽毛扇</span>
          <span>人物 → 东坡肉</span>
          <span>特征 → 夜来香</span>
          <span>位置 → 门帘</span>
        </div>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 交叉关系的命名角度<span className="src">2024 省考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>国产灯：蘑菇灯：护眼灯</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 社区公园：迷你公园：主题公园</li>
            <li><b>B.</b> 上皮细胞：扁平细胞：生殖细胞</li>
            <li><b>C.</b> 自制玩偶：人形玩偶：装饰玩偶</li>
            <li><b>D.</b> 水生植物：喜阴植物：防风植物</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">三词核心词均为「灯」（两两交叉），命名角度依次为<b>来源（国产）、外形（蘑菇）、功能（护眼）</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项「自制玩偶」（来源）、「人形玩偶」（外形）、「装饰玩偶」（功能），三个命名维度顺次一一对应。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项角度为服务对象/位置、规模、内容特色；<b>B</b> 项为分布位置、形状、功能；<b>D</b> 项为生长环境、习性、功能，均无法与「来源 + 外形 + 功能」逐项对齐。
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
          📝 例题 2 · 所属整体事物 + 天然部位<span className="src">2024 国考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>花生壳：核桃仁</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 刺梨汁：桃花扇</li>
            <li><b>B.</b> 丝瓜络：石榴籽</li>
            <li><b>C.</b> 杏仁露：葡萄皮</li>
            <li><b>D.</b> 葛根茶：芡实粉</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">花生壳是花生的壳、核桃仁是核桃的仁，构词与命名均为「<b>植物名 + 植物自身天然部位</b>」。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项丝瓜络是丝瓜的果络、石榴籽是石榴的种子，均为「植物名 + 天然部位」，结构一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项刺梨汁是加工饮品，桃花扇是戏曲剧目/绘有桃花的扇子（非桃花天然部位）；<b>C</b> 项「杏仁露」是杏仁加工而成的饮品，而「葡萄皮」是葡萄天然部位，两词不对称；<b>D</b> 项葛根茶、芡实粉均为人工加工制成品。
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
    </>
  )
}
