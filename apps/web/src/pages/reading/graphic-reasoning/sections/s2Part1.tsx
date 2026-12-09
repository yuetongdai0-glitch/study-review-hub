import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 2 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S2Part1(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 样式规律（运算）总览：先判断"有没有一样的图案"</BlockTitle>
        <p>样式规律属于"图形有一样的地方"时优先考虑的规律。它的命题者作图特点非常鲜明：<b>每幅图的图案部分一样</b>——要么线条长得像、位置对应，要么都是一些小黑块重复出现。凡是遇到"几幅图长得像一家人"的题，思路就要立刻切到"样式运算"上来。</p>
        <PointList>
          <li><b>考点①　加减同异</b>：出题者作图以<b>线条居多</b>，图案部分一样且位置对应。</li>
          <li><b>考点②　黑白运算</b>：出题者作图以<b>黑块居多</b>，图形轮廓和分割区域相同，但黑块个数不同。</li>
        </PointList>
        <Callout variant="formula"><span className="formula">加减同异 4 式：①相加　②相减/求异（去掉相同线条）　③求同（保留相同线条）　④求异（相同删除，再重组）</span></Callout>
        <p>把两个图形看成两个"集合"，四则运算就是它们之间的四种关系（下图即讲义板书示意，绿色线条代表"相同线条"）：</p>
        <figure className="fig">
          <svg viewBox="0 0 456 284" role="img" aria-label="加减同异的四种运算法则示意">
      <g transform="translate(4,7)">
            <defs>
              <marker id="L2-b1-ar" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L7,3 L0,6 z" fill="#6b7280" />
              </marker>
            </defs>
            
            <text x={18} y={42} fill="#1f2937" fontSize={15}>①相加</text>
            <g transform="translate(80,15)">
              <rect x={0} y={0} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
              <line x1={22} y1={0} x2={22} y2={44} stroke="#10b981" strokeWidth={2} />
              <line x1={0} y1={22} x2={44} y2={22} stroke="#10b981" strokeWidth={2} />
            </g>
            <text x={132} y={44} fill="#6b7280" fontSize={20}>＋</text>
            <g transform="translate(156,15)">
              <polygon points="22,0 44,22 22,44 0,22" fill="none" stroke="#1f2937" strokeWidth={2} />
              <line x1={22} y1={0} x2={22} y2={44} stroke="#10b981" strokeWidth={2} />
              <line x1={0} y1={22} x2={44} y2={22} stroke="#10b981" strokeWidth={2} />
            </g>
            <text x={210} y={44} fill="#6b7280" fontSize={20}>=</text>
            <g transform="translate(240,15)">
              <rect x={0} y={0} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
              <line x1={22} y1={0} x2={22} y2={44} stroke="#1f2937" strokeWidth={2} />
              <line x1={0} y1={22} x2={44} y2={22} stroke="#1f2937" strokeWidth={2} />
              <polygon points="22,0 44,22 22,44 0,22" fill="none" stroke="#1f2937" strokeWidth={2} />
            </g>
            <text x={300} y={44} fill="#6b7280" fontSize={13}>两图线条全部保留</text>
            
            <text x={18} y={122} fill="#1f2937" fontSize={15}>②求同</text>
            <g transform="translate(80,95)">
              <rect x={0} y={0} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
              <line x1={22} y1={0} x2={22} y2={44} stroke="#10b981" strokeWidth={2} />
              <line x1={0} y1={22} x2={44} y2={22} stroke="#10b981" strokeWidth={2} />
            </g>
            <text x={132} y={124} fill="#6b7280" fontSize={20}>＋</text>
            <g transform="translate(156,95)">
              <polygon points="22,0 44,22 22,44 0,22" fill="none" stroke="#1f2937" strokeWidth={2} />
              <line x1={22} y1={0} x2={22} y2={44} stroke="#10b981" strokeWidth={2} />
              <line x1={0} y1={22} x2={44} y2={22} stroke="#10b981" strokeWidth={2} />
            </g>
            <text x={210} y={124} fill="#6b7280" fontSize={20}>=</text>
            <g transform="translate(240,95)">
              <line x1={22} y1={0} x2={22} y2={44} stroke="#10b981" strokeWidth={2} />
              <line x1={0} y1={22} x2={44} y2={22} stroke="#10b981" strokeWidth={2} />
            </g>
            <text x={300} y={124} fill="#6b7280" fontSize={13}>相同保留（只剩十字）</text>
            
            <text x={18} y={202} fill="#1f2937" fontSize={15}>③求异</text>
            <g transform="translate(80,175)">
              <rect x={0} y={0} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
              <line x1={22} y1={0} x2={22} y2={44} stroke="#10b981" strokeWidth={2} />
              <line x1={0} y1={22} x2={44} y2={22} stroke="#10b981" strokeWidth={2} />
            </g>
            <text x={132} y={204} fill="#6b7280" fontSize={20}>＋</text>
            <g transform="translate(156,175)">
              <polygon points="22,0 44,22 22,44 0,22" fill="none" stroke="#1f2937" strokeWidth={2} />
              <line x1={22} y1={0} x2={22} y2={44} stroke="#10b981" strokeWidth={2} />
              <line x1={0} y1={22} x2={44} y2={22} stroke="#10b981" strokeWidth={2} />
            </g>
            <text x={210} y={204} fill="#6b7280" fontSize={20}>=</text>
            <g transform="translate(240,175)">
              <rect x={0} y={0} width={44} height={44} fill="none" stroke="#1f2937" strokeWidth={2} />
              <polygon points="22,0 44,22 22,44 0,22" fill="none" stroke="#1f2937" strokeWidth={2} />
            </g>
            <text x={300} y={204} fill="#6b7280" fontSize={13}>相同删除、再重组</text>
            <text x={18} y={252} fill="#7c3aed" fontSize={13}>答题思路：确定"加减同异"后，第一步先看图1与图2是否有相同线条。</text>
          </g>
      </svg>
          <figcaption>图：加减同异四种运算示意图</figcaption>
        </figure>
        <Callout variant="key"><b>判定口诀：</b>图案部分一样 + 位置对应 → 想"加减同异"；图案一样、轮廓相同但黑块个数变了 → 想"黑白运算"。</Callout>
      </Block>
      <Block>
        <BlockTitle>2. 加减同异 · 基础：相加 / 求同 / 求异</BlockTitle>
        <p><b>命题者作图特点：</b>图案部分一样（线条居多），且位置对应。</p>
        <PointList>
          <li><b>相加：</b>两图线条全部叠上去（又叫"叠加"）。</li>
          <li><b>相减 / 求异：</b>去掉相同线条，保留不同线条。区别在于<b>"是否重新组合"</b>——求异要把剩下的线条重新拼回一个完整图形。</li>
          <li><b>求同：</b>只保留两幅图相同的线条。</li>
        </PointList>
        <Callout variant="tip"><b>答题思路：</b>优先看"前两幅图 − 相同部分"。<b>求异是高频考点</b>；<b>出题形式：</b>两组图、九宫格；九宫格中若横向走不通，立刻换<b>纵向</b>（去同存异）。</Callout>
        <Callout variant="formula"><span className="formula">求异/相减的"特殊情况"：两图毫无相同线条时，求异的结果＝两图直接叠加。</span></Callout>
      
        <Example>
          <ExampleHeader>📝 例题1 · 加减同异（相加 · 2024 联考-89%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 474 128" role="img" aria-label="题干两组图形">
      <g transform="translate(14,18)">
                <defs>
                  <pattern id="L2-e1-hatch" width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1={0} y1={0} x2={0} y2={6} stroke="#1f2937" strokeWidth={1.6} />
                  </pattern>
                </defs>
                <text x={8} y={16} fill="#6b7280" fontSize={12}>第一组（提示规律）</text>
                
                <g transform="translate(8,28)">
                  <rect x={0} y={0} width={60} height={60} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                  <rect x={4} y={4} width={13} height={52} fill="#9ca3af" stroke="#1f2937" strokeWidth={1.2} />
                  <rect x={17} y={4} width={13} height={52} fill="#ffffff" stroke="#1f2937" strokeWidth={1.2} />
                  <rect x={30} y={4} width={13} height={52} fill="#ffffff" stroke="#1f2937" strokeWidth={1.2} />
                  <rect x={43} y={4} width={13} height={52} fill="#9ca3af" stroke="#1f2937" strokeWidth={1.2} />
                </g>
                
                <g transform="translate(74,28)">
                  <rect x={0} y={0} width={60} height={60} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                  <rect x={4} y={4} width={52} height={13} fill="#9ca3af" stroke="#1f2937" strokeWidth={1.2} />
                  <rect x={4} y={17} width={52} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.2} />
                  <rect x={4} y={30} width={52} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1.2} />
                  <rect x={4} y={43} width={52} height={13} fill="#9ca3af" stroke="#1f2937" strokeWidth={1.2} />
                </g>
                
                <g transform="translate(140,28)">
                  <rect x={0} y={0} width={60} height={60} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                  <rect x={4} y={4} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.2} />
                  <rect x={4} y={4} width={13} height={52} fill="#9ca3af" stroke="#1f2937" strokeWidth={1} />
                  <rect x={43} y={4} width={13} height={52} fill="#9ca3af" stroke="#1f2937" strokeWidth={1} />
                  <rect x={17} y={4} width={26} height={13} fill="#9ca3af" stroke="#1f2937" strokeWidth={1} />
                  <rect x={17} y={43} width={26} height={13} fill="#9ca3af" stroke="#1f2937" strokeWidth={1} />
                  <rect x={17} y={17} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1} />
                  <rect x={30} y={17} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1} />
                  <rect x={17} y={30} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1} />
                  <rect x={30} y={30} width={13} height={13} fill="#ffffff" stroke="#1f2937" strokeWidth={1} />
                </g>
                <text x={246} y={16} fill="#6b7280" fontSize={12}>第二组（求问号）</text>
                
                <g transform="translate(246,28)">
                  <rect x={0} y={0} width={60} height={60} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                  <rect x={0} y={0} width={30} height={60} fill="#9ca3af" stroke="none" />
                  <line x1={30} y1={0} x2={30} y2={60} stroke="#1f2937" strokeWidth={2} />
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
                </g>
                
                <g transform="translate(312,28)">
                  <rect x={0} y={0} width={60} height={60} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="0,0 30,0 0,60" fill="#9ca3af" />
                  <polygon points="30,0 60,0 60,60" fill="#9ca3af" />
                  <line x1={30} y1={0} x2={0} y2={60} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={0} x2={60} y2={60} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={0} x2={30} y2={60} stroke="#1f2937" strokeWidth={2} />
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
                </g>
                <rect x={378} y={28} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
                <text x={398} y={66} fill="#1f2937" fontSize={22}>?</text>
              </g>
      </svg>
              <figcaption>图：题干两组图形</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 427 122" role="img" aria-label="四个选项图形">
      <g transform="translate(0,2)">
                <g transform="translate(60,20)">
                  <rect x={0} y={0} width={60} height={60} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                  <rect x={0} y={0} width={30} height={60} fill="#9ca3af" />
                  <polygon points="30,0 60,0 60,60" fill="#9ca3af" />
                  <line x1={30} y1={0} x2={30} y2={60} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={0} x2={60} y2={60} stroke="#1f2937" strokeWidth={2} />
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(155,20)">
                  <rect x={0} y={0} width={60} height={60} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                  <rect x={0} y={0} width={20} height={60} fill="#9ca3af" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={20} y={0} width={22} height={60} fill="#ffffff" stroke="#1f2937" strokeWidth={1.5} />
                  <rect x={42} y={0} width={18} height={60} fill="#9ca3af" stroke="#1f2937" strokeWidth={1.5} />
                </g>
                <g transform="translate(250,20)">
                  <rect x={0} y={0} width={60} height={60} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="0,0 60,0 60,60" fill="#9ca3af" />
                  <line x1={0} y1={0} x2={60} y2={60} stroke="#1f2937" strokeWidth={2} />
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(345,20)">
                  <polygon points="0,60 18,0 42,0 60,60" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="0,0 18,0 0,60" fill="#9ca3af" />
                  <polygon points="42,0 60,0 60,60" fill="#9ca3af" />
                  <line x1={18} y1={0} x2={0} y2={60} stroke="#1f2937" strokeWidth={2} />
                  <line x1={42} y1={0} x2={60} y2={60} stroke="#1f2937" strokeWidth={2} />
                </g>
                <text x={83} y={95} fill="#1f2937" fontSize={13}>A</text>
                <text x={178} y={95} fill="#1f2937" fontSize={13}>B</text>
                <text x={273} y={95} fill="#1f2937" fontSize={13}>C</text>
                <text x={368} y={95} fill="#1f2937" fontSize={13}>D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>第一组中图1（竖条纹）与图2（横条纹）叠加得到图3（外圈灰、内部田字白格），即<b>相加（叠加）</b>——竖线＋横线拼成网格，灰色区域取并集。<br />第二组：图1是"左半灰＋中竖线"，图2是"顶尖在中、两侧灰三角＋中竖线"，两图叠加后：左半仍为灰（图2那条尖到底边左角的斜线被灰覆盖），右半保留"顶尖→右下角"的斜线，且斜线右上方的三角区域为灰。<span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题2 · 加减同异（求同 · 2025 广东-56%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列选项中最符合所给图形规律的是：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 478 119.1" role="img" aria-label="题干两组图形">
      <g transform="translate(14,19.1)">
                <text x={8} y={14} fill="#6b7280" fontSize={12}>第一组</text>
                
                <g transform="translate(8,22)">
                  <rect x={0} y={0} width={60} height={56} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="6,52 30,52 18,34" fill="#9ca3af" />
                  <polygon points="18,10 52,16 28,52" fill="#1f2937" />
                </g>
                <g transform="translate(76,22)">
                  <rect x={0} y={0} width={60} height={56} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="10,54 34,54 22,36" fill="#9ca3af" />
                  <polygon points="16,8 52,18 30,54" fill="#1f2937" />
                </g>
                <g transform="translate(144,22)">
                  <rect x={0} y={0} width={60} height={56} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="8,56 32,56 20,40" fill="#9ca3af" stroke="#ffffff" strokeWidth={2} />
                  <polygon points="16,10 50,14 28,50" fill="#1f2937" />
                </g>
                <text x={246} y={14} fill="#6b7280" fontSize={12}>第二组</text>
                
                <g transform="translate(246,22)">
                  <rect x={0} y={0} width={60} height={56} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={30} cy={28} r={24} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={6} y1={28} x2={54} y2={28} stroke="#1f2937" strokeWidth={2} />
                  <path d="M18,28 A12,12 0 0 1 42,28" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={30} y2={28} stroke="#1f2937" strokeWidth={2} />
                </g>
                
                <g transform="translate(314,22)">
                  <rect x={0} y={0} width={60} height={56} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <polygon points="30,3 57,28 30,53 3,28" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="30,13 45,28 30,43 15,28" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={3} y1={28} x2={57} y2={28} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={3} x2={30} y2={53} stroke="#1f2937" strokeWidth={2} />
                </g>
                <rect x={382} y={22} width={60} height={56} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                <text x={404} y={58} fill="#1f2937" fontSize={22}>?</text>
              </g>
      </svg>
              <figcaption>图：题干两组图形</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 431 121.4" role="img" aria-label="四个选项图形">
      <g transform="translate(0,2)">
                <g transform="translate(58,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={30} cy={30} r={26} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="30,11 49,30 30,49 11,30" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <path d="M17,30 A13,13 0 0 1 43,30" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={30} y2={56} stroke="#1f2937" strokeWidth={2} />
                  <line x1={4} y1={30} x2={56} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={4} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={56} y2={30} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(155,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={30} cy={30} r={26} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={4} y1={30} x2={56} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={30} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={4} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={56} y2={30} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(252,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <path d="M18,34 A12,12 0 0 1 42,34" fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={6} y1={34} x2={54} y2={34} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={22} x2={30} y2={34} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(349,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <line x1={6} y1={34} x2={54} y2={34} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={18} x2={30} y2={34} stroke="#1f2937" strokeWidth={2} />
                </g>
                <text x={83.0} y={94.4} fill="#1f2937" fontSize={13}>A</text>
                <text x={180.0} y={94.4} fill="#1f2937" fontSize={13}>B</text>
                <text x={277.0} y={94.4} fill="#1f2937" fontSize={13}>C</text>
                <text x={374.0} y={94.4} fill="#1f2937" fontSize={13}>D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>第二组是"<b>求同</b>"。把图1（大圆＋水平直径＋上半小半圆＋上半竖线）与图2（外菱形＋内菱形＋完整的横线与竖线）重合比较，两者都有的线条是：<b>一条横线</b>和<b>竖线在上半部分的那一段</b>（图2里竖线被老师橙色标出的上段）。于是问号处只保留"横线＋上半竖线"，形如"⊥"倒过来。<br /><span className="correct">答案：D</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题3 · 加减同异（横向不行看纵向 · 求异 · 2024 联考-73%）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
            <figure className="fig">
              <svg viewBox="0 0 351 216" role="img" aria-label="三行三列九宫格">
      <g transform="translate(12,12)">
                <defs>
                  <g id="L2-e3-cellframe">
                    <rect x={0} y={0} width={52} height={52} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  </g>
                </defs>
                
                <g transform="translate(10,10)">
                  <use href="#L2-e3-cellframe" />
                  <circle cx={26} cy={26} r={21} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={5} y1={26} x2={47} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={26} y1={5} x2={26} y2={47} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(70,10)">
                  <use href="#L2-e3-cellframe" />
                  <circle cx={26} cy={26} r={21} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={5} y1={26} x2={47} y2={26} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(130,10)">
                  <use href="#L2-e3-cellframe" />
                  <circle cx={26} cy={26} r={21} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={26} y1={5} x2={26} y2={47} stroke="#1f2937" strokeWidth={2} />
                </g>
                
                <g transform="translate(10,70)">
                  <use href="#L2-e3-cellframe" />
                  <line x1={4} y1={26} x2={48} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={26} y1={4} x2={26} y2={48} stroke="#1f2937" strokeWidth={2} />
                  <polygon points="26,18 34,26 26,34 18,26" fill="none" stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(70,70)">
                  <use href="#L2-e3-cellframe" />
                  <line x1={4} y1={26} x2={48} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={26} y1={4} x2={26} y2={48} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={10} x2={40} y2={20} stroke="#1f2937" strokeWidth={2} />
                  <line x1={12} y1={32} x2={22} y2={42} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(130,70)">
                  <use href="#L2-e3-cellframe" />
                  <line x1={4} y1={26} x2={48} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={26} y1={4} x2={26} y2={48} stroke="#1f2937" strokeWidth={2} />
                  <line x1={12} y1={10} x2={22} y2={20} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={32} x2={40} y2={42} stroke="#1f2937" strokeWidth={2} />
                </g>
                
                <g transform="translate(10,130)">
                  <use href="#L2-e3-cellframe" />
                  <circle cx={26} cy={26} r={22} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <polygon points="26,17 35,26 26,35 17,26" fill="none" stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(70,130)">
                  <use href="#L2-e3-cellframe" />
                  <circle cx={26} cy={26} r={22} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={26} y1={4} x2={26} y2={48} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={10} x2={40} y2={20} stroke="#1f2937" strokeWidth={2} />
                  <line x1={12} y1={32} x2={22} y2={42} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(130,130)">
                  <use href="#L2-e3-cellframe" />
                  <text x={20} y={34} fill="#1f2937" fontSize={20}>?</text>
                </g>
                <text x={200} y={80} fill="#7c3aed" fontSize={13}>横向找不出规律 →</text>
                <text x={200} y={100} fill="#7c3aed" fontSize={13}>改看纵向：去同存异</text>
              </g>
      </svg>
              <figcaption>图：题干九宫格</figcaption>
            </figure>
            <figure className="fig">
              <svg viewBox="0 0 431 121.4" role="img" aria-label="四个选项图形">
      <g transform="translate(0,2)">
                <g transform="translate(58,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={30} cy={30} r={26} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={4} y1={30} x2={56} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={14} y1={14} x2={24} y2={24} stroke="#1f2937" strokeWidth={2} />
                  <line x1={36} y1={36} x2={46} y2={46} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(155,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={30} cy={30} r={26} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={4} y1={30} x2={56} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={30} y2={56} stroke="#1f2937" strokeWidth={2} />
                  <line x1={14} y1={14} x2={24} y2={24} stroke="#1f2937" strokeWidth={2} />
                  <line x1={36} y1={36} x2={46} y2={46} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(252,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={30} cy={30} r={26} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={30} y2={56} stroke="#1f2937" strokeWidth={2} />
                  <line x1={14} y1={14} x2={24} y2={24} stroke="#1f2937" strokeWidth={2} />
                  <line x1={36} y1={36} x2={46} y2={46} stroke="#1f2937" strokeWidth={2} />
                </g>
                <g transform="translate(349,20)">
                  <rect x={0} y={0} width={60} height={60} fill="none" stroke="#1f2937" strokeWidth={1.5} />
                  <circle cx={30} cy={30} r={26} fill="none" stroke="#1f2937" strokeWidth={2} />
                  <line x1={4} y1={30} x2={56} y2={30} stroke="#1f2937" strokeWidth={2} />
                  <line x1={30} y1={4} x2={30} y2={56} stroke="#1f2937" strokeWidth={2} />
                  <line x1={24} y1={16} x2={24} y2={26} stroke="#1f2937" strokeWidth={2} />
                  <line x1={36} y1={34} x2={36} y2={44} stroke="#1f2937" strokeWidth={2} />
                </g>
                <text x={83.0} y={94.4} fill="#1f2937" fontSize={13}>A</text>
                <text x={180.0} y={94.4} fill="#1f2937" fontSize={13}>B</text>
                <text x={277.0} y={94.4} fill="#1f2937" fontSize={13}>C</text>
                <text x={374.0} y={94.4} fill="#1f2937" fontSize={13}>D</text>
              </g>
      </svg>
              <figcaption>选项 A / B / C / D</figcaption>
            </figure>
            <ExampleAnswer><b>解析：</b>横向（同一行内图1、图2→图3）逐一尝试都无法成立，说明规律在<b>纵向</b>。纵向做"去同存异"：<br />第一列：圆＋十字 与 正方形＋十字＋小菱形 去同存异 → 正方形＋内切圆＋小菱形，与第三行图1完全吻合，规律验证成立。<br />第二列：圆＋横线 与 正方形＋十字＋两条短斜线 去同存异（共同的横线删掉）→ 正方形＋内切圆＋竖线＋两条短斜线，与第三行图2吻合。<br />第三列：圆＋竖线 与 正方形＋十字＋两条短斜线（左上、右下）去同存异，公共的竖线删掉，剩下<b>正方形＋内切圆＋横线＋左上、右下两条短斜线</b>，对应 A。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      </Block>
    </>
  )
}
