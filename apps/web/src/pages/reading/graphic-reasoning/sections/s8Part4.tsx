import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 8 节 · 第 4 部分
 *
 * @returns 该分节正文。
 */
export default function S8Part4(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>6. 几个一样：能切成 3 个完全相同的小多面体</BlockTitle>
      <Callout variant="key"><b>加密 / 解密</b>
      <PointList>
      <li><b>加密：</b>多面体可以切割为 <b>3 个完全相同</b>的小多面体；</li>
      <li><b>解密：</b><b>找特殊，直接代入选项</b>——先把大图的特殊部位对进选项，再旋转、平移验证。</li>
      </PointList></Callout>
      <PointList>
      <li>看到"完全相同"三个字，先算<b>块数除法</b>：总数 ÷ 3 = 每块块数，块数不符的选项直接排掉。</li>
      <li>再看<b>特殊形状</b>：大图里最"突出"的那几个方块（凸出的角、凹进去的槽）在选项里必须有对应，对不上就错。</li>
      <li>题干只有一个黑面时，直接盯<b>黑面的位置与朝向</b>——三个相同图形拼起来，黑面之间的关系是固定的。</li>
      </PointList>
      <Example>
      <ExampleHeader>📝 例题11 · 几个一样（2021 国考，难度 59%）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>左图给定的是由 18 个相同大小的正方体组合成的多面体，这个多面体可以切割为 3 个完全相同的小多面体，问切成的小多面体是：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 306 180" role="img" aria-label="题干：18 块多面体">
      <polygon points="200,110 212,98 236,98 224,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="224,110 236,98 236,122 224,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={200} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="224,110 236,98 260,98 248,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="248,110 260,98 260,122 248,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={224} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="248,110 260,98 284,98 272,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="272,110 284,98 284,122 272,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={248} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="200,86 212,74 236,74 224,86" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="224,86 236,74 236,98 224,110" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={200} y={86} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="224,86 236,74 260,74 248,86" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="248,86 260,74 260,98 248,110" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={224} y={86} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="248,86 260,74 284,74 272,86" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="272,86 284,74 284,98 272,110" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={248} y={86} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="200,62 212,50 236,50 224,62" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="224,62 236,50 236,74 224,86" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={200} y={62} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="224,62 236,50 260,50 248,62" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="248,62 260,50 260,74 248,86" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={224} y={62} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="188,122 200,110 224,110 212,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="212,122 224,110 224,134 212,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={188} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="212,122 224,110 248,110 236,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="236,122 248,110 248,134 236,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={212} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="236,122 248,110 272,110 260,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="260,122 272,110 272,134 260,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={236} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="188,98 200,86 224,86 212,98" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="212,98 224,86 224,110 212,122" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={188} y={98} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="212,98 224,86 248,86 236,98" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="236,98 248,86 248,110 236,122" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={212} y={98} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="188,74 200,62 224,62 212,74" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="212,74 224,62 224,86 212,98" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={188} y={74} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="176,134 188,122 212,122 200,134" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="200,134 212,122 212,146 200,158" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={176} y={134} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="200,134 212,122 236,122 224,134" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="224,134 236,122 236,146 224,158" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={200} y={134} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="224,134 236,122 260,122 248,134" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="248,134 260,122 260,146 248,158" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={224} y={134} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="176,110 188,98 212,98 200,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="200,110 212,98 212,122 200,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={176} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      </svg><figcaption>图：题干多面体（18 块，可切成 3 个完全相同的小块）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 486 170.9" role="img" aria-label="四个选项">
      <g transform="translate(4,16)">
      <rect x={18} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="41.48,40.16 51.32,30.32 71,30.32 61.16,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="61.16,40.16 71,30.32 71,50 61.16,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={41.48} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="61.16,40.16 71,30.32 90.68,30.32 80.84,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="80.84,40.16 90.68,30.32 90.68,50 80.84,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={61.16} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="80.84,40.16 90.68,30.32 110.36,30.32 100.52,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="100.52,40.16 110.36,30.32 110.36,50 100.52,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={80.84} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="31.64,50 41.48,40.16 61.16,40.16 51.32,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="51.32,50 61.16,40.16 61.16,59.84 51.32,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={31.64} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="51.32,50 61.16,40.16 80.84,40.16 71,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="71,50 80.84,40.16 80.84,59.84 71,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={51.32} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="71,50 80.84,40.16 100.52,40.16 90.68,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="90.68,50 100.52,40.16 100.52,59.84 90.68,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={71} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={71} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">A</text>
      <text x={71.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">6 块</text>
      <rect x={130} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="163.32,45.08 173.16,35.24 192.84,35.24 183,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="183,45.08 192.84,35.24 192.84,54.92 183,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={163.32} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="183,45.08 192.84,35.24 212.52,35.24 202.68,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="202.68,45.08 212.52,35.24 212.52,54.92 202.68,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={183} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="153.48,54.92 163.32,45.08 183,45.08 173.16,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="173.16,54.92 183,45.08 183,64.76 173.16,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={153.48} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="173.16,54.92 183,45.08 202.68,45.08 192.84,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="192.84,54.92 202.68,45.08 202.68,64.76 192.84,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={173.16} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="153.48,35.24 163.32,25.4 183,25.4 173.16,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="173.16,35.24 183,25.4 183,45.08 173.16,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={153.48} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="173.16,35.24 183,25.4 202.68,25.4 192.84,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="192.84,35.24 202.68,25.4 202.68,45.08 192.84,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={173.16} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={183} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">B</text>
      <text x={183.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">6 块</text>
      <rect x={242} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="260.56,64.76 270.4,54.92 290.08,54.92 280.24,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="280.24,64.76 290.08,54.92 290.08,74.6 280.24,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={260.56} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="280.24,64.76 290.08,54.92 309.76,54.92 299.92,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="299.92,64.76 309.76,54.92 309.76,74.6 299.92,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={280.24} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="299.92,64.76 309.76,54.92 329.44,54.92 319.6,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="319.6,64.76 329.44,54.92 329.44,74.6 319.6,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={299.92} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="260.56,45.08 270.4,35.24 290.08,35.24 280.24,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="280.24,45.08 290.08,35.24 290.08,54.92 280.24,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={260.56} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="280.24,45.08 290.08,35.24 309.76,35.24 299.92,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="299.92,45.08 309.76,35.24 309.76,54.92 299.92,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={280.24} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="280.24,25.4 290.08,15.56 309.76,15.56 299.92,25.4" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="299.92,25.4 309.76,15.56 309.76,35.24 299.92,45.08" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={280.24} y={25.4} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={295} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">C</text>
      <text x={295.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">6 块</text>
      <rect x={354} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="387.32,50 397.16,40.16 416.84,40.16 407,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="407,50 416.84,40.16 416.84,59.84 407,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={387.32} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="407,50 416.84,40.16 436.52,40.16 426.68,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="426.68,50 436.52,40.16 436.52,59.84 426.68,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={407} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="387.32,30.32 397.16,20.48 416.84,20.48 407,30.32" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="407,30.32 416.84,20.48 416.84,40.16 407,50" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={387.32} y={30.32} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="407,30.32 416.84,20.48 436.52,20.48 426.68,30.32" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="426.68,30.32 436.52,20.48 436.52,40.16 426.68,50" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={407} y={30.32} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="377.48,59.84 387.32,50 407,50 397.16,59.84" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="397.16,59.84 407,50 407,69.68 397.16,79.52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={377.48} y={59.84} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="397.16,59.84 407,50 426.68,50 416.84,59.84" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="416.84,59.84 426.68,50 426.68,69.68 416.84,79.52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={397.16} y={59.84} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={407} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">D</text>
      <text x={407.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">6 块</text>
      </g>
      </svg><figcaption>四个选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>18 ÷ 3 = <b>6 块</b>，四个选项都画成 6 块（先确认块数），所以只能<b>直接代入选项</b>：把选项往大图上"贴"，看能不能留下两块完全一样的形状。A、B、C 贴完剩下的两块与第一块都不同（突出的角对不上），只有 D 三个方向各自旋转后完全重合。<br /><span className="correct">答案：D</span>　<span className="src">（21 国考 · 讲义 p228-235）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      <Example>
      <ExampleHeader>📝 例题12 · 几个一样 + 黑面（2023 广东，难度 45%）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>左侧立体图形仅有图中所示的一个正方形面为黑色，则下列选项最不可能由三个左侧图形构成的是：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 442.0 211" role="img" aria-label="左侧立体图形">
      <polygon points="90,110 102,98 126,98 114,110" fill="#6b7280" stroke="#111827" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="114,110 126,98 126,122 114,134" fill="#374151" stroke="#111827" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={90} y={110} width={24} height={24} fill="#4b5563" stroke="#111827" strokeWidth={1.8} />
      <polygon points="114,110 126,98 150,98 138,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="138,110 150,98 150,122 138,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={114} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="90,86 102,74 126,74 114,86" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="114,86 126,74 126,98 114,110" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={90} y={86} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <text x={120} y={186} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">左侧图形：3 块，只有 1 个黑面</text>
      <text x={330} y={104} fontSize={15} fill="#f59e0b" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">三个它 → 3 个黑面</text>
      <text x={330} y={130} fontSize={12} fill="#6b7280" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">黑面的位置与朝向必须能两两对上</text>
      </svg><figcaption>图：左侧立体图形（只有一个黑面）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 547.3 171" role="img" aria-label="四个选项">
      <g transform="translate(34.6,16)">
      <rect x={18} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="-12.64,54.92 -2.8,45.08 16.88,45.08 7.04,54.92" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="7.04,54.92 16.88,45.08 16.88,64.76 7.04,74.6" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x="-12.64" y={54.92} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="7.04,54.92 16.88,45.08 36.56,45.08 26.72,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="26.72,54.92 36.56,45.08 36.56,64.76 26.72,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={7.04} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="46.4,54.92 56.24,45.08 75.92,45.08 66.08,54.92" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="66.08,54.92 75.92,45.08 75.92,64.76 66.08,74.6" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={46.4} y={54.92} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="66.08,54.92 75.92,45.08 95.6,45.08 85.76,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="85.76,54.92 95.6,45.08 95.6,64.76 85.76,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={66.08} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="105.44,54.92 115.28,45.08 134.96,45.08 125.12,54.92" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="125.12,54.92 134.96,45.08 134.96,64.76 125.12,74.6" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={105.44} y={54.92} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="125.12,54.92 134.96,45.08 154.64,45.08 144.8,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="144.8,54.92 154.64,45.08 154.64,64.76 144.8,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={125.12} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="-12.64,35.24 -2.8,25.4 16.88,25.4 7.04,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="7.04,35.24 16.88,25.4 16.88,45.08 7.04,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x="-12.64" y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="46.4,35.24 56.24,25.4 75.92,25.4 66.08,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="66.08,35.24 75.92,25.4 75.92,45.08 66.08,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={46.4} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="105.44,35.24 115.28,25.4 134.96,25.4 125.12,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="125.12,35.24 134.96,25.4 134.96,45.08 125.12,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={105.44} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={71} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">A</text>
      <text x={71.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">黑面在角</text>
      <rect x={130} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="143.64,45.08 153.48,35.24 173.16,35.24 163.32,45.08" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="163.32,45.08 173.16,35.24 173.16,54.92 163.32,64.76" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={143.64} y={45.08} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="163.32,45.08 173.16,35.24 192.84,35.24 183,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="183,45.08 192.84,35.24 192.84,54.92 183,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={163.32} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="143.64,25.4 153.48,15.56 173.16,15.56 163.32,25.4" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="163.32,25.4 173.16,15.56 173.16,35.24 163.32,45.08" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={143.64} y={25.4} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="192.84,54.92 202.68,45.08 222.36,45.08 212.52,54.92" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="212.52,54.92 222.36,45.08 222.36,64.76 212.52,74.6" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={192.84} y={54.92} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="212.52,54.92 222.36,45.08 242.04,45.08 232.2,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="232.2,54.92 242.04,45.08 242.04,64.76 232.2,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={212.52} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="192.84,35.24 202.68,25.4 222.36,25.4 212.52,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="212.52,35.24 222.36,25.4 222.36,45.08 212.52,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={192.84} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="123.96,64.76 133.8,54.92 153.48,54.92 143.64,64.76" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="143.64,64.76 153.48,54.92 153.48,74.6 143.64,84.44" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={123.96} y={64.76} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="143.64,64.76 153.48,54.92 173.16,54.92 163.32,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="163.32,64.76 173.16,54.92 173.16,74.6 163.32,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={143.64} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="123.96,45.08 133.8,35.24 153.48,35.24 143.64,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="143.64,45.08 153.48,35.24 153.48,54.92 143.64,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={123.96} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={183} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">B</text>
      <text x={183.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">黑面在角</text>
      <rect x={242} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="309.76,45.08 319.6,35.24 339.28,35.24 329.44,45.08" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="329.44,45.08 339.28,35.24 339.28,54.92 329.44,64.76" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={309.76} y={45.08} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="329.44,45.08 339.28,35.24 358.96,35.24 349.12,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="349.12,45.08 358.96,35.24 358.96,54.92 349.12,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={329.44} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="309.76,25.4 319.6,15.56 339.28,15.56 329.44,25.4" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="329.44,25.4 339.28,15.56 339.28,35.24 329.44,45.08" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={309.76} y={25.4} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="231.04,64.76 240.88,54.92 260.56,54.92 250.72,64.76" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="250.72,64.76 260.56,54.92 260.56,74.6 250.72,84.44" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={231.04} y={64.76} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="250.72,64.76 260.56,54.92 280.24,54.92 270.4,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="270.4,64.76 280.24,54.92 280.24,74.6 270.4,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={250.72} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="290.08,64.76 299.92,54.92 319.6,54.92 309.76,64.76" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="309.76,64.76 319.6,54.92 319.6,74.6 309.76,84.44" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={290.08} y={64.76} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="309.76,64.76 319.6,54.92 339.28,54.92 329.44,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="329.44,64.76 339.28,54.92 339.28,74.6 329.44,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={309.76} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="231.04,45.08 240.88,35.24 260.56,35.24 250.72,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="250.72,45.08 260.56,35.24 260.56,54.92 250.72,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={231.04} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="290.08,45.08 299.92,35.24 319.6,35.24 309.76,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="309.76,45.08 319.6,35.24 319.6,54.92 309.76,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={290.08} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={295} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">C</text>
      <text x={295.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">黑面在角</text>
      <rect x={354} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="323.36,54.92 333.2,45.08 352.88,45.08 343.04,54.92" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="343.04,54.92 352.88,45.08 352.88,64.76 343.04,74.6" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={323.36} y={54.92} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="343.04,54.92 352.88,45.08 372.56,45.08 362.72,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="362.72,54.92 372.56,45.08 372.56,64.76 362.72,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={343.04} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="382.4,54.92 392.24,45.08 411.92,45.08 402.08,54.92" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="402.08,54.92 411.92,45.08 411.92,64.76 402.08,74.6" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={382.4} y={54.92} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="402.08,54.92 411.92,45.08 431.6,45.08 421.76,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="421.76,54.92 431.6,45.08 431.6,64.76 421.76,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={402.08} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="441.44,54.92 451.28,45.08 470.96,45.08 461.12,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="461.12,54.92 470.96,45.08 470.96,64.76 461.12,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={441.44} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="461.12,54.92 470.96,45.08 490.64,45.08 480.8,54.92" fill="#6b7280" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="480.8,54.92 490.64,45.08 490.64,64.76 480.8,74.6" fill="#374151" stroke="#111827" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={461.12} y={54.92} width={19.68} height={19.68} fill="#4b5563" stroke="#111827" strokeWidth={1.7} />
      <polygon points="323.36,35.24 333.2,25.4 352.88,25.4 343.04,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="343.04,35.24 352.88,25.4 352.88,45.08 343.04,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={323.36} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="382.4,35.24 392.24,25.4 411.92,25.4 402.08,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="402.08,35.24 411.92,25.4 411.92,45.08 402.08,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={382.4} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="461.12,35.24 470.96,25.4 490.64,25.4 480.8,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="480.8,35.24 490.64,25.4 490.64,45.08 480.8,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={461.12} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={407} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">D</text>
      <text x={407.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">黑面在端→不可能</text>
      </g>
      </svg><figcaption>四个选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>"找特殊，直接代入选项"——这里最特殊的就是那个<b>黑面</b>。三个左侧图形拼起来，三个黑面在大图中的相对位置是固定的。把 A、B、C 依次代进去，三个黑面都能由左侧图形的黑面旋转得到；D 中黑面出现的位置（右上角那块）无法由三个相同图形的黑面拼出，所以 D 最不可能。<br /><span className="correct">答案：D</span>　<span className="src">（23 广东 · 讲义 p236-241）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      </Block>
      <Block>
      <BlockTitle>7. 四个小结与易错清单</BlockTitle>
      <Callout variant="key"><b>小结一：层数（数层数什么时候用）</b>
      <PointList>
      <li>每层个数不一样，<b>数层数性价比最高</b>；</li>
      <li>每层个数一致的选项，<b>正确可能性更高</b>——个数和缺口完全对上时，基本就是它；</li>
      <li>数每层个数，优先考虑<b>不旋转</b>的情况；分不出来就把选项<b>转换成平面图</b>逐格比对。</li>
      </PointList></Callout>
      <Callout variant="key"><b>小结二：找特殊（谁的位置局限性最大）</b>
      <PointList>
      <li>抽象（形状怪）→ 优先代入；</li>
      <li>最大（块数多）→ 优先代入；</li>
      <li>选项本身更大、结构一致时，也可以<b>先代选项</b>；</li>
      <li>题干给的是几个一样的方块 → 立刻想<b>对称性</b>。</li>
      </PointList></Callout>
      <Callout variant="key"><b>小结三：接触面（黑块类）</b>
      <PointList>
      <li>先数<b>黑块与白块的接触面总数</b>（猜测）；选项接触面个数小于题干的，直接错；</li>
      <li>再<b>找特殊</b>，把黑块位置最特殊的一块优先代入；</li>
      <li>最后用<b>合理分割</b>检查：黑块跟几个白块相连，分割后每块是否连成一体。</li>
      </PointList></Callout>
      <Callout variant="key"><b>小结四：几个一样</b>
      <PointList>
      <li>总数 ÷ 3 先定块数；</li>
      <li>再<b>找特殊，直接代入选项</b>，用旋转 / 平移验证能否完全重合。</li>
      </PointList></Callout>
      <Callout variant="tip"><b>易错清单</b>
      <PointList>
      <li>只数个数不看选项：<b>选项个数一致时不要数</b>，白费时间；</li>
      <li>数层方向不统一：题干从上往下、选项也要从上往下；</li>
      <li>看到黑块就慌：黑块题反而是最好定位的，它是天然的"特殊块"；</li>
      <li>忘了旋转：立体拼合<b>允许旋转、不允许翻转镜像</b>，但讲义也提示"数每层个数时优先考虑不旋转的情况"——先按原方位试，能对上就别转。</li>
      </PointList></Callout>
      <Callout variant="formula"><span className="formula">第一步看选项定方法：① 个数　② 层数　③ 特殊；黑块类：① 接触面　② 找特殊　③ 合理分</span></Callout>
      </Block>
    </>
  )
}
