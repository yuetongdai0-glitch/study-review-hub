import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 8 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S8Part1(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>1. 立体拼合的思想准备与做题次序</BlockTitle>
      <p>立体拼合是空间题里最"劝退"的一类。刘义恒老师开篇就把它定性为<b>思维题</b>而不是技巧题：考题不会重复，靠背题型没用，靠的是稳定的观察顺序和空间想象力。</p>
      <PointList>
      <li><b>淡化技巧，强化思维。</b>题目不会重复，没听懂先标记、跟着思路走；空间思维完全可以后天培养。</li>
      <li><b>猜测也要有技巧</b>，但在考场上<b>放弃要更果断</b>——立体拼合性价比低，能数出来就选，数不出来就蒙一个走人。</li>
      <li><b>调整心态：</b>知识点本身就是难点，不焦虑不浮躁，静下心、平常心。</li>
      <li><b>集中注意力：</b>一起做题，不单独做题；课下再复盘、做笔记。</li>
      </PointList>
      <Callout variant="key"><b>做题次序（第一步：看选项，选方法）</b>
      <PointList>
      <li>1. 选项<b>个数有差别</b> → 优先考虑<b>数个数</b>；</li>
      <li>2. 选项<b>分层明显</b>或<b>每层个数不一样</b> → 优先考虑<b>分层拼 / 分层数</b>；</li>
      <li>3. 考虑<b>找特殊</b>，即找题干中<b>最大或抽象</b>的方块，优先代入。</li>
      </PointList></Callout>
      <Callout variant="formula"><span className="formula">速记口诀：① 个数　② 层数　③ 特殊</span></Callout>
      <Callout variant="tip"><b>易错点：</b>这三步是"看选项选方法"，不是三件事都做一遍。选项个数明显不同就只数个数；个数一样才去看分层形状。顺序反了，时间就耗光了。</Callout>
      </Block>
      <Block>
      <BlockTitle>2. 第一步：数个数——选项个数有差别，优先考虑数个数</BlockTitle>
      <p>只要四个选项的<b>块数不一样</b>，本题多半就是一道"加法题"：题干大图形的总块数 = 已给出的几块之和 + 所求的一块。这时<b>不用看形状</b>，数一遍就能定答案。</p>
      <Callout variant="key"><b>什么时候需要数？</b>
      <PointList>
      <li><b>打算猜，可以数</b>——快速算术，能秒杀就秒杀；</li>
      <li><b>打算做，先不数</b>——如果准备认真拼形状，先别急着数，免得被数字带偏；</li>
      <li><b>选项 3 个一致，尽量不数</b>——四个选项里三个块数相同，说明考点不在个数上。</li>
      </PointList></Callout>
      <figure className="fig"><svg viewBox="0 0 470 359" role="img" aria-label="两组选项对比图">
      <g transform="translate(8,16)">
      <rect x={14} y={6} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="23,59 35,47 59,47 47,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="47,59 59,47 59,71 47,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={23} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="47,59 59,47 83,47 71,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="71,59 83,47 83,71 71,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={47} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="71,59 83,47 107,47 95,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="95,59 107,47 107,71 95,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={71} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="23,35 35,23 59,23 47,35" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="47,35 59,23 59,47 47,59" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={23} y={35} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="47,35 59,23 83,23 71,35" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="71,35 83,23 83,47 71,59" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={47} y={35} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={65} y={122} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">A</text>
      <text x={65} y={138} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">3 块</text>
      <rect x={122} y={6} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="149,41 161,29 185,29 173,41" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="173,41 185,29 185,53 173,65" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={149} y={41} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="173,41 185,29 209,29 197,41" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="197,41 209,29 209,53 197,65" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={173} y={41} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="137,53 149,41 173,41 161,53" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="161,53 173,41 173,65 161,77" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={137} y={53} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="161,53 173,41 197,41 185,53" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="185,53 197,41 197,65 185,77" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={161} y={53} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={173} y={122} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">B</text>
      <text x={173} y={138} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">4 块</text>
      <rect x={230} y={6} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="251,59 263,47 287,47 275,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="275,59 287,47 287,71 275,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={251} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="275,59 287,47 311,47 299,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="299,59 311,47 311,71 299,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={275} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="251,35 263,23 287,23 275,35" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="275,35 287,23 287,47 275,59" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={251} y={35} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={281} y={122} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">C</text>
      <text x={281} y={138} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">3 块</text>
      <rect x={338} y={6} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="401,53 413,41 437,41 425,53" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="425,53 437,41 437,65 425,77" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={401} y={53} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="401,29 413,17 437,17 425,29" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="425,29 437,17 437,41 425,53" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={401} y={29} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="341,65 353,53 377,53 365,65" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="365,65 377,53 377,77 365,89" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={341} y={65} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="365,65 377,53 401,53 389,65" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="389,65 401,53 401,77 389,89" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={365} y={65} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="389,65 401,53 425,53 413,65" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="413,65 425,53 425,77 413,89" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={389} y={65} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={389} y={122} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">D</text>
      <text x={389} y={138} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={14} y={152} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="23,205 35,193 59,193 47,205" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="47,205 59,193 59,217 47,229" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={23} y={205} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="47,205 59,193 83,193 71,205" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="71,205 83,193 83,217 71,229" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={47} y={205} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="71,205 83,193 107,193 95,205" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="95,205 107,193 107,217 95,229" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={71} y={205} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="23,181 35,169 59,169 47,181" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="47,181 59,169 59,193 47,205" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={23} y={181} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="47,181 59,169 83,169 71,181" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="71,181 83,169 83,193 71,205" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={47} y={181} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={65} y={268} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">A</text>
      <text x={65} y={284} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={122} y={152} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="149,187 161,175 185,175 173,187" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="173,187 185,175 185,199 173,211" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={149} y={187} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="173,187 185,175 209,175 197,187" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="197,187 209,175 209,199 197,211" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={173} y={187} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="137,199 149,187 173,187 161,199" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="161,199 173,187 173,211 161,223" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={137} y={199} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="161,199 173,187 197,187 185,199" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="185,199 197,187 197,211 185,223" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={161} y={199} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={173} y={268} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">B</text>
      <text x={173} y={284} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">4 块</text>
      <rect x={230} y={152} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="293,199 305,187 329,187 317,199" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="317,199 329,187 329,211 317,223" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={293} y={199} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="293,175 305,163 329,163 317,175" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="317,175 329,163 329,187 317,199" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={293} y={175} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="233,211 245,199 269,199 257,211" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="257,211 269,199 269,223 257,235" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={233} y={211} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="257,211 269,199 293,199 281,211" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="281,211 293,199 293,223 281,235" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={257} y={211} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="281,211 293,199 317,199 305,211" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="305,211 317,199 317,223 305,235" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={281} y={211} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={281} y={268} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">C</text>
      <text x={281} y={284} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={338} y={152} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="359,199 371,187 395,187 383,199" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="383,199 395,187 395,211 383,223" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={359} y={199} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="359,175 371,163 395,163 383,175" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="383,175 395,163 395,187 383,199" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={359} y={175} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="347,211 359,199 383,199 371,211" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="371,211 383,199 383,223 371,235" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={347} y={211} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="371,211 383,199 407,199 395,211" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="395,211 407,199 407,223 395,235" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={371} y={211} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="395,211 407,199 431,199 419,211" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="419,211 431,199 431,223 419,235" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={395} y={211} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={389} y={268} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">D</text>
      <text x={389} y={284} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <text x={238} y={170} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">第一组：个数有差别 → 打算猜，可以数</text>
      <text x={238} y={318} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">第二组：三个选项都是 5 块 → 个数一致，尽量不数</text>
      </g>
      </svg><figcaption>图：两组选项对比——个数有差别 / 三个一致</figcaption></figure><Example>
      <ExampleHeader>📝 例题1 · 数个数（"立体拼合-常规"五件套）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>左边的立体图形由 22 个小正方体组成，① 5 块、② 6 块、③ 5 块，则 ④ 应为下面哪一个？</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 308 192" role="img" aria-label="题干：22 块立体图形">
      <polygon points="202,122 214,110 238,110 226,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="226,122 238,110 238,134 226,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={202} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="226,122 238,110 262,110 250,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="250,122 262,110 262,134 250,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={226} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="250,122 262,110 286,110 274,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="274,122 286,110 286,134 274,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={250} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="202,98 214,86 238,86 226,98" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="226,98 238,86 238,110 226,122" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={202} y={98} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="226,98 238,86 262,86 250,98" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="250,98 262,86 262,110 250,122" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={226} y={98} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="250,98 262,86 286,86 274,98" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="274,98 286,86 286,110 274,122" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={250} y={98} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="202,74 214,62 238,62 226,74" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="226,74 238,62 238,86 226,98" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={202} y={74} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="226,74 238,62 262,62 250,74" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="250,74 262,62 262,86 250,98" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={226} y={74} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="202,50 214,38 238,38 226,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="226,50 238,38 238,62 226,74" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={202} y={50} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="190,134 202,122 226,122 214,134" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="214,134 226,122 226,146 214,158" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={190} y={134} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="214,134 226,122 250,122 238,134" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="238,134 250,122 250,146 238,158" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={214} y={134} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="238,134 250,122 274,122 262,134" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="262,134 274,122 274,146 262,158" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={238} y={134} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="190,110 202,98 226,98 214,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="214,110 226,98 226,122 214,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={190} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="214,110 226,98 250,98 238,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="238,110 250,98 250,122 238,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={214} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="238,110 250,98 274,98 262,110" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="262,110 274,98 274,122 262,134" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={238} y={110} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="190,86 202,74 226,74 214,86" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="214,86 226,74 226,98 214,110" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={190} y={86} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="214,86 226,74 250,74 238,86" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="238,86 250,74 250,98 238,110" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={214} y={86} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="190,62 202,50 226,50 214,62" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="214,62 226,50 226,74 214,86" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={190} y={62} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="178,146 190,134 214,134 202,146" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="202,146 214,134 214,158 202,170" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={178} y={146} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="202,146 214,134 238,134 226,146" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="226,146 238,134 238,158 226,170" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={202} y={146} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="226,146 238,134 262,134 250,146" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="250,146 262,134 262,158 250,170" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={226} y={146} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="178,122 190,110 214,110 202,122" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="202,122 214,110 214,134 202,146" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={178} y={122} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      </svg><figcaption>图：题干大立体图形（阶梯状，共 22 块）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 470 174.8" role="img" aria-label="四块碎片">
      <g transform="translate(8,16)">
      <rect x={14} y={6} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="23,59 35,47 59,47 47,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="47,59 59,47 59,71 47,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={23} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="47,59 59,47 83,47 71,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="71,59 83,47 83,71 71,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={47} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="71,59 83,47 107,47 95,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="95,59 107,47 107,71 95,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={71} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="23,35 35,23 59,23 47,35" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="47,35 59,23 59,47 47,59" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={23} y={35} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="47,35 59,23 83,23 71,35" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="71,35 83,23 83,47 71,59" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={47} y={35} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={65} y={122} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">①</text>
      <text x={65.0} y={134.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={122} y={6} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="149,47 161,35 185,35 173,47" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="173,47 185,35 185,59 173,71" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={149} y={47} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="173,47 185,35 209,35 197,47" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="197,47 209,35 209,59 197,71" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={173} y={47} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="137,59 149,47 173,47 161,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="161,59 173,47 173,71 161,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={137} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="161,59 173,47 197,47 185,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="185,59 197,47 197,71 185,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={161} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="137,35 149,23 173,23 161,35" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="161,35 173,23 173,47 161,59" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={137} y={35} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="161,35 173,23 197,23 185,35" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="185,35 197,23 197,47 185,59" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={161} y={35} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={173} y={122} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">②</text>
      <text x={173.0} y={134.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">6 块</text>
      <rect x={230} y={6} width={102} height={94} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="239,59 251,47 275,47 263,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="263,59 275,47 275,71 263,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={239} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="263,59 275,47 299,47 287,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="287,59 299,47 299,71 287,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={263} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="287,59 299,47 323,47 311,59" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="311,59 323,47 323,71 311,83" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={287} y={59} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="263,35 275,23 299,23 287,35" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="287,35 299,23 299,47 287,59" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={263} y={35} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="287,35 299,23 323,23 311,35" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="311,35 323,23 323,47 311,59" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={287} y={35} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={281} y={122} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">③</text>
      <text x={281.0} y={134.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={338} y={6} width={102} height={94} rx={8} fill="#fff7ed" stroke="#f59e0b" strokeWidth={1.6} />
      <text x={389} y={68} fontSize={32} fill="#f59e0b" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">？</text>
      <text x={389} y={122} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">④</text>
      </g>
      </svg><figcaption>图：题干给出的四块碎片（①5、②6、③5、④？）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 486 170.9" role="img" aria-label="四个选项">
      <g transform="translate(4,16)">
      <rect x={18} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="51.32,40.16 61.16,30.32 80.84,30.32 71,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="71,40.16 80.84,30.32 80.84,50 71,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={51.32} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="71,40.16 80.84,30.32 100.52,30.32 90.68,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="90.68,40.16 100.52,30.32 100.52,50 90.68,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={71} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="41.48,50 51.32,40.16 71,40.16 61.16,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="61.16,50 71,40.16 71,59.84 61.16,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={41.48} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="61.16,50 71,40.16 90.68,40.16 80.84,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="80.84,50 90.68,40.16 90.68,59.84 80.84,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={61.16} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={71} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">A</text>
      <text x={71.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">4 块</text>
      <rect x={130} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="148.56,54.92 158.4,45.08 178.08,45.08 168.24,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="168.24,54.92 178.08,45.08 178.08,64.76 168.24,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={148.56} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="168.24,54.92 178.08,45.08 197.76,45.08 187.92,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="187.92,54.92 197.76,45.08 197.76,64.76 187.92,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={168.24} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="187.92,54.92 197.76,45.08 217.44,45.08 207.6,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="207.6,54.92 217.44,45.08 217.44,64.76 207.6,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={187.92} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="148.56,35.24 158.4,25.4 178.08,25.4 168.24,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="168.24,35.24 178.08,25.4 178.08,45.08 168.24,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={148.56} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="168.24,35.24 178.08,25.4 197.76,25.4 187.92,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="187.92,35.24 197.76,25.4 197.76,45.08 187.92,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={168.24} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={183} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">B</text>
      <text x={183.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={242} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="304.84,50 314.68,40.16 334.36,40.16 324.52,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="324.52,50 334.36,40.16 334.36,59.84 324.52,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={304.84} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="304.84,30.32 314.68,20.48 334.36,20.48 324.52,30.32" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="324.52,30.32 334.36,20.48 334.36,40.16 324.52,50" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={304.84} y={30.32} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="255.64,59.84 265.48,50 285.16,50 275.32,59.84" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="275.32,59.84 285.16,50 285.16,69.68 275.32,79.52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={255.64} y={59.84} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="275.32,59.84 285.16,50 304.84,50 295,59.84" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="295,59.84 304.84,50 304.84,69.68 295,79.52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={275.32} y={59.84} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="295,59.84 304.84,50 324.52,50 314.68,59.84" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="314.68,59.84 324.52,50 324.52,69.68 314.68,79.52" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={295} y={59.84} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={295} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">C</text>
      <text x={295.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 块</text>
      <rect x={354} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="377.48,40.16 387.32,30.32 407,30.32 397.16,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="397.16,40.16 407,30.32 407,50 397.16,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={377.48} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="397.16,40.16 407,30.32 426.68,30.32 416.84,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="416.84,40.16 426.68,30.32 426.68,50 416.84,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={397.16} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="416.84,40.16 426.68,30.32 446.36,30.32 436.52,40.16" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="436.52,40.16 446.36,30.32 446.36,50 436.52,59.84" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={416.84} y={40.16} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="367.64,50 377.48,40.16 397.16,40.16 387.32,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="387.32,50 397.16,40.16 397.16,59.84 387.32,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={367.64} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="387.32,50 397.16,40.16 416.84,40.16 407,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="407,50 416.84,40.16 416.84,59.84 407,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={387.32} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="407,50 416.84,40.16 436.52,40.16 426.68,50" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="426.68,50 436.52,40.16 436.52,59.84 426.68,69.68" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={407} y={50} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={407} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">D</text>
      <text x={407.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">6 块</text>
      </g>
      </svg><figcaption>四个选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>先看选项：A 4 块、B 5 块、C 5 块、D 6 块——<b>个数有差别，直接数个数</b>。题干大图形共 22 块，已给出 ①5 + ②6 + ③5 = 16 块，所以 ④ = 22 − 16 = <b>6 块</b>。四个选项中只有 D 是 6 块，不需要再比对形状。<br /><span className="correct">答案：D</span>　<span className="src">（五件套加法题，讲义 p9-11）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      </Block>
    </>
  )
}
