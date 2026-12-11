import type { ReactElement } from 'react'
import { Example, ExampleAnswer, ExampleQuestion } from '@/components/content'

export default function Lec6(): ReactElement {
  return (
    <>
      <h3>一、语句排序是“纸老虎”：三步解题流程</h3>
      <div className="vg-card">
        <div className="vg-card-title">抓句间内在逻辑，全程结合选项对比 <span className="vg-badge">绝不自己盲排 6 句话</span></div>
        <div className="vg-grid-3">
          <div className="vg-mini">
            <strong>第一步：定首尾句</strong>
            看选项首句/尾句分布，优先排除<b>不适合作首句</b>的句子；首句纠结就看尾句（总结句、对策句常做尾句）。
          </div>
          <div className="vg-mini">
            <strong>第二步：找捆绑集团</strong>
            ① <b>指代词捆绑</b>（这/这些/它们/其，复数指代词前必有多个对象）；<br />
            ② <b>关联词捆绑</b>（虽然…但是、不仅…而且、也、然而），<b>一定结合选项看哪两句可能相连</b>！
          </div>
          <div className="vg-mini">
            <strong>第三步：确定先后顺序</strong>
            ① <b>时间顺序</b>（前提：话题一致）；<br />
            ② <b>逻辑顺序</b>：总→分、提出问题→解决问题、宏观思路→具体行动、程度递进（甚至）。
          </div>
        </div>
        <div className="vg-pitfall">
          <b>两大必防陷阱 + 验证策略：</b><br />
          1. <b>“近年来 / 随着”新坑：</b>近年真题常在“近年来”后暗藏<b>“也 / 然而”</b>，不能只看“近年来”就无脑定首句！<br />
          2. <b>不适合作首句三类：</b>① 指代不明的指代词（这些人/其中/这类）；② 关联词后半部分（也/而/但/所以）；③ 举例子（如/比如）。<br />
          3. <b>验证规则：</b>只靠 <b>1 个线索</b>直接出答案时，务必通读验证前后逻辑是否顺畅；若靠 <b>2–4 个独立线索</b>互相印证排除，考场可直接跳过通读省时间。
        </div>
      </div>

      <h3>二、第 6 讲精选真题演练</h3>

      <Example>
        <div className="example-tag">例 1 · 2024 贵州 · 首句下定义 + 尾句“所以”总结</div>
        <ExampleQuestion>
          <p>①而一些飞鸟会凭借着敏锐的感知能力发现这一变化<br />
          ②为了逃生，这些动物就会表现出异常的举动<br />
          ③地震发生之前发出的次声波，能够被许多动物提前感知到<br />
          ④地震出现之前，地球的磁场也会发生变化<br />
          ⑤地震的出现，是板块随着时间的推移，进行不断的挤压和碰撞下形成的自然现象<br />
          ⑥所以在地震来临之前，鸟类就会因为磁场的变化，而率先感知到了危险，并做出异于平常的行为</p>
          <p className="q-stem">将以上 6 个句子重新排列，语序正确的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> ⑤③②④①⑥</li>
            <li><b>B.</b> ⑤④①⑥③②</li>
            <li><b>C.</b> ③②④①⑥⑤</li>
            <li><b>D.</b> ③⑤⑥①④②</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">首尾</span><div className="st-v">对比首句 ③ 与 ⑤：⑤ 给“地震”下定义引出话题，比 ③ 具体讲地震前次声波更适合作首句，排 C、D。</div></div>
            <div className="ex-step"><span className="st-k">顺序</span><div className="st-v">对比 A、B：④ 中出现“也会发生变化”，说明前面必须先有一种变化（③ 动物感知次声波 → ② 异常举动），故 ③② 在 ④ 之前；且 ⑥“所以”总结作尾句更恰当。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">⑤ 引出 → ③② 次声波 → ④①⑥ 磁场与飞鸟。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 2 · 2024 国考 · 首句问题引入 + 尾句对策收束</div>
        <ExampleQuestion>
          <p>①当前，我国荒漠化、沙化土地治理呈现出“整体好转、改善加速”的良好态势，但沙化土地面积大、分布广、程度重、治理难的基本面尚未根本改变<br />
          ②现实表明，我国荒漠化防治和防沙治沙工作形势依然严峻<br />
          ③我国是世界上荒漠化最严重的国家之一，荒漠化土地主要分布在三北地区，而且荒漠化地区与经济欠发达区、少数民族聚居区等高度耦合<br />
          ④荒漠化、风沙危害和水土流失导致的生态灾害，制约着三北地区经济社会发展，对中华民族的生存、发展构成挑战<br />
          ⑤我们要充分认识防沙治沙工作的长期性、艰巨性、反复性和不确定性，进一步提高站位，增强使命感和紧迫感<br />
          ⑥这两年，受气候变化异常影响，我国北方沙尘天气次数有所增加</p>
          <p className="q-stem">将以上 6 个句子重新排列，语序正确的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> ①③⑥⑤②④</li>
            <li><b>B.</b> ②⑤⑥①④③</li>
            <li><b>C.</b> ④①③②⑥⑤</li>
            <li><b>D.</b> ③④①⑥②⑤</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">首句</span><div className="st-v">对比 ①②③④：③ 先介绍“我国荒漠化现状与分布”，④ 承接三北地区危害，①② 均已进入“治理/防治”阶段，逻辑上先有现状问题（③④），再谈治理（①②），一击锁定 D。</div></div>
            <div className="ex-step"><span className="st-k">尾句</span><div className="st-v">再看尾句：⑤“我们要充分认识……”为对策收尾，比 ③④ 阐述问题更适合做尾句，排除 A、B；C 中 ④ 在 ③ 之前倒置。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">现状 ③④ → 治理与严峻形势 ①⑥② → 对策 ⑤。<span className="ans-pill">选 D</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 3 · 2023 山东 · 关联词“也”排除首句 + “如”举例捆绑</div>
        <ExampleQuestion>
          <p>①流亡到江南的侨姓士族，也不可避免面临私家藏书的散失<br />
          ②永嘉之乱导致的文献典籍流失非常严重<br />
          ③西晋荀勖《中经新簿》著录秘阁藏书有 29945 卷，东晋之初“渐更鸠聚”，仅存 3014 卷，这是朝廷藏书流失的情况<br />
          ④如藏书丰富的张嶷、傅颖根两家，永嘉之乱中“避难南行”，最初携带不少书籍，由于逃难不便，只好“料简世所稀有者，各各保录”。这种情况在当时南渡士族中是很普遍的<br />
          ⑤因此，东晋初期实际的文献状况，不像朝廷藏书的亡散那么严重<br />
          ⑥至于江南旧族的藏书，受到战乱影响相对较小，如钱塘范氏“家世好学，有书七千余卷，远近来读者恒有百余人”</p>
          <p className="q-stem">将以上 6 个句子重新排列，语序正确的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> ②④①③⑥⑤</li>
            <li><b>B.</b> ②③①④⑥⑤</li>
            <li><b>C.</b> ③②①④⑥⑤</li>
            <li><b>D.</b> ①④②③⑥⑤</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">首句</span><div className="st-v">① 含并列关联词“也”，不能作首句（排 D）；② 总起“文献典籍流失严重”，③ 举朝廷藏书流失的例子支撑 ②，故 ② 在 ③ 前（排 C）。</div></div>
            <div className="ex-step"><span className="st-k">捆绑</span><div className="st-v">对比 A、B：④“如藏书丰富的张嶷、傅颖根两家……南渡士族”举例论证的正是 ①“流亡到江南的侨姓士族（非姓乔，指南渡北方士族）私家藏书散失”，故 ①④ 捆绑；且 ③ 先讲朝廷藏书流失，① 再“也”讲私家藏书散失，即 ②③①④。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">总起 ② → 朝廷 ③ → 侨姓士族 ①④ → 江南旧族 ⑥ → 总结 ⑤。<span className="ans-pill">选 B</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 4 · 2024 江西 · 宏观思路在前，具体行动在后</div>
        <ExampleQuestion>
          <p>①设施农业大有可为，要发展日光温室、植物工厂和集约化畜禽养殖，推进陆基和深远海养殖渔场建设，拓宽农业生产空间领域<br />
          ②要构建多元化食物供给体系，在保护好生态环境前提下，从耕地资源向整个国土资源拓展，从传统农作物和畜禽资源向更丰富的生物资源拓展<br />
          ③“吃饭”不仅仅是消费粮食，肉蛋奶、果菜鱼、菌菇笋等样样都是美食<br />
          ④向森林、草原、江河湖海要食物，向植物动物微生物要热量、要蛋白，多途径开发食物来源<br />
          ⑤耕地以外，我国还有 40 多亿亩林地、近 40 亿亩草地和大量的江河湖海等资源<br />
          ⑥解决吃饭问题，不能光盯着有限的耕地，要把思路打开，树立大食物观</p>
          <p className="q-stem">将以上 6 个句子重新排列，语序正确的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> ①⑥⑤③②④</li>
            <li><b>B.</b> ⑥①②④③⑤</li>
            <li><b>C.</b> ⑥③⑤②④①</li>
            <li><b>D.</b> ①⑥②④③⑤</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">首句</span><div className="st-v">对比 ① 与 ⑥：⑥ 是宏观打开思路（树立大食物观），① 是具体行动做法（发展设施农业），逻辑上<b>先树立思路，再采取具体行动</b>，故 ⑥ 作首句，排 A、D。</div></div>
            <div className="ex-step"><span className="st-k">衔接</span><div className="st-v">对比 B（⑥①）与 C（⑥③⑤）：⑥ 刚提出“解决吃饭问题，不能光盯着耕地”，③ 紧承“‘吃饭’不仅仅是消费粮食”，⑤ 紧承“耕地以外还有林地草地江河湖海”，话题严密咬合。</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">⑥③⑤ 思路展开 → ②④ 多元供给 → ① 具体设施农业。<span className="ans-pill">选 C</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>

      <Example>
        <div className="example-tag">例 5 · 2024 国考 · 背景对比定首句 + “甚至”递进秒锁</div>
        <ExampleQuestion>
          <p>①与以往依靠自身装甲抵御弹药不同，战车主动防护系统实施贴身或近距离防御且强调先敌主动出击、御“敌拳”于车体之外<br />
          ②从第二次世界大战至今，装甲车辆尤其是坦克的性能和数量一直是影响陆战胜负的重要因素<br />
          ③如果面对的是轻型反坦克武器的近距离突袭，主动防护系统甚至能使装甲车辆的生存概率提高 3～4 倍<br />
          ④随着反坦克武器弹药的发展，装甲车辆仅靠自身装甲抗衡来袭弹药的时代已渐渐远去<br />
          ⑤有关测试资料显示，加装主动防护系统后，装甲车辆的生存概率可以提高 1 倍以上<br />
          ⑥主动防护系统是通过雷达和光电等探测装置，感知并获取来袭弹药的运动轨迹和特征，然后由计算机控制对抗装置，有针对性地进行自卫</p>
          <p className="q-stem">将以上 6 个句子重新排列，语序正确的一项是：</p>
          <ul className="ex-opts">
            <li><b>A.</b> ②④①⑥⑤③</li>
            <li><b>B.</b> ②④⑥①③⑤</li>
            <li><b>C.</b> ④⑥①②⑤③</li>
            <li><b>D.</b> ④①②③⑥⑤</li>
          </ul>
        </ExampleQuestion>
        <ExampleAnswer>
          <div className="ex-steps">
            <div className="ex-step"><span className="st-k">首句</span><div className="st-v">对比 ② 与 ④：② 先大背景引入“装甲车辆/坦克的重要性”，④ 再讲“随着反坦克武器发展，仅靠自身装甲的时代远去”，故 ② 在 ④ 前，排 C、D。</div></div>
            <div className="ex-step"><span className="st-k">递进</span><div className="st-v">对比 A（⑤③）与 B（③⑤）：⑤ 说“提高 1 倍以上”，③ 用<b>“甚至”</b>递进说“提高 3～4 倍”，前轻后重必为 ⑤③！</div></div>
            <div className="ex-step"><span className="st-k st-ans">答案</span><div className="st-v">②④ 背景引入 → ①⑥ 系统原理 → ⑤③ 递进效果。<span className="ans-pill">选 A</span></div></div>
          </div>
        </ExampleAnswer>
      </Example>
    </>
  )
}
