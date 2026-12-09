import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 1 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S1Part2(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>4. 平移（拔高）：内外分开看 · 定方向 · 走到头 · 隐藏线条</BlockTitle>
      
      <p>确定是"平移"之后，不要急着数步数。按下面的顺序走，效率最高：</p>
      <PointList>
        <li><b>第一步：先观察内部是否有规律。</b></li>
        <li><b>内部有规律</b> → 考虑<b>"内外分开看"</b>。运动方向：<b>绕圈（顺 / 逆时针）</b>。'
        '典型结构是 16 宫格——内部 4 格自己绕圈、外部 12 格自己绕圈；蜂窝类同理（把蜂窝看成"内部 + 外圈"）。</li>
        <li><b>内部无规律</b> → 考虑<b>常规平移</b>。运动方向：<b>直线</b>（上下、左右、斜对角线），'
        '<b>而且方向是可变的</b>——不必一直朝一个方向走。</li>
      </PointList>
      <Callout variant="key">"定方向"两大技巧：<br />
      ① <b>找特殊图案（大区域）</b>——那块面积最大、最显眼的黑块，通常就是突破口，盯住它看它怎么走；<br />
      ② <b>数个数</b>——如果<b>横向</b>每行的黑块数量相同，说明是<b>横向运动</b>；如果<b>纵向</b>每列的黑块数量相同，说明是<b>纵向运动</b>。</Callout>
      <Callout variant="tip"><b>"走到头"了怎么办？</b>出题者只有两种出法：<br />
      ① <b>循环走</b>——从头开始，回到起点；<br />
      ② <b>反弹走</b>——撞到头直接弹回来。</Callout>
      <Callout variant="tip"><b>隐藏图形 / 隐藏线条：</b>线条类题目要留意图里"藏"着的高频图形（三角形、正方形、菱形、六边形、箭头……）'
      '以及<b>特殊线条</b>——尤其是"<b>虚线</b>"，它往往就是出题者埋的那个"特殊图案"。</Callout>
      <Callout variant="formula"><span className="formula">定方向：特殊图案（大区域）+ 数个数；走到头：循环走 / 反弹走</span></Callout>
      
      
      
      <p>拔高题的特征是：<b>图形更密、动的东西更多</b>，这时候"套路"比"眼力"更重要。</p>
      <PointList>
        <li><b>16 宫格（4×4）</b>：先看中间 2×2 那四格有没有规律。有，就<b>内外分开</b>各自绕圈；没有，就按常规平移看。</li>
        <li><b>蜂窝类</b>：蜂窝可以看成"内部 + 外圈"两层；先看内部的几个点，再看外圈怎么转。</li>
        <li><b>大面积图案 / 特殊图案</b>：一堆黑块里，那个连成"大区域"的往往是最好追的目标。</li>
        <li><b>斜着运动</b>：五宫格、更密的格子里，黑块经常是<b>斜着走</b>的（方向可变）。</li>
        <li><b>隐藏线条</b>：图形里藏着虚线、长线等特殊线条，或者藏着高频图形（三角形、正方形、菱形、六边形）。</li>
      </PointList>
      <Callout variant="tip"><b>答题心态：</b>拔高题不要一上来就"数格子"。先<b>找那块最大的黑块</b>——它的移动方向往往最容易被看清；然后用"<b>就近假设</b>"把其余黑块对上号。</Callout>
      
      <Example>
        <ExampleHeader>📝 例题3 · 平移（拔高 · 特殊图案“大区域” · 2025 四川）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 493 122" role="img" aria-label="题干图形：一组四乘四方格，方格内分布黑色方块">
      <g transform="translate(14,12)">
      <rect x={8} y={10} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={28} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={48} y={10} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={68} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={8} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={28} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={48} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={68} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={8} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={28} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={48} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={68} y={50} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={8} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={28} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={48} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={68} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={94} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={114} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={134} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={154} y={10} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={94} y={30} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={114} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={134} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={154} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={94} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={114} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={134} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={154} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={94} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={114} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={134} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={154} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={180} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={220} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={240} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={180} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={220} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={240} y={30} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={180} y={50} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200} y={50} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={220} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={240} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={180} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={220} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={240} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={266} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={286} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={306} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={326} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={266} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={286} y={30} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={306} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={326} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={266} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={286} y={50} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={306} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={326} y={50} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={266} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={286} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={306} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={326} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={352} y={10} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={372} y={10} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={392} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={412} y={10} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={352} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={372} y={30} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={392} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={412} y={30} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={352} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={372} y={50} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={392} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={412} y={50} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={352} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={372} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={392} y={70} width={18} height={18} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={412} y={70} width={18} height={18} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <text x={440.6} y={57} fontSize={30} fill="#1f2937" textAnchor="start" fontWeight="bold">?</text>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 475.2 141" role="img" aria-label="题干图形：一组四乘四方格，方格内分布黑色方块">
      <g transform="translate(7.6,12)">
      <rect x={14.4} y={10} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={39.4} y={10} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={64.4} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={89.4} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={14.4} y={35} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={39.4} y={35} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={64.4} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={89.4} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={14.4} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={39.4} y={60} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={64.4} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={89.4} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={14.4} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={39.4} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={64.4} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={89.4} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={125.8} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={150.8} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={175.8} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200.8} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={125.8} y={35} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={150.8} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={175.8} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200.8} y={35} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={125.8} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={150.8} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={175.8} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200.8} y={60} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={125.8} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={150.8} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={175.8} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={200.8} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={237.2} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={262.2} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={287.2} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={312.2} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={237.2} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={262.2} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={287.2} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={312.2} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={237.2} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={262.2} y={60} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={287.2} y={60} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={312.2} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={237.2} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={262.2} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={287.2} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={312.2} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={348.6} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={373.6} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={398.6} y={10} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={423.6} y={10} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={348.6} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={373.6} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={398.6} y={35} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={423.6} y={35} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={348.6} y={60} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={373.6} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={398.6} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={423.6} y={60} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={348.6} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={373.6} y={85} width={22} height={22} fill="#1f2937" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={398.6} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <rect x={423.6} y={85} width={22} height={22} fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      </g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>4×4 网格里有 5 个黑块，一块一块去追很容易乱，此时用"<b>特殊图案（大区域）</b>"——找出连在一起、面积最大的那块黑块（成排/成块的那几格），把它当作参照物，看它每幅图整体移动的方向；其余黑块按<b>就近假设</b>（离得最近的格子才是它的上一步）依次对上号。5 个黑块整体按同一节奏推进，<b>走到头之后循环回到起点</b>。<br />对照四个选项，只有 <b>A</b> 的黑块位置符合这一移动规律（A 中那 5 个黑块标注 4、3、1、5、2，正好对应它们在图中依次推进的顺序）。<br /><span className="correct">答案：A</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      
      <p>线条类的平移题，出题者会在图里"藏"东西，破解的口诀是<b>"隐藏图形 + 特殊线条"</b>：</p>
      <PointList>
        <li><b>隐藏图形高频</b>：三角形、正方形、菱形、虚线、六边形、箭头……看到一堆线段，先问"它们拼成了什么？"</li>
        <li><b>特殊线条</b>：如果整幅图都是实线，突然出现一段<b>虚线</b>，那这段虚线就是"特殊图案"，一定是突破口。</li>
      </PointList>
      <Callout variant="key">遇到"既有实线又有虚线"的题：<b>把虚线当作被标记的那一段</b>，看它在图形轮廓上一格一格地走到哪里；实线的框架通常是不动的。</Callout>
      
      <Example>
        <ExampleHeader>📝 例题4 · 平移（隐藏线条 / 特殊线条 · 2024 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 452.6 95.3" role="img" aria-label="题干图形：由实线段和虚线段组成的图形">
      <g transform="translate(4.7,7)">
      <g transform="translate(10.8571,10)"><line x1={6.4} y1={7.68} x2={32} y2={7.68} stroke="#1f2937" strokeWidth={2} />
      <line x1={32} y1={7.68} x2={56.32} y2={7.68} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={6.4} y1={7.68} x2={6.4} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={32} y1={7.68} x2={32} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={56.32} y1={7.68} x2={56.32} y2={33.28} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={6.4} y1={56.32} x2={56.32} y2={56.32} stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(85.7143,10)"><line x1={5.76} y1={8.32} x2={5.76} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={5.76} y1={8.32} x2={33.28} y2={8.32} stroke="#1f2937" strokeWidth={2} />
      <line x1={5.76} y1={33.28} x2={57.6} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={57.6} y1={33.28} x2={57.6} y2={42.24} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" /></g>
      <g transform="translate(160.571,10)"><line x1={5.12} y1={7.04} x2={5.12} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={5.12} y1={33.28} x2={33.28} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={33.28} y1={56.32} x2={51.2} y2={56.32} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={57.6} y1={38.4} x2={57.6} y2={42.24} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={57.6} y1={49.92} x2={57.6} y2={56.32} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" /></g>
      <g transform="translate(235.429,10)"><line x1={7.68} y1={7.68} x2={33.28} y2={7.68} stroke="#1f2937" strokeWidth={2} />
      <line x1={7.68} y1={7.68} x2={7.68} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={7.68} y1={33.28} x2={33.28} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={8.96} y1={56.32} x2={56.32} y2={56.32} stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(310.286,10)"><line x1={7.68} y1={37.12} x2={7.68} y2={42.24} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={7.68} y1={48.64} x2={7.68} y2={56.32} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={7.68} y1={56.32} x2={29.44} y2={56.32} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={38.4} y1={56.32} x2={55.04} y2={56.32} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={7.68} y1={38.4} x2={29.44} y2={38.4} stroke="#1f2937" strokeWidth={2} />
      <line x1={29.44} y1={38.4} x2={29.44} y2={56.32} stroke="#1f2937" strokeWidth={2} /></g>
      <text x={417.143} y={46} fontSize={32} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 433.5 92.6" role="img" aria-label="题干图形：由实线段和虚线段组成的图形">
      <g transform="translate(0,4.3)">
      <g transform="translate(40.8,10)"><line x1={7.68} y1={7.68} x2={7.68} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={7.68} y1={7.68} x2={33.28} y2={7.68} stroke="#1f2937" strokeWidth={2} />
      <line x1={7.68} y1={33.28} x2={33.28} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={8.96} y1={56.32} x2={56.32} y2={56.32} stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(145.6,10)"><line x1={7.68} y1={7.68} x2={33.28} y2={7.68} stroke="#1f2937" strokeWidth={2} />
      <line x1={7.68} y1={7.68} x2={7.68} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={7.68} y1={33.28} x2={33.28} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={8.96} y1={56.32} x2={56.32} y2={56.32} stroke="#1f2937" strokeWidth={2} />
      <line x1={56.32} y1={7.68} x2={56.32} y2={25.6} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" /></g>
      <g transform="translate(250.4,10)"><line x1={6.4} y1={7.68} x2={6.4} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={6.4} y1={7.68} x2={32} y2={7.68} stroke="#1f2937" strokeWidth={2} />
      <line x1={6.4} y1={33.28} x2={32} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={8.96} y1={56.32} x2={56.32} y2={56.32} stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(355.2,10)"><line x1={6.4} y1={7.68} x2={32} y2={7.68} stroke="#1f2937" strokeWidth={2} />
      <line x1={32} y1={7.68} x2={32} y2={25.6} stroke="#1f2937" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={6.4} y1={33.28} x2={32} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={6.4} y1={7.68} x2={6.4} y2={33.28} stroke="#1f2937" strokeWidth={2} />
      <line x1={8.96} y1={56.32} x2={56.32} y2={56.32} stroke="#1f2937" strokeWidth={2} /></g>
      </g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>图形由<b>实线段 + 虚线段</b>拼成。观察相邻两幅图：实线搭出来的"框架"始终不变，真正在动的是那段<b>虚线</b>——它沿着图形的轮廓<b>一格一格地移动</b>，走到头之后循环回到起点。把虚线当作"被标记的图案"，按"就近原则"对上它的上一步，就能顺出下一幅虚线应该出现的位置。<br />对照四个选项，只有 <b>A</b> 的虚线位置符合这条移动规律。<br /><span className="correct">答案：A</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      </Block>
      <Callout variant="tip"><b>易错提醒：</b>线段题最怕"整体看"。一定要先<b>把虚线单独拎出来</b>（这是"特殊线条"），再用"对比选项"验证：四个选项往往只差虚线的位置，一眼就能排除掉两三个。</Callout>
    </>
  )
}
