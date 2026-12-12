import type { ReactElement } from 'react'
import { Card, ExerciseCard, ExerciseTitle } from '@/components/content'
import {
  PlainTableEx1Steps,
  PlainConnectEx2Steps,
  PlainDirAndLineSteps,
  PlainSudokuEx6Steps,
  Plain3Plus2Steps,
  PlainThreeTricksSteps,
  OneToNEx1Steps,
  PlainRankEx2Steps,
} from '../components/StepDiagrams'

/**
 * 模块一 · 第四阶：1.9 朴素逻辑 + 1.10 一拖N + 1.11 万金油
 *
 * @returns 第四阶正文。
 */
export default function Mod1Plain(): ReactElement {
  return (
    <>
      <div className="stage-bar">
        <span className="stage-no">第四阶</span>
        <span>朴素逻辑、一拖N 与万金油</span>
        <span className="stage-sub">条件全真靠画表连线；遇六大套路直接秒杀；推不动就用排除代入兜底</span>
      </div>

      {/* 1.9 朴素逻辑 */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.9 朴素逻辑（常规四法 + 六大套路）</h3>
        <div className="kp-meta">
          <div><b>识别：</b>日常情境、不考假言公式、<b>条件全部为真</b>（有真有假走 1.7 真假话）。</div>
          <div><b>总思路：</b>先看是否命中<b>六大套路</b>（直接算）；常规题永远盯紧两大突破口：<b>确定性</b>（最确定的条件）+ <b>关联性</b>（出现次数最多的元素）。</div>
        </div>

        <table className="tight">
          <thead>
            <tr><th>题干特征</th><th style={{ width: '132px' }}>首选方法</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="题干特征">常规 · 两类元素一一对应（人 ↔ 乐器/职业）</td><td data-label="首选方法"><b>列表打叉法</b></td></tr>
            <tr><td data-label="题干特征">常规 · 三类元素两层对应（人 ↔ 籍贯 ↔ 专业）</td><td data-label="首选方法"><b>连线法</b></td></tr>
            <tr><td data-label="题干特征">常规 · 东南西北、围坐、排队、赛道</td><td data-label="首选方法"><b>画图/数轴法</b></td></tr>
            <tr><td data-label="题干特征">常规 · 信息少或推不动</td><td data-label="首选方法"><b>假设/穷举法</b></td></tr>
            <tr><td data-label="题干特征">套路 · 每行每列（或区域）不重不漏</td><td data-label="首选方法"><b>① 数独题型</b></td></tr>
            <tr><td data-label="题干特征">套路 · 同一批人按两维分成“3+2”或“4+3”</td><td data-label="首选方法"><b>② 3+2 题型</b></td></tr>
            <tr><td data-label="题干特征">套路 · 4 人按特征分成“3+2+1”或“4+3+2”</td><td data-label="首选方法"><b>③ 4(3+2+1) 题型</b></td></tr>
            <tr><td data-label="题干特征">套路 · 问“最多 / 最少可能是多少人”</td><td data-label="首选方法"><b>④ 最多最少题型</b></td></tr>
            <tr><td data-label="题干特征">套路 · A&gt;B、C&gt;D（各自为非此即彼两类）</td><td data-label="首选方法"><b>⑤ 多多少少题型</b></td></tr>
            <tr><td data-label="题干特征">套路 · 给若干分类人数之和，求某一部分</td><td data-label="首选方法"><b>⑥ 数量差值题型</b></td></tr>
          </tbody>
        </table>

        <h4>一、常规四法</h4>

        <h5>1. 列表打叉法（两类元素匹配）</h5>
        <p>一类作行、一类作列，否定打 ×，结合每行/每列的数量限制补全。</p>
        <table className="tight tbl-matrix tbl-matrix tbl-scroll-x">
          <thead><tr><th>人 ＼ 乐器</th><th>钢琴</th><th>小提琴</th><th>二胡</th><th>古筝</th></tr></thead>
          <tbody>
            <tr><td data-label="人 ＼ 乐器"><b>甲</b></td><td data-label="钢琴">×</td><td data-label="小提琴"></td><td data-label="二胡"></td><td data-label="古筝"></td></tr>
            <tr><td data-label="人 ＼ 乐器"><b>乙</b></td><td data-label="钢琴"></td><td data-label="小提琴"></td><td data-label="二胡"></td><td data-label="古筝"></td></tr>
            <tr><td data-label="人 ＼ 乐器"><b>丙</b></td><td data-label="钢琴">×</td><td data-label="小提琴">×</td><td data-label="二胡"></td><td data-label="古筝"></td></tr>
            <tr><td data-label="人 ＼ 乐器"><b>丁</b></td><td data-label="钢琴"></td><td data-label="小提琴"></td><td data-label="二胡"></td><td data-label="古筝">×</td></tr>
          </tbody>
        </table>
        <ExerciseCard>
          <ExerciseTitle>例 1 · 列表法｜2024 广东</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁每人会钢琴、小提琴、二胡、古筝中的 2 种，每种乐器有 2 人会：<br />
            ① 甲不会钢琴；② 丁不会古筝；③ 丙不会钢琴和小提琴；④ 乙和丙会的乐器恰有 1 种相同。<br />
            由此可以推出：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲会演奏小提琴</li>
            <li><b>B.</b> 甲不会演奏二胡</li>
            <li><b>C.</b> 乙会演奏古筝</li>
            <li><b>D.</b> 甲和丁会演奏的完全不同</li>
          </ul>
          <div className="a">
            <PlainTableEx1Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">打叉</span><div className="st-v">填入①②③如上表：钢琴列甲、丙均 × → 钢琴必为<b>乙、丁</b>（满 2 人）。</div></div>
              <div className="ex-step"><span className="st-k">推交集</span><div className="st-v">丙只会二胡、古筝；由④乙与丙恰 1 种相同 → 乙在&#123;二胡,古筝&#125;中占 1 项，加上钢琴已满 2 项 → <b>乙不会小提琴</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">收口</span><div className="st-v">小提琴列乙、丙均不会 → 只能是<b>甲、丁</b> → 甲会小提琴（同时排除 D；B、C 无法确定）。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>2. 连线法（三类元素两层对应）</h5>
        <p>三类各画一排，<b>蓝实线＝确定，红虚线＝否定</b>；切忌跨排连线，优先从<b>虚线最多</b>的元素入手。</p>
        <figure className="fig fig-narrow">
          <svg viewBox="0 0 300 392" role="img" aria-label="连线法示意图：三类元素各一排，实线表示确定、虚线表示否定">
            <text x={150} y={17} textAnchor="middle" fontSize={12} fontWeight="700" fill="#1e293b">三排连线：蓝实线＝确定，红虚线＝否定</text>
            <g fill="#dbeafe" stroke="#2563eb" strokeWidth={1.4}>
              <rect x={21} y={40} width={62} height={30} rx={8} />
              <rect x={119} y={40} width={62} height={30} rx={8} />
              <rect x={217} y={40} width={62} height={30} rx={8} />
            </g>
            <g fill="#0c2d6b" fontSize={12.5} fontWeight="700" textAnchor="middle">
              <text x={52} y={60}>芳芳</text><text x={150} y={60}>楠楠</text><text x={248} y={60}>木木</text>
            </g>
            <g fill="#fef3c7" stroke="#d97706" strokeWidth={1.4}>
              <rect x={21} y={182} width={62} height={30} rx={8} />
              <rect x={119} y={182} width={62} height={30} rx={8} />
              <rect x={217} y={182} width={62} height={30} rx={8} />
            </g>
            <g fill="#7c4a03" fontSize={12.5} fontWeight="700" textAnchor="middle">
              <text x={52} y={202}>汕头</text><text x={150} y={202}>河源</text><text x={248} y={202}>成都</text>
            </g>
            <g fill="#d1fae5" stroke="#059669" strokeWidth={1.4}>
              <rect x={21} y={324} width={62} height={30} rx={8} />
              <rect x={119} y={324} width={62} height={30} rx={8} />
              <rect x={217} y={324} width={62} height={30} rx={8} />
            </g>
            <g fill="#065f46" fontSize={12.5} fontWeight="700" textAnchor="middle">
              <text x={52} y={344}>外语</text><text x={150} y={344}>管理</text><text x={248} y={344}>金融</text>
            </g>
            <g stroke="#ef4444" strokeWidth={1.4} strokeDasharray="5 4" fill="none">
              <line x1={150} y1={70} x2={248} y2={182} />
              <line x1={248} y1={70} x2={52} y2={182} />
              <line x1={248} y1={324} x2={150} y2={212} />
            </g>
            <g stroke="#2563eb" strokeWidth={2.4} fill="none">
              <line x1={52} y1={70} x2={52} y2={182} />
              <line x1={150} y1={70} x2={150} y2={182} />
              <line x1={248} y1={70} x2={248} y2={182} />
              <line x1={52} y1={212} x2={52} y2={324} />
              <line x1={150} y1={212} x2={150} y2={324} />
              <line x1={248} y1={212} x2={248} y2={324} />
            </g>
            <text x={150} y={382} textAnchor="middle" fontSize={11.5} fill="#475569">优先从红虚线最多的元素破题</text>
          </svg>
          <figcaption>图：连线法 —— 实线定对应，虚线做排除</figcaption>
        </figure>
        <ExerciseCard>
          <ExerciseTitle>例 2 · 连线法｜2023 深圳事业单位</ExerciseTitle>
          <div className="q">
            芳芳、楠楠、木木分别是汕头、河源、成都人，专业为金融、管理、外语：<br />
            （1）楠楠不是外语，也不是成都人；（2）木木不是汕头人；（3）金融不是河源人；（4）外语是汕头人。<br />
            芳芳所学专业是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 金融或管理</li>
            <li><b>B.</b> 管理</li>
            <li><b>C.</b> 金融</li>
            <li><b>D.</b> 外语</li>
          </ul>
          <div className="a">
            <PlainConnectEx2Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">找突破</span><div className="st-v">楠楠否定最多（≠外语、≠成都）；由（4）外语＝汕头 ⇒ 楠楠≠汕头 ⇒ <b>楠楠＝河源</b>。</div></div>
              <div className="ex-step"><span className="st-k">连推</span><div className="st-v">（3）金融≠河源 ⇒ <b>楠楠＝管理</b>。（2）木木≠汕头且楠楠＝河源 ⇒ <b>木木＝成都（金融）</b>，剩余<b>芳芳＝汕头（外语）</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">芳芳学外语。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>3. 画图 / 数轴法（方位与排座）</h5>
        <p>凡见“东南西北 / 紧挨 / 间隔 N 个”，立刻画十字坐标或 1–N 编号数轴，绝不在脑中硬转。</p>
        <figure className="fig fig-narrow">
          <svg viewBox="0 0 300 366" role="img" aria-label="画图法示意图：十字路口的东南西北四个方向">
            <text x={150} y={17} textAnchor="middle" fontSize={12} fontWeight="700" fill="#1e293b">先画十字坐标，再按相对方位落位</text>
            <text x={272} y={34} textAnchor="middle" fontSize={11.5} fontWeight="700" fill="#475569">北</text>
            <polygon points="272,40 268,52 276,52" fill="#94a3b8" />
            <line x1={272} y1={52} x2={272} y2={80} stroke="#94a3b8" strokeWidth={1.6} />
            <line x1={258} y1={66} x2={286} y2={66} stroke="#94a3b8" strokeWidth={1.2} />
            <line x1={150} y1={115} x2={150} y2={275} stroke="#cbd5e1" strokeWidth={10} />
            <line x1={73} y1={195} x2={227} y2={195} stroke="#cbd5e1" strokeWidth={10} />
            <rect x={119} y={85} width={62} height={30} rx={8} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
            <text x={150} y={105} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#0c2d6b">书店</text>
            <rect x={119} y={275} width={62} height={30} rx={8} fill="#fee2e2" stroke="#dc2626" strokeWidth={1.5} />
            <text x={150} y={295} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#991b1b">火车站</text>
            <rect x={11} y={180} width={62} height={30} rx={8} fill="#fef3c7" stroke="#d97706" strokeWidth={1.5} />
            <text x={42} y={200} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#7c4a03">饭店</text>
            <rect x={227} y={180} width={62} height={30} rx={8} fill="#d1fae5" stroke="#059669" strokeWidth={1.5} />
            <text x={258} y={200} textAnchor="middle" fontSize={12.5} fontWeight="700" fill="#065f46">旅馆</text>
            <text x={150} y={326} textAnchor="middle" fontSize={11.5} fill="#475569">书店在饭店东北 → 书店北、饭店西</text>
            <text x={150} y={345} textAnchor="middle" fontSize={11.5} fill="#475569">饭店在火车站西北 → 火车站南</text>
          </svg>
          <figcaption>图：十字路口四正方向定位</figcaption>
        </figure>
        <ExerciseCard>
          <ExerciseTitle>例 3 · 方位画图 &amp; 例 4 · 排座数轴</ExerciseTitle>
          <div className="q">
            <b>【方位题】</b>十字路口东南西北四个正方向各有饭店、旅馆、书店、火车站。书店在饭店东北方，饭店在火车站西北方。去火车站应往哪走？（A.东 B.南 C.西 D.北）<br />
            <b>【排座题｜2024 甘肃】</b>7 组从 1–7 排就座：（1）博识与书香隔 1 组；（2）墨韵后紧挨思辩，且墨韵不邻博识；（3）书海在文脉前；（4）智慧在博识前且隔 3 组。若智慧在第 1 排，一定得出：A.书海第4排 B.书香第3排 C.文脉第6排 D.墨韵第2排
          </div>
          <div className="a">
            <PlainDirAndLineSteps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">方位题</span><div className="st-v">十字正方向中，东北方仅能是“北在西之东北”或“东在南之东北”；又饭店在火车站西北，即火车站在饭店东南 → 饭店只能在<b>西</b>（南无东南正方向），故书店＝北、火车站＝<b>南</b>、旅馆＝东。<span className="ans-pill">选 B</span></div></div>
              <div className="ex-step"><span className="st-k">排座题</span><div className="st-v">画 1–7 排：智慧＝1 → 由（4）<b>博识＝5</b> → 由（1）书香＝3 或 7。若书香＝3，剩 2、4、6、7，捆绑体“墨韵-思辩”只能放 6/7，但墨韵占 6 会与博识(5)相邻，违反（2）✗ → 故<b>书香＝7</b>。剩 2、3、4、6，墨韵-思辩只能占 2/3 或 3/4，不论哪种，书海&lt;文脉都把<b>文脉钉死在第 6 排</b>。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>4. 假设 / 穷举法（小规模情况直接试）</h5>
        <ExerciseCard>
          <ExerciseTitle>例 5 · 小规模穷举（延伸至真假话）</ExerciseTitle>
          <div className="q">
            甲、乙、丙 3 人申请项目，仅 1 人通过；仅 1 名专家预测正确：<br />
            ① 甲未通过；　② 乙通过；　③ 丙未通过。必然错误的是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 专家一正确</li>
            <li><b>B.</b> 专家三正确</li>
            <li><b>C.</b> 甲通过了</li>
            <li><b>D.</b> 乙通过了</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">穷举</span><div className="st-v">
                设<b>甲通过</b>：①错 ②错 ③对 → 1 真 ✔；<br />
                设<b>乙通过</b>：①对 ②对 ③对 → 3 真 ✗；<br />
                设<b>丙通过</b>：①对 ②错 ③错 → 1 真 ✔。
              </div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">乙通过必然导出 3 真矛盾，故 D 必假。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h4>二、六大套路题型（认出来直接秒）</h4>
        <p><span className="pill pill-key">通用兜底</span>综合、朴素、真假话推不动时，优先想 <a href="#wjy">1.11 万金油（排除法/代入法）</a>。</p>

        <h5>套路 1 · 数独题型</h5>
        <p><b>解法：</b>先排除同行/同列已有元素，优先从<b>行、列交集最多</b>的格子破题。</p>
        <figure className="fig fig-narrow">
          <svg viewBox="0 0 260 280" role="img" aria-label="数独题型示意图：4×4 的盘面，填入后、起、之、秀四个字">
            <text x={130} y={16} textAnchor="middle" fontSize={12} fontWeight="700" fill="#1e293b">4×4 数独：每行每列不重不漏填“后起之秀”</text>
            <rect x={18} y={36} width={216} height={216} fill="#ffffff" stroke="#1e293b" strokeWidth={2.4} />
            <g stroke="#94a3b8" strokeWidth={1}>
              <line x1={72} y1={36} x2={72} y2={252} /><line x1={126} y1={36} x2={126} y2={252} /><line x1={180} y1={36} x2={180} y2={252} />
              <line x1={18} y1={90} x2={234} y2={90} /><line x1={18} y1={144} x2={234} y2={144} /><line x1={18} y1={198} x2={234} y2={198} />
            </g>
            <g fontSize={19} fontWeight="700" textAnchor="middle" fill="#0c2d6b">
              <text x={153} y={70}>之</text><text x={45} y={124}>秀</text><text x={207} y={178}>秀</text><text x={99} y={178}>后</text>
            </g>
            <g fontSize={17} fontWeight="700" textAnchor="middle" fill="#dc2626">
              <text x={207} y={70}>①</text><text x={153} y={124}>②</text><text x={45} y={178}>③</text><text x={153} y={232}>④</text>
            </g>
          </svg>
          <figcaption>图：2024 辽宁事业单位 4×4 数独盘面</figcaption>
        </figure>
        <ExerciseCard>
          <ExerciseTitle>例 6 · 数独｜2024 辽宁事业单位</ExerciseTitle>
          <div className="q">按上图，依次填入 ①②③④ 处的 4 个字正确的是：</div>
          <ul className="ex-opts">
            <li><b>A.</b> 起，后，起，秀</li>
            <li><b>B.</b> 起，之，之，秀</li>
            <li><b>C.</b> 后，之，之，秀</li>
            <li><b>D.</b> 后，后，之，秀</li>
          </ul>
          <div className="a">
            <PlainSudokuEx6Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">排第3列</span><div className="st-v">第 3 列已有“之”⇒ ②≠之（排 B、C）。</div></div>
              <div className="ex-step"><span className="st-k">盯交集</span><div className="st-v">第 3 行已有“后、秀”，只缺“起、之”；其中第 3 行第 3 格所在列已有“之”，故该格只能填“起”⇒ <b>③ 必填“之”</b>（排 A）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">唯一满足 ②≠之 且 ③＝之 的选项为 D（回验盘面无冲突 ✔）。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>套路 2 · 3+2 题型（含 4+3 变形）</h5>
        <p><b>口诀：相同归大，去排除。</b>“相同”的两必归入人数多的那一组（否则小分组被占满，会与“不同”条件冲突）。</p>
        <ExerciseCard>
          <ExerciseTitle>例 7 · 3+2 题型｜2024 山东</ExerciseTitle>
          <div className="q">
            赵、钱、孙、李、周 5 人：3 人&lt;20岁、2 人≥20岁；2 人哲学、3 人文学。<br />
            已知：赵孙年龄同，李周年龄不同；钱周专业同，孙李专业不同。最终选中 1 名“≥20岁且哲学”的学生，他是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 小赵</li>
            <li><b>B.</b> 小钱</li>
            <li><b>C.</b> 小孙</li>
            <li><b>D.</b> 小李</li>
          </ul>
          <div className="a">
            <Plain3Plus2Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">年龄维</span><div className="st-v">3 小 + 2 大：赵、孙相同 → <b>相同归大（人数多的 3 小组）</b>→ 排除赵、孙（不可能 ≥20岁）。</div></div>
              <div className="ex-step"><span className="st-k">专业维</span><div className="st-v">3 文学 + 2 哲学：钱、周相同 → <b>相同归大（3 文学组）</b>→ 排除钱、周（不可能学哲学）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">秒杀</span><div className="st-v">5 人排掉赵、孙、钱、周，只剩<b>小李</b>。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>套路 3 · 4(3+2+1) 题型（含 4+3+2 变形）</h5>
        <p><b>口诀：① 找 3 人条件里被“孤立”的那 1 人；② 再找他在 2 人条件里的“伙伴”，该伙伴就是核心人物。</b></p>
        <ExerciseCard>
          <ExerciseTitle>例 8 · 4(3+2+1) 题型｜2022 江苏</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁 4 人，组长需同时满足“男、党员、教授”：<br />
            （1）每人至少具 1 个特征；（2）党员 3 人，男 2 人，教授 1 人；<br />
            （3）甲、乙性别相同；（4）乙是党员 ↔ 丙是党员；（5）丙、丁不全是党员。组长是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 甲</li>
            <li><b>B.</b> 乙</li>
            <li><b>C.</b> 丙</li>
            <li><b>D.</b> 丁</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">①找孤立</span><div className="st-v">党员 3 人（仅 1 人非党员）：由（4）乙丙同进退 +（5）丙丁不全是 → 若丙非党员则乙也非党员（超 1 人）→ 矛盾！故<b>丁非党员（被孤立者）</b>，甲乙丙都是党员。</div></div>
              <div className="ex-step"><span className="st-k">②找伙伴</span><div className="st-v">男性 2 人：由（3）甲乙同性 ⇒ 丙丁同性。若丙丁为女，非党员丁只能独吞唯一“教授”，则组长（男+党员+教授）无人可当 → 故<b>丙、丁为男性</b>（丁的 2 人伙伴是<b>丙</b>）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">秒杀</span><div className="st-v">男且党员只有丙 ⇒ 组长（兼唯一教授）必是<b>丙</b>。<span className="ans-pill">选 C</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <h5>套路 4 · 最多最少 &amp; 套路 5 · 多多少少 &amp; 套路 6 · 数量差值</h5>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '110px' }}>套路</th><th>核心公式与避坑</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="套路"><b>最多最少</b></td><td data-label="核心公式与避坑"><b>最多＝两维人数相加</b>（完全不重合）；<b>最少＝取两维较大值</b>（尽量重合）。<b>先剔除包含关系</b>（如吉林人 ⊂ 北方人，不重复计数）</td></tr>
            <tr><td data-label="套路"><b>多多少少</b></td><td data-label="核心公式与避坑">A&gt;B 且 C&gt;D（各自互补）⇒ 必得 <b>“双多交集”AC &gt; “双少交集”BD</b>（其余组合均推不出）</td></tr>
            <tr><td data-label="套路"><b>数量差值</b></td><td data-label="核心公式与避坑">挑出<b>互不重叠</b>的几组加和，与总数作差，立刻锁定剩余单一分组</td></tr>
          </tbody>
        </table>
        <ExerciseCard>
          <ExerciseTitle>例 9 · 最多最少（2022 四川）· 多多少少（2019 山东）· 数量差值（2024 江苏）</ExerciseTitle>
          <div className="q">
            <b>【最多最少】</b>1 吉林人、3 北方人、2 湖南人；2 人只做大豆、4 人只做房地产。总人数最少/最多可能是？<br />
            <b>【多多少少】</b>某单位女&gt;男，党员&gt;群众（政治面貌仅此两类），一定正确的是？<br />
            <b>【数量差值】</b>共 18 人来自鲁、苏、浙、皖、闽 5 省（每省≥1且人数各异）：鲁+苏=5，苏+浙=6，浙+闽=7。可推出哪省人数？
          </div>
          <div className="a">
            <PlainThreeTricksSteps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">最多最少</span><div className="st-v">地域＝北方 3（已含吉林 1）＋湖南 2＝<b>5</b>；生意＝大豆 2＋房产 4＝<b>6</b>。最少＝max(5,6)＝<b>6 人</b>，最多＝5+6＝<b>11 人</b>。</div></div>
              <div className="ex-step"><span className="st-k">多多少少</span><div className="st-v">设女党 a、女群 b、男党 c、男群 d。<code>a+b&gt;c+d</code> 且 <code>a+c&gt;b+d</code>，两式相加消去 b、c 得 <code>2a&gt;2d ⇒ a&gt;d</code> → <b>女党员 &gt; 男群众</b>（双多交集 &gt; 双少交集）。</div></div>
              <div className="ex-step"><span className="st-k">数量差值</span><div className="st-v">（鲁+苏）与（浙+闽）互不重叠，合共 5+7＝12 人 → <b>安徽＝18−12＝6 人</b>（唯一确定值）。</div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 1.10 一拖N */}
      <Card>
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.10 一拖N（材料组合题）</h3>
        <div className="kp-meta">
          <div><b>时间红线：</b>一拖二 2–3 分钟（力争全拿）；一拖五 5–7 分钟（保 4 争 5）。前 1–2 分钟先把公共题干吃透，结论供所有小题共用。</div>
        </div>

        <h4>第一步 · 公共题干三步整合</h4>
        <div className="steps">
          <div className="step"><div className="no">1</div><div className="bd"><b>辨结构：</b>先区分<b>有序型（排队/时间）</b>还是<b>无序型（分组/匹配）</b>，明确元素种类与名额。</div></div>
          <div className="step"><div className="no">2</div><div className="bd"><b>抓核心：</b>盯紧<b>占位多条件、捆绑元素、相对先后、间隔占位、数量限制、二选一原则</b>。</div></div>
          <div className="step"><div className="no">3</div><div className="bd"><b>符号化：</b><code>AB</code>＝A在B左且紧挨；<code>A…B</code>＝A在B左不限紧挨；<code>A□B</code>＝A在B左隔1位；<code>⇄</code>＝可互换。</div></div>
        </div>

        <h4>第二步 · 按问法选策略（代入 vs 正推）</h4>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '140px' }}>小题问法</th><th>处理方式</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="小题问法"><b>可能为真</b></td><td data-label="处理方式"><b>优先代入：</b>找到一个满足全部条件的选项即选（不必唯一）</td></tr>
            <tr><td data-label="小题问法"><b>不可能为真</b></td><td data-label="处理方式"><b>优先代入：</b>代入后与已知条件冲突即选</td></tr>
            <tr><td data-label="小题问法"><b>一定为真 / 推出</b></td><td data-label="处理方式"><b>优先正推：</b>有补充条件先从补充条件切入；代入只挑能串联已知条件的选项</td></tr>
          </tbody>
        </table>

        <div className="grid2">
          <Card>
            <h4 style={{ marginTop: '0' }}>⚡ 秒解技巧</h4>
            <ul>
              <li>选项给出完整排列时，直接逐条条件<b>秒排</b>。</li>
              <li>后两道小题常可<b>复用前面小题已推结论</b>。</li>
              <li>排序边界：前有 N 人则不能在前 N 位；后有 N 人则不能在后 N 位。</li>
            </ul>
          </Card>
          <Card>
            <h4 style={{ marginTop: '0' }}>🎲 考场应急蒙猜</h4>
            <ul>
              <li>问“可能”→ 优选含<b>限制最少/未提及元素</b>的项。</li>
              <li>问“不可能”→ 排除对称的<b>同质元素</b>项。</li>
              <li>问“最多隔几排”先验<b>最大数</b>；问“最少”先验<b>最小数</b>。</li>
            </ul>
          </Card>
        </div>

        <ExerciseCard>
          <ExerciseTitle>例 1 · 排序型正推（2025 天津改编）</ExerciseTitle>
          <div className="q">
            A–G 七人周一至周日每天 1 人站岗：① B 周二，E 周四；② A 在 D 前且中间隔 1 位（A□D）；③ F、G 相邻。<br />
            若补充条件“<b>C 在周一</b>”，则以下哪项<b>一定为真</b>？
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> A 在周三</li>
            <li><b>B.</b> D 在周六</li>
            <li><b>C.</b> F 在周六</li>
            <li><b>D.</b> G 在周日</li>
          </ul>
          <div className="a">
            <OneToNEx1Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">填固定</span><div className="st-v">画 1–7 位：<code>1(C) 2(B) 3(_) 4(E) 5(_) 6(_) 7(_)</code>，空位仅剩 3、5、6、7。</div></div>
              <div className="ex-step"><span className="st-k">放占位</span><div className="st-v">A□D 间隔 1 位，在空位 &#123;3,5,6,7&#125; 中只能放 <b>3 和 5</b>（5 和 7 中间隔 6 虽也可，但若 A=5、D=7，剩 3 和 6 不相邻，F、G 无法相邻 ✗！）→ 唯一解：<b>A＝周三，D＝周五</b>，F⇄G 占周六、周日。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">A 必在周三；F、G 顺序可互换（排 C、D），D 在周五（排 B）。<span className="ans-pill">选 A</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 代入法（可能为真）</ExerciseTitle>
          <div className="q">
            浙、苏、鲁、粤、川 5 代表排序：① 浙不在第 1；② 苏鲁相邻；③ 粤在川前且隔 1 位。哪项<b>可能</b>正确？
          </div>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 浙、苏、鲁、粤、川</li>
            <li><b>B.</b> 鲁、苏、粤、浙、川</li>
            <li><b>C.</b> 川、粤、苏、鲁、浙</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">逐条排</span><div className="st-v">A 浙在第 1，违① ✗；C 川在粤前，违③ ✗；B 中浙第 4（符合①）、鲁苏相邻（符合②）、粤第 3 川第 5 恰隔 1 位（符合③）✔。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">问“可能为真”，逐条套题干排除违例项最快。<span className="ans-pill">选 B</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>

      {/* 1.11 万金油 */}
      <Card id="wjy">
        <h3><span className="dot" style={{ background: '#1f6f8b' }}></span>1.11 万金油：排除法 &amp; 代入法</h3>
        <div className="kp-meta">
          <div><b>适用范围：</b>综合推理、真假话、朴素逻辑、一拖N 全通用 —— 推不动或选项信息全时，直接切入。</div>
        </div>
        <table className="tight">
          <thead>
            <tr><th style={{ width: '92px' }}>方法</th><th>触发信号</th><th>操作步骤</th></tr>
          </thead>
          <tbody>
            <tr><td><b>排除法</b></td><td data-label="触发信号">题干<b>全真</b> + <b>选项全面</b>（每个选项给出完整对应）</td><td data-label="操作步骤">读一句题干排一批选项，有一处矛盾立即淘汰</td></tr>
            <tr><td><b>代入法</b></td><td data-label="触发信号">① 有真有假但选项全面；② 选项有共性；③ 问“补充哪项前提”</td><td data-label="操作步骤">把选项代回题干检验（问可能真→全满足即选；问不可能真→撞冲突即选）</td></tr>
          </tbody>
        </table>

        <ExerciseCard>
          <ExerciseTitle>例 1 · 排除法｜2022 北京</ExerciseTitle>
          <div className="q">
            赵、钱、孙、李分属哲学、中文、历史、英语：（1）孙与历史下棋有输赢；（2）哲学只与中文下棋且从没赢过；（3）钱、孙与哲学爬山；（4）李、赵下棋且赵胜。可推出：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 赵英语，钱历史</li>
            <li><b>B.</b> 钱历史，孙中文</li>
            <li><b>C.</b> 赵历史，孙英语</li>
            <li><b>D.</b> 李哲学，钱历史</li>
          </ul>
          <div className="a">
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">推锁定</span><div className="st-v">（3）钱、孙≠哲学；（2）+（4）哲学只与中文下棋且李、赵下棋 ⇒ 哲学与中文必在&#123;李,赵&#125;中，且赵胜而哲学从没赢过 ⇒ <b>赵＝中文，李＝哲学</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">秒排</span><div className="st-v">仅凭“赵＝中文、李＝哲学”直接淘汰 A、B、C（由（1）孙≠历史 ⇒ 孙＝英语、钱＝历史 ✔）。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>

        <ExerciseCard>
          <ExerciseTitle>例 2 · 代入验证｜2025 广东</ExerciseTitle>
          <div className="q">
            甲、乙、丙、丁排 1–4 名无并列：甲和第 3 名是好友且比其名次高；丁与甲非好友，但与第 1 名是好友；乙比丙高。<b>判断错误</b>的是：
          </div>
          <ul className="ex-opts">
            <li><b>A.</b> 丙不高于第 3 名</li>
            <li><b>B.</b> 甲高于丙</li>
            <li><b>C.</b> 乙和丁是好友</li>
            <li><b>D.</b> 乙不可能是第 1 名</li>
          </ul>
          <div className="a">
            <PlainRankEx2Steps />
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定框架</span><div className="st-v">甲高于第 3 名 ⇒ 甲＝1 或 2。若甲＝1，由“丁与第 1 是好友”得丁与甲是好友，矛盾！故<b>甲＝2</b>。</div></div>
              <div className="ex-step"><span className="st-k">排全员</span><div className="st-v">第 3 是甲好友、丁非甲好友 ⇒ 丁≠3；剩 1、3、4 给乙、丙、丁且乙&gt;丙 ⇒ <b>乙＝1、甲＝2、丙＝3、丁＝4</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">对选项</span><div className="st-v">乙正是第 1 名，故 D“乙不可能是第 1 名”明显错误。<span className="ans-pill">选 D</span></div></div>
            </div>
          </div>
        </ExerciseCard>
      </Card>
    </>
  )
}
