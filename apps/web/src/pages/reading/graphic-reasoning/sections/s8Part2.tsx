import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 8 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S8Part2(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>3. 第二步：分层数与分层拼——每层个数不一样，数层数性价比最高</BlockTitle>
      <p>当四个选项的<b>块数差不多</b>、但<b>分层明显</b>（比如都能看出上、中、下三层）时，就换成"数每层个数"。'
      把目标图形（正方体 / 长方体 / 题干大图形）按层拆开，逐层做减法，看哪个选项的三层个数刚好补上缺口。</p>
      <PointList>
      <li><b>数每层个数，优先考虑不旋转的情况</b>——先按原方位试，能对上就别转。</li>
      <li><b>每层个数不一样，数层数性价比最高</b>——一眼就能排除几个选项。</li>
      <li><b>每层个数一致的选项，正确可能性更高</b>——如果某个选项的三层个数和缺口完全一致，它多半就是答案。</li>
      <li>层数做完还分不出来，就把选项<b>转换成平面图</b>（每层画成九宫格），逐格比对。</li>
      </PointList>
      <Callout variant="tip"><b>易错点：</b>"层"要按<b>同一个方向</b>数。题干按上→下数，选项也必须上→下数；不要题干从上数、选项从下数，那样层数全是错的。</Callout>
      <Callout variant="tip"><b>同型四连（国考"正视图 + 后视图"类，共 4 道）：</b>讲义 p64-100 连排了四道结构完全相同的题——20 国考（难度 73%）、21 国考（58%）、22 国考（36%）、20 国考（40），题干都是"给出正视图和后视图，问①②③中哪一块能填入问号处"。解法与上面两步完全一致：先数个数、再分层数，都排不掉就找最特殊的那一块优先代入（讲义在这四道题上分别标注答案 <b>B、C、D、D</b>）。它们的关键动作是<b>铅笔涂黑</b>——把代入的那一块涂黑，再看剩下的缺口长什么样。</Callout>
      <Example>
      <ExampleHeader>📝 例题2 · 分层数 + 分层拼（2023 广东，难度 60%）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>下列选项中，能与所给图形组合成立方体的是：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 442.4 200" role="img" aria-label="题干分层平面图">
      <g transform="translate(0,3)">
      <rect x={34} y={46} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={54} y={46} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={74} y={46} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={34} y={66} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={54} y={66} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={74} y={66} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={34} y={86} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={54} y={86} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={74} y={86} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <text x={64} y={32} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">第一层 3 块</text>
      <text x={64} y={126} fontSize={11} fill="#6b7280" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">每层满 9 格</text>
      <rect x={184} y={46} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={204} y={46} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={224} y={46} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={184} y={66} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={204} y={66} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={224} y={66} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={184} y={86} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={204} y={86} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={224} y={86} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <text x={214} y={32} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">第二层 7 块</text>
      <rect x={334} y={46} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={354} y={46} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={374} y={46} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={334} y={66} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={354} y={66} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={374} y={66} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={334} y={86} width={20} height={20} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={354} y={86} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={374} y={86} width={20} height={20} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <text x={364} y={32} fontSize={13} fill="#1f2937" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">第三层 5 块</text>
      <text x={230} y={150} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">题干三层 3 / 7 / 5，共 15 块；目标立方体每层 9 格、三层共 27 格</text>
      <text x={230} y={172} fontSize={13} fill="#10b981" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">要补的三层：9−3 = 6、9−7 = 2、9−5 = 4（共 12 块）</text>
      </g>
      </svg><figcaption>图：把题干按层拆成三张九宫格（上 3 / 中 7 / 下 5）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 491.4 255.8" role="img" aria-label="选项分层平面图">
      <g transform="translate(9.7,20.7)">
      <text x={43.5} y={16} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">A</text>
      <rect x={24} y={26} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={37} y={26} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={50} y={26} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={24} y={39} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={37} y={39} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={50} y={39} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={24} y={52} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={37} y={52} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={50} y={52} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={24} y={75} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={37} y={75} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={50} y={75} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={24} y={88} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={37} y={88} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={50} y={88} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={24} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={37} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={50} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={24} y={124} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={37} y={124} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={50} y={124} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={24} y={137} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={37} y={137} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={50} y={137} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={24} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={37} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={50} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <text x={43.5} y={186} fontSize={13} fill="#6b7280" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 / 2 / 3</text>
      <text x={155.5} y={16} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">B</text>
      <rect x={136} y={26} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={149} y={26} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={162} y={26} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={136} y={39} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={149} y={39} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={162} y={39} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={136} y={52} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={149} y={52} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={162} y={52} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={136} y={75} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={149} y={75} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={162} y={75} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={136} y={88} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={149} y={88} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={162} y={88} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={136} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={149} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={162} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={136} y={124} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={149} y={124} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={162} y={124} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={136} y={137} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={149} y={137} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={162} y={137} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={136} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={149} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={162} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <text x={155.5} y={186} fontSize={13} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">6 / 2 / 4</text>
      <text x={267.5} y={16} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">C</text>
      <rect x={248} y={26} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={261} y={26} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={274} y={26} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={248} y={39} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={261} y={39} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={274} y={39} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={248} y={52} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={261} y={52} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={274} y={52} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={248} y={75} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={261} y={75} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={274} y={75} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={248} y={88} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={261} y={88} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={274} y={88} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={248} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={261} y={101} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={274} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={248} y={124} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={261} y={124} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={274} y={124} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={248} y={137} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={261} y={137} width={13} height={13} fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={274} y={137} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={248} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={261} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={274} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <text x={267.5} y={186} fontSize={13} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">6 / 2 / 4</text>
      <text x={379.5} y={16} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">D</text>
      <rect x={360} y={26} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={373} y={26} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={386} y={26} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={360} y={39} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={373} y={39} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={386} y={39} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={360} y={52} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={373} y={52} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={386} y={52} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={360} y={75} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={373} y={75} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={386} y={75} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={360} y={88} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={373} y={88} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={386} y={88} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={360} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={373} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={386} y={101} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={360} y={124} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={373} y={124} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={386} y={124} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={360} y={137} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={373} y={137} width={13} height={13} fill="#e5e7eb" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={386} y={137} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={360} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={373} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <rect x={386} y={150} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
      <text x={379.5} y={186} fontSize={13} fill="#6b7280" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">5 / 2 / 4</text>
      <text x={236} y={210} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">三层个数：B、C 都是 6 / 2 / 4（正好是缺口），个数一样 → 只能再分层拼对比</text>
      </g>
      </svg><figcaption>图：四个选项也按层拆开（每列自上而下是三层）</figcaption></figure>
      <ExampleAnswer><b>解析：</b>选项分层明显：A 5/2/3、B 6/2/4、C 6/2/4、D 5/2/4，用<b>分层数</b>。目标立方体每层 9 格，题干占 3/7/5，所以缺的三层是 6/2/4（共 12 块）。<b>B、C 的三层个数完全一样</b>，数个数到此为止，再<b>分层拼</b>：把 B 的底层往题干的缺口里放，B 左下角多出来的那一块占位对不上（讲义 p28-29 把它圈出并排除 B），C 逐层吻合。<br /><span className="correct">答案：C</span>　<span className="src">（23 广东 · 讲义 p21-29）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      <Example>
      <ExampleHeader>📝 例题3 · 分层数（2021 浙江，难度 40%）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>下列哪个选项可与①和②组成一个长方体？</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 433.1 237" role="img" aria-label="①②与目标长方体">
      <polygon points="80,106 92,94 116,94 104,106" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="104,106 116,94 116,118 104,130" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={80} y={106} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="104,106 116,94 140,94 128,106" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="128,106 140,94 140,118 128,130" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={104} y={106} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="128,106 140,94 164,94 152,106" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="152,106 164,94 164,118 152,130" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={128} y={106} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="80,82 92,70 116,70 104,82" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="104,82 116,70 116,94 104,106" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={80} y={82} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="104,82 116,70 140,70 128,82" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="128,82 140,70 140,94 128,106" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={104} y={82} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="80,58 92,46 116,46 104,58" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="104,58 116,46 116,70 104,82" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={80} y={58} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="68,118 80,106 104,106 92,118" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="92,118 104,106 104,130 92,142" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={68} y={118} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="116,118 128,106 152,106 140,118" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="140,118 152,106 152,130 140,142" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={116} y={118} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="56,130 68,118 92,118 80,130" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="80,130 92,118 92,142 80,154" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={56} y={130} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="80,130 92,118 116,118 104,130" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="104,130 116,118 116,142 104,154" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={80} y={130} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="104,130 116,118 140,118 128,130" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="128,130 140,118 140,142 128,154" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={104} y={130} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="294,100 306,88 330,88 318,100" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="318,100 330,88 330,112 318,124" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={294} y={100} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="282,112 294,100 318,100 306,112" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="306,112 318,100 318,124 306,136" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={282} y={112} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <polygon points="270,124 282,112 306,112 294,124" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="294,124 306,112 306,136 294,148" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.8} strokeLinejoin="round" />
      <rect x={270} y={124} width={24} height={24} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.8} />
      <text x={110} y={190} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">① 三层 1 / 2 / 8，共 11 块</text>
      <text x={300} y={190} fontSize={13} fill="#2563eb" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">② 3 块</text>
      <text x={230} y={212} fontSize={13} fill="#10b981" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">目标长方体三层各 8 格（共 24 格）→ ③ = 24 − 11 − 3 = 10 块</text>
      </svg><figcaption>图：目标长方体（每层 8 格）与①②两块碎片</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 486 171.2" role="img" aria-label="四个选项">
      <g transform="translate(4,16.3)">
      <rect x={18} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="46.4,45.08 56.24,35.24 75.92,35.24 66.08,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="66.08,45.08 75.92,35.24 75.92,54.92 66.08,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={46.4} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="66.08,45.08 75.92,35.24 95.6,35.24 85.76,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="85.76,45.08 95.6,35.24 95.6,54.92 85.76,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={66.08} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="85.76,45.08 95.6,35.24 115.28,35.24 105.44,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="105.44,45.08 115.28,35.24 115.28,54.92 105.44,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={85.76} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="46.4,25.4 56.24,15.56 75.92,15.56 66.08,25.4" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="66.08,25.4 75.92,15.56 75.92,35.24 66.08,45.08" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={46.4} y={25.4} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="36.56,54.92 46.4,45.08 66.08,45.08 56.24,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="56.24,54.92 66.08,45.08 66.08,64.76 56.24,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={36.56} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="56.24,54.92 66.08,45.08 85.76,45.08 75.92,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="75.92,54.92 85.76,45.08 85.76,64.76 75.92,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={56.24} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="36.56,35.24 46.4,25.4 66.08,25.4 56.24,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="56.24,35.24 66.08,25.4 66.08,45.08 56.24,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={36.56} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="26.72,64.76 36.56,54.92 56.24,54.92 46.4,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="46.4,64.76 56.24,54.92 56.24,74.6 46.4,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={26.72} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="46.4,64.76 56.24,54.92 75.92,54.92 66.08,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="66.08,64.76 75.92,54.92 75.92,74.6 66.08,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={46.4} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="26.72,45.08 36.56,35.24 56.24,35.24 46.4,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="46.4,45.08 56.24,35.24 56.24,54.92 46.4,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={26.72} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={71} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">A</text>
      <text x={71.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">10 块</text>
      <rect x={130} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="168.24,54.92 178.08,45.08 197.76,45.08 187.92,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="187.92,54.92 197.76,45.08 197.76,64.76 187.92,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={168.24} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="187.92,54.92 197.76,45.08 217.44,45.08 207.6,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="207.6,54.92 217.44,45.08 217.44,64.76 207.6,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={187.92} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="168.24,35.24 178.08,25.4 197.76,25.4 187.92,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="187.92,35.24 197.76,25.4 197.76,45.08 187.92,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={168.24} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="187.92,35.24 197.76,25.4 217.44,25.4 207.6,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="207.6,35.24 217.44,25.4 217.44,45.08 207.6,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={187.92} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="168.24,15.56 178.08,5.72 197.76,5.72 187.92,15.56" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="187.92,15.56 197.76,5.72 197.76,25.4 187.92,35.24" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={168.24} y={15.56} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="158.4,64.76 168.24,54.92 187.92,54.92 178.08,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="178.08,64.76 187.92,54.92 187.92,74.6 178.08,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={158.4} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="178.08,64.76 187.92,54.92 207.6,54.92 197.76,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="197.76,64.76 207.6,54.92 207.6,74.6 197.76,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={178.08} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="158.4,45.08 168.24,35.24 187.92,35.24 178.08,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="178.08,45.08 187.92,35.24 187.92,54.92 178.08,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={158.4} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="178.08,45.08 187.92,35.24 207.6,35.24 197.76,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="197.76,45.08 207.6,35.24 207.6,54.92 197.76,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={178.08} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="148.56,74.6 158.4,64.76 178.08,64.76 168.24,74.6" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="168.24,74.6 178.08,64.76 178.08,84.44 168.24,94.28" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={148.56} y={74.6} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="168.24,74.6 178.08,64.76 197.76,64.76 187.92,74.6" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="187.92,74.6 197.76,64.76 197.76,84.44 187.92,94.28" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={168.24} y={74.6} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="148.56,54.92 158.4,45.08 178.08,45.08 168.24,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="168.24,54.92 178.08,45.08 178.08,64.76 168.24,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={148.56} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="168.24,54.92 178.08,45.08 197.76,45.08 187.92,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="187.92,54.92 197.76,45.08 197.76,64.76 187.92,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={168.24} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={183} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">B</text>
      <text x={183.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">13 块</text>
      <rect x={242} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="280.24,45.08 290.08,35.24 309.76,35.24 299.92,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="299.92,45.08 309.76,35.24 309.76,54.92 299.92,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={280.24} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="299.92,45.08 309.76,35.24 329.44,35.24 319.6,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="319.6,45.08 329.44,35.24 329.44,54.92 319.6,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={299.92} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="280.24,25.4 290.08,15.56 309.76,15.56 299.92,25.4" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="299.92,25.4 309.76,15.56 309.76,35.24 299.92,45.08" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={280.24} y={25.4} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="270.4,54.92 280.24,45.08 299.92,45.08 290.08,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="290.08,54.92 299.92,45.08 299.92,64.76 290.08,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={270.4} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="290.08,54.92 299.92,45.08 319.6,45.08 309.76,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="309.76,54.92 319.6,45.08 319.6,64.76 309.76,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={290.08} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="270.4,35.24 280.24,25.4 299.92,25.4 290.08,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="290.08,35.24 299.92,25.4 299.92,45.08 290.08,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={270.4} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="260.56,64.76 270.4,54.92 290.08,54.92 280.24,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="280.24,64.76 290.08,54.92 290.08,74.6 280.24,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={260.56} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="280.24,64.76 290.08,54.92 309.76,54.92 299.92,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="299.92,64.76 309.76,54.92 309.76,74.6 299.92,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={280.24} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={295} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">C</text>
      <text x={295.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">9 块</text>
      <rect x={354} y={6} width={106} height={88} rx={8} fill="#f9fafb" stroke="#9ca3af" strokeWidth={1.4} />
      <polygon points="392.24,45.08 402.08,35.24 421.76,35.24 411.92,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="411.92,45.08 421.76,35.24 421.76,54.92 411.92,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={392.24} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="411.92,45.08 421.76,35.24 441.44,35.24 431.6,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="431.6,45.08 441.44,35.24 441.44,54.92 431.6,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={411.92} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="392.24,25.4 402.08,15.56 421.76,15.56 411.92,25.4" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="411.92,25.4 421.76,15.56 421.76,35.24 411.92,45.08" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={392.24} y={25.4} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="382.4,54.92 392.24,45.08 411.92,45.08 402.08,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="402.08,54.92 411.92,45.08 411.92,64.76 402.08,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={382.4} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="402.08,54.92 411.92,45.08 431.6,45.08 421.76,54.92" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="421.76,54.92 431.6,45.08 431.6,64.76 421.76,74.6" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={402.08} y={54.92} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="382.4,35.24 392.24,25.4 411.92,25.4 402.08,35.24" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="402.08,35.24 411.92,25.4 411.92,45.08 402.08,54.92" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={382.4} y={35.24} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="372.56,64.76 382.4,54.92 402.08,54.92 392.24,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="392.24,64.76 402.08,54.92 402.08,74.6 392.24,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={372.56} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="392.24,64.76 402.08,54.92 421.76,54.92 411.92,64.76" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="411.92,64.76 421.76,54.92 421.76,74.6 411.92,84.44" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={392.24} y={64.76} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="372.56,45.08 382.4,35.24 402.08,35.24 392.24,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="392.24,45.08 402.08,35.24 402.08,54.92 392.24,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={372.56} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <polygon points="392.24,45.08 402.08,35.24 421.76,35.24 411.92,45.08" fill="#eff6ff" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <polygon points="411.92,45.08 421.76,35.24 421.76,54.92 411.92,64.76" fill="#bfdbfe" stroke="#1f2937" strokeWidth={1.7} strokeLinejoin="round" />
      <rect x={392.24} y={45.08} width={19.68} height={19.68} fill="#dbeafe" stroke="#1f2937" strokeWidth={1.7} />
      <text x={407} y={116} fontSize={15} fill="#1f2937" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">D</text>
      <text x={407.0} y={130.8} fontSize={11.5} fill="#ef4444" textAnchor="middle" fontWeight="normal" fontFamily="sans-serif">10 块</text>
      </g>
      </svg><figcaption>四个选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>目标长方体每层 8 格、三层共 24 格。① 的三层是 1/2/8（共 11 块），② 是 3 块，所以 ③ = 24 − 11 − 3 = <b>10 块</b>。选项分层数是 A 7/3、B 8/5、C 1/8、D 7/3，只有 <b>A、D 都是 10 块</b>。两者层数相同，必须<b>分层拼、对比选项找差异</b>：把两层形状分别与缺口对齐，D 的中层放不进去（讲义 p51-55 逐层排除）。<br /><span className="correct">答案：A</span>　<span className="src">（21 浙江 · 讲义 p44-57）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      </Block>
    </>
  )
}
