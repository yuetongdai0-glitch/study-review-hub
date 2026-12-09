import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 2 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S2Part2(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>3. 加减同异 · 拔高："图几转"</BlockTitle>
        <p>拔高题的套路是<b>加减同异 ＋ 旋转</b>。判断顺序不能乱：</p>
        <Callout variant="key">
          <b>定"加减同异"后 → 先看图1与图2是否有相同线条：</b>
          <PointList>
            <li><b>有相同 → 先运算</b>，再考虑"是不是图3转了"（可能图3动）。</li>
            <li><b>无相同 → 先旋转</b>，再把旋转后的图与图3对比：<br />① 图1和图3有相同线条 → <b>图2在转</b>；<br />② 图2和图3有相同线条 → <b>图1在转</b>。</li>
          </PointList>
        </Callout>
        <Callout variant="tip"><b>破解出题者"小心思"：</b>命题人常设置一个"没有旋转的易错选项"放在选项里。这个易错项本身就是一个提示——提醒你"本题是加减同异＋位置"。</Callout>
        <Callout variant="formula"><span className="formula">求异 ＋ 旋转 ＝ 高频组合</span></Callout>
        <p><b>图几转的判断示例（讲义板书）：</b>把"田字格（含十字）"与"菱形（含十字）"两图分别与结果对比，可知只有"图3转90°"时才成立；求同时同理；求异时同理——三张图只要有一张是旋转过的，就能对上。</p>
      
        <Example>
          <ExampleHeader>📝 例题4 · 求异＋图2旋转（2022 江苏-59%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>请从所给的四个选项中，选出最恰当的一项填入问号处，使之呈现出一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 399.9 216" role="img" aria-label="题干九宫格">
      <g transform="translate(12,12)">
                <g transform="translate(10,10)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={8} y={8} width={36} height={36} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={8} y1={26} x2={44} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={26} y1={8} x2={26} y2={44} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(70,10)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={26} cy={26} r={21} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={11} y1={11} x2={41} y2={41} stroke="#f59e0b" strokeWidth={2.4} />
                </g>
                <g transform="translate(130,10)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={8} y={8} width={36} height={36} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={26} cy={26} r={18} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={26} y1={8} x2={26} y2={44} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(10,70)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={26} cy={26} r={21} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={5} y1={26} x2={47} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={26} y1={5} x2={26} y2={47} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(70,70)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="16,4 36,4 48,16 48,36 36,48 16,48 4,36 4,16" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={4} y1={26} x2={48} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={13} y1={13} x2={39} y2={39} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(130,70)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="16,4 36,4 48,16 48,36 36,48 16,48 4,36 4,16" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={26} cy={26} r={22} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={4} y1={26} x2={48} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={39} y1={13} x2={13} y2={39} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(10,130)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="16,4 36,4 48,16 48,36 36,48 16,48 4,36 4,16" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={13} y1={13} x2={39} y2={39} stroke="#1f2937" strokeWidth={2} />
                  <line x1={39} y1={13} x2={13} y2={39} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(70,130)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="26,5 47,26 26,47 5,26" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={5} y1={26} x2={47} y2={26} stroke="#f59e0b" strokeWidth={2.4} />
                </g>
                <g transform="translate(130,130)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <text x={20} y={34} fill="#1f2937" fontSize={20}>?</text>
                </g>
                <text x={200} y={70} fill="#7c3aed" fontSize={13}>图1与图2无相同线条 →</text>
                <text x={200} y={88} fill="#7c3aed" fontSize={13}>先旋转；图1与图3有相同</text>
                <text x={200} y={106} fill="#7c3aed" fontSize={13}>线条 → 图2转（逆时针45°）</text>
              </g>
      </svg>
              <figcaption>图：题干九宫格</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 431 121.4" role="img" aria-label="四个选项图形">
      <g transform="translate(0,2)">
                <g transform="translate(58,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="18,4 42,4 56,18 56,42 42,56 18,56 4,42 4,18" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="30,12 48,30 30,48 12,30" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={12} y1={12} x2={48} y2={48} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(155,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="18,4 42,4 56,18 56,42 42,56 18,56 4,42 4,18" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="30,6 54,30 30,54 6,30" fill="none" stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(252,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="18,4 42,4 56,18 56,42 42,56 18,56 4,42 4,18" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="30,12 48,30 30,48 12,30" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={48} y1={12} x2={12} y2={48} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(349,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="18,4 42,4 56,18 56,42 42,56 18,56 4,42 4,18" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="30,12 48,30 30,48 12,30" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={12} y1={30} x2={48} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={12} x2={30} y2={48} stroke="#1f2937" strokeWidth={2} />
                </g>
                <text x={83.0} y={94.4} fill="#1f2937" fontSize={13}>A</text>
                <text x={180.0} y={94.4} fill="#1f2937" fontSize={13}>B</text>
                <text x={277.0} y={94.4} fill="#1f2937" fontSize={13}>C</text>
                <text x={374.0} y={94.4} fill="#1f2937" fontSize={13}>D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>先看第三行：图1（八边形＋两条对角线）与图2（菱形＋横线）<b>没有相同线条</b>，所以要"<b>先旋转</b>"；再看谁动——图1与图3有相同线条（都是八边形），说明是<b>图2在转</b>。<br />把图2逆时针旋转 45°：菱形转成正方形，那条横线转成"/"方向的对角线。此时它与图1有了相同线条（"/"斜线），去同存异后，剩下八边形、内接正方形和"\"方向的那条对角线。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题5 · 求异后图3翻转（2025 国考-57%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 445.9 216" role="img" aria-label="题干九宫格">
      <g transform="translate(12,12)">
                
                <g transform="translate(10,10)" stroke="#1f2937" strokeWidth={2} fill="none">
                  <rect x={0} y={0} width={52} height={52} strokeWidth={1.5} />
                  <line x1={6} y1={7} x2={46} y2={7} />
                  <line x1={8} y1={7} x2={8} y2={45} />
                  <line x1={28} y1={7} x2={28} y2={45} />
                  <line x1={8} y1={26} x2={46} y2={26} />
                </g>
                <g transform="translate(70,10)" stroke="#1f2937" strokeWidth={2} fill="none">
                  <rect x={0} y={0} width={52} height={52} strokeWidth={1.5} />
                  <line x1={14} y1={13} x2={35} y2={26} />
                  <line x1={14} y1={19} x2={35} y2={32} />
                  <line x1={14} y1={39} x2={35} y2={26} />
                  <line x1={14} y1={33} x2={35} y2={20} />
                  <line x1={22} y1={26} x2={46} y2={26} />
                </g>
                <g transform="translate(130,10)" stroke="#1f2937" strokeWidth={2} fill="none">
                  <rect x={0} y={0} width={52} height={52} strokeWidth={1.5} />
                  <line x1={6} y1={7} x2={30} y2={7} />
                  <line x1={28} y1={7} x2={28} y2={45} />
                  <line x1={40} y1={7} x2={40} y2={45} />
                  <line x1={28} y1={7} x2={40} y2={43} />
                  <line x1={6} y1={30} x2={28} y2={30} />
                </g>
                
                <g transform="translate(10,70)" stroke="#1f2937" strokeWidth={2} fill="none">
                  <rect x={0} y={0} width={52} height={52} strokeWidth={1.5} />
                  <polyline points="6,17 15,24 43,24 30,40 17,40 6,33" />
                </g>
                <g transform="translate(70,70)" stroke="#1f2937" strokeWidth={2} fill="none">
                  <rect x={0} y={0} width={52} height={52} strokeWidth={1.5} />
                  <polyline points="12,10 6,16 6,34 30,34 38,26 6,26" />
                  <polyline points="30,34 40,34" />
                </g>
                <g transform="translate(130,70)" stroke="#1f2937" strokeWidth={2} fill="none">
                  <rect x={0} y={0} width={52} height={52} strokeWidth={1.5} />
                  <polyline points="8,20 14,26 8,32 14,38" />
                  <polyline points="40,10 46,16 40,22" />
                  <polyline points="14,38 36,38 36,14 20,14 20,30" />
                </g>
                
                <g transform="translate(10,130)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <g fill="#1f2937">
                    <rect x={8} y={8} width={22} height={11} />
                    <rect x={19} y={19} width={11} height={11} />
                    <rect x={19} y={30} width={11} height={11} />
                    <rect x={41} y={30} width={11} height={11} />
                    <rect x={8} y={41} width={11} height={11} />
                    <rect x={30} y={41} width={11} height={11} />
                    <rect x={41} y={41} width={11} height={11} />
                  </g>
                </g>
                <g transform="translate(70,130)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <g fill="#1f2937">
                    <rect x={8} y={8} width={11} height={11} />
                    <rect x={30} y={8} width={11} height={11} />
                    <rect x={19} y={19} width={11} height={11} />
                    <rect x={30} y={19} width={11} height={11} />
                    <rect x={30} y={30} width={11} height={11} />
                    <rect x={41} y={30} width={11} height={11} />
                    <rect x={19} y={41} width={11} height={11} />
                    <rect x={30} y={41} width={11} height={11} />
                  </g>
                </g>
                <g transform="translate(130,130)">
                  <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <text x={20} y={34} fill="#1f2937" fontSize={20}>?</text>
                </g>
                <text x={200} y={80} fill="#7c3aed" fontSize={13}>图1、图2求异 → 结果左右翻转 = 图3</text>
              </g>
      </svg>
              <figcaption>图：题干九宫格</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 431 121.4" role="img" aria-label="四个选项图形（黑块）">
      <g transform="translate(0,2)">
                <g transform="translate(58,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <g fill="#1f2937">
                    <rect x={15} y={9} width={15} height={15} />
                    <rect x={30} y={9} width={15} height={15} />
                    <rect x={15} y={24} width={15} height={15} />
                    <rect x={15} y={39} width={15} height={15} />
                    <rect x={30} y={39} width={15} height={15} />
                    <rect x={9} y={54} width={15} height={15} />
                    <rect x={39} y={54} width={15} height={15} />
                  </g>
                </g>
                <g transform="translate(155,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <g fill="#1f2937">
                    <rect x={15} y={9} width={15} height={15} />
                    <rect x={30} y={9} width={15} height={15} />
                    <rect x={30} y={24} width={15} height={15} />
                    <rect x={15} y={39} width={15} height={15} />
                    <rect x={30} y={39} width={15} height={15} />
                    <rect x={9} y={54} width={15} height={15} />
                    <rect x={24} y={54} width={15} height={15} />
                  </g>
                </g>
                <g transform="translate(252,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <g fill="#1f2937">
                    <rect x={15} y={9} width={15} height={15} />
                    <rect x={30} y={9} width={15} height={15} />
                    <rect x={15} y={24} width={15} height={15} />
                    <rect x={30} y={24} width={15} height={15} />
                    <rect x={45} y={24} width={15} height={15} />
                    <rect x={9} y={39} width={15} height={15} />
                    <rect x={24} y={39} width={15} height={15} />
                  </g>
                </g>
                <g transform="translate(349,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <g fill="#1f2937">
                    <rect x={15} y={9} width={15} height={15} />
                    <rect x={30} y={9} width={15} height={15} />
                    <rect x={15} y={24} width={15} height={15} />
                    <rect x={9} y={39} width={15} height={15} />
                    <rect x={24} y={39} width={15} height={15} />
                    <rect x={30} y={54} width={15} height={15} />
                    <rect x={45} y={54} width={15} height={15} />
                  </g>
                </g>
                <text x={83.0} y={94.4} fill="#1f2937" fontSize={13}>A</text>
                <text x={180.0} y={94.4} fill="#1f2937" fontSize={13}>B</text>
                <text x={277.0} y={94.4} fill="#1f2937" fontSize={13}>C</text>
                <text x={374.0} y={94.4} fill="#1f2937" fontSize={13}>D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>第三行两幅黑块图都看成 4×4 的黑白网格，做"<b>去同存异</b>"（黑+黑→去掉、只有一方为黑→保留），得到的是一个"Z"形块。讲义明确提示：<b>求异后图3要左右翻转</b>——把求异结果左右镜像即得答案。<br />把求异结果（B 图案）左右翻转后：上面两行的小块移到左侧、底部两块移到右侧，与 A 完全一致。<br /><span className="correct">答案：A</span>　（B 就是"忘记翻转"的易错选项）</ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>4. 黑白运算：先看"轮廓是否相同"</BlockTitle>
        <p><b>命题者作图特点：</b>相同的黑块重复出现；<b>图形轮廓和分割区域相同</b>，但每幅图里<b>黑块的个数不同</b>。</p>
        <Callout variant="key">
          <b>解题思路：相同位置的运算</b>
          <PointList>
            <li>把每幅图切成同样的小格，<b>逐格</b>做"黑+黑""白+白""黑+白""白+黑"的规则推演。</li>
            <li><b>运算法则要具体题目具体找</b>，不能背固定公式。</li>
            <li><b>黑+白 不一定等于 白+黑</b>，必须逐题验证（黑、白谁在前，结果可能不同）。</li>
          </PointList>
        </Callout>
        <p><b>基本原理示意：</b>同样四格，两图逐格相加，结果每一格的颜色由"该格两图的颜色组合"决定：</p>
        <figure className="fig">
          <svg viewBox="0 0 432.8 134" role="img" aria-label="黑白运算基本原理示意">
      <g transform="translate(0,1)">
            <g transform="translate(80,20)">
              <circle cx={18} cy={18} r={17} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={52} cy={18} r={17} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={18} cy={52} r={17} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
              <circle cx={52} cy={52} r={17} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
            </g>
            <text x={176} y={70} fill="#6b7280" fontSize={22}>＋</text>
            <g transform="translate(210,20)">
              <circle cx={18} cy={18} r={17} fill="#1f2937" />
              <circle cx={52} cy={18} r={17} fill="#1f2937" />
              <circle cx={18} cy={52} r={17} fill="#1f2937" />
              <circle cx={52} cy={52} r={17} fill="#1f2937" />
            </g>
            <text x={306} y={70} fill="#6b7280" fontSize={22}>＝</text>
            <g transform="translate(340,20)">
              <circle cx={18} cy={18} r={17} fill="#1f2937" />
              <circle cx={52} cy={18} r={17} fill="#1f2937" />
              <circle cx={18} cy={52} r={17} fill="#1f2937" />
              <circle cx={52} cy={52} r={17} fill="#1f2937" />
            </g>
            <text x={400} y={70} fill="#ef4444" fontSize={22}>?</text>
            <text x={80} y={108} fill="#6b7280" fontSize={12}>白＋黑 的每一格结果，要回到题干里找</text>
          </g>
      </svg>
          <figcaption>图：黑白运算基本原理示意</figcaption>
        </figure>
        <Callout variant="key">
          <b>黑白运算的"提速技巧"</b>
          <PointList>
            <li><b>技巧1　对比选项找差异：</b>四个选项长得几乎一样，只在个别格子不同。先找出选项之间"不一样的那一格"，再回到题干推这一格，往往一步出答案。</li>
            <li><b>技巧2　相同区域一起看：</b>把两幅图里"颜色相同的区域"拉出来一起观察，能迅速定位需要推演的格子。</li>
          </PointList>
        </Callout>
        <Callout variant="tip">
          <b>如何区分"黑白运算"与"加减同异"？</b>两者的运算逻辑其实很相似（都是"相同位置的运算"），<b>有时不必刻意区分</b>。经验上：<b>黑白运算画"黑块"居多，加减同异画"线条"居多</b>。遇到"图案部分一样但线条/黑块说不清"的题，直接按"相同位置运算"往下推即可。
        </Callout>
        <Callout variant="formula"><span className="formula">出题形式：两组图、九宫格；九宫格横向不通就换纵向（纵向规律）</span></Callout>
        <Callout variant="tip"><b>创新点提醒：</b>黑白运算近年常"换皮"出现——<b>外框创新</b>（不成方格的轮廓）、<b>颜色创新</b>（灰/斜线/网格等多种填充色）、<b>题型创新</b>（把两组图换成金字塔式"A+B=C"，结果越往上越"少"）。解题时先固定"轮廓与分割区域相同"这一前提，再逐格比对。</Callout>
      </Block>
    </>
  )
}
