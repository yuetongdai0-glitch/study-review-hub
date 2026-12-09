import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 2 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S2Part3(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>5. 标记（一）：命题特征、标记位置与标记图形</BlockTitle>
        <p><b>命题者作图特点：</b>每幅图里都有"<b>一样的小元素</b>"——黑点、白点、箭头或其他小图案，<b>每幅都有</b>。此时优先考虑它的"<b>标记作用</b>"。</p>
        <PointList>
          <li><b>考查方式①　标记位置：</b>上、下、左、右、内、外。</li>
          <li><b>考查方式②　标记图形：</b>即这个标记物"标记"的是图形上的什么对象。</li>
        </PointList>
        <Callout variant="key">
          <b>标记图形要看的四类对象（考点清单）</b>
          <PointList>
            <li><b>点：</b>曲直性、引发的线条数量。</li>
            <li><b>线：</b>直线/曲线、最长线/最短线、线的位置（首尾、中间）。</li>
            <li><b>角：</b>直角/锐角/钝角、最大角/最小角。</li>
            <li><b>面：</b>单独面/相交面、相同区域/不同区域、形状、属性、面积。</li>
            <li><b>多个标记：</b>①标记物之间的比较；②连线后与原图的关系。</li>
          </PointList>
        </Callout>
        <Callout variant="formula"><span className="formula">识别信号：图里"都有小图案标记"→ 立刻想"这个点/箭头在标什么？"</span></Callout>
        <Callout variant="tip"><b>易错提醒：</b>不要一看到黑点就去数点、看位置，要先把"点标记的是线还是角还是面"想清楚；如果图里有<b>两个或多个</b>标记物，考点往往升级为"标记物之间的关系"或"连线后与原图的关系"。</Callout>
      
        <Example>
          <ExampleHeader>📝 例题6 · 标记：标记物所在图形的直线/曲线（2023 河北事业单位-78%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>请从所给四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 446 106" role="img" aria-label="题干五个图形与问号">
      <g transform="translate(16,6)">
                
                <g transform="translate(6,16)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="12,10 44,10 44,26 30,40 30,54 12,54 12,40 8,26" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={38} cy={22} r={8} fill="none" stroke="#1f2937" strokeWidth={1.6} />
                  <circle cx={38} cy={22} r={3} fill="#1f2937" />
                </g>
                
                <g transform="translate(74,16)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <path d="M14,14 C22,34 26,52 44,52" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={14} y1={14} x2={44} y2={52} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={14} cy={34} r={7} fill="none" stroke="#1f2937" strokeWidth={1.6} />
                  <circle cx={14} cy={34} r={3} fill="#1f2937" />
                </g>
                
                <g transform="translate(142,16)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={31} cy={31} r={24} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={14} y1={14} x2={48} y2={48} stroke="#1f2937" strokeWidth={2} />
                  <line x1={48} y1={14} x2={14} y2={48} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={31} cy={16} r={7} fill="none" stroke="#1f2937" strokeWidth={1.6} />
                  <circle cx={31} cy={16} r={3} fill="#1f2937" />
                </g>
                
                <g transform="translate(210,16)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={27} cy={31} r={22} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <path d="M14,16 L40,46 A14,14 0 0 0 44,26 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={55} cy={34} r={7} fill="none" stroke="#1f2937" strokeWidth={1.6} />
                  <circle cx={55} cy={34} r={3} fill="#1f2937" />
                </g>
                
                <g transform="translate(278,16)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polyline points="12,44 12,28 20,14 38,14 46,28 46,44" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={46} y1={44} x2={52} y2={44} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={52} cy={48} r={7} fill="none" stroke="#1f2937" strokeWidth={1.6} />
                  <circle cx={52} cy={48} r={3} fill="#1f2937" />
                </g>
                <rect x={346} y={16} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                <text x={370} y={54} fill="#1f2937" fontSize={22}>?</text>
              </g>
      </svg>
              <figcaption>图：题干五个图形与问号</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 433 124" role="img" aria-label="四个选项图形">
      <g transform="translate(0,4)">
                
                <g transform="translate(58,18)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={31} cy={31} r={24} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={23} cy={24} r={2.6} fill="#1f2937" />
                  <circle cx={39} cy={24} r={2.6} fill="#1f2937" />
                  <path d="M20,40 A13,10 0 0 0 42,40" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={31} cy={33} r={7} fill="none" stroke="#1f2937" strokeWidth={1.6} />
                  <circle cx={31} cy={33} r={3} fill="#1f2937" />
                </g>
                
                <g transform="translate(155,18)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={29} cy={31} r={15} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="29,4 34,14 24,14" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="29,58 34,48 24,48" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="3,31 13,26 13,36" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="55,31 45,26 45,36" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="11,13 21,17 13,23" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="47,49 37,45 45,39" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={51} cy={20} r={7} fill="none" stroke="#1f2937" strokeWidth={1.6} />
                  <circle cx={51} cy={20} r={3} fill="#1f2937" />
                </g>
                
                <g transform="translate(252,18)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={31} cy={31} r={24} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={7} y1={31} x2={55} y2={31} stroke="#1f2937" strokeWidth={2} />
                  <line x1={31} y1={7} x2={31} y2={55} stroke="#1f2937" strokeWidth={2} />
                  <circle cx={31} cy={38} r={7} fill="none" stroke="#1f2937" strokeWidth={1.6} />
                  <circle cx={31} cy={38} r={3} fill="#1f2937" />
                </g>
                
                <g transform="translate(349,18)">
                  <rect x={0} y={0} width={62} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={31} cy={31} r={24} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={24} cy={28} r={7} fill="none" stroke="#1f2937" strokeWidth={1.8} />
                  <circle cx={24} cy={28} r={3} fill="#1f2937" />
                  <circle cx={40} cy={36} r={10} fill="none" stroke="#1f2937" strokeWidth={1.8} />
                </g>
                <text x={83} y={95} fill="#1f2937" fontSize={13}>A</text>
                <text x={180} y={95} fill="#1f2937" fontSize={13}>B</text>
                <text x={277} y={95} fill="#1f2937" fontSize={13}>C</text>
                <text x={374} y={95} fill="#1f2937" fontSize={13}>D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>六幅图都有一个"小双圆圈"作为<b>标记物</b>。看标记物所依附的主图形线条类型，依次为：<b>直线、曲线、直线、曲线、直线、（？）</b>——呈现"直线↔曲线"交替规律，所以问号处应是<b>由曲线构成</b>的图形。<br />A 是曲线图形、B 含直线三角、C 是圆内十字（直线）、D 是圆与圆相切（全曲线）。<br /><span className="correct">答案：D</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题7 · 标记：标记在"线"上的位置（2024 江苏-54%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>请从四个选项中选出最恰当的一项填入问号处，使题干图形呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 444 106" role="img" aria-label="题干五个图形与问号">
      <g transform="translate(16,6)">
                
                <g transform="translate(6,16)">
                  <rect x={0} y={0} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={10} y={12} width={34} height={26} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={20} y={20} width={18} height={12} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={30} cy={44} r={3.2} fill="#1f2937" />
                  <line x1={10} y1={47} x2={44} y2={47} stroke="#f59e0b" strokeWidth={2} />
                </g>
                
                <g transform="translate(74,16)">
                  <rect x={0} y={0} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={12} y={14} width={34} height={34} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={20} y={22} width={20} height={20} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={29} cy={10} r={3.2} fill="#1f2937" />
                  <line x1={12} y1={10} x2={46} y2={10} stroke="#f59e0b" strokeWidth={2} />
                  <line x1={10} y1={10} x2={10} y2={48} stroke="#f59e0b" strokeWidth={2} />
                </g>
                
                <g transform="translate(142,16)">
                  <rect x={0} y={0} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={14} y={14} width={32} height={32} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={22} y={22} width={16} height={16} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={10} cy={30} r={3.2} fill="#1f2937" />
                  <line x1={8} y1={10} x2={46} y2={10} stroke="#f59e0b" strokeWidth={2} />
                  <line x1={46} y1={10} x2={46} y2={48} stroke="#f59e0b" strokeWidth={2} />
                </g>
                
                <g transform="translate(210,16)">
                  <rect x={0} y={0} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={12} y={14} width={34} height={34} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={20} y={22} width={18} height={18} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={52} cy={30} r={3.2} fill="#1f2937" />
                  <line x1={12} y1={50} x2={46} y2={50} stroke="#f59e0b" strokeWidth={2} />
                  <line x1={10} y1={50} x2={10} y2={14} stroke="#f59e0b" strokeWidth={2} />
                </g>
                
                <g transform="translate(278,16)">
                  <rect x={0} y={0} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={12} y={14} width={34} height={32} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={20} y={22} width={18} height={16} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={14} cy={44} r={3.2} fill="#1f2937" />
                  <line x1={12} y1={52} x2={46} y2={52} stroke="#f59e0b" strokeWidth={2} />
                  <line x1={10} y1={52} x2={10} y2={16} stroke="#f59e0b" strokeWidth={2} />
                </g>
                <rect x={346} y={16} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                <text x={368} y={54} fill="#1f2937" fontSize={22}>?</text>
              </g>
      </svg>
              <figcaption>图：题干五个图形与问号</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 431 124" role="img" aria-label="四个选项图形">
      <g transform="translate(0,4)">
                <g transform="translate(58,18)">
                  <rect x={0} y={0} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={12} y={12} width={32} height={32} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={40} cy={24} r={3.2} fill="#1f2937" />
                </g>
                <g transform="translate(155,18)">
                  <rect x={0} y={0} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={10} y={10} width={36} height={36} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={18} y={18} width={18} height={18} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={50} cy={28} r={3.2} fill="#1f2937" />
                </g>
                <g transform="translate(252,18)">
                  <rect x={0} y={0} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={14} y={14} width={34} height={30} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={22} y={22} width={18} height={14} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={10} cy={30} r={3.2} fill="#1f2937" />
                </g>
                <g transform="translate(349,18)">
                  <rect x={0} y={0} width={60} height={62} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={10} y={10} width={36} height={36} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <rect x={18} y={18} width={18} height={18} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <circle cx={34} cy={14} r={3.2} fill="#1f2937" />
                </g>
                <text x={83} y={95} fill="#1f2937" fontSize={13}>A</text>
                <text x={180} y={95} fill="#1f2937" fontSize={13}>B</text>
                <text x={277} y={95} fill="#1f2937" fontSize={13}>C</text>
                <text x={374} y={95} fill="#1f2937" fontSize={13}>D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>每幅图都是一个"嵌套方框"，图上有一个<b>小圆点</b>作标记。顺着图形的四边数，小圆点的位置依次为：<b>下→上→左→右→左（内圈）</b>，即绕图形一圈后进入内圈，所以问号处圆点应落在<b>内圈右侧</b>——也就是"线的位置"在按顺序移动。<br />对比选项：只有 B 的圆点位于图形右侧（内圈），其余圆点位置（右上、左下、上中）均不符合顺序。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
