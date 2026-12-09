import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, PointList } from '@/components/content'

/**
 * 第 7 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S7Part1(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 三视图是什么：三个观察方向 + 四个难点</BlockTitle>
        <p>三视图指的是<b>从三个固定方向</b>观察同一个立体图形所得到的平面图形：</p>
        <figure className="fig"><svg viewBox="0 0 324 200" role="img" aria-label="立体图与三个观察方向：俯视、左视、主视">
      <g transform="translate(0,13)">
      <defs><marker id="L7-ar" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="#ef4444" /></marker></defs><polygon points="70,120 190,120 168,60 92,60" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="92,60 168,60 208,32 132,32" fill="none" stroke="#1f2937" strokeWidth={2} />
      <polygon points="168,60 208,32 208,92 168,120" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M70,120 L110,92" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" />
      <circle cx={96} cy={88} r={5} fill="#2563eb" />
      <circle cx={146} cy={46} r={5} fill="#ef4444" />
      <rect x={126} y={96} width={12} height={9} fill="#3b82f6" />
      <path d="M262,20 L232,52" stroke="#ef4444" strokeWidth={2} markerEnd="url(#L7-ar)" fill="none" />
      <path d="M226,88 L138,86" stroke="#ef4444" strokeWidth={2} markerEnd="url(#L7-ar)" fill="none" />
      <path d="M262,150 L206,118" stroke="#ef4444" strokeWidth={2} markerEnd="url(#L7-ar)" fill="none" />
      <text x={276} y={22} fontSize={13} fill="#ef4444" textAnchor="start" fontWeight="normal">俯视</text>
      <text x={120} y={80} fontSize={13} fill="#ef4444" textAnchor="end" fontWeight="normal">左视</text>
      <text x={266} y={162} fontSize={13} fill="#ef4444" textAnchor="start" fontWeight="normal">主视</text></g>
      </svg><figcaption>图：立体图与三个观察方向：俯视、左视、主视</figcaption></figure>
        <PointList>
          <li><b>主视图</b>：从正面看</li>
          <li><b>俯视图</b>：从头顶向下看</li>
          <li><b>左视图</b>：从左侧看</li>
        </PointList>
        <figure className="fig"><svg viewBox="0 0 438 167" role="img" aria-label="同一个立体的三视图：左视图、主视图、俯视图">
      <polygon points="40,120 140,120 122,70 58,70" fill="none" stroke="#1f2937" strokeWidth={2} />
      <circle cx={74} cy={95} r={5} fill="#2563eb" />
      <text x={90} y={142} fontSize={12} fill="#1f2937" textAnchor="middle" fontWeight="normal">左视图</text>
      <polygon points="180,120 280,120 262,70 198,70" fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={222} y={86} width={12} height={9} fill="#3b82f6" />
      <text x={230} y={142} fontSize={12} fill="#1f2937" textAnchor="middle" fontWeight="normal">主视图</text>
      <rect x={330} y={66} width={86} height={54} fill="none" stroke="#1f2937" strokeWidth={2} />
      <rect x={346} y={76} width={54} height={34} fill="none" stroke="#1f2937" strokeWidth={1.8} />
      <path d="M330,66 L346,76 M416,66 L400,76 M330,120 L346,110 M416,120 L400,110" fill="none" stroke="#1f2937" strokeWidth={1.4} />
      <circle cx={373} cy={74} r={5} fill="#ef4444" />
      <rect x={378} y={96} width={12} height={9} fill="#3b82f6" />
      <circle cx={339} cy={92} r={4.5} fill="#2563eb" />
      <text x={373} y={142} fontSize={12} fill="#1f2937" textAnchor="middle" fontWeight="normal">俯视图</text></svg><figcaption>图：同一个立体的三视图：左视图、主视图、俯视图</figcaption></figure>
        <p>记牢四个「难点」，它们是所有三视图题的坑：</p>
        <PointList>
          <li>（1）观察到的三视图<b>都是平面图</b>（"立体感"要自己脑补）；</li>
          <li>（2）<b>原图有线，选项不一定有线；原图没线，选项一定没线</b>——前者是"同一平面压平"，后者是"无中生有"；</li>
          <li>（3）当被遮挡住时，<b>看不见被遮挡部分</b>（视图=你看得见的轮廓与棱）；</li>
          <li>（4）<b>曲面会变成直线</b>（圆柱、圆锥的母线在视图里是直线）。</li>
        </PointList>
        <Callout variant="key">答题思路：<b>外部轮廓定方向，内部线条定选项</b>（轮廓定"从哪看"，线条定"选哪个"）。</Callout>
        <Callout variant="tip">易混：<b>三视图 vs 视图</b>？"视图"<b>任意角度</b>都可以看（含仰视、右视、斜看）；"三视图"只指正、俯、左三个固定方向。</Callout>
      </Block>
      <Block>
        <BlockTitle>2. 出题者的"小心思"：线条画不画 &amp; 空间还是平面</BlockTitle>
        <p><b>小心思一：该不该有线？</b>三视图题真正的分水岭不在外轮廓，而在内部那几条线。老师给的判定流程：</p>
        <figure className="fig"><svg viewBox="0 0 488 174" role="img" aria-label="「是否画线」的判断流程：原图无线不画；原图有线再看是否同一平面">
      <g transform="translate(14,14)">
      <defs><marker id="L7-a2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#1f2937" /></marker></defs><rect x={8} y={52} width={92} height={38} rx={8} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <text x={54} y={76} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal">是否画线?</text>
      <rect x={150} y={8} width={302} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.6} />
      <text x={301} y={30} fontSize={12.5} fill="#1f2937" textAnchor="middle" fontWeight="normal">原图无线  →  不画</text>
      <rect x={150} y={56} width={302} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.6} />
      <text x={301} y={78} fontSize={12.5} fill="#1f2937" textAnchor="middle" fontWeight="normal">原图有线，压平后在同一平面  →  不画</text>
      <rect x={150} y={104} width={302} height={34} rx={8} fill="none" stroke="#ef4444" strokeWidth={2} />
      <text x={301} y={126} fontSize={12.5} fill="#ef4444" textAnchor="middle" fontWeight="normal">原图有线，处在不同平面  →  要画（有线）</text>
      <path d="M100,62 L146,25" stroke="#1f2937" strokeWidth={1.6} markerEnd="url(#L7-a2)" fill="none" />
      <path d="M100,71 L146,73" stroke="#1f2937" strokeWidth={1.6} markerEnd="url(#L7-a2)" fill="none" />
      <path d="M100,80 L146,121" stroke="#1f2937" strokeWidth={1.6} markerEnd="url(#L7-a2)" fill="none" /></g>
      </svg><figcaption>图：「是否画线」的判断流程：原图无线不画；原图有线再看是否同一平面</figcaption></figure>
        <Callout variant="key">口诀：<b>原图无线 → 一定不画；原图有线 → 压平到同一平面就不画，不同平面才要画。</b></Callout>
        <p><b>小心思二：这题考的是"空间"还是"平面"？</b>同一个九宫格，可以是空间题（三视图），也可以是平面题（面数量）。区分办法：</p>
        <PointList>
          <li><b>考查平面</b>：每个图案是独立的"平面图形"，<b>图案之间的关联度低</b>（如【2023上海】全部—面数量）；</li>
          <li><b>考查空间</b>：图案之间是同一立体的不同观察结果，<b>关联度高</b>（如【2025联考】三视图）。</li>
        </PointList>
        <Callout variant="tip">反过来用：看到"圆、方、梯形"混在一个九宫格里，先问自己——<b>它们像不像同一个东西的三个视角</b>？像 → 空间（三视图）；不像 → 平面（面数量）。</Callout>
      </Block>
      <Block>
        <BlockTitle>3. 正方体截面形状大全（15 种）</BlockTitle>
        <Callout variant="tip">切割原则（先记这 3 条，不然全会想歪）：<b>①一刀切；②刀无限大；③不能拐弯</b>——截面一定是"一个平面"与立体表面的交线围成的图形。解密思路：<b>复杂立体 → 拆成常见立体图形</b>。</Callout>
        <p>正方体（六面体）能切出的全部形状，考试就这 15 种，必须一眼认出：</p>
        <figure className="fig"><svg viewBox="0 0 486 540.2" role="img" aria-label="正方体15种截面形状对照：等边三角形、等腰三角形、锐角三角形、菱形、等腰梯形、普通梯形、正方形、矩形、平行四边形、五边形、普通六边形、正六边形">
      <g transform="translate(0,8)">
      <g transform="translate(10,6)"><polygon points="14.0,30.0 66.0,82.0 88.0,8.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">等边三角形</text></g>
      <g transform="translate(132,6)"><polygon points="14.0,82.0 62.0,8.0 77.0,19.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">等腰三角形</text></g>
      <g transform="translate(254,6)"><polygon points="14.0,82.0 75.0,8.0 74.8,21.2" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">锐角三角形</text></g>
      <g transform="translate(376,6)"><polygon points="14.0,76.8 66.0,56.0 88.0,13.2 36.0,34.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">菱形</text></g>
      <g transform="translate(10,136)"><polygon points="14.0,82.0 66.0,82.0 75.0,8.0 49.0,8.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">等腰梯形</text></g>
      <g transform="translate(132,136)"><polygon points="14.0,82.0 66.0,82.0 62.0,8.0 41.2,8.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">普通梯形</text></g>
      <g transform="translate(254,136)"><polygon points="25.0,71.0 77.0,71.0 77.0,19.0 25.0,19.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">正方形</text></g>
      <g transform="translate(376,136)"><polygon points="14.0,56.0 66.0,56.0 88.0,34.0 36.0,34.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">正方形</text></g>
      <g transform="translate(10,266)"><polygon points="14.0,82.0 14.0,30.0 88.0,8.0 88.0,60.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">矩形</text></g>
      <g transform="translate(132,266)"><polygon points="66.0,82.0 66.0,30.0 36.0,8.0 36.0,60.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">矩形</text></g>
      <g transform="translate(254,266)"><polygon points="14.0,82.0 66.0,82.0 88.0,8.0 36.0,8.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">矩形</text></g>
      <g transform="translate(376,266)"><polygon points="14.0,74.2 66.0,43.0 88.0,10.6 36.0,41.8" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">平行四边形</text></g>
      <g transform="translate(10,396)"><polygon points="14.0,71.6 66.0,40.4 73.3,22.7 53.3,8.0 36.0,18.4" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">普通五边形</text></g>
      <g transform="translate(132,396)"><polygon points="66.0,50.8 75.5,72.5 46.4,60.0 36.0,49.6 23.5,20.5 45.2,30.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">普通六边形</text></g>
      <g transform="translate(254,396)"><polygon points="40.0,82.0 66.0,56.0 77.0,19.0 62.0,8.0 36.0,34.0 25.0,71.0" fill="#fca5a5" fillOpacity="0.7" stroke="#ef4444" strokeWidth={1.8} /><polygon points="14,30 66,30 88,8 36,8" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <polygon points="66,30 88,8 88,60 66,82" fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <rect x={14} y={30} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={2.2} />
      <path d="M14,82 L36,60 M36,60 L88,60 M36,60 L36,8" fill="none" stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 3" /><text x={51} y={112} fontSize={12} textAnchor="middle" fill="#1f2937">正六边形</text></g>
      </g>
      </svg><figcaption>图：正方体的 15 种截面形状</figcaption></figure>
        <p>由此可以直接背出三个高频结论：</p>
        <PointList>
          <li><b>Q1：能否切出"直角三角形"？→ 不能。</b>（连等腰直角三角形、钝角三角形也切不出）</li>
          <li><b>Q2：斜切能切出"正方形"？→ 能。</b></li>
          <li><b>Q3：六面体最多能切出"几边形"？→ 6。</b>规律：<b>经过几个面，就切几边形</b>（正方体只有 6 个面）。</li>
        </PointList>
        <Callout variant="key">数截面边数的通用办法：<b>数与切面相交的面（平面）有几个</b>，就是几边形——这也是后面"挖孔类截面"的判题主线。</Callout>
      </Block>
      <Block>
        <BlockTitle>4. 曲面立体的截面：圆柱 / 圆锥 / 圆台</BlockTitle>
        <figure className="fig"><svg viewBox="0 0 504 538" role="img" aria-label="圆柱、圆锥、圆台的常见截面：圆形、椭圆、曲线加直线、矩形、鼓形、等腰三角形、等腰梯形">
      <g transform="translate(10,6)"><ellipse cx={60} cy={30} rx={30} ry={9} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,30 L30,88 A30,9 0 0 0 90,88 L90,30" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,88 A30,9 0 0 1 90,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><ellipse cx={60} cy={52} rx={30} ry={10} fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆柱：圆形</text></g>
      <g transform="translate(132,6)"><ellipse cx={60} cy={30} rx={30} ry={9} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,30 L30,88 A30,9 0 0 0 90,88 L90,30" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,88 A30,9 0 0 1 90,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><ellipse cx={60} cy={58} rx={29} ry={12} fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} transform="rotate(-8 60 58)" /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆柱：椭圆</text></g>
      <g transform="translate(254,6)"><ellipse cx={60} cy={30} rx={30} ry={9} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,30 L30,88 A30,9 0 0 0 90,88 L90,30" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,88 A30,9 0 0 1 90,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><path d="M36,52 Q56,68 78,74 L78,88 L36,88 Z" fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆柱：曲线+直线</text></g>
      <g transform="translate(376,6)"><ellipse cx={60} cy={30} rx={30} ry={9} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,30 L30,88 A30,9 0 0 0 90,88 L90,30" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,88 A30,9 0 0 1 90,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><path d="M84,52 Q64,68 42,74 L42,88 L84,88 Z" fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆柱：曲线+直线</text></g>
      <g transform="translate(10,136)"><ellipse cx={60} cy={30} rx={30} ry={9} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,30 L30,88 A30,9 0 0 0 90,88 L90,30" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,88 A30,9 0 0 1 90,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><rect x={30} y={30} width={60} height={58} fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆柱：矩形</text></g>
      <g transform="translate(132,136)"><ellipse cx={60} cy={30} rx={30} ry={9} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,30 L30,88 A30,9 0 0 0 90,88 L90,30" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,88 A30,9 0 0 1 90,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><rect x={38} y={30} width={44} height={58} fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆柱：矩形</text></g>
      <g transform="translate(254,136)"><ellipse cx={60} cy={30} rx={30} ry={9} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,30 L30,88 A30,9 0 0 0 90,88 L90,30" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M30,88 A30,9 0 0 1 90,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><path d="M34,30 L34,74 A28,16 0 0 0 86,74 L86,30 Z" fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆柱：鼓形</text></g>
      <g transform="translate(376,136)"><path d="M60,22 L28,88 A32,10 0 0 0 92,88 Z" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M28,88 A32,10 0 0 1 92,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><ellipse cx={60} cy={50} rx={20} ry={7} fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆锥：圆形</text></g>
      <g transform="translate(10,266)"><path d="M60,22 L28,88 A32,10 0 0 0 92,88 Z" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M28,88 A32,10 0 0 1 92,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><ellipse cx={60} cy={58} rx={22} ry={10} fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} transform="rotate(-10 60 58)" /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆锥：椭圆</text></g>
      <g transform="translate(132,266)"><path d="M60,22 L28,88 A32,10 0 0 0 92,88 Z" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M28,88 A32,10 0 0 1 92,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><path d="M60,26 L76,62 Q60,74 46,70 Z" fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆锥：曲线+直线</text></g>
      <g transform="translate(254,266)"><path d="M60,22 L28,88 A32,10 0 0 0 92,88 Z" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M28,88 A32,10 0 0 1 92,88" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><polygon points="60,22 28,88 92,88" fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆锥：等腰三角形</text></g>
      <g transform="translate(376,266)"><path d="M42,26 L28,88 A32,10 0 0 0 92,88 L78,26 A18,10 0 0 1 42,26 Z" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M42,26 A18,10 0 0 1 78,26" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><ellipse cx={60} cy={50} rx={24} ry={8} fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆台：圆形</text></g>
      <g transform="translate(10,396)"><path d="M42,26 L28,88 A32,10 0 0 0 92,88 L78,26 A18,10 0 0 1 42,26 Z" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M42,26 A18,10 0 0 1 78,26" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><ellipse cx={60} cy={58} rx={26} ry={11} fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} transform="rotate(-9 60 58)" /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆台：椭圆</text></g>
      <g transform="translate(132,396)"><path d="M42,26 L28,88 A32,10 0 0 0 92,88 L78,26 A18,10 0 0 1 42,26 Z" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M42,26 A18,10 0 0 1 78,26" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><path d="M60,30 L80,64 Q60,76 48,72 Z" fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆台：曲线+直线</text></g>
      <g transform="translate(254,396)"><path d="M42,26 L28,88 A32,10 0 0 0 92,88 L78,26 A18,10 0 0 1 42,26 Z" fill="none" stroke="#1f2937" strokeWidth={2} /><path d="M42,26 A18,10 0 0 1 78,26" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" /><polygon points="42,26 78,26 92,88 28,88" fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.6} /><text x={60} y={118} fontSize={12} textAnchor="middle" fill="#1f2937">圆台：等腰梯形</text></g>
      </svg><figcaption>图：圆柱 / 圆锥 / 圆台的常见截面</figcaption></figure>
        <p>曲面体的截面规律只有一条主线：<b>看切面与"轴"的关系</b>——横切出圆、斜切出椭圆、切到底面就是"曲线+直线"、过轴切出三角形/矩形/梯形。</p>
        <PointList>
          <li><b>Q1：完整图形能否切出"半圆"？</b>考试多数情况给的都是<b>"半椭圆"</b>，别硬当正圆；</li>
          <li><b>Q2：圆柱能否切出"梯形"？</b><b>不能</b>（圆柱侧面是直母线，只能切出矩形/鼓形）；</li>
          <li><b>Q3：切"圆形和椭圆"的区别在哪里？</b>就是<b>横切和斜切的区别</b>。</li>
        </PointList>
        <Callout variant="key">"能不能出圆/椭圆"，只看切面是<b>平行于底面（圆）</b>还是<b>斜着切（椭圆）</b>。</Callout>
        <p>圆柱想切出"半圆"，必须同时满足：</p>
        <PointList>
          <li>① 确定圆柱底面的<b>圆心和半径长度</b>；</li>
          <li>② 以<b>直径</b>为半圆的一切；</li>
          <li>③ 在侧面上找到一点，确保该点到圆心最短距离为底面半径的长度；</li>
          <li>④ 从该点出发，<b>裁至（垂直切到）地面直径</b>所在直线处。</li>
        </PointList>
        <Callout variant="key">结论：<b>圆柱的高必须等于底面圆的直径</b>，才能截出一个完整的半圆；考试多数情况考的其实是"半椭圆"。</Callout>
        <figure className="fig"><svg viewBox="0 0 246 145.6" role="img" aria-label="半圆的切法：切面过底面圆心且垂直于底面">
      <g transform="translate(0,6)">
      <ellipse cx={70} cy={26} rx={34} ry={10} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M36,26 L36,96 A34,10 0 0 0 104,96 L104,26" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M36,96 A34,10 0 0 1 104,96" fill="none" stroke="#6b7280" strokeWidth={1.3} strokeDasharray="4 3" />
      <path d="M70,26 L70,96" stroke="#7c3aed" strokeWidth={1.6} strokeDasharray="4 3" fill="none" />
      <path d="M36,26 L36,96" stroke="#2563eb" strokeWidth={1.8} fill="none" />
      <path d="M70,96 A34,10 0 0 0 104,96" fill="none" stroke="#f59e0b" strokeWidth={1.8} />
      <text x={70.0} y={114.6} fontSize={12} fill="#1f2937" textAnchor="middle" fontWeight="normal">圆柱</text>
      <path d="M148,78 A28,28 0 0 1 204,78 Z" fill="#fca5a5" fillOpacity="0.75" stroke="#ef4444" strokeWidth={1.8} />
      <path d="M148,78 L204,78" stroke="#2563eb" strokeWidth={2} fill="none" />
      <path d="M176,78 L176,50" stroke="#7c3aed" strokeWidth={1.4} strokeDasharray="4 3" fill="none" />
      <text x={178} y={100} fontSize={11.5} fill="#1f2937" textAnchor="middle" fontWeight="normal">半圆：切面过直径</text></g>
      </svg><figcaption>图：半圆的切法：切面过底面圆心且垂直于底面</figcaption></figure>
        <Callout variant="tip">"极端情况"不考：切面无限接近外表面（比如贴着底面去切一个正圆）这种极限操作，选项里一般不算"能截出"。</Callout>
      </Block>
    </>
  )
}
