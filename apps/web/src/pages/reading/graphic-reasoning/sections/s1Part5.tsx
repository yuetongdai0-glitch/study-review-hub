import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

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
      <DataTable>
        <thead>
          <tr><th>模块</th><th>识别信号</th><th>核心考点与破题技巧</th></tr>
        </thead>
        <tbody>
          <tr><td data-label="模块"><b>位置规律总览</b></td><td data-label="识别信号">每幅图图案<b>完全一样</b>（重合时数量可能减少）</td><td data-label="核心考点与破题技巧">先分“都在动（平移/旋转翻转）”还是“有不动（相邻比较）”</td></tr>
          <tr><td data-label="模块"><b>平移</b></td><td data-label="识别信号">先看<b>内部有无规律</b></td><td data-label="核心考点与破题技巧">内部有规律 → <b>内外分开绕圈</b>；内部无规律 → <b>直线平移</b>（大区域/数个数定方向；到头后循环/反弹/跳行；步数恒定或递增）</td></tr>
          <tr><td data-label="模块"><b>旋转 / 翻转</b></td><td data-label="识别信号">整体朝向或左右上下颠倒</td><td data-label="核心考点与破题技巧">旋转看方向 + 角度（30°/45°/60°/90°/180°）；翻转看对称轴（左右沿竖轴、上下沿横轴）；技巧：大区域 + 时针法/箭头法</td></tr>
          <tr><td data-label="模块"><b>相邻比较</b></td><td data-label="识别信号"><b>有黑块不动</b>，或平移无规律</td><td data-label="核心考点与破题技巧">前后两图叠着比，只看变动的那一小块（某个 / 局部 / 某排列）</td></tr>
        </tbody>
      </DataTable>
      <Callout variant="formula"><span className="formula">位置规律两步走：先看"图案是否完全一样"，再看"都在动"还是"有不动"</span></Callout>
      <Callout variant="tip"><b>整讲最容易失分的地方：</b><br />
      ① 忘了"重合会减少数量"，一发现数量对不上就以为不是平移；<br />
      ② 一直在"数步数"却忘了先问"内部有没有规律"（该内外分开看时没分开）；<br />
      ③ 旋转、翻转分不清，不知道该看"左右变"还是"上下变"；<br />
      ④ 遇到"有图案不动"的题，还在硬找平移规律，而没想到用<b>相邻比较</b>。</Callout>
      
      
      </Block>
      <Block>
        <BlockTitle>8. 进阶：奇偶比较（"跳着看"）</BlockTitle>
        <p>当题干给出 <b>5 幅图</b>、按顺序逐幅看找不到统一规律（或相邻两幅明显"打架"）时，把 <b>第 1、3、5 幅（奇数位）</b> 与 <b>第 2、4、6 幅（偶数位）</b> 拆成两组各自看规律。问号处（第 6 幅）只与第 2、4 幅比，<b>不与第 5 幅比</b>。</p>
        <Callout variant="key">口诀：<b>五幅图、顺着看不通 → 隔位看（奇偶分组）</b>。两组规律往往一变一不变，或一组翻转、一组平移。</Callout>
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
        <BlockTitle>9. 进阶：位置新模型（蜗牛 / 贪食蛇 · 个数递增）</BlockTitle>
        <p>常规平移元素个数不变；而近年高频的"新模型"表现为<b>图形外形一致、但黑块/小球/折线个数逐幅 +1</b>，且新增元素接着前一帧继续"爬"（沿螺旋拐像蜗牛，沿边走像贪食蛇）。它的加密变体是把<b>黑球换成折线</b>，变成线段或拐点个数递增。</p>
        <Callout variant="key">口诀：<b>图长得像、数量在涨 → 先数个数，再看方向</b>。若头尾都在动，直接数<b>头走几格、尾走几格</b>。</Callout>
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
        <Example>
          <ExampleHeader>📝 例题2 · 4×4 黑块个数递增（四 · 位置规律新模型）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性。</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 411.1 130" role="img" aria-label="题干四个四乘四网格黑块递增加问号">
                <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
                  <rect x={30} y={24} width={72} height={72} /><rect x={112} y={24} width={72} height={72} /><rect x={194} y={24} width={72} height={72} /><rect x={276} y={24} width={72} height={72} />
                </g>
                <g stroke="#6b7280" strokeWidth={1}>
                  <line x1={48} y1={24} x2={48} y2={96} /><line x1={66} y1={24} x2={66} y2={96} /><line x1={84} y1={24} x2={84} y2={96} /><line x1={30} y1={42} x2={102} y2={42} /><line x1={30} y1={60} x2={102} y2={60} /><line x1={30} y1={78} x2={102} y2={78} />
                  <line x1={130} y1={24} x2={130} y2={96} /><line x1={148} y1={24} x2={148} y2={96} /><line x1={166} y1={24} x2={166} y2={96} /><line x1={112} y1={42} x2={184} y2={42} /><line x1={112} y1={60} x2={184} y2={60} /><line x1={112} y1={78} x2={184} y2={78} />
                  <line x1={212} y1={24} x2={212} y2={96} /><line x1={230} y1={24} x2={230} y2={96} /><line x1={248} y1={24} x2={248} y2={96} /><line x1={194} y1={42} x2={266} y2={42} /><line x1={194} y1={60} x2={266} y2={60} /><line x1={194} y1={78} x2={266} y2={78} />
                  <line x1={294} y1={24} x2={294} y2={96} /><line x1={312} y1={24} x2={312} y2={96} /><line x1={330} y1={24} x2={330} y2={96} /><line x1={276} y1={42} x2={348} y2={42} /><line x1={276} y1={60} x2={348} y2={60} /><line x1={276} y1={78} x2={348} y2={78} />
                </g>
                <g fill="#9ca3af">
                  <rect x={30} y={78} width={18} height={18} /><rect x={48} y={78} width={18} height={18} />
                  <rect x={112} y={78} width={18} height={18} /><rect x={130} y={78} width={18} height={18} /><rect x={148} y={78} width={18} height={18} />
                  <rect x={194} y={78} width={18} height={18} /><rect x={212} y={78} width={18} height={18} /><rect x={230} y={78} width={18} height={18} /><rect x={194} y={60} width={18} height={18} />
                  <rect x={276} y={78} width={18} height={18} /><rect x={294} y={78} width={18} height={18} /><rect x={312} y={78} width={18} height={18} /><rect x={276} y={60} width={18} height={18} /><rect x={276} y={42} width={18} height={18} />
                </g>
                <text x={382} y={70} fontSize={26} fontWeight="bold" textAnchor="middle" fill="#2563eb">?</text>
                <g fontSize={11.5} textAnchor="middle" fill="#6b7280">
                  <text fill="#6b7280" x={66} y={106}>2</text><text fill="#6b7280" x={148} y={106}>3</text><text fill="#6b7280" x={230} y={106}>4</text><text fill="#6b7280" x={312} y={106}>5</text>
                </g>
              </svg>
              <figcaption>图：题干——灰块个数 2、3、4、5 依次递增</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 446 133" role="img" aria-label="四个选项的四乘四网格">
      <g transform="translate(0,2)">
                <g stroke="#1f2937" strokeWidth={1.4} fill="#fff">
                  <rect x={34} y={20} width={72} height={72} /><rect x={140} y={20} width={72} height={72} /><rect x={246} y={20} width={72} height={72} /><rect x={352} y={20} width={72} height={72} />
                </g>
                <g stroke="#6b7280" strokeWidth={1}>
                  <line x1={52} y1={20} x2={52} y2={92} /><line x1={70} y1={20} x2={70} y2={92} /><line x1={88} y1={20} x2={88} y2={92} /><line x1={34} y1={38} x2={106} y2={38} /><line x1={34} y1={56} x2={106} y2={56} /><line x1={34} y1={74} x2={106} y2={74} />
                  <line x1={158} y1={20} x2={158} y2={92} /><line x1={176} y1={20} x2={176} y2={92} /><line x1={194} y1={20} x2={194} y2={92} /><line x1={140} y1={38} x2={212} y2={38} /><line x1={140} y1={56} x2={212} y2={56} /><line x1={140} y1={74} x2={212} y2={74} />
                  <line x1={264} y1={20} x2={264} y2={92} /><line x1={282} y1={20} x2={282} y2={92} /><line x1={300} y1={20} x2={300} y2={92} /><line x1={246} y1={38} x2={318} y2={38} /><line x1={246} y1={56} x2={318} y2={56} /><line x1={246} y1={74} x2={318} y2={74} />
                  <line x1={370} y1={20} x2={370} y2={92} /><line x1={388} y1={20} x2={388} y2={92} /><line x1={406} y1={20} x2={406} y2={92} /><line x1={352} y1={38} x2={424} y2={38} /><line x1={352} y1={56} x2={424} y2={56} /><line x1={352} y1={74} x2={424} y2={74} />
                </g>
                <g fill="#9ca3af">
                  <rect x={52} y={74} width={18} height={18} /><rect x={70} y={74} width={18} height={18} /><rect x={88} y={74} width={18} height={18} /><rect x={52} y={56} width={18} height={18} /><rect x={70} y={56} width={18} height={18} />
                  <rect x={158} y={74} width={18} height={18} /><rect x={176} y={74} width={18} height={18} /><rect x={194} y={74} width={18} height={18} /><rect x={158} y={56} width={18} height={18} />
                  <rect x={264} y={74} width={18} height={18} /><rect x={282} y={74} width={18} height={18} /><rect x={300} y={74} width={18} height={18} /><rect x={264} y={20} width={18} height={18} /><rect x={264} y={38} width={18} height={18} /><rect x={264} y={56} width={18} height={18} />
                  <rect x={370} y={74} width={18} height={18} /><rect x={388} y={74} width={18} height={18} /><rect x={406} y={74} width={18} height={18} /><rect x={370} y={20} width={18} height={18} /><rect x={370} y={38} width={18} height={18} /><rect x={370} y={56} width={18} height={18} /><rect x={388} y={56} width={18} height={18} />
                </g>
                <g fontSize={13} textAnchor="middle" fill="#2563eb">
                  <text fill="#2563eb" x={70} y={106}>A</text><text fill="#2563eb" x={176} y={106}>B</text><text fill="#2563eb" x={282} y={106}>C</text><text fill="#2563eb" x={388} y={106}>D</text>
                </g>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D（个数 5 / 4 / 6 / 7）</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>仍是"个数递增"，灰块 2、3、4、5，问号处应为 6 个；四个选项中 C 为 6 个。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
      <Block>
        <BlockTitle>10. 进阶：平移的三种走法（循环走 · 反弹走 · 下一列）</BlockTitle>
        <p>元素沿行、列或外框走到边界后，只有三种处理方式：</p>
        <DataTable>
          <thead>
            <tr><th>走法</th><th>到边界后的动作</th><th>识别特点</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="走法"><b>循环走</b></td><td data-label="到边界后的动作">从起点穿回继续（首尾成环）</td><td data-label="识别特点">步数对格子总数取余</td></tr>
            <tr><td data-label="走法"><b>反弹走</b></td><td data-label="到边界后的动作">原路折返，方向取反</td><td data-label="识别特点">类似弹球来回撞墙</td></tr>
            <tr><td data-label="走法"><b>下一列 / 下一行</b></td><td data-label="到边界后的动作">跳到下一行（列）开头继续</td><td data-label="识别特点">逐行/逐列扫描式推进</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="key">口诀：<b>到边了 → 看它是"绕回来、弹回来，还是跳下一行"</b>。题干规律在首尾断开时，优先验这三种走法。</Callout>
        <figure className="fig">
          <svg viewBox="0 0 464.5 188.7" role="img" aria-label="循环走反弹走下一列三种走法示意">
      <g transform="translate(0,7.7)">
            <g fill="#fff" stroke="#6b7280" strokeWidth={1.2}>
              <circle cx={60} cy={45} r={7} /><circle cx={94} cy={45} r={7} /><circle cx={128} cy={45} r={7} /><circle cx={162} cy={45} r={7} /><circle cx={196} cy={45} r={7} /><circle cx={230} cy={45} r={7} /><circle cx={264} cy={45} r={7} /><circle cx={298} cy={45} r={7} />
              <circle cx={60} cy={98} r={7} /><circle cx={94} cy={98} r={7} /><circle cx={128} cy={98} r={7} /><circle cx={162} cy={98} r={7} /><circle cx={196} cy={98} r={7} /><circle cx={230} cy={98} r={7} /><circle cx={264} cy={98} r={7} /><circle cx={298} cy={98} r={7} />
              <circle cx={60} cy={151} r={7} /><circle cx={94} cy={151} r={7} /><circle cx={128} cy={151} r={7} /><circle cx={162} cy={151} r={7} /><circle cx={196} cy={151} r={7} /><circle cx={230} cy={151} r={7} /><circle cx={264} cy={151} r={7} /><circle cx={298} cy={151} r={7} />
            </g>
            <circle cx={128} cy={45} r={7} fill="#2563eb" stroke="#2563eb" />
            <circle cx={264} cy={98} r={7} fill="#f59e0b" stroke="#f59e0b" />
            <circle cx={264} cy={151} r={7} fill="#10b981" stroke="#10b981" />
            <circle cx={60} cy={151} r={7} fill="#10b981" stroke="#10b981" />
            <path d="M60 26 L298 26" stroke="#2563eb" strokeWidth={1.4} fill="none" />
            <polygon points="298,26 290,22 290,30" fill="#2563eb" />
            <path d="M298 15 C 320 10 320 34 298 30" stroke="#2563eb" strokeWidth={1.4} fill="none" />
            <path d="M60 80 L298 80" stroke="#f59e0b" strokeWidth={1.4} fill="none" />
            <polygon points="298,80 290,76 290,84" fill="#f59e0b" />
            <polygon points="60,80 68,76 68,84" fill="#f59e0b" />
            <path d="M60 132 L298 132" stroke="#10b981" strokeWidth={1.4} fill="none" />
            <polygon points="298,132 290,128 290,136" fill="#10b981" />
            <path d="M298 132 C 320 134 320 148 300 150" stroke="#10b981" strokeWidth={1.4} fill="none" />
            <g fontSize={12.5} fill="#1f2937">
              <text x={330} y={50} fill="#2563eb">循环走：绕回起点</text>
              <text x={330} y={103} fill="#f59e0b">反弹走：原路折返</text>
              <text x={330} y={156} fill="#10b981">下一列：跳到下一行</text>
            </g>
          </g>
      </svg>
          <figcaption>图：平移三种走法示意（蓝点循环、橙点反弹、绿点跳下一行）</figcaption>
        </figure>
      </Block>
    </>
  )
}
