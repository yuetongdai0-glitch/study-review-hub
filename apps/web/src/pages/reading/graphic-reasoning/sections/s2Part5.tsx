import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 第 2 节 · 第 5 部分
 *
 * @returns 该分节正文。
 */
export default function S2Part5(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>10. 拓展：汉字题的部件遍历</BlockTitle>
        <p>汉字题除笔画、面、部分数外，高频考法是<b>拆部件做遍历</b>：把每个字拆成两个偏旁/部件，检查是否由 3 个部件两两组合（AB、AC、BC），每个部件各出现两次。</p>
        <Callout variant="key">口诀：<b>汉字先拆部件，再数"哪个部件还欠一次"</b>。</Callout>
        <Example>
          <ExampleHeader>📝 例题4 · 汉字 · 部件遍历（24天津事业-77%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 459 108" role="img" aria-label="五个汉字好字安边运和一个问号">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={23} y={20} width={64} height={64} /><rect x={93} y={20} width={64} height={64} /><rect x={163} y={20} width={64} height={64} />
                <rect x={233} y={20} width={64} height={64} /><rect x={303} y={20} width={64} height={64} /><rect x={373} y={20} width={64} height={64} />
              </g>
              <g fontSize={30} fill="#1f2937" textAnchor="middle">
                <text x={55} y={63} fill="#1f2937">好</text><text x={125} y={63} fill="#1f2937">字</text><text x={195} y={63} fill="#1f2937">安</text><text x={265} y={63} fill="#1f2937">边</text><text x={335} y={63} fill="#1f2937">运</text>
              </g>
              <text x={405} y={63} fontSize={28} fill="#6b7280" textAnchor="middle">?</text>
            </g>
      </svg><figcaption>图：题干汉字"好、字、安、边、运"</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 389 127" role="img" aria-label="四个选项汉字过芸动适">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={93} y={20} width={64} height={64} /><rect x={163} y={20} width={64} height={64} /><rect x={233} y={20} width={64} height={64} /><rect x={303} y={20} width={64} height={64} />
              </g>
              <g fontSize={30} fill="#1f2937" textAnchor="middle">
                <text x={125} y={63} fill="#1f2937">过</text><text x={195} y={63} fill="#1f2937">芸</text><text x={265} y={63} fill="#1f2937">动</text><text x={335} y={63} fill="#1f2937">适</text>
              </g>
              <g fontSize={12} fill="#1f2937" textAnchor="middle">
                <text x={122} y={100} fill="#1f2937">A</text><text x={194} y={100} fill="#1f2937">B</text><text x={266} y={100} fill="#1f2937">C</text><text x={338} y={100} fill="#1f2937">D</text>
              </g>
            </g>
      </svg><figcaption>选项 A / B / C / D（过 / 芸 / 动 / 适）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>前三个字"好（女+子）、字（宀+子）、安（宀+女）"＝由<b>女、子、宀</b>三个部件两两组合，每个部件出现两次。后三个字"边（辶+力）、运（辶+云）、?"同理应由 <b>辶、力、云</b> 两两组合：辶已出现两次，力出现一次、云出现一次 → 缺的那个字要同时含"力 + 云"，即"动"。<br /><span className="correct">答案：C（动）</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>11. 混淆辨析：黑白块的"图形关系 vs 黑白运算"与多考法切换</BlockTitle>
        <p>同样一组黑白块，命题人常在同一套外框下切换 <b>对称、图形关系、直角、直线</b> 四类考点（或通过黑白互换、2 堆→3 堆变体出题）。最容易混淆的是"图形关系"与"黑白运算"，判别标准只需数个数：</p>
        <DataTable>
          <thead>
            <tr><th>黑块数量特征</th><th>优先考点</th><th>排查动作</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="黑块数量特征"><b>个数相等</b></td><td data-label="优先考点">图形关系 / 位置 / 对称</td><td data-label="排查动作">看相离、相交、包含、平移或对称分布</td></tr>
            <tr><td data-label="黑块数量特征"><b>个数不等</b></td><td data-label="优先考点">黑白运算</td><td data-label="排查动作">相同位置列「黑+白=？」做加减同异</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="key">口诀：<b>个数相等看关系，个数不等做运算</b>；常规路不通时，顺手查"黑白互换、对称、直角、直线"。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 445 141" role="img" aria-label="图形关系与黑白运算判别示意">
      <g transform="translate(0,1)">
            <g stroke="#6b7280" strokeWidth={1.2} fill="none">
              <circle cx={85} cy={60} r={34} /><circle cx={185} cy={60} r={34} />
            </g>
            <g fill="#1f2937">
              <circle cx={85} cy={45} r={5} /><circle cx={72} cy={70} r={5} /><circle cx={100} cy={72} r={5} />
              <circle cx={185} cy={45} r={5} /><circle cx={172} cy={70} r={5} /><circle cx={200} cy={72} r={5} />
            </g>
            <text x={135} y={115} fontSize={12.5} textAnchor="middle" fill="#10b981">个数相等 → 图形关系</text>
            <g stroke="#6b7280" strokeWidth={1.2} fill="none">
              <circle cx={330} cy={55} r={30} />
            </g>
            <g fill="#1f2937">
              <circle cx={330} cy={42} r={4.5} /><circle cx={318} cy={64} r={4.5} /><circle cx={344} cy={66} r={4.5} />
            </g>
            <text x={330} y={32} fontSize={11.5} textAnchor="middle" fill="#f59e0b">3 个黑点</text>
            <text x={330} y={100} fontSize={11.5} textAnchor="middle" fill="#f59e0b">5 个黑点（个数不等）</text>
            <text x={400} y={60} fontSize={13} textAnchor="middle" fill="#ef4444">→</text>
            <text x={400} y={80} fontSize={11.5} textAnchor="middle" fill="#ef4444">黑白运算</text>
          </g>
      </svg>
          <figcaption>图：个数相等看关系，个数不等做黑白运算</figcaption>
        </figure>
      </Block>
      <Block>
        <BlockTitle>12. 拓展：标记线与标记角</BlockTitle>
        <p>除常见的标记点、标记面外，近年标记类高频扩展到<b>标记线</b>与<b>标记角</b>，同一题干常实现"一图多考"：</p>
        <Callout variant="key"><b>标记线</b>（黑点标在线上）→ ① 直线/曲线；② 最长线/最短线；③ 横/竖/斜位置；④ <b>两条被标记线的关系（平行、垂直、方向、是否相交）</b>。<br /><b>标记角</b>（黑点标在角上）→ ① 直角/锐角/钝角；② 最大角/最小角；③ 角的位置。</Callout>
        <Example>
          <ExampleHeader>📝 例题5 · 两条被标记的线（25 沈阳事业）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 446 131" role="img" aria-label="例题题干五个图形">
              <polygon points="29,88 29,48 52,30 75,48 75,88" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={52} y1={40} x2={52} y2={80} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={52} cy={40} r={2.6} fill="#ef4444" />
              <line x1={35} y1={60} x2={69} y2={60} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={69} cy={60} r={2.6} fill="#2563eb" />
              <polygon points="102,34 102,86 144,86 144,64 124,64 124,34" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={112} y1={46} x2={112} y2={76} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={112} cy={46} r={2.6} fill="#ef4444" />
              <line x1={126} y1={74} x2={138} y2={74} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={138} cy={74} r={2.6} fill="#2563eb" />
              <rect x={174} y={34} width={40} height={52} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={182} y1={78} x2={206} y2={44} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={206} cy={44} r={2.6} fill="#ef4444" />
              <line x1={196} y1={78} x2={208} y2={62} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={208} cy={62} r={2.6} fill="#2563eb" />
              <polygon points="256,34 274,34 274,46 286,46 286,74 274,74 274,86 256,86 256,74 244,74 244,46 256,46" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={265} y1={42} x2={265} y2={80} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={265} cy={80} r={2.6} fill="#ef4444" />
              <line x1={250} y1={64} x2={280} y2={64} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={280} cy={64} r={2.6} fill="#2563eb" />
              <polygon points="316,88 316,60 330,60 330,34 362,34 362,88" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={324} y1={80} x2={354} y2={44} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={354} cy={44} r={2.6} fill="#ef4444" />
              <line x1={326} y1={44} x2={352} y2={80} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={352} cy={80} r={2.6} fill="#2563eb" />
              <rect x={380} y={34} width={44} height={52} fill="none" stroke="#ef4444" strokeWidth={1.4} strokeDasharray="4 3" />
              <text x={402} y={70} fontSize={24} fill="#ef4444" textAnchor="middle">?</text>
              <text x={52} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">①</text>
              <text x={123} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">②</text>
              <text x={194} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">③</text>
              <text x={265} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">④</text>
              <text x={339} y={106} fontSize={12} fill="#6b7280" textAnchor="middle">⑤</text>
            </svg><figcaption>图：题干每个图形里都有两条被黑点"抓住"的线（红点=线的一端）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 464 131" role="img" aria-label="例题四个选项">
      <g transform="translate(2,2)">
              <rect x={20} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <circle cx={65} cy={55} r={26} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={65} y1={30} x2={65} y2={80} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={65} cy={30} r={2.6} fill="#ef4444" />
              <line x1={42} y1={55} x2={88} y2={55} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={88} cy={55} r={2.6} fill="#2563eb" />
              <rect x={130} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <polygon points="155,55 172,40 189,55 189,72 172,72" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={160} y1={62} x2={184} y2={62} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={184} cy={62} r={2.6} fill="#2563eb" />
              <line x1={150} y1={45} x2={176} y2={45} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={150} cy={45} r={2.6} fill="#ef4444" />
              <rect x={240} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <circle cx={285} cy={55} r={25} fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={266} y1={42} x2={304} y2={68} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={304} cy={68} r={2.6} fill="#2563eb" />
              <line x1={266} y1={68} x2={304} y2={42} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={266} cy={68} r={2.6} fill="#ef4444" />
              <rect x={350} y={20} width={90} height={70} fill="none" stroke="#6b7280" strokeWidth={1.2} />
              <polygon points="360,84 360,30 438,30 438,84" fill="none" stroke="#1f2937" strokeWidth={1.6} />
              <line x1={380} y1={36} x2={380} y2={78} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={380} cy={36} r={2.6} fill="#ef4444" />
              <line x1={392} y1={58} x2={424} y2={58} stroke="#6b7280" strokeWidth={1.5} />
              <circle cx={424} cy={58} r={2.6} fill="#2563eb" />
              <text x={65} y={104} fontSize={12.5} fill="#6b7280" textAnchor="middle">A</text>
              <text x={175} y={104} fontSize={12.5} fill="#6b7280" textAnchor="middle">B</text>
              <text x={285} y={104} fontSize={12.5} fill="#6b7280" textAnchor="middle">C</text>
              <text x={395} y={104} fontSize={12.5} fill="#6b7280" textAnchor="middle">D</text>
            </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>题干每个图形里都恰好有<b>两条被黑点标记的线</b>，一横一竖，且两条线<b>相交</b>（构成"十字"）。这属于典型的"标记线"考法。<br />A、B、C 中总有标记线出现斜线 / 两线平行不相交 / 相交方式不符；<b>只有 D 的两条标记线仍是"一横一竖且相交"</b>。<br /><span className="correct">答案：D</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>13. 拓展：叠加变色与复合趋势</BlockTitle>
        <p>近年叠加题不再局限于"黑+白=黑"表格运算，而是演变为<b>区域整体变色</b>，且常与<b>旋转、翻转或相邻比较</b>复合考查：</p>
        <DataTable>
          <thead>
            <tr><th>变色规则</th><th>叠加结果</th><th>典型真题</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="变色规则"><b>重叠部分变白</b></td><td data-label="叠加结果">相交区域变白，其余保持原色</td><td data-label="典型真题">25 上海</td></tr>
            <tr><td data-label="变色规则"><b>不同部分变白/消失</b></td><td data-label="叠加结果">不重合区域变白消失，只留重合部分</td><td data-label="典型真题">25 广东</td></tr>
            <tr><td data-label="变色规则"><b>不同部分变黑 + 翻转</b></td><td data-label="叠加结果">不同区域变黑，且第 2 图上下翻转</td><td data-label="典型真题">25 北京</td></tr>
          </tbody>
        </DataTable>
        <p>判断顺序：<b>先看有无旋转 / 相邻比较，再定颜色怎么变</b>（典型真题：20 浙江、22 上海考旋转+变色；25 国考、25 联考事业考相邻比较+变色）。</p>
        <figure className="fig"><svg viewBox="0 0 450.8 177" role="img" aria-label="重叠部分变白规则示意">
      <g transform="translate(0,8)">
          <text x={230} y={26} fontSize={12.5} fill="#1f2937" textAnchor="middle">规则①：两图叠加后，相交（重叠）的那一块变白</text>
          <rect x={40} y={45} width={70} height={65} fill="#1f2937" />
          <text x={75} y={128} fontSize={11.5} fill="#6b7280" textAnchor="middle">图1</text>
          <text x={120} y={84} fontSize={20} fill="#2563eb" textAnchor="middle">+</text>
          <rect x={155} y={62} width={70} height={65} fill="#1f2937" />
          <text x={190} y={145} fontSize={11.5} fill="#6b7280" textAnchor="middle">图2</text>
          <text x={238} y={102} fontSize={20} fill="#2563eb" textAnchor="middle">=</text>
          <rect x={275} y={45} width={70} height={17} fill="#1f2937" />
          <rect x={275} y={62} width={70} height={48} fill="#ffffff" stroke="#1f2937" strokeWidth={1} />
          <rect x={275} y={110} width={70} height={17} fill="#1f2937" />
          <text x={310} y={145} fontSize={11.5} fill="#ef4444" textAnchor="middle">重叠区 → 白</text>
          <text x={400} y={80} fontSize={11.5} fill="#6b7280" textAnchor="middle">答案句：</text>
          <text x={400} y={100} fontSize={11.5} fill="#6b7280" textAnchor="middle">"撞在一起"</text>
          <text x={400} y={120} fontSize={11.5} fill="#6b7280" textAnchor="middle">的那块留白</text>
        </g>
      </svg><figcaption>图："重叠部分变白"的判定示意</figcaption></figure>
      </Block>
    </>
  )
}
