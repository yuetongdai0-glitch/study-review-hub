import type { ReactElement } from 'react'
import S8BlackC from './s8BlackC'
import S8BlackB from './s8BlackB'
import S8BlackA from './s8BlackA'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 8 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S8Part3(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>4. 第三步：找特殊——题干中越大或越抽象的方块，位置的局限性越大</BlockTitle>
      <p>个数、层数都排不掉选项时，就进入最关键的一步：<b>找特殊</b>。题干里往往有几块碎片（①②），'
      要判断先代入哪一块——判断标准是<b>谁的位置局限性最大</b>。</p>
      <PointList>
      <li><b>①抽象</b>：形状奇怪、凹凸不平的那一块，能放的位置极少，先代它；</li>
      <li><b>①最大</b>：块数最多的那一块，同样位置局限性大，先代它；</li>
      <li>题干里越大或越抽象的方块，位置的局限性越大——先代它，能一次性排掉很多选项。</li>
      <li><b>提示：</b>代入①之后如果发现②不好代，可以<b>先代"选项"</b>（把选项当第三块，反推②的位置）。</li>
      <li>还有一条对称思考：题干给的是<b>几个一样的方块</b>时，优先想<b>对称性</b>（能否切成完全相同的小块）。</li>
      </PointList>
      <figure className="fig"><svg viewBox="0 0 501 148.1" role="img" aria-label="找特殊：优先代入哪一块">
      <g transform="translate(19,12)">
      <rect x={18} y={10} width={66} height={70} rx={6} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.2} />
      <polygon points="63,46 75,34 99,34 87,46" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="87,46 99,34 99,58 87,70" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={63} y={46} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="63,22 75,10 99,10 87,22" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="87,22 99,10 99,34 87,46" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={63} y={22} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="3,58 15,46 39,46 27,58" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="27,58 39,46 39,70 27,82" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={3} y={58} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="27,58 39,46 63,46 51,58" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="51,58 63,46 63,70 51,82" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={27} y={58} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="51,58 63,46 87,46 75,58" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="75,58 87,46 87,70 75,82" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={51} y={58} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <text x={51} y={94} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">①</text>
      <text x={51} y={112} fontSize={12} fill="#ef4444" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">✓ 抽象</text>
      <rect x={90} y={10} width={66} height={70} rx={6} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.2} />
      <polygon points="99,34 111,22 135,22 123,34" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="123,34 135,22 135,46 123,58" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={99} y={34} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="123,34 135,22 159,22 147,34" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="147,34 159,22 159,46 147,58" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={123} y={34} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="87,46 99,34 123,34 111,46" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="111,46 123,34 123,58 111,70" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={87} y={46} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="111,46 123,34 147,34 135,46" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="135,46 147,34 147,58 135,70" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={111} y={46} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <text x={123} y={94} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">②</text>
      <rect x={170} y={10} width={66} height={70} rx={6} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.2} />
      <polygon points="191,46 203,34 227,34 215,46" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="215,46 227,34 227,58 215,70" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={191} y={46} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="215,46 227,34 251,34 239,46" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="239,46 251,34 251,58 239,70" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={215} y={46} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="191,22 203,10 227,10 215,22" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="215,22 227,10 227,34 215,46" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={191} y={22} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="215,22 227,10 251,10 239,22" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="239,22 251,10 251,34 239,46" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={215} y={22} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="155,58 167,46 191,46 179,58" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="179,58 191,46 191,70 179,82" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={155} y={58} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="179,58 191,46 215,46 203,58" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="203,58 215,46 215,70 203,82" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={179} y={58} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="203,58 215,46 239,46 227,58" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="227,58 239,46 239,70 227,82" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={203} y={58} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <text x={203} y={94} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">①</text>
      <text x={203} y={112} fontSize={12} fill="#ef4444" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">✓ 抽象</text>
      <rect x={242} y={10} width={66} height={70} rx={6} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.2} />
      <polygon points="251,40 263,28 287,28 275,40" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="275,40 287,28 287,52 275,64" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={251} y={40} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="275,40 287,28 311,28 299,40" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="299,40 311,28 311,52 299,64" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={275} y={40} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="239,52 251,40 275,40 263,52" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="263,52 275,40 275,64 263,76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={239} y={52} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="263,52 275,40 299,40 287,52" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="287,52 299,40 299,64 287,76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={263} y={52} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="239,28 251,16 275,16 263,28" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="263,28 275,16 275,40 263,52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={239} y={28} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="263,28 275,16 299,16 287,28" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="287,28 299,16 299,40 287,52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={263} y={28} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <text x={275} y={94} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">②</text>
      <rect x={322} y={10} width={66} height={70} rx={6} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.2} />
      <polygon points="319,34 331,22 355,22 343,34" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="343,34 355,22 355,46 343,58" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={319} y={34} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="343,34 355,22 379,22 367,34" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="367,34 379,22 379,46 367,58" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={343} y={34} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="367,34 379,22 403,22 391,34" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="391,34 403,22 403,46 391,58" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={367} y={34} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="307,46 319,34 343,34 331,46" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="331,46 343,34 343,58 331,70" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={307} y={46} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="331,46 343,34 367,34 355,46" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="355,46 367,34 367,58 355,70" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={331} y={46} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="355,46 367,34 391,34 379,46" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="379,46 391,34 391,58 379,70" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={355} y={46} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <text x={355} y={94} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">①</text>
      <text x={355} y={112} fontSize={12} fill="#ef4444" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">✓ 最大</text>
      <rect x={394} y={10} width={66} height={70} rx={6} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.2} />
      <polygon points="397,52 409,40 433,40 421,52" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="421,52 433,40 433,64 421,76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={397} y={52} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="421,52 433,40 457,40 445,52" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="445,52 457,40 457,64 445,76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={421} y={52} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <polygon points="397,28 409,16 433,16 421,28" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <polygon points="421,28 433,16 433,40 421,52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={397} y={28} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.2} />
      <text x={427} y={94} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">②</text>
      </g>
      </svg><figcaption>图：三组"①②优先代入哪个"的对比——① 抽象 / ① 抽象 / ① 最大</figcaption></figure><Example>
      <ExampleHeader>📝 例题4 · 找特殊（2023 贵州事业，难度 73%）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>左图由①②③拼成，选择最合适的图③填入问号处，使之可以拼合成左图的立体图形。</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 410 237" role="img" aria-label="题干与①②">
      <polygon points="66,100 78,88 102,88 90,100" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="90,100 102,88 102,112 90,124" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={66} y={100} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="90,100 102,88 126,88 114,100" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="114,100 126,88 126,112 114,124" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={90} y={100} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="114,100 126,88 150,88 138,100" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="138,100 150,88 150,112 138,124" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={114} y={100} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="66,76 78,64 102,64 90,76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="90,76 102,64 102,88 90,100" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={66} y={76} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="90,76 102,64 126,64 114,76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="114,76 126,64 126,88 114,100" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={90} y={76} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="54,112 66,100 90,100 78,112" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="78,112 90,100 90,124 78,136" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={54} y={112} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="78,112 90,100 114,100 102,112" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="102,112 114,100 114,124 102,136" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={78} y={112} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="102,112 114,100 138,100 126,112" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="126,112 138,100 138,124 126,136" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={102} y={112} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="54,88 66,76 90,76 78,88" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="78,88 90,76 90,100 78,112" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={54} y={88} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="78,88 90,76 114,76 102,88" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="102,88 114,76 114,100 102,112" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={78} y={88} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="102,88 114,76 138,76 126,88" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="126,88 138,76 138,100 126,112" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={102} y={88} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="78,64 90,52 114,52 102,64" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="102,64 114,52 114,76 102,88" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={78} y={64} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="42,124 54,112 78,112 66,124" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="66,124 78,112 78,136 66,148" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={42} y={124} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="66,124 78,112 102,112 90,124" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="90,124 102,112 102,136 90,148" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={66} y={124} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="90,124 102,112 126,112 114,124" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="114,124 126,112 126,136 114,148" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={90} y={124} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="214,110 226,98 250,98 238,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="238,110 250,98 250,122 238,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={214} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="214,86 226,74 250,74 238,86" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="238,86 250,74 250,98 238,110" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={214} y={86} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="202,122 214,110 238,110 226,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="226,122 238,110 238,134 226,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={202} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="226,122 238,110 262,110 250,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="250,122 262,110 262,134 250,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={226} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="250,122 262,110 286,110 274,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="274,122 286,110 286,134 274,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={250} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="328,98 340,86 364,86 352,98" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="352,98 364,86 364,110 352,122" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={328} y={98} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="352,98 364,86 388,86 376,98" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="376,98 388,86 388,110 376,122" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={352} y={98} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="292,110 304,98 328,98 316,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="316,110 328,98 328,122 316,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={292} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="316,110 328,98 352,98 340,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="340,110 352,98 352,122 340,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={316} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="340,110 352,98 376,98 364,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="364,110 376,98 376,122 364,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={340} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <text x={96} y={190} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">题干 15 块</text>
      <text x={244} y={190} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">① 5 块</text>
      <text x={340} y={190} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">② 5 块</text>
      <text x={230} y={212} fontSize={13} fill="#10b981" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">③ = 15 − 5 − 5 = 5 块</text>
      </svg><figcaption>图：题干立体图形与①②两块碎片</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 486 170.9" role="img" aria-label="四个选项">
      <g transform="translate(4,16)">
      <rect x={18} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="46.4,50 56.24,40.16 75.92,40.16 66.08,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="66.08,50 75.92,40.16 75.92,59.84 66.08,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={46.4} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="46.4,30.32 56.24,20.48 75.92,20.48 66.08,30.32" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="66.08,30.32 75.92,20.48 75.92,40.16 66.08,50" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={46.4} y={30.32} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="36.56,59.84 46.4,50 66.08,50 56.24,59.84" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="56.24,59.84 66.08,50 66.08,69.68 56.24,79.52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={36.56} y={59.84} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="56.24,59.84 66.08,50 85.76,50 75.92,59.84" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="75.92,59.84 85.76,50 85.76,69.68 75.92,79.52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={56.24} y={59.84} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="75.92,59.84 85.76,50 105.44,50 95.6,59.84" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="95.6,59.84 105.44,50 105.44,69.68 95.6,79.52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={75.92} y={59.84} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={71} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">A</text>
      <text x={71.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={130} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="173.16,40.16 183,30.32 202.68,30.32 192.84,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="192.84,40.16 202.68,30.32 202.68,50 192.84,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={173.16} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="192.84,40.16 202.68,30.32 222.36,30.32 212.52,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="212.52,40.16 222.36,30.32 222.36,50 212.52,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={192.84} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="143.64,50 153.48,40.16 173.16,40.16 163.32,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="163.32,50 173.16,40.16 173.16,59.84 163.32,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={143.64} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="163.32,50 173.16,40.16 192.84,40.16 183,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="183,50 192.84,40.16 192.84,59.84 183,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={163.32} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="183,50 192.84,40.16 212.52,40.16 202.68,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="202.68,50 212.52,40.16 212.52,59.84 202.68,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={183} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={183} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">B</text>
      <text x={183.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={242} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="260.56,54.92 270.4,45.08 290.08,45.08 280.24,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="280.24,54.92 290.08,45.08 290.08,64.76 280.24,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={260.56} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="280.24,54.92 290.08,45.08 309.76,45.08 299.92,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="299.92,54.92 309.76,45.08 309.76,64.76 299.92,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={280.24} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="299.92,54.92 309.76,45.08 329.44,45.08 319.6,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="319.6,54.92 329.44,45.08 329.44,64.76 319.6,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={299.92} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="260.56,35.24 270.4,25.4 290.08,25.4 280.24,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="280.24,35.24 290.08,25.4 290.08,45.08 280.24,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={260.56} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="299.92,35.24 309.76,25.4 329.44,25.4 319.6,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="319.6,35.24 329.44,25.4 329.44,45.08 319.6,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={299.92} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={295} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">C</text>
      <text x={295.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={354} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="372.56,54.92 382.4,45.08 402.08,45.08 392.24,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="392.24,54.92 402.08,45.08 402.08,64.76 392.24,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={372.56} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="392.24,54.92 402.08,45.08 421.76,45.08 411.92,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="411.92,54.92 421.76,45.08 421.76,64.76 411.92,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={392.24} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="411.92,54.92 421.76,45.08 441.44,45.08 431.6,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="431.6,54.92 441.44,45.08 441.44,64.76 431.6,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={411.92} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="392.24,35.24 402.08,25.4 421.76,25.4 411.92,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="411.92,35.24 421.76,25.4 421.76,45.08 411.92,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={392.24} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={407} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">D</text>
      <text x={407.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">4 块</text>
      </g>
      </svg><figcaption>四个选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>题干 15 块，①②各 5 块，所以 ③ = <b>5 块</b>——先把 D（4 块）排掉。剩下 A、B、C 都是 5 块，而且分层都是 1/4，<b>个数和层数都分不出来</b>，只能<b>找特殊</b>：先代入位置最特殊的那一块（①），（讲义 p60-61 的提示"①②优先代入哪个？铅笔涂黑"），再看②与选项能否严丝合缝补齐，只有 A 的凹凸与缺口吻合。<br /><span className="correct">答案：A</span>　<span className="src">（23 贵州事业 · 讲义 p58-63）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      </Block>
      <Block>
      <BlockTitle>5. 黑块类：接触面 → 找特殊 → 合理分割</BlockTitle>
      <p>题干里出现<b>灰色 / 黑色小方块</b>时，就换成黑块类的思路：<b>依次确定 3 个黑块的位置</b>。</p>
      <Callout variant="key"><b>黑块类答题思路（依次确定 3 个黑块位置）</b>
      <PointList>
      <li><b>方法 1：黑块与白块的接触面总数（猜测）</b>——每个黑块周围贴着几个白块，是这道题的"指纹"；选项里黑块的接触面数<b>小于题干</b>的，一定错。</li>
      <li><b>方法 2：考虑找特殊</b>——黑块本身就是最特殊、最抽象的方块，优先代入。</li>
      <li><b>方法 3：合理分割</b>——看黑块跟几个白块相连是否合理（分割后每块必须连成一体、不能凭空断开）。</li>
      </PointList></Callout>
      <Callout variant="formula"><span className="formula">快速记忆：① 接触面　② 找特殊　③ 合理分</span></Callout>
      <Callout variant="tip"><b>提示：</b>代入①后如果发现②不好代，<b>可以先代"选项"</b>；题干是正、反两面直观图时也一样——先把最特殊的黑块定位，剩下的用分割合理性排错。</Callout>
        <S8BlackA />
        <S8BlackB />
        <S8BlackC />
      </Block>
    </>
  )
}
