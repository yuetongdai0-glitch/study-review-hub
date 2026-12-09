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
 * 二 · 1 全同关系
 *
 * @returns 该节正文。
 */
export default function S3(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        两个词指向<b>完全相同的事物或概念</b>，只是名称、时代、地域或表达习惯不同。积累量直接决定做题速度。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>两个概念外延完全重合——「A 就是 B，B 就是 A」。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　麦克风：话筒　西红柿：番茄　纸鸢：风筝　芝麻：脂麻
        </Callout>
        <SubPoint>脂麻就是芝麻，又称胡麻、油麻。这类「看似两个词、实指同一物」的考题几乎每年必考。</SubPoint>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 全同关系<span className="src">2025 天津事业单位</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>纸鸢：风筝</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 芝麻：脂麻</li>
            <li><b>B.</b> 竹筏：竹子</li>
            <li><b>C.</b> 骨架：木头</li>
            <li><b>D.</b> 白酒：酒精</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">「纸鸢」是「风筝」的古代雅称，二者指同一事物，构成<b>全同关系</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项「脂麻」即「芝麻」（又称胡麻、油麻），二者为同一事物的不同叫法，属全同关系。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项竹筏由竹子制成（加工关系）；<b>C</b> 项木头是骨架的可选材料（加工关系）；<b>D</b> 项酒精是白酒的组成成分（组成关系）。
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
        <BlockTitle>2. 全同关系知识积累（高频直接背）</BlockTitle>
        <DataTable>
          <thead>
            <tr>
              <th>来源类别</th>
              <th>高频真题词对</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>地名别称与简称</b></td>
              <td data-label="高频真题词对">
                镇江：京口（2024 河南）　广州：羊城（2021 辽宁）　成都：蓉城（2021 辽宁）　南京：金陵（2022 福建）　合肥：庐州（2021 重庆）　桂：广西（2021 山东）　江南话：江浙话（2023 福建）
              </td>
            </tr>
            <tr>
              <td><b>历史人物本名与庙号/谥号</b></td>
              <td data-label="高频真题词对">
                刘彻：汉武帝（2021 重庆）　朱棣：明成祖（2021 重庆）　赵匡胤：宋太祖（2021 重庆）
              </td>
            </tr>
            <tr>
              <td><b>动植物学名与俗称</b></td>
              <td data-label="高频真题词对">
                西红柿：番茄（2020 安徽）　考拉：树袋熊（2022 浙江）　益母草：红花艾（2023 内蒙古）　银杏：公孙木（2022 青海）　杜鹃花：映山红（2021 山东）　牵牛花：喇叭花（2020 联考）　荷花：芙蕖 / 菡萏（2019 四川）　矮瓜：茄子（2016 四川）　芝麻：脂麻（2015 吉林）
              </td>
            </tr>
            <tr>
              <td><b>外来音译与学科术语</b></td>
              <td data-label="高频真题词对">
                马达：发动机（2020 安徽）　引擎：发动机（2024 河南）　分母：除数（2019 国考）　百分比：百分率（2024 重庆）
              </td>
            </tr>
            <tr>
              <td><b>民俗别称与日常同义</b></td>
              <td data-label="高频真题词对">
                属相：生肖（2024 国考）　纸鸢：风筝（2023 湖北）　牙婆：人贩子（2024 河北）　夜宵：宵夜（2022 福建）　生日：生辰（2022 福建）　岳父：泰山（2022 浙江）　乞巧节：七夕节（2020 联考）　犬子：儿子（2015 江西）
              </td>
            </tr>
          </tbody>
        </DataTable>
        <Callout variant="key">
          <b>五大高频来源规律：</b>地名别称简称、历史人物庙号与本名、动植物学名俗名、外来语音译、民俗古今称谓。
        </Callout>
      </Block>
    </>
  )
}
