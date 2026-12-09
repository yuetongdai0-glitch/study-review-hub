import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, PointList } from '@/components/content'
import { Memo, Mnemonic } from '../mem'

/**
 * 二十、数字与「第一 / 最」速记（考前 30 分钟）
 *
 * @returns 该节正文。
 */
export default function S21(): ReactElement {
  return (
    <>
      <Callout variant="key">这一节不讲解，只罗列。考前只看这三块：<b>法律数字</b>、<b>时间节点</b>、<b>「第一 / 最」</b>。</Callout>
      <Memo title="考前 30 分钟：三串数字" sub="这一节不讲解，只背。三串数字：法律期限、周年节点、「第一 / 最」。建议直接背下面这四条口诀，进考场前 5 分钟再看一遍。">
        <Mnemonic
          title="法律期限一串"
          hot
          verse={<>复议<em>60 日</em>，起诉<em>6 月</em>，时效<em>3 年</em>（最长 <em>20 年</em>），离婚冷静<em>30 日</em>，定金<em>20%</em>，治安<em>6 月</em>，处罚追责<em>2 年</em>。</>}
          note={<>易混对：<b>复议 60 日 vs 起诉 6 个月</b>（一个按天一个按月）；<b>治安追究 6 个月 vs 行政处罚追责 2 年</b>；<b>诉讼时效 3 年 vs 最长 20 年</b>。</>}
        />
        <Mnemonic
          title="年龄一串"
          verse={<>民法 <em>8 / 16 / 18</em>；刑法 <em>12 / 14 / 16 / 18 / 75</em>；结婚 <em>男 22 女 20</em>；选举 <em>18</em>；治安不执行拘留 <em>14–16 / 16–18 初次 / 70 以上 / 怀孕哺乳</em>。</>}
          note={<>最容易错：<b>民法 8 岁是限制、刑法 12 岁是起算</b>；<b>结婚年龄男 22 女 20</b>（不是男 20 女 18）。</>}
        />
        <Mnemonic
          title="比例一串"
          verse={<>修宪<em>全体 2/3</em>，提议<em>1/5</em>；普通法律<em>过半数</em>；定金<em>20%</em>；增值税<em>13%</em>；赤字率红线<em>3%</em>。</>}
          note={<>「全体代表」这三个字是题眼——写成「出席代表」就错。</>}
        />
        <Mnemonic
          title="「第一 / 最」一串"
          hot
          verse={<>第一部诗歌总集<em>诗经</em>，第一部纪传体通史<em>史记</em>，第一部编年体<em>春秋</em>，最早农书<em>氾胜之书</em>，最大淡水湖<em>鄱阳湖</em>，最大盆地<em>塔里木</em>，最长河流<em>长江</em>。</>}
          note={<>历史「第一」按载体记：<b>诗→诗经，史→史记（纪传体通史），春秋（编年体）</b>；地理「最」按类别记：<b>湖→鄱阳，盆地→塔里木，河→长江，沙漠→塔克拉玛干</b>。</>}
        />
      </Memo>
      
            <Block>
              <BlockTitle>1. 法律数字（一张表全收）</BlockTitle>
              <DataTable>
                <thead><tr><th>数字</th><th>对应规则</th></tr></thead><tbody>
                <tr><td data-label="数字">8 / 18 / 16</td><td data-label="对应规则">民事行为能力：＜8 无、8–18 限制、≥18 完全、16 以上以劳动收入为主视为完全</td></tr>
                <tr><td data-label="数字">3 年 / 20 年</td><td data-label="对应规则">普通诉讼时效 / 最长保护期间</td></tr>
                <tr><td data-label="数字">30 日</td><td data-label="对应规则">效力待定催告期；离婚冷静期</td></tr>
                <tr><td data-label="数字">90 日 / 1 年 / 5 年</td><td data-label="对应规则">重大误解撤销 / 欺诈胁迫显失公平撤销 / 撤销权最长期间</td></tr>
                <tr><td data-label="数字">20%</td><td data-label="对应规则">定金上限（超过部分不产生定金效力）</td></tr>
                <tr><td data-label="数字">1 年</td><td data-label="对应规则">遗失物招领公告期满归国家</td></tr>
                <tr><td data-label="数字">12 / 14 / 16 / 18 / 75</td><td data-label="对应规则">刑责年龄节点</td></tr>
                <tr><td data-label="数字">3 个月–2 年 / 1–6 个月 / 6 个月–15 年</td><td data-label="对应规则">管制 / 拘役 / 有期徒刑</td></tr>
                <tr><td data-label="数字">5 年</td><td data-label="对应规则">一般累犯期限</td></tr>
                <tr><td data-label="数字">80 mg/100ml</td><td data-label="对应规则">醉驾标准（危险驾驶罪）</td></tr>
                <tr><td data-label="数字">2 年 / 5 年 / 6 个月</td><td data-label="对应规则">行政处罚追责时效 / 涉生命健康金融安全 / 治安处罚时效</td></tr>
                <tr><td data-label="数字">200 元 / 3000 元</td><td data-label="对应规则">简易程序罚款上限（公民 / 法人组织）</td></tr>
                <tr><td data-label="数字">5 日 / 7 日</td><td data-label="对应规则">听证申请 / 听证通知</td></tr>
                <tr><td data-label="数字">20 + 10 日</td><td data-label="对应规则">行政许可决定期限（可延长 10 日）</td></tr>
                <tr><td data-label="数字">60 日 / 5 日 / 60 日</td><td data-label="对应规则">复议申请 / 受理审查 / 作出决定</td></tr>
                <tr><td data-label="数字">1/5 提议、2/3 通过</td><td data-label="对应规则">宪法修改</td></tr>
                <tr><td data-label="数字">18 周岁</td><td data-label="对应规则">选举权年龄；未成年人性侵赔偿时效起算</td></tr>
                <tr><td data-label="数字">分居满 2 年</td><td data-label="对应规则">诉讼离婚的法定情形之一</td></tr>
                <tr><td data-label="数字">1928 / 1945</td><td data-label="对应规则">中共六大（唯一在国外召开）/ 中共七大（毛泽东思想写入党章）</td></tr>
                <tr><td data-label="数字">2027 年</td><td data-label="对应规则">建军一百年奋斗目标（国防和军队现代化）</td></tr>
                <tr><td data-label="数字">1.45 万亿斤 / 67% / 80% / 98%</td><td data-label="对应规则">农业农村现代化 2030 年四项指标</td></tr>
                <tr><td data-label="数字">140.19 万亿 / 1.43 万亿斤 / 67.9%</td><td data-label="对应规则">2025 年 GDP 总量 / 粮食产量 / 常住人口城镇化率</td></tr>
                <tr><td data-label="数字">4.5%–5% / 5.5% / 2% / 4%</td><td data-label="对应规则">2026 年经济增速 / 调查失业率 / CPI 涨幅 / 赤字率</td></tr>
              </tbody></DataTable>
            </Block>
      
            <Block>
              <BlockTitle>2. 时间节点（周年最容易考）</BlockTitle>
              <DataTable>
                <thead><tr><th>年份</th><th>事件</th></tr></thead><tbody>
                <tr><td data-label="年份">1840 / 1842</td><td data-label="事件">鸦片战争 / 《南京条约》</td></tr>
                <tr><td data-label="年份">1894 / 1895</td><td data-label="事件">甲午战争 / 《马关条约》；兴中会成立</td></tr>
                <tr><td data-label="年份">1901</td><td data-label="事件">《辛丑条约》</td></tr>
                <tr><td data-label="年份">1911 / 1912</td><td data-label="事件">武昌起义 / 中华民国成立、《临时约法》</td></tr>
                <tr><td data-label="年份">1919 / 1921</td><td data-label="事件">五四运动 / 中共成立</td></tr>
                <tr><td data-label="年份">1927 / 1935 / 1937 / 1945 / 1949</td><td data-label="事件">三大起义与井冈山 / 遵义会议 / 七七事变 / 抗战胜利 / 新中国成立</td></tr>
                <tr><td data-label="年份">1954 / 1982</td><td data-label="事件">第一部社会主义宪法 / 现行宪法</td></tr>
                <tr><td data-label="年份">2003 / 2008 / 2020 / 2024</td><td data-label="事件">神五首次载人 / 神七首次出舱 / 嫦娥五号采样返回 / 嫦娥六号月背采样</td></tr>
              </tbody></DataTable>
            </Block>
      
            <Block>
              <BlockTitle>3. 「第一 / 唯一 / 最」清单</BlockTitle>
              <PointList>
                <li>第一部诗歌总集《诗经》；第一部浪漫主义诗歌总集《楚辞》；第一首长篇政治抒情诗《离骚》。</li>
                <li>第一部纪传体通史《史记》；第一部编年体通史《资治通鉴》；第一部纪传体断代史《汉书》；第一部国别体《国语》。</li>
                <li>第一部长篇历史小说《三国演义》；第一部文人独立创作的长篇章回小说《金瓶梅》；文言短篇巅峰《聊斋志异》。</li>
                <li>第一部系统成文法典《法经》；第一部完整药物学著作《神农本草经》；世界上最早由国家颁行的药典《唐本草》。</li>
                <li>世界上最早的军事著作《孙子兵法》；世界上现存最古老的山水画《游春图》；现存最古老纸本中国画《五牛图》。</li>
                <li>中国最长河流长江；含沙量最大黄河；最长内流河塔里木河；唯一注入北冰洋额尔齐斯河；最大淡水湖鄱阳湖；最大咸水湖青海湖；最低湖泊艾丁湖。</li>
                <li>最大盆地塔里木；最高盆地柴达木；最低盆地四川；最大平原东北平原；最高高原青藏高原；最平坦高原内蒙古高原。</li>
                <li>世界最大稀土矿白云鄂博；世界最大单口径射电望远镜 FAST（中国天眼）。</li>
              </PointList>
            </Block>
    </>
  )
}
