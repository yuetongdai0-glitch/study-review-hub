import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion } from '@/components/content'

/**
 * 第 4 节 · 第 2 部分
 *
 * @returns 该分节正文。
 */
export default function S4Part2(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>3. 立体考查平面：“小心思”与考查方向</BlockTitle>
      <p>命题者把<strong>立体图形</strong>（棱锥、棱柱、棱台、正方体）画成“线框图”放进平面图形题里，考的仍然是<strong>平面上的面数、点数</strong>。</p>
      <Callout variant="key">考查方向：<strong>以“面”为主，“点”其次</strong>。立体图形数面时，把<strong>虚线（被遮挡的棱）也当成实线</strong>，每个封闭区域都算一个面。</Callout>
      <Callout variant="tip">记数口诀：<strong>棱柱 = 侧面数 + 2</strong>（n 棱柱：n 个侧面 + 上下 2 个底面）；<strong>棱锥 = 侧面数 + 1</strong>（n 棱锥：n 个侧面 + 1 个底面）；<strong>棱台 = 侧面数 + 2</strong>。</Callout>
      
      <Example>
      <ExampleHeader>📝 例题4 · 立体考查平面（全部·面数量）（2023 上海）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>下列选项中，符合所给图形的变化规律的是：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 444 154" role="img" aria-label="题干四个立体图形及面数">
      <g transform="translate(6,16)">
      <text x={66} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">4</text>
      <text x={166} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">6</text>
      <text x={266} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">8</text>
      <text x={366} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">10</text>
      <rect x={16} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={116} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={216} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={316} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M42 44 L90 44 L66 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={76} y1={62} x2={90} y2={44} stroke="#1f2937" strokeWidth={2} />
      <line x1={76} y1={62} x2={66} y2={96} stroke="#1f2937" strokeWidth={2} />
      <line x1={76} y1={62} x2={42} y2={44} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      
      <rect x={140} y={52} width={46} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M140 52 L158 38 L204 38 L186 52" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={204} y1={38} x2={204} y2={82} stroke="#1f2937" strokeWidth={2} />
      <line x1={186} y1={52} x2={186} y2={96} stroke="#1f2937" strokeWidth={2} />
      <line x1={186} y1={96} x2={204} y2={82} stroke="#1f2937" strokeWidth={2} />
      
      <path d="M240 72 L266 46 L292 72 L266 98 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={266} y1={46} x2={266} y2={98} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={240} y1={72} x2={292} y2={72} stroke="#1f2937" strokeWidth={1.5} />
      
      <text x={366} y={82} textAnchor="middle" fontSize={34} fill="#1f2937">?</text>
      </g>
      </svg><figcaption>图：题干图形（三棱锥4面、正方体6面、八面体8面、?）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 444 165.6" role="img" aria-label="四个选项及面数">
      <g transform="translate(6,16)">
      <text x={66} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">7</text>
      <text x={166} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">8</text>
      <text x={266} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">10 ✓</text>
      <text x={366} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">太多</text>
      <rect x={16} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={116} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={216} y={26} width={100} height={90} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={316} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M40 64 L62 52 L84 64 L76 94 L48 94 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M50 56 L72 44 L94 56 L86 86 L58 86 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={40} y1={64} x2={50} y2={56} stroke="#1f2937" strokeWidth={2} />
      <line x1={62} y1={52} x2={72} y2={44} stroke="#1f2937" strokeWidth={2} />
      <line x1={84} y1={64} x2={94} y2={56} stroke="#1f2937" strokeWidth={2} />
      <line x1={76} y1={94} x2={86} y2={86} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={48} y1={94} x2={58} y2={86} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      
      <path d="M140 74 L166 48 L192 74 L166 100 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={166} y1={48} x2={166} y2={100} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={140} y1={74} x2={192} y2={74} stroke="#1f2937" strokeWidth={1.5} />
      
      <path d="M240 74 L266 52 L292 74 L281 92 L251 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M240 74 L266 100 L292 74" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={266} y1={52} x2={251} y2={92} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={266} y1={52} x2={281} y2={92} stroke="#1f2937" strokeWidth={1.2} />
      <line x1={266} y1={100} x2={251} y2={92} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={266} y1={100} x2={281} y2={92} stroke="#1f2937" strokeWidth={1.5} />
      <line x1={266} y1={100} x2={266} y2={74} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      
      <circle cx={366} cy={72} r={28} fill="none" stroke="#1f2937" strokeWidth={2} />
      <ellipse cx={366} cy={72} rx={28} ry={9} fill="none" stroke="#1f2937" strokeWidth={1.2} strokeDasharray="5 4" />
      <ellipse cx={366} cy={72} rx={9} ry={28} fill="none" stroke="#1f2937" strokeWidth={1.2} strokeDasharray="5 4" />
      <text x={66.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={166.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={266.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={366.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>题干全是立体图形，考“平面上的面数”，虚线部分也数面。面数依次 <b>4、6、8、10</b>，等差数列，?= <b>10</b> 面。A 为五棱柱 7 面；B 为八面体 8 面；<b>C 为五棱双锥（上、下各 5 个三角面）共 10 面</b>；D 为球面，面数“太多”且无法确定。<br /><span className="correct">答案：C</span><br /><span className="source">来源：讲义例题3（23上海-74%）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      
      <Example>
      <ExampleHeader>📝 例题5 · 立体考查平面（全部·面数量=6）（2020 四川）</ExampleHeader>
      <ExampleBody>
      <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
      <figure className="fig"><svg viewBox="0 0 444 154" role="img" aria-label="题干五个立体图形均为六面">
      <g transform="translate(6,16)">
      <text x={66} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">6</text>
      <text x={166} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">6</text>
      <text x={266} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">6</text>
      <text x={366} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">6</text>
      <rect x={16} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={116} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={216} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={316} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M46 78 L66 66 L88 78 L80 100 L54 100 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={66} y1={42} x2={46} y2={78} stroke="#1f2937" strokeWidth={2} />
      <line x1={66} y1={42} x2={66} y2={66} stroke="#1f2937" strokeWidth={2} />
      <line x1={66} y1={42} x2={88} y2={78} stroke="#1f2937" strokeWidth={2} />
      <line x1={66} y1={42} x2={80} y2={100} stroke="#1f2937" strokeWidth={2} />
      <line x1={66} y1={42} x2={54} y2={100} stroke="#1f2937" strokeWidth={2} />
      <line x1={52} y1={90} x2={66} y2={88} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={66} y1={88} x2={82} y2={90} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={66} y1={88} x2={66} y2={100} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      
      <path d="M132 56 L176 56 L176 96 L132 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M132 56 L148 44 L192 44 L176 56" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={192} y1={44} x2={192} y2={84} stroke="#1f2937" strokeWidth={2} />
      <line x1={176} y1={96} x2={192} y2={84} stroke="#1f2937" strokeWidth={2} />
      <line x1={132} y1={96} x2={148} y2={84} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={148} y1={44} x2={148} y2={84} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      
      <path d="M240 46 L292 46 L280 96 L252 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={252} y1={96} x2={258} y2={86} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={280} y1={96} x2={274} y2={86} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={258} y1={86} x2={274} y2={86} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      
      <path d="M336 52 L382 52 L382 92 L336 92 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M336 52 L356 40 L402 40 L382 52" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={402} y1={40} x2={402} y2={80} stroke="#1f2937" strokeWidth={2} />
      <line x1={382} y1={92} x2={402} y2={80} stroke="#1f2937" strokeWidth={2} />
      <line x1={336} y1={92} x2={356} y2={80} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={356} y1={40} x2={356} y2={80} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={356} y1={80} x2={402} y2={80} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      </g>
      </svg><figcaption>图：题干图形（每个立体图形都是 6 个面）</figcaption></figure>
      <figure className="fig"><svg viewBox="0 0 444 165.6" role="img" aria-label="四个选项及面数">
      <g transform="translate(6,16)">
      <text x={66} y={18} textAnchor="middle" fontSize={12} fill="#ef4444">6 ✓</text>
      <text x={166} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">5</text>
      <text x={266} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">2</text>
      <text x={366} y={18} textAnchor="middle" fontSize={12} fill="#6b7280">8</text>
      <rect x={16} y={26} width={100} height={90} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <rect x={116} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={216} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      <rect x={316} y={26} width={100} height={90} fill="none" stroke="#6b7280" strokeWidth={1.5} />
      
      <path d="M40 50 L92 50 L80 96 L52 96 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <line x1={52} y1={96} x2={58} y2={86} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={80} y1={96} x2={74} y2={86} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={58} y1={86} x2={74} y2={86} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      
      <path d="M136 92 L172 92 L154 50 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M148 80 L184 80 L166 38 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={136} y1={92} x2={148} y2={80} stroke="#1f2937" strokeWidth={2} />
      <line x1={172} y1={92} x2={184} y2={80} stroke="#1f2937" strokeWidth={2} />
      <line x1={154} y1={50} x2={166} y2={38} stroke="#1f2937" strokeWidth={2} />
      <line x1={154} y1={50} x2={166} y2={38} stroke="#1f2937" strokeWidth={1.5} />
      
      <circle cx={266} cy={72} r={30} fill="none" stroke="#1f2937" strokeWidth={2} />
      <ellipse cx={266} cy={72} rx={30} ry={8} fill="none" stroke="#1f2937" strokeWidth={1.2} strokeDasharray="5 4" />
      
      <path d="M346 56 L368 44 L390 56 L390 84 L368 96 L346 84 Z" fill="none" stroke="#1f2937" strokeWidth={2} />
      <path d="M356 62 L378 50 L400 62 L400 90 L378 102 L356 90 Z" fill="none" stroke="#1f2937" strokeWidth={1.5} />
      <line x1={346} y1={56} x2={356} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={390} y1={56} x2={400} y2={62} stroke="#1f2937" strokeWidth={2} />
      <line x1={368} y1={44} x2={378} y2={50} stroke="#1f2937" strokeWidth={2} />
      <line x1={346} y1={84} x2={356} y2={90} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={390} y1={84} x2={400} y2={90} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={368} y1={96} x2={378} y2={102} stroke="#1f2937" strokeWidth={1.5} strokeDasharray="5 4" />
      <text x={66.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">A</text>
      <text x={166.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">B</text>
      <text x={266.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">C</text>
      <text x={366.0} y={124.6} textAnchor="middle" fontSize={12} fill="#1f2937">D</text>
      </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
      <ExampleAnswer><b>解析：</b>题干五幅立体图形，每一幅都是 <b>6 个面</b>（规律为恒定：面数均为 6）。选项 A 为四棱台，2 个四边形底面 + 4 个梯形侧面 = <b>6 面</b>，符合；B 为三棱柱 5 面；C 为球体，曲面无法构成 6 个平面；D 为六棱柱 8 面。<br /><span className="correct">答案：A</span><br /><span className="source">来源：讲义“立体考查平面”页（2020四川）</span></ExampleAnswer>
      </ExampleBody>
      </Example>
      <Callout variant="tip">同一页还并列了【2021联考·点数量】一题（同为立体图形，考点换成数交点：3、4、5、6 → 7）。<strong>立体图形在数量规律里既可以考面，也可以考点</strong>——数面数不清时，马上换点数。</Callout>
      </Block>
    </>
  )
}
