import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 第 5 节 · 第 5 部分
 *
 * @returns 该分节正文。
 */
export default function S5Part5(): ReactElement {
  return (
    <>
            <Block>
        <BlockTitle>补充12. 数量关系的复合新宠 · "元素 + 线"、"元素 + 面"</BlockTitle>
        <p>"元素"单独考已经不算难，难点在于近两年它开始和<b>线、面</b>做复合。老师明确点出难题方向是"<b>相减 → 相加</b>"——以前考"外框边数 − 元素个数"，现在反过来考<b>相加 / 换算</b>。</p>
        <Callout variant="key"><b>元素 + 线 的解题顺序</b><br />① 先数<b>元素个数</b>（有几个小图形）；<br />② 再数<b>外框线条数</b>（或直线数 / 曲线数）；<br />③ 把两者<b>相加或相减</b>，看能否分成两组或形成等差。<br />真题里最常见的是"<b>外框边数 − 元素个数</b>"为定值。</Callout>
        <p>真题锚点：<b>25 山东</b>（元素 + 线）、<b>25 四川</b>（元素 + 线）、<b>24 山东</b>（元素 + 线）、<b>25 山东</b>（元素 + 面）。</p>
        <Example>
          <ExampleHeader>📝 例题8 · 元素 + 线（25 山东，即勘误二涉及的那道题）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 456 142" role="img" aria-label="例题题干六个图形">
              <rect x={25} y={32} width={54} height={54} fill="none" stroke="#1f2937" strokeWidth={1.7} />
              <circle cx={44} cy={52} r={8} fill="none" stroke="#2563eb" strokeWidth={1.5} />
              <circle cx={66} cy={72} r={6} fill="none" stroke="#2563eb" strokeWidth={1.5} />
              <text x={52} y={104} fontSize={12} fill="#6b7280" textAnchor="middle">①</text>
              <polygon points="123,32 142,42 142,76 123,86 104,76 104,42" fill="none" stroke="#1f2937" strokeWidth={1.7} />
              <path d="M114,50 C114,45 107,45 107,50 C107,54 113,57 114,60 C115,57 121,54 121,50 C121,45 114,45 114,50 Z" fill="none" stroke="#2563eb" strokeWidth={1.2} />
              <path d="M130,60 C130,55 123,55 123,60 C123,64 129,67 130,70 C131,67 137,64 137,60 C137,55 130,55 130,60 Z" fill="none" stroke="#2563eb" strokeWidth={1.2} />
              <path d="M116,72 C116,67 109,67 109,72 C109,76 115,79 116,82 C117,79 123,76 123,72 C123,67 116,67 116,72 Z" fill="none" stroke="#2563eb" strokeWidth={1.2} />
              <text x={123} y={104} fontSize={12} fill="#6b7280" textAnchor="middle">②</text>
              <rect x={174} y={32} width={42} height={54} fill="none" stroke="#1f2937" strokeWidth={1.7} />
              <polygon points="184,40 206,40 195,54" fill="none" stroke="#2563eb" strokeWidth={1.5} />
              <polygon points="184,80 206,80 195,66" fill="none" stroke="#2563eb" strokeWidth={1.5} />
              <text x={195} y={104} fontSize={12} fill="#6b7280" textAnchor="middle">③</text>
              <rect x={238} y={32} width={54} height={54} fill="none" stroke="#1f2937" strokeWidth={1.7} />
              <rect x={258} y={52} width={20} height={20} fill="none" stroke="#2563eb" strokeWidth={1.5} />
              <text x={265} y={104} fontSize={12} fill="#6b7280" textAnchor="middle">④</text>
              <polygon points="336,32 357,48 350,86 322,86 315,48" fill="none" stroke="#1f2937" strokeWidth={1.7} />
              <polygon points="330,56 344,56 337,46" fill="none" stroke="#2563eb" strokeWidth={1.4} />
              <polygon points="333,74 347,74 340,64" fill="none" stroke="#2563eb" strokeWidth={1.4} />
              <text x={336} y={104} fontSize={12} fill="#6b7280" textAnchor="middle">⑤</text>
              <rect x={380} y={32} width={54} height={54} fill="none" stroke="#ef4444" strokeWidth={1.7} strokeDasharray="0" />
              <polygon points="392,86 422,86 415,46 399,46" fill="none" stroke="#1f2937" strokeWidth={1.7} />
              <path d="M400,60 a6,6 0 1,0 0,12" fill="none" stroke="#2563eb" strokeWidth={1.4} />
              <path d="M412,60 a6,6 0 1,1 0,12" fill="none" stroke="#2563eb" strokeWidth={1.4} />
              <text x={407} y={104} fontSize={12} fill="#6b7280" textAnchor="middle">⑥</text>
              <text x={230} y={118} fontSize={11} fill="#ef4444" textAnchor="middle">⑥ 的外框按勘误补上（见补充1）</text>
            </svg><figcaption>图：题干六个图形（每个都由"外框 + 内部小元素"组成）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 388 120" role="img" aria-label="例题四个选项">
              <rect x={86} y={22} width={130} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={151} y={44} fontSize={12.5} fill="#1f2937" textAnchor="middle">A.①③⑥，②④⑤</text>
              <rect x={236} y={22} width={130} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={301} y={44} fontSize={12.5} fill="#1f2937" textAnchor="middle">B.①②③，④⑤⑥</text>
              <rect x={86} y={64} width={130} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={151} y={86} fontSize={12.5} fill="#1f2937" textAnchor="middle">C.①②⑤，③④⑥</text>
              <rect x={236} y={64} width={130} height={34} rx={8} fill="none" stroke="#6b7280" strokeWidth={1.3} />
              <text x={301} y={86} fontSize={12.5} fill="#1f2937" textAnchor="middle">D.①④⑥，②③⑤</text>
            </svg><figcaption>选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>每个图形都由"<b>一个外框 + 若干个内部小元素</b>"组成，走"元素 + 线"。<br />① 外框 4 条边、内部 2 个元素 → 4 − 2 = <b>2</b>；<br />③ 外框 4 条边、内部 2 个元素 → 4 − 2 = <b>2</b>；<br />⑥ 外框 4 条边、内部 2 个元素 → 4 − 2 = <b>2</b>；<br />② 外框 6 条边、内部 3 个元素 → 6 − 3 = <b>3</b>；④ 外框 4 条边、内部 1 个元素 → 4 − 1 = <b>3</b>；⑤ 外框 5 条边、内部 2 个元素 → 5 − 2 = <b>3</b>。<br />因此 ①③⑥ 一组（差值 2）、②④⑤ 一组（差值 3）。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
