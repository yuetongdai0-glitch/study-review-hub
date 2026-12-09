import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 第 1 节 · 第 5 部分
 *
 * @returns 该分节正文。
 */
export default function S1Part5(): ReactElement {
  return (
    <>
      <Example>
        <ExampleHeader>📝 例题10 · 相邻比较（线条 · 有图案不动 · 2024 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 482.9 82.0" role="img" aria-label="题干图形：四个斜置方块连成一排">
      <g transform="translate(11.1,6.8)">
      <g transform="translate(10.8571,10)"><polygon points="8.32,23.68 16.64,32 8.32,40.32 0,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2.4} />
      <polygon points="8.32,27.84 12.48,32 8.32,36.16 4.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="24.32,23.68 32.64,32 24.32,40.32 16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="24.32,27.84 28.48,32 24.32,36.16 20.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="40.32,23.68 48.64,32 40.32,40.32 32,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="40.32,27.84 44.48,32 40.32,36.16 36.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="56.32,23.68 64.64,32 56.32,40.32 48,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="56.32,27.84 60.48,32 56.32,36.16 52.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} /></g>
      <g transform="translate(85.7143,10)"><polygon points="8.32,23.68 16.64,32 8.32,40.32 0,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="8.32,27.84 12.48,32 8.32,36.16 4.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="24.32,23.68 32.64,32 24.32,40.32 16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2.4} />
      <polygon points="24.32,27.84 28.48,32 24.32,36.16 20.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="40.32,23.68 48.64,32 40.32,40.32 32,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="40.32,27.84 44.48,32 40.32,36.16 36.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="56.32,23.68 64.64,32 56.32,40.32 48,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="56.32,27.84 60.48,32 56.32,36.16 52.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} /></g>
      <g transform="translate(160.571,10)"><polygon points="8.32,23.68 16.64,32 8.32,40.32 0,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="8.32,27.84 12.48,32 8.32,36.16 4.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="24.32,23.68 32.64,32 24.32,40.32 16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="24.32,27.84 28.48,32 24.32,36.16 20.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="40.32,23.68 48.64,32 40.32,40.32 32,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2.4} />
      <polygon points="40.32,27.84 44.48,32 40.32,36.16 36.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="56.32,23.68 64.64,32 56.32,40.32 48,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="56.32,27.84 60.48,32 56.32,36.16 52.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} /></g>
      <g transform="translate(235.429,10)"><polygon points="8.32,23.68 16.64,32 8.32,40.32 0,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="8.32,27.84 12.48,32 8.32,36.16 4.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="24.32,23.68 32.64,32 24.32,40.32 16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="24.32,27.84 28.48,32 24.32,36.16 20.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="40.32,23.68 48.64,32 40.32,40.32 32,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="40.32,27.84 44.48,32 40.32,36.16 36.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="56.32,23.68 64.64,32 56.32,40.32 48,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2.4} />
      <polygon points="56.32,27.84 60.48,32 56.32,36.16 52.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} /></g>
      <text x={342.286} y={46} fontSize={32} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
      <g transform="translate(385.143,10)"><polygon points="8.32,23.68 16.64,32 8.32,40.32 0,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="8.32,27.84 12.48,32 8.32,36.16 4.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="24.32,23.68 32.64,32 24.32,40.32 16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2.4} />
      <polygon points="24.32,27.84 28.48,32 24.32,36.16 20.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="40.32,23.68 48.64,32 40.32,40.32 32,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="40.32,27.84 44.48,32 40.32,36.16 36.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="56.32,23.68 64.64,32 56.32,40.32 48,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="56.32,27.84 60.48,32 56.32,36.16 52.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} /></g>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 441.8 72.3" role="img" aria-label="题干图形：四个斜置方块连成一排">
      <g transform="translate(40.8,10)"><polygon points="8.32,23.68 16.64,32 8.32,40.32 0,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="8.32,27.84 12.48,32 8.32,36.16 4.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="24.32,23.68 32.64,32 24.32,40.32 16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="24.32,27.84 28.48,32 24.32,36.16 20.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="40.32,23.68 48.64,32 40.32,40.32 32,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="40.32,27.84 44.48,32 40.32,36.16 36.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="56.32,23.68 64.64,32 56.32,40.32 48,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2.4} />
      <polygon points="56.32,27.84 60.48,32 56.32,36.16 52.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} /></g>
      <g transform="translate(145.6,10)"><polygon points="8.32,23.68 16.64,32 8.32,40.32 0,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2.4} />
      <polygon points="8.32,27.84 12.48,32 8.32,36.16 4.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="24.32,23.68 32.64,32 24.32,40.32 16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="24.32,27.84 28.48,32 24.32,36.16 20.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="40.32,23.68 48.64,32 40.32,40.32 32,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="40.32,27.84 44.48,32 40.32,36.16 36.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="56.32,23.68 64.64,32 56.32,40.32 48,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="56.32,27.84 60.48,32 56.32,36.16 52.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} /></g>
      <g transform="translate(250.4,10)"><polygon points="8.32,23.68 16.64,32 8.32,40.32 0,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="8.32,27.84 12.48,32 8.32,36.16 4.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="24.32,23.68 32.64,32 24.32,40.32 16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="24.32,27.84 28.48,32 24.32,36.16 20.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="40.32,23.68 48.64,32 40.32,40.32 32,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2.4} />
      <polygon points="40.32,27.84 44.48,32 40.32,36.16 36.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="56.32,23.68 64.64,32 56.32,40.32 48,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="56.32,27.84 60.48,32 56.32,36.16 52.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} /></g>
      <g transform="translate(355.2,10)"><polygon points="8.32,23.68 16.64,32 8.32,40.32 0,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="8.32,27.84 12.48,32 8.32,36.16 4.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="24.32,23.68 32.64,32 24.32,40.32 16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2.4} />
      <polygon points="24.32,27.84 28.48,32 24.32,36.16 20.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="40.32,23.68 48.64,32 40.32,40.32 32,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="40.32,27.84 44.48,32 40.32,36.16 36.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} />
      <polygon points="56.32,23.68 64.64,32 56.32,40.32 48,32" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <polygon points="56.32,27.84 60.48,32 56.32,36.16 52.16,32" fill="#ffffff" stroke="#1f2937" strokeWidth={1.4} /></g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>四个斜置的方块连成一排，整体在"走"。相邻两幅图对比：<br />① <b>先看不动的</b>——有三个方块的位置完全没变；<br />② 只有一个方块在动：它<b>每次向右移动 1 步</b>；<br />③ 走到最右边之后<b>循环回到最左边</b>（"走到头"的循环走法）。<br />题干的"?"在第 5 幅位置，而第 6 幅已经给出，用第 4 幅往后推 1 步、并用第 6 幅验证，规律吻合。对照选项，<b>C</b> 正确。<br /><span className="correct">答案：C</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      <Block>
      <BlockTitle>7. 理论速记（本节总表）</BlockTitle>
      
      <p>把这一讲的理论浓缩成一张表，考前只看这一页即可。</p>
      <Callout variant="key">
      <b>【位置规律】</b><br />
      ① 命题者作图特点：<b>每幅图图案完全一样</b>。<br />
      ② 特殊情况：图案移动过程，在<b>重合</b>情况下，图案数量会减少。<br />
      ③ 考点：1. 平移　2. 旋转、翻转
      </Callout>
      <Callout variant="key">
      <b>【平移】</b><br />
      ① 确定"平移"后，第一步先观察<b>内部是否有规律</b>。<br />
      ② 内部有规律，考虑<b>内外分开看</b>；运动方向：绕圈（顺/逆时针）。<br />
      ③ 内部无规律，考虑<b>常规平移</b>；运动方向：直线（上下、左右、斜对角线），且<b>方向可变</b>。<br />
      　（一）"定方向"技巧：1. 大面积图案　2. 数个数<br />
      　（二）"走到头"后：1. 循环走　2. 反弹走<br />
      ④ 运动步数：<b>恒定、递增</b>为主。
      </Callout>
      <Callout variant="key">
      <b>【旋转、翻转】</b><br />
      ① 旋转：1. 方向：顺时针、逆时针；2. 角度：30°、45°、60°、90°、180° 等常见角度。<br />
      ② 翻转：1. 左右翻转：图形沿<b>竖轴</b>对称；2. 上下翻转：图形沿<b>横轴</b>对称。<br />
      ③ 技巧：1. 特殊图案（大区域）　2. 时针法、箭头法
      </Callout>
      <Callout variant="key">
      <b>【相邻比较】</b><br />
      命题者作图特点：1. <b>有黑块不动</b>　2. <b>平移没规律</b>
      </Callout>
      <Callout variant="formula"><span className="formula">位置规律两步走：先看"图案是否完全一样"，再看"都在动"还是"有不动"</span></Callout>
      <Callout variant="tip"><b>整讲最容易失分的地方：</b><br />
      ① 忘了"重合会减少数量"，一发现数量对不上就以为不是平移；<br />
      ② 一直在"数步数"却忘了先问"内部有没有规律"（该内外分开看时没分开）；<br />
      ③ 旋转、翻转分不清，不知道该看"左右变"还是"上下变"；<br />
      ④ 遇到"有图案不动"的题，还在硬找平移规律，而没想到用<b>相邻比较</b>。</Callout>
      
      
      </Block>
            <Block>
        <BlockTitle>补充1. 奇偶比较（"跳着看"）：5 图题型的奇数位 / 偶数位分组</BlockTitle>
        <p>夸夸刷把它叫"出题者<span style={{ color: '#ef4444' }}>新趋势——跳着看</span>"（（二）P64）。当题干给出 <b>5 幅图</b>、整体从左到右死看找不到规律（或某两幅明显"打架"）时，就把 <b>第 1、3、5 幅（奇数位）</b> 和 <b>第 2、4、6 幅（偶数位）</b> 拆成两组，各自成规律。第 6 幅只与第 2、4 幅比，<b>不与第 5 幅比</b>。</p>
        <Callout variant="key">口诀：<b>五幅图、看不动 → 隔位看（奇偶位分组）</b>。奇数位对奇数位、偶数位对偶数位，规律往往一个是"翻转"、一个是"平移"，一组"变"、一组"不变"。</Callout>
        <Example>
          <ExampleHeader>📝 例题1 · 跳着看（25国考）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 446 128" role="img" aria-label="五个正方形内含小方块与小圆的题干图形">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <rect x={36} y={20} width={68} height={68} /><rect x={48} y={32} width={44} height={44} />
                <rect x={116} y={20} width={68} height={68} /><rect x={128} y={32} width={44} height={44} />
                <rect x={196} y={20} width={68} height={68} /><rect x={208} y={32} width={44} height={44} />
                <rect x={276} y={20} width={68} height={68} /><rect x={288} y={32} width={44} height={44} />
                <rect x={356} y={20} width={68} height={68} /><rect x={368} y={32} width={44} height={44} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <circle cx={61} cy={37} r={5} /><rect x={81} y={65} width={11} height={11} />
                <rect x={128} y={32} width={11} height={11} /><circle cx={161} cy={70} r={5} />
                <circle cx={212} cy={48} r={5} /><rect x={208} y={65} width={11} height={11} />
                <circle cx={327} cy={37} r={5} /><rect x={321} y={49} width={11} height={11} />
                <rect x={368} y={32} width={11} height={11} /><circle cx={386} cy={71} r={5} />
              </g>
              <text x={410} y={64} fontSize={30} fill="#6b7280" textAnchor="middle">?</text>
              <text x={70} y={102} fontSize={11} fill="#6b7280" textAnchor="middle">①</text>
              <text x={150} y={102} fontSize={11} fill="#6b7280" textAnchor="middle">②</text>
              <text x={230} y={102} fontSize={11} fill="#6b7280" textAnchor="middle">③</text>
              <text x={310} y={102} fontSize={11} fill="#6b7280" textAnchor="middle">④</text>
              <text x={390} y={102} fontSize={11} fill="#6b7280" textAnchor="middle">⑤</text>
            </g>
      </svg><figcaption>图：题干 5 幅（正方形内一个"小方块"+"小圆"，位置各不相同）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 406 130" role="img" aria-label="四个选项：小方块与小圆位置不同">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <rect x={76} y={20} width={68} height={68} /><rect x={88} y={32} width={44} height={44} />
                <rect x={156} y={20} width={68} height={68} /><rect x={168} y={32} width={44} height={44} />
                <rect x={236} y={20} width={68} height={68} /><rect x={248} y={32} width={44} height={44} />
                <rect x={316} y={20} width={68} height={68} /><rect x={328} y={32} width={44} height={44} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <circle cx={127} cy={37} r={5} /><rect x={105} y={65} width={11} height={11} />
                <circle cx={207} cy={37} r={5} /><rect x={201} y={49} width={11} height={11} />
                <circle cx={253} cy={37} r={5} /><rect x={281} y={49} width={11} height={11} />
                <circle cx={333} cy={37} r={5} /><rect x={345} y={65} width={11} height={11} />
              </g>
              <g fontSize={12} fill="#1f2937" textAnchor="middle">
                <text x={110} y={103} fill="#1f2937">A</text><text x={190} y={103} fill="#1f2937">B</text><text x={270} y={103} fill="#1f2937">C</text><text x={350} y={103} fill="#1f2937">D</text>
              </g>
            </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>5 幅图横向看不出统一规律 → 隔位看。奇数位①③⑤ 自成一组（小方块沿四角移动、小圆贴边，位置循环）；偶数位②④⑥ 自成一组，第 6 幅须与②④保持一致：小圆在"左上"、小方块在"下边中部"。选项中只有 D 满足。<br /><span className="correct">答案：D</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>补充2. 位置规律"新模型"：蜗牛 / 贪食蛇 + 黑球个数递增（黑球→线条加密）</BlockTitle>
        <p>夸夸刷（一）P14、（三）P63 专门拿出一页讲<b>出题者"位置规律新模型"</b>：在一个 16/25 宫格（宫格、蜂窝都行）里放<b>黑球</b>，黑球<b>个数逐幅 +1</b>，并且新长出来的黑球<b>接着前一帧的球往下"爬"</b>。因为爬行轨迹像蜗牛壳、像贪吃蛇，所以叫"蜗牛""贪食蛇"。</p>
        <p>它的"加密"方式（（三）P63）：<b>黑球→线条</b>。把一串黑球换成一串折线，个数递增就变成"线段/拐点个数递增"。所以看到"宫格里一串拐来拐去的线"或"一串越来越长的黑球"，先数<b>长度/个数</b>，再看<b>往哪个方向长</b>。</p>
        <Callout variant="key">口诀：<b>球/线在长个儿 → 数个数 + 看方向（蜗牛=螺旋拐、贪食蛇=沿边走）</b>；升级考法：黑球换成线条。相邻比较出来"头动、尾也动"时，就数：<b>头走几格、尾走几格</b>。</Callout>
        <Example>
          <ExampleHeader>📝 例题2 · 宫格黑块沿外框"头走 2 尾走 1"（25联考-94%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 446 128" role="img" aria-label="五个三乘三宫格，黑块沿外框顺时针增多">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={36} y={20} width={68} height={68} /><rect x={116} y={20} width={68} height={68} /><rect x={196} y={20} width={68} height={68} /><rect x={276} y={20} width={68} height={68} /><rect x={356} y={20} width={68} height={68} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1}>
                <rect x={38} y={22} width={20} height={20} /><rect x={58} y={22} width={20} height={20} /><rect x={78} y={22} width={20} height={20} />
                <rect x={38} y={42} width={20} height={20} /><rect x={58} y={42} width={20} height={20} /><rect x={78} y={42} width={20} height={20} />
                <rect x={38} y={62} width={20} height={20} /><rect x={58} y={62} width={20} height={20} /><rect x={78} y={62} width={20} height={20} />
                <rect x={118} y={22} width={20} height={20} /><rect x={138} y={22} width={20} height={20} /><rect x={158} y={22} width={20} height={20} />
                <rect x={118} y={42} width={20} height={20} /><rect x={138} y={42} width={20} height={20} /><rect x={158} y={42} width={20} height={20} />
                <rect x={118} y={62} width={20} height={20} /><rect x={138} y={62} width={20} height={20} /><rect x={158} y={62} width={20} height={20} />
                <rect x={198} y={22} width={20} height={20} /><rect x={218} y={22} width={20} height={20} /><rect x={238} y={22} width={20} height={20} />
                <rect x={198} y={42} width={20} height={20} /><rect x={218} y={42} width={20} height={20} /><rect x={238} y={42} width={20} height={20} />
                <rect x={198} y={62} width={20} height={20} /><rect x={218} y={62} width={20} height={20} /><rect x={238} y={62} width={20} height={20} />
                <rect x={278} y={22} width={20} height={20} /><rect x={298} y={22} width={20} height={20} /><rect x={318} y={22} width={20} height={20} />
                <rect x={278} y={42} width={20} height={20} /><rect x={298} y={42} width={20} height={20} /><rect x={318} y={42} width={20} height={20} />
                <rect x={278} y={62} width={20} height={20} /><rect x={298} y={62} width={20} height={20} /><rect x={318} y={62} width={20} height={20} />
                <rect x={358} y={22} width={20} height={20} /><rect x={378} y={22} width={20} height={20} /><rect x={398} y={22} width={20} height={20} />
                <rect x={358} y={42} width={20} height={20} /><rect x={378} y={42} width={20} height={20} /><rect x={398} y={42} width={20} height={20} />
                <rect x={358} y={62} width={20} height={20} /><rect x={378} y={62} width={20} height={20} /><rect x={398} y={62} width={20} height={20} />
              </g>
              <g fill="#1f2937">
                <rect x={38} y={22} width={20} height={20} />
                <rect x={138} y={22} width={20} height={20} /><rect x={158} y={22} width={20} height={20} />
                <rect x={238} y={22} width={20} height={20} /><rect x={238} y={42} width={20} height={20} /><rect x={238} y={62} width={20} height={20} />
                <rect x={298} y={42} width={20} height={20} /><rect x={318} y={42} width={20} height={20} /><rect x={318} y={62} width={20} height={20} /><rect x={298} y={62} width={20} height={20} />
                <rect x={358} y={22} width={20} height={20} /><rect x={378} y={22} width={20} height={20} /><rect x={398} y={22} width={20} height={20} /><rect x={358} y={42} width={20} height={20} /><rect x={358} y={62} width={20} height={20} />
              </g>
              <text x={410} y={60} fontSize={30} fill="#6b7280" textAnchor="middle">?</text>
              <g fontSize={11} fill="#6b7280" textAnchor="middle">
                <text x={70} y={102} fill="#6b7280">①1块</text><text x={150} y={102} fill="#6b7280">②2块</text><text x={230} y={102} fill="#6b7280">③3块</text><text x={310} y={102} fill="#6b7280">④4块</text><text x={390} y={102} fill="#6b7280">⑤5块</text>
              </g>
            </g>
      </svg><figcaption>图：题干——黑块沿外框顺时针"头走 2 格、尾走 1 格"，每帧多 1 块</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 406 130" role="img" aria-label="四个选项的三乘三黑白宫格">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={76} y={20} width={68} height={68} /><rect x={156} y={20} width={68} height={68} /><rect x={236} y={20} width={68} height={68} /><rect x={316} y={20} width={68} height={68} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1}>
                <rect x={78} y={22} width={20} height={20} /><rect x={98} y={22} width={20} height={20} /><rect x={118} y={22} width={20} height={20} />
                <rect x={78} y={42} width={20} height={20} /><rect x={98} y={42} width={20} height={20} /><rect x={118} y={42} width={20} height={20} />
                <rect x={78} y={62} width={20} height={20} /><rect x={98} y={62} width={20} height={20} /><rect x={118} y={62} width={20} height={20} />
                <rect x={158} y={22} width={20} height={20} /><rect x={178} y={22} width={20} height={20} /><rect x={198} y={22} width={20} height={20} />
                <rect x={158} y={42} width={20} height={20} /><rect x={178} y={42} width={20} height={20} /><rect x={198} y={42} width={20} height={20} />
                <rect x={158} y={62} width={20} height={20} /><rect x={178} y={62} width={20} height={20} /><rect x={198} y={62} width={20} height={20} />
                <rect x={238} y={22} width={20} height={20} /><rect x={258} y={22} width={20} height={20} /><rect x={278} y={22} width={20} height={20} />
                <rect x={238} y={42} width={20} height={20} /><rect x={258} y={42} width={20} height={20} /><rect x={278} y={42} width={20} height={20} />
                <rect x={238} y={62} width={20} height={20} /><rect x={258} y={62} width={20} height={20} /><rect x={278} y={62} width={20} height={20} />
                <rect x={318} y={22} width={20} height={20} /><rect x={338} y={22} width={20} height={20} /><rect x={358} y={22} width={20} height={20} />
                <rect x={318} y={42} width={20} height={20} /><rect x={338} y={42} width={20} height={20} /><rect x={358} y={42} width={20} height={20} />
                <rect x={318} y={62} width={20} height={20} /><rect x={338} y={62} width={20} height={20} /><rect x={358} y={62} width={20} height={20} />
              </g>
              <g fill="#1f2937">
                <rect x={78} y={22} width={20} height={20} /><rect x={98} y={22} width={20} height={20} /><rect x={118} y={22} width={20} height={20} />
                <rect x={118} y={42} width={20} height={20} /><rect x={118} y={62} width={20} height={20} /><rect x={98} y={62} width={20} height={20} />
                <rect x={158} y={22} width={20} height={20} /><rect x={178} y={22} width={20} height={20} /><rect x={198} y={22} width={20} height={20} /><rect x={198} y={42} width={20} height={20} /><rect x={198} y={62} width={20} height={20} />
                <rect x={238} y={22} width={20} height={20} /><rect x={258} y={22} width={20} height={20} /><rect x={278} y={22} width={20} height={20} />
                <rect x={238} y={42} width={20} height={20} /><rect x={258} y={42} width={20} height={20} /><rect x={238} y={62} width={20} height={20} /><rect x={258} y={62} width={20} height={20} /><rect x={278} y={62} width={20} height={20} />
                <rect x={318} y={22} width={20} height={20} /><rect x={338} y={22} width={20} height={20} /><rect x={358} y={22} width={20} height={20} /><rect x={338} y={42} width={20} height={20} /><rect x={358} y={42} width={20} height={20} />
              </g>
              <g fontSize={12} fill="#1f2937" textAnchor="middle">
                <text x={110} y={103} fill="#1f2937">A</text><text x={190} y={103} fill="#1f2937">B</text><text x={270} y={103} fill="#1f2937">C</text><text x={350} y={103} fill="#1f2937">D</text>
              </g>
            </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>黑块个数 1、2、3、4、5 递增，且每帧<b>头往前 2 格、尾往前 1 格</b>（沿外框顺时针）。故第 6 幅应是 6 块，占"下中、左下、左中、左上、上中、右上"，只留"正中央、右中、右下"为白。与 A 一致。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>补充5. 平移的两种走法：循环走 / 反弹走</BlockTitle>
        <p>夸夸刷（三）P40（21黑龙江-64%）单列了平移的"<b>走法</b>"：黑块（或黑球）沿一条线/一圈往前走，走到头怎么办？</p>
        <p><b>循环走</b>：走到最后一个位置后，<b>从头（第 1 个位置）接着来</b>，像环一样绕回来。<br /><b>反弹走</b>：走到最后一个位置后，<b>掉头往回走</b>，像弹球。</p>
        <Callout variant="key">口诀：<b>到头了 → 看"接第 1 个"还是"往回弹"</b>。循环走＝首尾相接（步数对格子数取余）；反弹走＝走到头后方向取反。</Callout>
        <Example>
          <ExampleHeader>📝 例题5 · 循环走 / 反弹走（21黑龙江-64%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。（题干为九宫格，每格是一个 4×4 宫格、内有若干黑块，黑块逐格前进；)</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 370 129.5" role="img" aria-label="循环走与反弹走两种走法示意">
      <g transform="translate(0,4.5)">
              <defs>
                <marker id="ar-g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#10b981" /></marker>
                <marker id="ar-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb" /></marker>
              </defs>
              <text x={24} y={50} fontSize={13} fill="#6b7280">循环走</text>
              <g stroke="#1f2937" strokeWidth={1.2} fill="#ffffff">
                <circle cx={120} cy={45} r={8} /><circle cx={164} cy={45} r={8} /><circle cx={208} cy={45} r={8} /><circle cx={252} cy={45} r={8} /><circle cx={296} cy={45} r={8} /><circle cx={340} cy={45} r={8} />
              </g>
              <circle cx={120} cy={45} r={8} fill="#f59e0b" stroke="#1f2937" /><circle cx={164} cy={45} r={8} fill="#f59e0b" stroke="#1f2937" /><circle cx={208} cy={45} r={8} fill="#f59e0b" stroke="#1f2937" /><circle cx={340} cy={45} r={8} fill="#ef4444" stroke="#1f2937" />
              <path d="M340 28 C 340 14, 120 14, 120 28" fill="none" stroke="#10b981" strokeWidth={1.6} strokeDasharray="4 3" markerEnd="url(#ar-g)" />
              <text x={24} y={100} fontSize={13} fill="#6b7280">反弹走</text>
              <g stroke="#1f2937" strokeWidth={1.2} fill="#ffffff">
                <circle cx={120} cy={95} r={8} /><circle cx={164} cy={95} r={8} /><circle cx={208} cy={95} r={8} /><circle cx={252} cy={95} r={8} /><circle cx={296} cy={95} r={8} /><circle cx={340} cy={95} r={8} />
              </g>
              <circle cx={120} cy={95} r={8} fill="#f59e0b" stroke="#1f2937" /><circle cx={164} cy={95} r={8} fill="#f59e0b" stroke="#1f2937" /><circle cx={208} cy={95} r={8} fill="#f59e0b" stroke="#1f2937" /><circle cx={252} cy={95} r={8} fill="#2563eb" stroke="#1f2937" />
              <path d="M252 80 C 252 64, 208 64, 208 80" fill="none" stroke="#2563eb" strokeWidth={1.6} strokeDasharray="4 3" markerEnd="url(#ar-b)" />
            </g>
      </svg><figcaption>图：循环走 / 反弹走 板书示意图（夸夸刷（三）P40）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>该题九宫格内黑块按行（列）逐格前进，走到边界后<b>折返</b>（反弹走）继续，据此前推第 3 行第 3 格。<br /><span className="correct">答案：D</span><br /><span style={{ color: '#6b7280' }}>（本题九宫格内每格黑块较密，未配精确描图，仅给出走法示意图。）</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>补充6. 非常规平移：16 宫格"拆分 2 部分"（升级为拆 4 部分）</BlockTitle>
        <p>夸夸刷在位置规律的思维导图里，把<b>非常规平移</b>单列一条：<b>"16 宫格拆分 2 部分"</b>（（一）P15/P138、（三）P76）。当整张 16 宫格一起看看不出规律时，就把它<b>分成两块（内圈 + 外圈，或上 + 下、左 + 右）</b>，两块各自平移。</p>
        <p>（三）P75-76 的"出题者怎么出"把这招又<b>升级成拆 4 部分</b>，并给了配套口诀：<b>解密①找特殊 ②就近原则</b>——先找那块"长得最特别/最大区域"的黑块当锚点，再让其余块按"离谁近就跟谁走"归组。</p>
        <Callout variant="key">口诀：<b>整体不动 → 拆 2 部分（内/外、上/下、左/右）；还不动 → 拆 4 部分</b>。归类靠"就近原则"，定点靠"找特殊（大区域）"。</Callout>
        <Example>
          <ExampleHeader>📝 例题6 · 16 宫格拆分（22重庆事业-72%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定规律性。（题干为 5 幅 16 宫格黑块图；）</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 357 184" role="img" aria-label="十六宫格内外圈拆分示意">
              <g stroke="#1f2937" strokeWidth={1.2}>
                <rect x={40} y={30} width={30} height={30} fill="#dbeafe" /><rect x={74} y={30} width={30} height={30} fill="#dbeafe" /><rect x={108} y={30} width={30} height={30} fill="#fde68a" /><rect x={142} y={30} width={30} height={30} fill="#fde68a" />
                <rect x={40} y={64} width={30} height={30} fill="#dbeafe" /><rect x={74} y={64} width={30} height={30} fill="#dbeafe" /><rect x={108} y={64} width={30} height={30} fill="#fde68a" /><rect x={142} y={64} width={30} height={30} fill="#fde68a" />
                <rect x={40} y={98} width={30} height={30} fill="#fde68a" /><rect x={74} y={98} width={30} height={30} fill="#fde68a" /><rect x={108} y={98} width={30} height={30} fill="#fde68a" /><rect x={142} y={98} width={30} height={30} fill="#fde68a" />
                <rect x={40} y={132} width={30} height={30} fill="#fde68a" /><rect x={74} y={132} width={30} height={30} fill="#fde68a" /><rect x={108} y={132} width={30} height={30} fill="#fde68a" /><rect x={142} y={132} width={30} height={30} fill="#fde68a" />
              </g>
              <g stroke="#6b7280" strokeWidth={1} strokeDasharray="3 3" fill="none">
                <rect x={73} y={63} width={32} height={32} />
              </g>
              <g fontSize={12.5} fill="#1f2937">
                <text x={196} y={50} fill="#1f2937">内圈 4 格：单独成规律</text>
                <text x={196} y={78} fill="#1f2937">外圈 12 格：单独成规律</text>
                <text x={196} y={108} fill="#7c3aed">升级：拆成 4 部分</text>
                <text x={196} y={134} fill="#7c3aed">解密①找特殊 ②就近原则</text>
              </g>
            </svg><figcaption>图：16 宫格"拆分 2 部分"示意（蓝＝内圈，橙＝外圈）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>整张 16 宫格一起看没有统一规律 → 按"内圈 4 格 / 外圈 12 格"拆成两部分，两部分各自满足平移规律；代入选出答案。<br /><span className="correct">答案：B</span><br /><span style={{ color: '#6b7280' }}>（该题题干为多幅 16 宫格黑块图，密而小，未逐格描图；此处给出拆分法示意。）</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>补充7. 16 宫格"两个黑球"的三重身份：位置 / 相邻比较 / 图形关系</BlockTitle>
        <p>同一个"16 宫格里两个黑球"的画面，可以考出三种完全不同的规律，夸夸刷（二）P72-73 用一页三行做了<b>混淆辨析</b>：</p>
        <p>· <b>位置</b>：两球"绑在一起"整体移动（相邻/相距固定），逐幅追它走到哪；<br />· <b>相邻比较</b>：单看每一幅都不像，须<b>前后两幅叠起来比</b>，看谁动、谁不动；<br />· <b>图形关系</b>：不管走到哪，<b>两球之间的距离/相对方位不变</b>（这就是"关系"而非"位置"）。</p>
        <Callout variant="key">口诀：<b>两球一格 → 先数"个数一样"（排除数量）；再问"一起动还是各自动"</b>。一起动＝位置；只有叠前后两幅才看得懂＝相邻比较；怎么看距离都不变＝图形关系。</Callout>
        <Example>
          <ExampleHeader>📝 例题7 · 16 宫格两黑球（25深圳-78%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从四个选项中选择一个替代问号，使之呈现一定规律性，最合适的是。（题干为 5 幅 4×4 宫格，每幅 2 个黑点；）</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 416 284" role="img" aria-label="三行十六宫格示意位置相邻比较图形关系">
      <g transform="translate(0,2)">
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.1}>
                <rect x={110} y={20} width={64} height={64} /><rect x={190} y={20} width={64} height={64} /><rect x={270} y={20} width={64} height={64} />
                <rect x={110} y={108} width={64} height={64} /><rect x={190} y={108} width={64} height={64} /><rect x={270} y={108} width={64} height={64} />
                <rect x={110} y={196} width={64} height={64} /><rect x={190} y={196} width={64} height={64} /><rect x={270} y={196} width={64} height={64} />
              </g>
              <g stroke="#6b7280" fill="none" strokeWidth={0.9}>
                <line x1={126} y1={20} x2={126} y2={84} /><line x1={142} y1={20} x2={142} y2={84} /><line x1={158} y1={20} x2={158} y2={84} />
                <line x1={110} y1={36} x2={174} y2={36} /><line x1={110} y1={52} x2={174} y2={52} /><line x1={110} y1={68} x2={174} y2={68} />
                <line x1={206} y1={20} x2={206} y2={84} /><line x1={222} y1={20} x2={222} y2={84} /><line x1={238} y1={20} x2={238} y2={84} />
                <line x1={190} y1={36} x2={254} y2={36} /><line x1={190} y1={52} x2={254} y2={52} /><line x1={190} y1={68} x2={254} y2={68} />
                <line x1={286} y1={20} x2={286} y2={84} /><line x1={302} y1={20} x2={302} y2={84} /><line x1={318} y1={20} x2={318} y2={84} />
                <line x1={270} y1={36} x2={334} y2={36} /><line x1={270} y1={52} x2={334} y2={52} /><line x1={270} y1={68} x2={334} y2={68} />
                <line x1={126} y1={108} x2={126} y2={172} /><line x1={142} y1={108} x2={142} y2={172} /><line x1={158} y1={108} x2={158} y2={172} />
                <line x1={110} y1={124} x2={174} y2={124} /><line x1={110} y1={140} x2={174} y2={140} /><line x1={110} y1={156} x2={174} y2={156} />
                <line x1={206} y1={108} x2={206} y2={172} /><line x1={222} y1={108} x2={222} y2={172} /><line x1={238} y1={108} x2={238} y2={172} />
                <line x1={190} y1={124} x2={254} y2={124} /><line x1={190} y1={140} x2={254} y2={140} /><line x1={190} y1={156} x2={254} y2={156} />
                <line x1={286} y1={108} x2={286} y2={172} /><line x1={302} y1={108} x2={302} y2={172} /><line x1={318} y1={108} x2={318} y2={172} />
                <line x1={270} y1={124} x2={334} y2={124} /><line x1={270} y1={140} x2={334} y2={140} /><line x1={270} y1={156} x2={334} y2={156} />
                <line x1={126} y1={196} x2={126} y2={260} /><line x1={142} y1={196} x2={142} y2={260} /><line x1={158} y1={196} x2={158} y2={260} />
                <line x1={110} y1={212} x2={174} y2={212} /><line x1={110} y1={228} x2={174} y2={228} /><line x1={110} y1={244} x2={174} y2={244} />
                <line x1={206} y1={196} x2={206} y2={260} /><line x1={222} y1={196} x2={222} y2={260} /><line x1={238} y1={196} x2={238} y2={260} />
                <line x1={190} y1={212} x2={254} y2={212} /><line x1={190} y1={228} x2={254} y2={228} /><line x1={190} y1={244} x2={254} y2={244} />
                <line x1={286} y1={196} x2={286} y2={260} /><line x1={302} y1={196} x2={302} y2={260} /><line x1={318} y1={196} x2={318} y2={260} />
                <line x1={270} y1={212} x2={334} y2={212} /><line x1={270} y1={228} x2={334} y2={228} /><line x1={270} y1={244} x2={334} y2={244} />
              </g>
              <g fill="#1f2937">
                <circle cx={134} cy={44} r={4} /><circle cx={134} cy={60} r={4} />
                <circle cx={214} cy={44} r={4} /><circle cx={214} cy={60} r={4} />
                <circle cx={294} cy={44} r={4} /><circle cx={294} cy={60} r={4} />
                <circle cx={150} cy={140} r={4} /><circle cx={134} cy={156} r={4} />
                <circle cx={214} cy={148} r={4} /><circle cx={198} cy={164} r={4} />
                <circle cx={310} cy={132} r={4} /><circle cx={294} cy={148} r={4} />
                <circle cx={126} cy={204} r={4} /><circle cx={158} cy={204} r={4} />
                <circle cx={206} cy={220} r={4} /><circle cx={238} cy={220} r={4} />
                <circle cx={286} cy={236} r={4} /><circle cx={318} cy={236} r={4} />
              </g>
              <g fontSize={12.5} fill="#6b7280">
                <text x={344} y={56} fill="#6b7280">位置</text>
                <text x={344} y={144} fill="#6b7280">相邻比较</text>
                <text x={344} y={232} fill="#6b7280">图形关系</text>
              </g>
            </g>
      </svg><figcaption>图：16 宫格两黑球的三种考法（板书示意，夸夸刷（二）P73）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>5 幅都是 4×4 宫格内 2 个黑点：单看每幅找不到走向，把相邻两幅叠起来比可见黑点"换位"，属"相邻比较"；按变化幅度外推即得第 6 幅。<br /><span className="correct">答案：A</span><br /><span style={{ color: '#6b7280' }}>（题干黑点极小，未逐点描图；此处给出三种考法的辨析示意图。）</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
            <Block>
        <BlockTitle>补充11. 旋转 vs 翻转：时针法"三个同一" + 箭头法"方向一致"</BlockTitle>
        <p>遇到"图形能不能由题干转过来"（旋转/翻转分两类、纸片拼合、展开图）时，夸夸刷（二）P60-62、（一）P135-136、（三）P122-123 统一给了一件工具：</p>
        <p>· <b>箭头法</b>：找<b>指向性强的图案，或唯一的一条边/一个点</b>当参照物画箭头；<b>方向可以任意取，但题干和选项的作图必须一致</b>。<br />· <b>时针法"三个同一"</b>：<b>同一起点、同一路径、同一终点</b>——顺着这条路数过去，题干与选项的时针方向相同＝只经过<b>旋转</b>；方向相反＝经过了<b>翻转（镜像）</b>。</p>
        <Callout variant="key">口诀：<b>旋转不改时针方向，翻转必改时针方向</b>。判断口诀："三点定一个起点、一条路径、一个终点，三个同一；方向反了＝翻过面。"</Callout>
        <Example>
          <ExampleHeader>📝 例题11 · 旋转 / 翻转分两类（24联考-54%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 341.4 177" role="img" aria-label="同一图形旋转与翻转的时针方向对比">
              <defs>
                <marker id="ar2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#10b981" /></marker>
              </defs>
              <g stroke="#1f2937" fill="#ffffff" strokeWidth={1.2}>
                <rect x={60} y={30} width={60} height={60} />
                <rect x={250} y={30} width={60} height={60} />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <polyline points="72,80 108,42 108,80" />
              </g>
              <g stroke="#1f2937" fill="none" strokeWidth={1.2}>
                <polyline points="262,80 298,42 298,80" />
              </g>
              <circle cx={60} cy={30} r={4} fill="#ef4444" />
              <circle cx={120} cy={90} r={4.5} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <path d="M70 40 C 86 34, 104 52, 112 74" fill="none" stroke="#10b981" strokeWidth={1.5} strokeDasharray="4 3" markerEnd="url(#ar2)" />
              <circle cx={310} cy={30} r={4} fill="#ef4444" />
              <circle cx={250} cy={90} r={4.5} fill="none" stroke="#2563eb" strokeWidth={1.6} />
              <path d="M300 40 C 284 34, 266 52, 258 74" fill="none" stroke="#10b981" strokeWidth={1.5} strokeDasharray="4 3" markerEnd="url(#ar2)" />
              <g fontSize={12} fill="#6b7280" textAnchor="middle">
                <text x={90} y={108} fill="#6b7280">图①</text><text x={280} y={108} fill="#6b7280">图②</text>
              </g>
              <g fontSize={12.5} fill="#1f2937" textAnchor="middle">
                <text x={230} y={132} fill="#1f2937">红点起点、蓝圈终点、虚线路径</text>
                <text x={230} y={152} fill="#10b981">①②时针方向相反 → 经过了翻转</text>
              </g>
            </svg><figcaption>图：时针法"三个同一"示意（起点 / 路径 / 终点）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>题干 5 幅都是"一个图案 + 一个小圆标记"，逐幅看不出位置平移；改用箭头法/时针法：以指向性强的线条作起点、路径、终点，<b>时针方向不变＝旋转，方向相反＝翻转</b>。据此 5 幅分成"旋转 / 翻转"两组，问号处应与所在组一致。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
