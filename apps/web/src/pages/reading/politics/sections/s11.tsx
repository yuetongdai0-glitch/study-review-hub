import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Frame, Memo, Mnemonic } from '../mem'

/**
 * 十一、化学常识
 *
 * @returns 该节正文。
 */
export default function S12(): ReactElement {
  return (
    <>
      <Callout variant="key">化学只考两件事：<b>元素之「最」</b>与<b>物质俗称 / 用途</b>。把下面两张表背下来，化学常识基本满分。</Callout>
      <Memo title="化学两件事：之最 + 俗称" sub="化学常识只有两问：这是哪个元素的「最」？这个物质的俗称是什么、干什么用？">
        <Frame
          cells={[
            { k: '氢', v: '宇宙最多 · 密度最小' },
            { k: '碳', v: '化合物种类最多 · 构成细胞最基本', hot: true },
            { k: '氮', v: '空气最多（78%）' },
            { k: '氧', v: '人体/海洋/地壳最多', hot: true },
            { k: '硫', v: '酸雨主因（pH<5.6）' },
            { k: '硅', v: '半导体 · 芯片 · 光导纤维' },
          ]}
          caption="六个元素就是六个「最」，几乎每年考一个。含量排序：人体 氧>碳>氢>氮>钙；地壳 氧>硅>铝>铁；海洋 氧>氢>氯>钠。"
        />
        <Mnemonic
          title="三大气体分工"
          verse={<>氧气<em>助燃供给呼吸</em>，氮气<em>不活泼保鲜</em>，二氧化碳<em>灭火干冰降雨</em>。</>}
          note={<>CO 与血红蛋白结合致<b>煤气中毒</b>（不是 CO₂）；干冰是<b>固态 CO₂</b>，用于低温保存、舞台烟雾、人工降雨；臭氧 O₃ 强氧化性、吸收紫外线。</>}
        />
        <Mnemonic
          title="俗称七连"
          hot
          verse={<>火碱烧碱苛性钠＝<em>NaOH</em>，纯碱苏打＝<em>Na₂CO₃</em>，小苏打＝<em>NaHCO₃</em>，熟石灰＝<em>Ca(OH)₂</em>，生石灰＝<em>CaO</em>，水银＝<em>Hg</em>，干冰＝<em>CO₂</em>。</>}
          note={<>「烧碱不是碱、纯碱不是碱」——<b>NaOH 是碱，Na₂CO₃ 是盐</b>。这是化学最经典的坑。澄清石灰水是 Ca(OH)₂ 溶液，专门用来<b>检验 CO₂</b>。</>}
        />
        <Mnemonic
          title="有机物四个"
          verse={<>甲烷<em>最简单</em>，乙烯<em>催熟</em>，乙醇<em>75% 消毒</em>，甲醛<em>福尔马林</em>。</>}
          note={<>甲烷＝天然气、沼气、瓦斯主要成分；乙烯是<b>植物激素</b>；医用酒精体积浓度约 <b>75%</b>（不是越高越好，95% 用于器械消毒）；福尔马林＝<b>35%–40% 甲醛水溶液</b>。</>}
        />
      </Memo>
      
            <Block>
              <BlockTitle>1. 非金属元素：五组「最」</BlockTitle>
              <PointList>
                <li><b>氢</b>：宇宙中含量最多的元素，元素周期表第一个；氢气密度最小、极易燃烧。</li>
                <li><b>碳</b>：形成化合物种类最多的元素，构成细胞最基本的元素；CO 与血红蛋白结合致煤气中毒；干冰（固态 CO₂）用于制冷、人工降雨、舞台烟雾。</li>
                <li><b>氮</b>：空气中含量最多的元素（空气 78% 氮气、21% 氧气）；氮气化学性质不活泼，用作防腐剂、安全气囊；液氮汽化吸热可作制冷剂。</li>
                <li><b>氧</b>：<b>人体、海洋、地壳中含量最多的元素</b>；臭氧（O₃）强氧化性，可杀菌消毒，臭氧层吸收紫外线。</li>
                <li><b>硫</b>：SO₂ 是酸雨主因（pH＜5.6），有漂白性。</li>
                <li><b>硅</b>：半导体材料，用于芯片、太阳能电池；<b>二氧化硅（SiO₂）</b>用于玻璃、光导纤维。</li>
                <li>含量排序（<b>先看中文记顺序，括号里是对应元素符号</b>）：
                  <br />· <b>人体</b>：<b>氧 ＞ 碳 ＞ 氢 ＞ 氮 ＞ 钙</b>（O ＞ C ＞ H ＞ N ＞ Ca）
                  <br />· <b>地壳</b>：<b>氧 ＞ 硅 ＞ 铝 ＞ 铁</b>（O ＞ Si ＞ Al ＞ Fe）
                  <br />· <b>海洋</b>：<b>氧 ＞ 氢 ＞ 氯 ＞ 钠</b>（O ＞ H ＞ Cl ＞ Na）</li>
                <li>非真空食品袋内的气体通常是二氧化碳或氮气。液氮由液体变为气体时，汽化过程会吸收热量，可作用制冷剂。</li>
                <li><b>酸雨的形成</b>是自然因素与人为因素共同作用的结果，其中人为因素是主导。主要污染物为二氧化硫（SO₂）和氮氧化物（如NO、NO₂）。</li>
              </PointList>
              <Callout variant="tip"><b>「最多的元素」三连问：</b>宇宙最多＝氢；地壳/人体/海洋最多＝氧；空气最多＝氮。三个答案各不相同，每年都考。</Callout>
            </Block>
            <Example>
              <ExampleHeader>📝 例题60 · 非金属（小黑母题）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>下列关于非金属物质的说法，错误的是：</ExampleQuestion>
                <ExampleOptions>A.氢是宇宙中含量最多的元素，也是周期表第一个元素<br />B.碳是形成化合物种类最多的元素<br />C.氮是人体、海洋和地壳中含量最多的元素<br />D.除金外的所有金属都能和氧反应生成金属氧化物</ExampleOptions>
                <ExampleAnswer><b>解析：</b>C 错。人体、海洋、地壳中含量最多的元素是<b>氧</b>，氮是<b>空气</b>中最多的元素。<br /><span className="correct">答案：C</span></ExampleAnswer>
              </ExampleBody>
            </Example>
      
            <Block>
              <BlockTitle>2. 金属元素</BlockTitle>
              <DataTable>
                <thead><tr><th>金属</th><th>核心特点 /「之最」</th><th>高频考点与用途</th></tr></thead><tbody>
                <tr><td data-label="金属"><b>钛</b></td><td data-label="核心特点 /「之最」">「<b>太空金属</b>」，耐高低温、抗酸碱、高强低密</td><td data-label="高频考点与用途">钛合金用于人造骨骼、飞机火箭结构件</td></tr>
                <tr><td data-label="金属"><b>铁</b></td><td data-label="核心特点 /「之最」">应用最广；铁粉可作「双吸剂」（吸氧吸水）</td><td data-label="高频考点与用途">生铁含碳 2.11%–4.3%（硬脆），钢含碳 0.02%–2.11%（韧）；不锈钢含铬 12%–30%</td></tr>
                <tr><td data-label="金属"><b>铜</b></td><td data-label="核心特点 /「之最」">纯铜紫红色，导电导热极佳，人类最早使用的金属</td><td data-label="高频考点与用途">黄铜（锌）、白铜（镍）、<b>青铜（锡/铝，最早出现的合金）</b></td></tr>
                <tr><td data-label="金属"><b>钙</b></td><td data-label="核心特点 /「之最」"><b>人体内含量最多</b>的金属元素</td><td data-label="高频考点与用途">主要存在于骨骼与牙齿中</td></tr>
                <tr><td data-label="金属"><b>汞</b></td><td data-label="核心特点 /「之最」">俗称水银，<b>常温唯一液态金属</b>，熔点最低</td><td data-label="高频考点与用途">温度计、气压计等（有毒）</td></tr>
                <tr><td data-label="金属"><b>铝</b></td><td data-label="核心特点 /「之最」"><b>地壳中含量最多</b>的金属元素</td><td data-label="高频考点与用途">纯铝导热好、强度低、耐磨差，多以铝合金形式使用</td></tr>
              </tbody></DataTable>
            </Block>
            <Example>
              <ExampleHeader>📝 例题61 · 金属（小黑母题）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>下列关于金属材料的说法，错误的是：</ExampleQuestion>
                <ExampleOptions>A.钛合金可用于制造飞机、火箭结构件<br />B.青铜是金属冶铸史上最早出现的合金<br />C.汞是常温常压下唯一呈液态的金属<br />D.人体中含量最高的金属元素是铁</ExampleOptions>
                <ExampleAnswer><b>解析：</b>D 错。人体中含量最高的金属元素是<b>钙</b>，铁是微量元素。<br /><span className="correct">答案：D</span></ExampleAnswer>
              </ExampleBody>
            </Example>
      
            <Block>
              <BlockTitle>3. 酸、碱、盐（常见俗称）</BlockTitle>
              <DataTable>
                <thead><tr><th>物质</th><th>化学式</th><th>俗称 / 用途</th></tr></thead><tbody>
                <tr><td data-label="物质">氢氧化钠</td><td data-label="化学式">NaOH</td><td data-label="俗称 / 用途"><b>火碱、烧碱、苛性钠</b>；干燥中性/碱性气体</td></tr>
                <tr><td data-label="物质">氢氧化钙</td><td data-label="化学式">Ca(OH)₂</td><td data-label="俗称 / 用途"><b>熟石灰、消石灰</b>；澄清石灰水检验 CO₂；改良酸性土壤、波尔多液</td></tr>
                <tr><td data-label="物质">碳酸钠</td><td data-label="化学式">Na₂CO₃</td><td data-label="俗称 / 用途"><b>苏打、纯碱</b>（是盐不是碱）</td></tr>
                <tr><td data-label="物质">碳酸氢钠</td><td data-label="化学式">NaHCO₃</td><td data-label="俗称 / 用途"><b>小苏打</b>；膨松剂、治胃酸过多</td></tr>
                <tr><td data-label="物质">氯化钠</td><td data-label="化学式">NaCl</td><td data-label="俗称 / 用途">食盐主要成分</td></tr>
                <tr><td data-label="物质">亚硝酸钠</td><td data-label="化学式">NaNO₂</td><td data-label="俗称 / 用途">腌制食品，过量有毒，可生成致癌的亚硝胺</td></tr>
                <tr><td data-label="物质">碳酸镁</td><td data-label="化学式">MgCO₃</td><td data-label="俗称 / 用途">耐火保温材料、干燥剂；运动员防滑粉</td></tr>
              </tbody></DataTable>
              <PointList>
                <li>pH＜7 酸性（越小越酸）；pH＞7 碱性；pH＝7 中性。</li>
                <li><b>酸的通性</b>：使石蕊变红、与碱/碱性氧化物反应、与活泼金属反应放出氢气。</li>
                <li><b>碱的通性</b>：使石蕊变蓝、酚酞变红、与酸/酸性氧化物反应。</li>
                <li>浓硫酸稀释：<b>把浓硫酸沿器壁缓缓注入水中</b>并搅拌（不能反向）。</li>
</PointList>
            </Block>
            <Example>
              <ExampleHeader>📝 例题62 · 酸碱盐（小黑母题）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>下列化学物质与俗称对应错误的是：</ExampleQuestion>
                <ExampleOptions>A.碳酸钠——苏打<br />B.碳酸氢钠——小苏打<br />C.氢氧化钠——火碱<br />D.氧化钠——苛性钠</ExampleOptions>
                <ExampleAnswer><b>解析：</b>D 错。苛性钠是<b>氢氧化钠（NaOH）</b>，氧化钠是 Na₂O。<br /><span className="correct">答案：D</span></ExampleAnswer>
              </ExampleBody>
            </Example>
      
            <Block>
              <BlockTitle>4. 有机化合物</BlockTitle>
              <PointList>
                <li><b>甲烷（CH₄）</b>：最简单的有机物，天然气、沼气、瓦斯的主要成分。</li>
                <li><b>乙烯（C₂H₄）</b>：植物激素，<b>催熟</b>水果。</li>
                <li><b>乙醇（C₂H₅OH）</b>：医用酒精体积浓度约 <b>75%</b>（95% 用于器械消毒）；工业酒精含甲醇，有毒；酒越陈越香是因为生成<b>乙酸乙酯</b>。</li>
                <li><b>甲醛（HCHO）</b>：强烈刺激性，装修污染；福尔马林＝35%–40% 甲醛水溶液，用于防腐消毒。</li>
                <li>新制的酒存放期间，酒里的醛不断氧化为羧酸，而羧酸再和酒精发生酯化反应，生成具有芳香气味的乙酸乙酯。时间越久，就有越多的乙酸乙酯生成，因此酒越陈越香。</li>
              </PointList>
              <Callout variant="warn">「放盆水除甲醛」是错的——甲醛虽溶于水，但室内浓度极低、接触面积小，实际无效；正确做法是<b>通风</b>。</Callout>
            </Block>
            <Example>
              <ExampleHeader>📝 例题63 · 有机物（小黑母题）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>关于酒精的说法，不正确的是：</ExampleQuestion>
                <ExampleOptions>A.酒精能与水以任意比互溶<br />B.医疗上常用体积分数 70%–75% 的乙醇作消毒剂<br />C.工业酒精的成分以甲醇为主，含有少量乙醇<br />D.酒精按生产方法可分为发酵法酒精和合成法酒精</ExampleOptions>
                <ExampleAnswer><b>解析：</b>C 把主次说反了。工业酒精<b>以乙醇为主</b>，含少量甲醇等杂质。<br /><span className="correct">答案：C</span></ExampleAnswer>
              </ExampleBody>
            </Example>
    </>
  )
}
