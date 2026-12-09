import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 1 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S1Part3(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>5. 考点二：旋转、翻转</BlockTitle>
      
      <p>位置规律的第二个考点。<b>命题者作图特点同样是"每幅图图案相同"</b>，但图案不是平移，而是"转"或"翻"。</p>
      <PointList>
        <li><b>1. 旋转</b>
          <PointList>
            <li><b>方向</b>：顺时针、逆时针。</li>
            <li><b>角度（步数）</b>：30°、45°、60°、90°、180° 等常见角度。</li>
          </PointList>
        </li>
        <li><b>2. 翻转</b>
          <PointList>
            <li><b>左右翻转</b>：图形沿<b>竖轴</b>对称。</li>
            <li><b>上下翻转</b>：图形沿<b>横轴</b>对称。</li>
          </PointList>
        </li>
      </PointList>
      <p>怎么区分"旋转"和"翻转"？只看一件事：<b>变的是什么方向。</b></p>
      <Callout variant="key">
      · <b>左右翻转：只变左右</b>（上下不动）；<br />
      · <b>上下翻转：只变上下</b>（左右不动）；<br />
      · <b>180° 旋转：上、下、左、右都变</b>——口诀"<b>怎么变，怎么翻，全变就是 180°</b>"。
      </Callout>
      <PointList>
        <li><b>技巧①特殊图案（大区域）</b>：先盯住最大、最特殊的那一块，看它是转还是翻。</li>
        <li><b>技巧②时针法</b>：注意"<b>三个同一</b>"——<b>同一起点、同一路径、同一终点</b>。三点连成一条闭环，'
        '看它是顺时针还是逆时针，翻转一定会改变时针方向。</li>
        <li><b>技巧③箭头法</b>：找图中唯一的、有指向性的图案来定方向。常见指向性较强的图形：'
        '<b>A、T、↑、△、▲、梯形</b>。</li>
      </PointList>
      <Callout variant="tip"><b>当四个图案都在动、看不出谁不动时：别硬推，直接"对比选项"</b>——'
      '用选项之间的差别反推规律，往往比从头推更快。</Callout>
      <Callout variant="formula"><span className="formula">只变左右 = 左右翻转；只变上下 = 上下翻转；全变 = 180° 旋转</span></Callout>
      
      <Example>
        <ExampleHeader>📝 例题5 · 旋转、翻转（内外分开看 · 2025 山东事业单位）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 447.2 91.5" role="img" aria-label="题干图形：内外同心圆环，各有一个缺口">
      <g transform="translate(0,8)">
      <g transform="translate(12.5714,10)"><g transform="translate(31,31)"><path d="M 18.9702 -7.66445 A 20.46 20.46 0 1 1 7.66445 -18.9702" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M 4.87738 12.0719 A 13.02 13.02 0 1 1 12.0719 4.87738" fill="none" stroke="#1f2937" strokeWidth={2} /></g></g>
      <g transform="translate(87.1429,10)"><g transform="translate(31,31)"><path d="M 7.66445 18.9702 A 20.46 20.46 0 1 1 18.9702 7.66445" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M -12.0719 4.87738 A 13.02 13.02 0 1 1 -4.87738 12.0719" fill="none" stroke="#1f2937" strokeWidth={2} /></g></g>
      <g transform="translate(161.714,10)"><g transform="translate(31,31)"><path d="M -18.9702 7.66445 A 20.46 20.46 0 1 1 -7.66445 18.9702" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M 4.87738 12.0719 A 13.02 13.02 0 1 1 12.0719 4.87738" fill="none" stroke="#1f2937" strokeWidth={2} /></g></g>
      <g transform="translate(236.286,10)"><g transform="translate(31,31)"><path d="M -7.66445 -18.9702 A 20.46 20.46 0 1 1 -18.9702 -7.66445" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M -12.0719 4.87738 A 13.02 13.02 0 1 1 -4.87738 12.0719" fill="none" stroke="#1f2937" strokeWidth={2} /></g></g>
      <g transform="translate(310.857,10)"><g transform="translate(31,31)"><path d="M 18.9702 -7.66445 A 20.46 20.46 0 1 1 7.66445 -18.9702" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M 4.87738 12.0719 A 13.02 13.02 0 1 1 12.0719 4.87738" fill="none" stroke="#1f2937" strokeWidth={2} /></g></g>
      <text x={416.429} y={45} fontSize={32} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 429.0 84.9" role="img" aria-label="题干图形：内外同心圆环，各有一个缺口">
      <g transform="translate(0,1.5)">
      <g transform="translate(42.4,10)"><g transform="translate(31,31)"><path d="M 18.9702 -7.66445 A 20.46 20.46 0 1 1 7.66445 -18.9702" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M -4.87738 -12.0719 A 13.02 13.02 0 1 1 -12.0719 -4.87738" fill="none" stroke="#1f2937" strokeWidth={2} /></g></g>
      <g transform="translate(146.8,10)"><g transform="translate(31,31)"><path d="M 7.66445 18.9702 A 20.46 20.46 0 1 1 18.9702 7.66445" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M 12.0719 -4.87738 A 13.02 13.02 0 1 1 4.87738 -12.0719" fill="none" stroke="#1f2937" strokeWidth={2} /></g></g>
      <g transform="translate(251.2,10)"><g transform="translate(31,31)"><path d="M 18.9702 -7.66445 A 20.46 20.46 0 1 1 7.66445 -18.9702" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M -12.0719 4.87738 A 13.02 13.02 0 1 1 -4.87738 12.0719" fill="none" stroke="#1f2937" strokeWidth={2} /></g></g>
      <g transform="translate(355.6,10)"><g transform="translate(31,31)"><path d="M 7.66445 18.9702 A 20.46 20.46 0 1 1 18.9702 7.66445" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M -12.0719 4.87738 A 13.02 13.02 0 1 1 -4.87738 12.0719" fill="none" stroke="#1f2937" strokeWidth={2} /></g></g>
      </g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>每幅图都是"内、外两个圆环"，每个圆环上都有一个缺口，缺口的位置在变。把内外分开看：<br />① <b>外圈缺口</b>：每次<b>顺时针转 90°</b>（1 点半方向 → 4 点半 → 7 点半 → 10 点半 → 又回到 1 点半），所以下一幅应停在<b>4 点半方向</b>；<br />② <b>内圈缺口</b>：每一幅相对前一幅作<b>左右翻转</b>（关于竖直轴镜像）。<br />对照四个选项，只有 <b>D</b> 的内外缺口位置同时满足这两条规律。<br />技巧提示：外圈缺口按 90° 走，是"特殊图案（大区域）"的思路——<b>先抓住外圈看</b>，内圈再用"左右翻转"验证，比内外一起数快得多。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      
      <p>拔高阶段的旋转/翻转题，最常见的形态是：<b>图里被涂色的块有好几块，而且它们都在动</b>（这也是为什么位置规律里要记"图案都在动"这个特征）。</p>
      <PointList>
        <li><b>先分组</b>：两组图先按"左右分开看"，第一组找规律、第二组照搬。</li>
        <li><b>先找唯一</b>：如果有一块是"唯一的"（例如涂色只剩一块、或形状最特殊），用"箭头法"盯着它定方向。</li>
        <li><b>四个都动就对比选项</b>：不要企图把四块全部推出来，只要推出"关键的那一块"，就能把选项筛到只剩一个。</li>
        <li><b>正难则反</b>：当"旋转"推不出时，试试"翻转"；当"位置"推不出时，看看是不是"整体结构在转"。</li>
      </PointList>
      <Callout variant="tip"><b>易错点：</b>旋转和翻转经常在同一个图里"混着考"。判断的口径永远是"<b>变的是左右还是上下</b>"，'
      '而不是"看起来像不像"。拿不准就用<b>时针法</b>：任取三个特征点，看顺时针还是逆时针，'
      '翻转一定会把时针方向反过来。</Callout>
      
      <Example>
        <ExampleHeader>📝 例题6 · 旋转、翻转（四个都动 · 对比选项 · 2025 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>每道题包含两套图形和可供选择的 4 个图形。这两套图形具有某种相似性，也存在某种差异。要求你从四个选项中选择最适合取代问号的一个。正确的答案应不仅使两套图形表现出最大的相似性，而且使第二套图形也表现出自己的特征。</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 451.7 102" role="img" aria-label="题干图形：正方形被对角线分成若干三角形，部分涂灰">
      <g transform="translate(6,12)">
      <g transform="translate(16,10)"><rect x={0} y={0} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="29,29 29,0 0,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,0 29,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,29 58,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,58 58,29" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 29,58 58,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,58 29,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,29 0,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,0 0,29" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <line x1={0} y1={0} x2={58} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={58} y1={0} x2={0} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={0} y1={29} x2={58} y2={29} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={29} y1={0} x2={29} y2={58} stroke="#1f2937" strokeWidth={1.6} /></g>
      <g transform="translate(90,10)"><rect x={0} y={0} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="29,29 29,0 0,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,0 29,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,29 58,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,58 58,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 29,58 58,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,58 29,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,29 0,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,0 0,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <line x1={0} y1={0} x2={58} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={58} y1={0} x2={0} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={0} y1={29} x2={58} y2={29} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={29} y1={0} x2={29} y2={58} stroke="#1f2937" strokeWidth={1.6} /></g>
      <g transform="translate(164,10)"><rect x={0} y={0} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="29,29 29,0 0,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,0 29,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,29 58,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,58 58,29" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 29,58 58,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,58 29,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,29 0,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,0 0,29" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <line x1={0} y1={0} x2={58} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={58} y1={0} x2={0} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={0} y1={29} x2={58} y2={29} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={29} y1={0} x2={29} y2={58} stroke="#1f2937" strokeWidth={1.6} /></g>
      <g transform="translate(248,10)"><rect x={0} y={0} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="29,29 29,0 0,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,0 29,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,29 58,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,58 58,29" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 29,58 58,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,58 29,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,29 0,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,0 0,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <line x1={0} y1={0} x2={58} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={58} y1={0} x2={0} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={0} y1={29} x2={58} y2={29} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={29} y1={0} x2={29} y2={58} stroke="#1f2937" strokeWidth={1.6} /></g>
      <g transform="translate(312,10)"><rect x={0} y={0} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="29,29 29,0 0,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,0 29,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,29 58,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,58 58,29" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 29,58 58,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,58 29,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,29 0,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,0 0,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <line x1={0} y1={0} x2={58} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={58} y1={0} x2={0} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={0} y1={29} x2={58} y2={29} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={29} y1={0} x2={29} y2={58} stroke="#1f2937" strokeWidth={1.6} /></g>
      <text x={415} y={43} fontSize={32} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 436.4 102" role="img" aria-label="题干图形：正方形被对角线分成若干三角形，部分涂灰">
      <g transform="translate(0,12)">
      <g transform="translate(45.6,10)"><rect x={0} y={0} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="29,29 29,0 0,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,0 29,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,29 58,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,58 58,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 29,58 58,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,58 29,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,29 0,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,0 0,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <line x1={0} y1={0} x2={58} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={58} y1={0} x2={0} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={0} y1={29} x2={58} y2={29} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={29} y1={0} x2={29} y2={58} stroke="#1f2937" strokeWidth={1.6} /></g>
      <g transform="translate(149.2,10)"><rect x={0} y={0} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="29,29 29,0 0,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,0 29,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,29 58,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,58 58,29" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 29,58 58,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,58 29,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,29 0,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,0 0,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <line x1={0} y1={0} x2={58} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={58} y1={0} x2={0} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={0} y1={29} x2={58} y2={29} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={29} y1={0} x2={29} y2={58} stroke="#1f2937" strokeWidth={1.6} /></g>
      <g transform="translate(252.8,10)"><rect x={0} y={0} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="29,29 29,0 0,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,0 29,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,29 58,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,58 58,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 29,58 58,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,58 29,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,29 0,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,0 0,29" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <line x1={0} y1={0} x2={58} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={58} y1={0} x2={0} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={0} y1={29} x2={58} y2={29} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={29} y1={0} x2={29} y2={58} stroke="#1f2937" strokeWidth={1.6} /></g>
      <g transform="translate(356.4,10)"><rect x={0} y={0} width={58} height={58} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="29,29 29,0 0,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,0 29,0" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,29 58,0" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 58,58 58,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 29,58 58,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,58 29,58" fill="#6b7280" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,29 0,58" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="29,29 0,0 0,29" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <line x1={0} y1={0} x2={58} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={58} y1={0} x2={0} y2={58} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={0} y1={29} x2={58} y2={29} stroke="#1f2937" strokeWidth={1.6} />
      <line x1={29} y1={0} x2={29} y2={58} stroke="#1f2937" strokeWidth={1.6} /></g>
      </g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>正方形被两条对角线（以及中线）分成若干个小三角形，其中一部分被涂成灰色。四个三角形都在动，硬推容易出错，这时用"<b>对比选项</b>"：<br />① 先看第一组图：灰块整体绕中心<b>每次旋转 1 步</b>（即 45°），三幅图连起来就能确定转动方向；<br />② 把这条规律照搬到第二组，推出问号处灰块应该在哪些三角形上；<br />③ 四个选项的差别集中在"哪几个三角形被涂灰"，只要关键的两块对上了，答案就唯一。<br />按上述规律推下来，<b>B</b> 的涂色位置正确。<br /><span className="correct">答案：B</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      </Block>
    </>
  )
}
