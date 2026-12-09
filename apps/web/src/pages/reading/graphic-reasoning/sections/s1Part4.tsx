import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 1 节 · 第 4 部分
 *
 * @returns 该分节正文。
 */
export default function S1Part4(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>6. 考点三：相邻比较</BlockTitle>
      
      <p>相邻比较是位置规律里"另一种作图特点"，也是近几年的高频考法。先把两种作图特点摆在一起对比：</p>
      <PointList>
        <li>位置规律（平移、旋转翻转）的作图特点：<b>图案都在动</b>。</li>
        <li><b>相邻比较</b>的作图特点：<b>① 有黑块（图案）不动；② 平移没规律。</b></li>
      </PointList>
      <p>所以，当你发现"图与图长得很像"，可数步数又怎么都对不上时，就该换思路了——<b>比较相邻两幅图，先找出"不动的图案"。</b></p>
      <Callout variant="key"><b>实战思维（完整版）：</b><br />
      平移 → （内部有规律）内外分开看 /（内部无规律）常规平移（上下左右、斜着运动，方向可变）→ 技巧：特殊图案、数个数；<br />
      如果<b>有黑块不动</b>或者<b>平移没规律</b> → 走<b>相邻比较</b>。</Callout>
      <Callout variant="tip"><b>"有图案不动（很像）"最常见的四种：</b><b>黑块</b>-相邻比较、<b>矩形</b>-相邻比较、'
      '<b>小球</b>-相邻比较、<b>线条</b>-相邻比较。<br />
      做题顺序建议：<b>先看不动的</b> → 再看"不动的图案之间的间隔" → 最后看"动的图案往哪走"。<br />
      特别提醒：相邻比较题里"<b>可以没有规律</b>"——只要能把不动的找出来，剩下的部分哪怕看起来"没规律"也不影响做题。</Callout>
      <Callout variant="formula"><span className="formula">相邻比较：先找"不动的" → 再看"动的"（相邻两图对比，而不是从头推）</span></Callout>
      
      <Example>
        <ExampleHeader>📝 例题7 · 相邻比较（黑块 · 有黑块不动 · 2025 国考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 446.3 107" role="img" aria-label="题干图形：蜂窝状排列的方块，黑色方块在变化">
      <g transform="translate(2.6,12)">
      <g transform="translate(19.4286,10)"><g><rect x={13.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={9} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={0} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={45} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} /></g></g>
      <g transform="translate(92.8571,10)"><g><rect x={13.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={9} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={0} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={45} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} /></g></g>
      <g transform="translate(166.286,10)"><g><rect x={13.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={9} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={0} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={45} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} /></g></g>
      <g transform="translate(239.714,10)"><g><rect x={13.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={9} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={0} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={45} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} /></g></g>
      <g transform="translate(313.143,10)"><g><rect x={13.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={9} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={0} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={45} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} /></g></g>
      <text x={413.571} y={43.5} fontSize={30} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 433.2 107" role="img" aria-label="题干图形：蜂窝状排列的方块，黑色方块在变化">
      <g transform="translate(0,12)">
      <g transform="translate(48.8,10)"><g><rect x={13.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={9} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={0} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={45} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} /></g></g>
      <g transform="translate(151.6,10)"><g><rect x={13.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={0} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={9} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={0} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={45} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} /></g></g>
      <g transform="translate(254.4,10)"><g><rect x={13.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={9} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={0} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={45} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} /></g></g>
      <g transform="translate(357.2,10)"><g><rect x={13.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={0} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={9} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={9} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={18} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={18} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={0} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={27} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={45} y={27} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={4.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={36} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={40.5} y={36} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={9} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={18} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={27} y={45} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={36} y={45} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={13.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={22.5} y={54} width={9} height={9} fill="#ffffff" stroke="#1f2937" strokeWidth={0.9} />
      <rect x={31.5} y={54} width={9} height={9} fill="#1f2937" stroke="#1f2937" strokeWidth={0.9} /></g></g>
      </g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>蜂窝状排列的方块阵里，黑块在变化，但去数步数总是对不上，这就是典型的"<b>相邻比较</b>"：① <b>先看不动的</b>——大部分黑块在相邻两幅图里是<b>原地不动</b>的；<br />② 再比较相邻两幅图，会发现每次<b>只有"一排"不一样</b>：把图案拆成横着的几排来看，黑块在<b>一排一排地推进</b>（第 1→2 幅变第 2 排，第 2→3 幅变第 3 排，依次往下）；<br />③ 注意老师强调的点：<b>"只有一排不一样"就够了，不必要求每一排都有规律</b>——相邻比较的题"可以没有规律"。<br />据此推出第 6 幅：在上一幅的基础上<b>再变化一排</b>，对照选项，只有 <b>C</b> 符合。<br /><span className="correct">答案：C</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      </Block>
      <Example>
        <ExampleHeader>📝 例题8 · 相邻比较（矩形 · 有图案不动 · 2025 广东事业单位）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 457.8 108" role="img" aria-label="题干图形：不同高度的竖条">
      <g transform="translate(0,12)">
      <g transform="translate(23.0476,0)"><rect x={0} y={10} width={21.3333} height={64} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={21.3333} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={42.6667} y={52.6667} width={21.3333} height={21.3333} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(110.095,0)"><rect x={0} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={52.6667} x2={21.3333} y2={52.6667} stroke="#1f2937" strokeWidth={2} />
      <rect x={21.3333} y={52.6667} width={21.3333} height={21.3333} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(175.81,0)"><rect x={0} y={52.6667} width={21.3333} height={21.3333} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={21.3333} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={21.3333} y1={52.6667} x2={42.6667} y2={52.6667} stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(241.524,0)"><rect x={0} y={52.6667} width={21.3333} height={21.3333} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={21.3333} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={42.6667} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(328.571,0)"><rect x={0} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={52.6667} x2={21.3333} y2={52.6667} stroke="#1f2937" strokeWidth={2} />
      <rect x={21.3333} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <text x={427.619} y={54} fontSize={30} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 428.4 96.0" role="img" aria-label="题干图形：不同高度的竖条">
      <g transform="translate(53.6,0)"><rect x={0} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={52.6667} x2={21.3333} y2={52.6667} stroke="#1f2937" strokeWidth={2} />
      <rect x={21.3333} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(149.867,0)"><rect x={0} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={52.6667} x2={21.3333} y2={52.6667} stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(224.8,0)"><rect x={0} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={21.3333} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={42.6667} y={52.6667} width={21.3333} height={21.3333} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(342.4,0)"><rect x={0} y={52.6667} width={21.3333} height={21.3333} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={21.3333} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <rect x={42.6667} y={31.3333} width={21.3333} height={42.6667} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>图形由几根竖条拼成，竖条的高低位置在变。按"相邻比较"的顺序走：<br />① <b>先看不动的</b>——比较相邻两幅图，发现有两根竖条（那两根高条）始终没有变；<br />② 再看不动的图案之间的<b>间隔</b>，以及那个动的小方块<b>每次移动的方向</b>；<br />③ 规律很清楚：<b>最左边那个小方块，一格一格地从最左边运动到最右边</b>，走到头之后循环回到最左边。<br />第二组最后停在"方块在中部"，下一幅它应该走到<b>最右端</b>。对照选项，<b>A</b> 正确。<br /><span className="correct">答案：A</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleHeader>📝 例题9 · 相邻比较（小球 · 先看不动的 · 2025 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 456.6 106" role="img" aria-label="题干图形：田字格内分布若干小球">
      <g transform="translate(9.4,12)">
      <g transform="translate(12.5714,10)"><rect x={0} y={0} width={62} height={62} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={31} y1={0} x2={31} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={31} x2={62} y2={31} stroke="#1f2937" strokeWidth={2} />
      <circle cx={8.06} cy={54.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={23.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={54.56} cy={23.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(87.1429,10)"><rect x={0} y={0} width={62} height={62} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={31} y1={0} x2={31} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={31} x2={62} y2={31} stroke="#1f2937" strokeWidth={2} />
      <circle cx={8.06} cy={54.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={23.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(161.714,10)"><rect x={0} y={0} width={62} height={62} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={31} y1={0} x2={31} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={31} x2={62} y2={31} stroke="#1f2937" strokeWidth={2} />
      <circle cx={8.06} cy={54.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={8.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={54.56} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(236.286,10)"><rect x={0} y={0} width={62} height={62} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={31} y1={0} x2={31} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={31} x2={62} y2={31} stroke="#1f2937" strokeWidth={2} />
      <circle cx={8.06} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={8.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={54.56} cy={54.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(310.857,10)"><rect x={0} y={0} width={62} height={62} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={31} y1={0} x2={31} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={31} x2={62} y2={31} stroke="#1f2937" strokeWidth={2} />
      <circle cx={8.06} cy={23.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={8.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={54.56} cy={54.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <text x={416.429} y={45} fontSize={32} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
      </g>
      </svg>
            <figcaption>图：题干图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 439.6 106" role="img" aria-label="题干图形：田字格内分布若干小球">
      <g transform="translate(0,12)">
      <g transform="translate(42.4,10)"><rect x={0} y={0} width={62} height={62} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={31} y1={0} x2={31} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={31} x2={62} y2={31} stroke="#1f2937" strokeWidth={2} />
      <circle cx={8.06} cy={23.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={54.56} cy={54.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(146.8,10)"><rect x={0} y={0} width={62} height={62} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={31} y1={0} x2={31} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={31} x2={62} y2={31} stroke="#1f2937" strokeWidth={2} />
      <circle cx={8.06} cy={8.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={23.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={54.56} cy={54.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(251.2,10)"><rect x={0} y={0} width={62} height={62} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={31} y1={0} x2={31} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={31} x2={62} y2={31} stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={8.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={54.56} cy={54.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      <g transform="translate(355.6,10)"><rect x={0} y={0} width={62} height={62} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <line x1={31} y1={0} x2={31} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={0} y1={31} x2={62} y2={31} stroke="#1f2937" strokeWidth={2} />
      <circle cx={8.06} cy={8.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={23.56} cy={23.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={39.06} cy={39.06} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
      <circle cx={54.56} cy={54.56} r={7.13} fill="#ffffff" stroke="#1f2937" strokeWidth={2} /></g>
      </g>
      </svg>
            <figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>每幅图都是"田字格 + 四个小球"。这题的关键就是老师反复强调的那句——<b>先看不动的</b>：<br />① 相邻两幅图对比，有<b>两颗小球在原位置不动</b>，可以先用它们把图"对齐"；<br />② 再看剩下的小球：它<b>每次沿顺时针方向移动 1 步</b>；<br />③ 用第 5 幅图往后推一步，就能确定问号处四颗小球的位置。<br />对照四个选项，只有 <b>A</b> 符合"两颗不动球位置正确 + 动球顺时针 1 步"。<br /><span className="correct">答案：A</span></ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
