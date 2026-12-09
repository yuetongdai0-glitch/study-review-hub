import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Mnemonic } from '../mem'

/**
 * 二十二、考场策略与 21 天计划
 *
 * @returns 该节正文。
 */
export default function S23(): ReactElement {
  return (
    <>
      <Callout variant="key">常识的正确率不是「知识量」决定的，而是<b>做题节奏 + 排除能力</b>决定的。20 题常识，建议 <b>10–12 分钟</b>做完，平均 30–35 秒一题。</Callout>
      
            <Block>
              <BlockTitle>1. 考场四条纪律</BlockTitle>
              <PointList>
                <li><b>先做会做的</b>：一轮扫过去，30 秒内没思路的直接标记跳过，不要在一道题上耗 2 分钟。</li>
                <li><b>「绝对化」多半错</b>：出现「唯一」「全部」「都」「必须」「一律」时提高警惕（但法律条文里的「应当」是真的）。</li>
                <li><b>「偷换主体」最常见</b>：把「党」换成「政府」、把「人大」换成「政协」、把「司法」换成「执法」，都是标准错项。</li>
                <li><b>「本省/本地」优先</b>：省考常考本省地理、历史人物、非遗；考前 1 天专门看本省概况。</li>
                <li><b>不会就选「最像政策原文」的</b>：政治理论题里，表述最规范、最接近文件语言的选项正确率最高。</li>
              </PointList>
            </Block>
            <Example>
              <ExampleHeader>📝 例题113 · 综合判断（小黑母题风格）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>某题选项：A.「党的领导制度是我国的根本政治制度」B.「人民代表大会制度是我国的根本政治制度」C.「政协是我国的国家机关」D.「法治社会是全面依法治国的重点任务和主体工程」。正确答案是：</ExampleQuestion>
                <ExampleOptions>A　B　C　D</ExampleOptions>
                <ExampleAnswer><b>解析：</b>A 混了「根本领导制度」；C 政协不是国家机关；D 法治政府才是重点任务和主体工程。<br /><span className="correct">答案：B</span></ExampleAnswer>
              </ExampleBody>
            </Example>
      
            <Block>
              <BlockTitle>2. 21 天计划（可直接照做）</BlockTitle>
              <DataTable>
                <thead><tr><th>阶段</th><th>天数</th><th>任务</th></tr></thead><tbody>
                <tr><td data-label="阶段">搭框架</td><td data-label="天数">D1–D3</td><td data-label="任务">本页 一～三（政治理论）+ 二十、数字速记，每天 1 个模块，只记加粗结论</td></tr>
                <tr><td data-label="阶段">攻法律</td><td data-label="天数">D4–D7</td><td data-label="任务">十六～十九（民法/刑法/行政法/宪法），每天 1 节 + 当天例题全做</td></tr>
                <tr><td data-label="阶段">补文史</td><td data-label="天数">D8–D11</td><td data-label="任务">六～九（古代史/近现代史/文学/文化），用表格横向对比记</td></tr>
                <tr><td data-label="阶段">补科技</td><td data-label="天数">D12–D14</td><td data-label="任务">十～十三（物理/化学/生物医学/生活高新），只记「一句话原理」</td></tr>
                <tr><td data-label="阶段">补经济地理</td><td data-label="天数">D15–D16</td><td data-label="任务">十四～十五，重点 GDP、通胀、汇率、秦岭淮河、中国之最</td></tr>
                <tr><td data-label="阶段">排坑</td><td data-label="天数">D17–D19</td><td data-label="任务">只看二十一（四张表），错一题回填一处；配合《排坑手册》原书</td></tr>
                <tr><td data-label="阶段">套卷</td><td data-label="天数">D20</td><td data-label="任务">限时 12 分钟做 20 题常识，统计错题类型（知识型 / 排除型 / 粗心型）</td></tr>
                <tr><td data-label="阶段">考前</td><td data-label="天数">D21</td><td data-label="任务">只看二十（数字）+ 二十一（排坑），不做新题</td></tr>
              </tbody></DataTable>
              <Callout variant="tip"><b>每天 40 分钟的结构：</b>15 分钟看本页 → 15 分钟做例题 → 10 分钟口述复述（合上页面，把这一节的 5 个关键词说出来）。口述比默读有效得多。</Callout>
            </Block>
    
      <Block>
        <BlockTitle>3. 一页纸口诀总表（背这一张就够）</BlockTitle>
        <Callout variant="tip">下面 20 条是前 20 节的口诀汇总。<b>第一遍只背加粗的框架词，第二遍连解释一起看</b>。建议打印或截图，睡前扫一遍。</Callout>
        <Mnemonic
          title="政治理论五条"
          hot
          verse={<>五位一体（经政文社生）、四个全面（现代化·改革·法治·治党）、四个自信（道理制文）、两步走（2035 基本·中叶建成）、六个必须坚持（人自守问系天）。</>}
          note={<>六个必须坚持＝人民至上、自信自立、守正创新、问题导向、系统观念、胸怀天下。口诀：<b>「人自守，问系天」</b>。</>}
        />
        <Mnemonic
          title="分论五条"
          hot
          verse={<>新发展理念（创协绿开共）、新发展格局（内循环·自立自强·统一大市场）、全过程民主（本质·载体·形式·体现）、共同富裕（三帽子）、民生三句（就业本·分配源·社保网）。</>}
          note={<>新发展理念五个词对应：动力、不平衡、人与自然、内外联动、公平正义——<b>问「解决什么问题」就按这个顺序答</b>。</>}
        />
        <Mnemonic
          title="马原两条"
          verse={<>辩证法（两点：联系发展 + 三规律：对立统一·量变质变·否定之否定）；三决定（物质定意识、实践定认识、存在定意识）。</>}
          note={<>三个「揭示」不能换：对立统一＝源泉动力，量变质变＝形式状态，否定之否定＝方向道路。</>}
        />
        <Mnemonic
          title="政经一条链"
          verse={<>商品 → 二因素 → 劳动二重性 → 社会必要劳动时间 → 货币 → 资本 → 剩余价值。</>}
          note={<>具体劳动造使用价值，抽象劳动成价值；价值量与<b>社会</b>劳动生产率成反比，与个别无关。</>}
        />
        <Mnemonic
          title="历史两条轴"
          hot
          verse={<>古代：夏商周·秦汉·南北·隋唐·宋元·明清；近代：1840·1911·1919·1921·1927·1935·1937·1945·1949。</>}
          note={<>四个不平等条约程度递进：开始沦为 → 进一步加深 → 大大加深 → 完全陷入。</>}
        />
        <Mnemonic
          title="文学四条线"
          verse={<>诗（诗经楚辞唐诗）、词（苏辛柳李）、曲（元曲四家 + 明清戏曲）、小说（四大奇书 + 四大名著）。</>}
          note={<>四个「第一」：诗经（诗歌总集）、楚辞（浪漫主义）、三国（长篇历史）、金瓶梅（文人独立创作）。</>}
        />
        <Mnemonic
          title="科技三条"
          verse={<>物理（现象对应原理）、化学（之最 + 俗称）、生物（激素—病、维生素—病、急救—顺序）。</>}
          note={<>化学俗称七连：火碱 NaOH、纯碱 Na₂CO₃、小苏打 NaHCO₃、熟石灰 Ca(OH)₂、生石灰 CaO、水银 Hg、干冰 CO₂。</>}
        />
        <Mnemonic
          title="经济一条主线"
          hot
          verse={<>通胀 → 紧缩（加息减支多税）；通缩 → 扩张（降息增支减税）。</>}
          note={<>货币政策四工具＝准备金率、再贴现率、公开市场业务、基准利率；财政政策四工具＝税收、国债、政府购买、转移支付。</>}
        />
        <Mnemonic
          title="地理三张表"
          verse={<>三级阶梯两条线、四大高原四句话、秦岭—淮河一条线（1 月 0℃·800 mm）。</>}
          note={<>物候四节气＝惊蛰、清明、小满、芒种——这个分类最爱考。</>}
        />
        <Mnemonic
          title="法律四轴"
          hot
          verse={<>民法（8/16/18 + 3 年/20 年）、刑法（12/14/16/18/75 + 四形态）、行政（60 日/5 日/60 日/6 月）、宪法（1/5 提议、2/3 通过）。</>}
          note={<>四个轴各有一个「最爱改的词」：民法的「全体」、刑法的「犯罪时」、行政的「60 日 vs 6 个月」、宪法的「全体代表 2/3」。</>}
        />
      </Block>
    </>
  )
}
