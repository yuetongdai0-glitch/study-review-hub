import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 3 节 · 第 1 部分
 *
 * @returns 该分节正文。
 */
export default function S3Part1(): ReactElement {
  return (
    <>
      <Block>
      <BlockTitle>1. 属性规律怎么考：命题者的"作图特点"决定大方向</BlockTitle>
      <p>图推的题面只有两种：<b>有一样的图案</b>和<b>没有一样的图案</b>。老师给的"3+3"框架把考点一次锁死——</p>
      <Callout variant="key">
      <p><b>刘义恒图推"3+3"框架</b></p>
      <PointList>
      <li><b>有一样的图案（3类）</b>：【1】位置（平移、旋转/翻转 → 相邻比较）；【2】样式（运算：黑白运算、加减同异）；【3】标记。</li>
      <li><b>没有一样的图案（3类）</b>：【1】属性（对称性、曲直性、开闭性）；【2】数量（面、笔画、点、线、角、元素）；【3】图形间位置。</li>
      </PointList>
      </Callout>
      <p><b>命题者作图特点：每幅图图案都不一样</b> → 当题干里每一幅图都换了"花样"，先别急着数，<b>先看属性</b>。</p>
      <Callout variant="tip">
      <b>宏观思维（做题顺序）：</b>
      <PointList>
      <li>① <b>先属性，后数量</b>，且属性规律中的<b>对称性优先级最高</b>；</li>
      <li>② <b>背诵数量规律中图形特征</b>，用它直接定位（例如大量散点→点、封闭区域→面）；</li>
      <li>③ <b>极端情况，优先考虑"图形关系"</b>（图特别简单或特别复杂时）。</li>
      </PointList>
      </Callout>
      <p>属性规律只有三兄弟，各有各的"长相"（看到什么，就往哪儿想）：</p>
      <Callout variant="formula"><span className="formula">对称性 → 图形很"规则""美观"　|　曲直性 → 图形里出现曲线（1/2、2/3）　|　开闭性 → 图形很"生活化"</span></Callout>
      <p>下面依次展开：对称性（基础 → 细化 → 拔高）、曲直性、开闭性，最后是图形间关系。</p>
      </Block>
      <Block>
      <BlockTitle>2. 对称性·基础：先"识别"，再"细化"</BlockTitle>
      <p>看到题干图形很规则、很美观（车辆车标、几何图形），第一反应就是对称性。解题口诀只有一句：</p>
      <Callout variant="formula"><span className="formula">规则、美观 —— 对称性 —— 先识别 —— 后细化</span></Callout>
      <p><b>先识别（区分对称类型）</b>：轴对称 / 中心对称 / 轴对称+中心对称。</p>
      <PointList>
      <li><b>轴对称——"等腰"元素出现</b>（能画出对称轴）：三角形、等腰梯形、心形、笑脸、月亮脸……</li>
      <li><b>中心对称——平行四边形、N、Z、S 变形、相同图形反着放</b>（旋转 180° 与自身重合）。</li>
      <li><b>轴对称 + 中心对称——存在两条相互垂直的对称轴</b>：如圆内十字、圆内斜线交叉、正六边形、长方形（十字对称）。</li>
      </PointList>
      <Callout variant="key">
      <b>破解出题者"小心思"</b>：题干给你一个漂亮的"对称外框"（三角形、六边形）把人骗住，真正的答案要看<b>内部填充</b>的图形——所以判对称，一定要<b>连内部一起看</b>。
      </Callout>
      
      <Example>
        <ExampleHeader>📝 例题1 · 对称性·识别（2024 河北事业单位）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 468 157.2" role="img" aria-label="题干六幅图形，前五幅分别是中心对称、轴对称、轴对称加中心对称、中心对称、轴对称，第六幅为问号">
      <g transform="translate(2,13.1)">
            <text x={52} y={20} fontSize={12} fill="#f59e0b" textAnchor="middle">中心</text>
            <text x={124} y={20} fontSize={12} fill="#f59e0b" textAnchor="middle">轴</text>
            <text x={196} y={20} fontSize={12} fill="#f59e0b" textAnchor="middle">轴+中心</text>
            <text x={268} y={20} fontSize={12} fill="#f59e0b" textAnchor="middle">中心</text>
            <text x={340} y={20} fontSize={12} fill="#f59e0b" textAnchor="middle">轴</text>
            <text x={412} y={20} fontSize={12} fill="#f59e0b" textAnchor="middle">轴+中心</text>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={20} y={28} width={64} height={64} /><rect x={92} y={28} width={64} height={64} />
              <rect x={164} y={28} width={64} height={64} /><rect x={236} y={28} width={64} height={64} />
              <rect x={308} y={28} width={64} height={64} /><rect x={380} y={28} width={64} height={64} />
            </g>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={28} y={42} width={48} height={36} /><path d="M28,42 L76,78" />
              <path d="M124,28 L104,72 L144,72 Z" /><path d="M124,28 L124,72" />
              <path d="M188,28 h16 v14 h14 v16 h-14 v14 h-16 v-14 h-14 v-16 h14 z" />
              <path d="M242,76 L256,36 L312,36 L298,76 Z" />
              <path d="M340,28 L320,72 L360,72 Z" /><path d="M340,28 L340,72" />
              <path d="M412,28 v-8 M404,36 h16 v14 h14 v16 h-14 v14 h-16 v-14 h-14 v-16 h14 z" stroke="none" />
            </g>
      <text x={412} y={72} fontSize={30} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
            <g stroke="#f59e0b" strokeWidth={3.2} opacity="0.8" fill="none">
              <circle cx={52} cy={60} r={9} /><circle cx={52} cy={60} r={3.2} fill="#f59e0b" stroke="none" />
              <path d="M52,28 L52,72" />
              <path d="M44,60 h46 M52,28 v44" />
              <circle cx={268} cy={56} r={9} /><circle cx={268} cy={56} r={3.2} fill="#f59e0b" stroke="none" />
              <path d="M340,28 L340,72" />
            </g>
            <text x={230} y={120} fontSize={12} fill="#6b7280" textAnchor="middle">橙色＝中心对称点／对称轴　　问号处应为"轴＋中心"</text>
          </g>
      </svg><figcaption>图：题干六格（第 6 格为问号处，橙色为所作对称轴）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 406 132" role="img" aria-label="四个选项图形，A为轴对称五边形，B为中心对称梯形，C为不规则四边形，D为正六边形内十字">
      <g transform="translate(0,10)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={72} y={12} width={64} height={64} /><rect x={154} y={12} width={64} height={64} />
              <rect x={236} y={12} width={64} height={64} /><rect x={318} y={12} width={64} height={64} />
            </g>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <path d="M104,22 L128,38 L120,70 L88,70 L80,38 Z" /><path d="M104,22 L104,70" />
              <path d="M180,26 L206,26 L218,68 L168,68 Z" /><path d="M180,26 L218,68" /><path d="M206,26 L168,68" />
              <path d="M246,28 L296,22 L288,66 L250,60 Z" /><path d="M246,28 L288,66" />
              <path d="M350,20 L372,20 L384,44 L372,68 L350,68 L338,44 Z" /><path d="M350,20 L350,68" /><path d="M338,44 L384,44" />
            </g>
            <text x={104} y={94} fontSize={13} fill="#1f2937" textAnchor="middle">A</text>
            <text x={186} y={94} fontSize={13} fill="#1f2937" textAnchor="middle">B</text>
            <text x={268} y={94} fontSize={13} fill="#1f2937" textAnchor="middle">C</text>
            <text x={350} y={94} fontSize={13} fill="#1f2937" textAnchor="middle">D</text>
            <text x={362} y={96} fontSize={17} fill="#10b981" textAnchor="middle">✓</text>
          </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>六幅图依次是"中心对称 → 轴对称 → 轴对称+中心对称"的循环：①长方形加对角线（旋转 180° 重合，仅中心对称）；②等腰三角形（仅轴对称）；③十字形（既有相互垂直的对称轴，两类都是）；④平行四边形（仅中心对称）；⑤等腰三角形（仅轴对称）；⑥应为<b>轴对称+中心对称</b>。四个选项中只有 D（正六边形内套十字）同时具备轴对称和中心对称。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      <Example>
        <ExampleHeader>📝 例题2 · 对称性·分组分类（2024 联考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>把下面的六个图形分为两类，使每一类图形都有各自的共同特征或规律，分类正确的一项是：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 464 327.4" role="img" aria-label="六个图形：三角形内圆环与方块、三星黑点与白色星形、六边形内立体方框、五边形内圆与三个黑块、L形折线多边形、三个三角形组合">
      <g transform="translate(2,8)">
            <defs>
              <pattern id="L3-h2a" width={6} height={6} patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                <line x1={0} y1={0} x2={0} y2={6} stroke="#1f2937" strokeWidth={1.4} />
              </pattern>
            </defs>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={20} y={14} width={130} height={130} /><rect x={165} y={14} width={130} height={130} /><rect x={310} y={14} width={130} height={130} />
              <rect x={20} y={158} width={130} height={130} /><rect x={165} y={158} width={130} height={130} /><rect x={310} y={158} width={130} height={130} />
            </g>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <path d="M85,28 L25,132 L145,132 Z" />
              <path d="M85,28 L85,132 M85,132 L150,124 M150,124 L154,88 M154,88 L85,132" stroke="none" />
            </g>
            <ellipse cx={85} cy={104} rx={30} ry={15} fill="url(#L3-h2a)" stroke="#1f2937" strokeWidth={2} />
            <rect x={73} y={92} width={24} height={24} fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <path d="M85,132 L150,122 L152,86" stroke="#1f2937" />
              <path d="M24,38 L146,30 M85,132 L28,120" stroke="none" />
            </g>
            <g>
              <ellipse cx={205} cy={55} rx={16} ry={10} fill="#1f2937" stroke="#1f2937" strokeWidth={1} />
              <ellipse cx={255} cy={55} rx={16} ry={10} fill="#1f2937" stroke="#1f2937" strokeWidth={1} />
              <ellipse cx={230} cy={118} rx={16} ry={10} fill="#1f2937" stroke="#1f2937" strokeWidth={1} />
              <path d="M230,38 L238,66 L268,66 L244,84 L254,114 L230,96 L206,114 L216,84 L192,66 L222,66 Z" fill="#ffffff" stroke="#1f2937" strokeWidth={2} />
            </g>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <path d="M375,20 L430,50 L430,110 L375,140 L320,110 L320,50 Z" />
              <rect x={349} y={56} width={52} height={52} />
              <path d="M401,56 L418,42 M401,108 L418,96 M349,56 L332,44 M349,108 L332,96" />
              <path d="M375,56 L401,56 M375,108 L401,108 M349,82 L401,82" />
            </g>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <path d="M85,172 L142,216 L120,284 L50,284 L28,216 Z" />
              <circle cx={85} cy={232} r={17} />
            </g>
            <ellipse cx={60} cy={206} rx={17} ry={11} fill="url(#L3-h2a)" stroke="#1f2937" strokeWidth={2} />
            <ellipse cx={115} cy={210} rx={17} ry={11} fill="url(#L3-h2a)" stroke="#1f2937" strokeWidth={2} />
            <ellipse cx={82} cy={266} rx={17} ry={11} fill="url(#L3-h2a)" stroke="#1f2937" strokeWidth={2} />
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <path d="M176,282 L176,246 L206,246 L206,222 L246,222 L246,206 L286,206 L286,258 L266,258 L266,282 Z" />
            </g>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <path d="M375,176 L375,140" stroke="none" />
            </g>
            <path d="M375,174 L405,218 L345,218 Z" fill="url(#L3-h2a)" stroke="#1f2937" strokeWidth={2} />
            <path d="M330,284 L366,222 L402,284 Z" fill="url(#L3-h2a)" stroke="#1f2937" strokeWidth={2} />
            <path d="M420,284 L384,222 L348,284 Z" fill="url(#L3-h2a)" stroke="#1f2937" strokeWidth={2} />
            <g fill="#6b7280" fontSize={13} textAnchor="middle">
              <text x={85} y={163} fill="#6b7280">①</text><text x={230} y={163} fill="#6b7280">②</text><text x={375} y={163} fill="#6b7280">③</text>
              <text x={85.0} y={294.4} fill="#6b7280">④</text><text x={230.0} y={294.4} fill="#6b7280">⑤</text><text x={375.0} y={294.4} fill="#6b7280">⑥</text>
            </g>
          </g>
      </svg><figcaption>图：题干六个图形</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 327.0 128" role="img" aria-label="选项分组文字">
      <g transform="translate(0,13)">
            <text x={230} y={24} fontSize={15} fill="#1f2937" textAnchor="middle">A．①④⑥，②③⑤</text>
            <text x={230} y={46} fontSize={15} fill="#1f2937" textAnchor="middle">B．①②③，④⑤⑥</text>
            <text x={230} y={68} fontSize={15} fill="#10b981" textAnchor="middle">C．①⑤⑥，②③④　✓</text>
            <text x={230} y={90} fontSize={15} fill="#1f2937" textAnchor="middle">D．①③⑤，②④⑥</text>
          </g>
      </svg><figcaption>选项 A / B / C / D（分组分类题选项为文字）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>逐一检验是否<b>轴对称</b>：①内部圆环与方块是斜置的，整体不对称；②三个黑块 + 中间白色星形，有 1 条竖直对称轴；③六边形内的"立体方框"有 1 条水平对称轴；④五边形内圆与三个黑块，有 1 条斜向对称轴；⑤L 形折线多边形，找不到对称轴；⑥三个三角形的位置关系不对称。<br />因此 <b>①⑤⑥ 不对称，②③④ 轴对称</b>。<br /><span className="correct">答案：C</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      </Block>
      <Block>
      <BlockTitle>3. 对称性·细化：一条轴看方向，多条轴看数量，都没答案看"关系"</BlockTitle>
      <p>"识别"出是轴对称以后，出题者还会继续往下考，这就是<b>对称轴的细化考法</b>：</p>
      <PointList>
      <li><b>1 条对称轴 → 优先看对称轴方向</b>（横、竖、斜，以及 45° 的旋转规律）。</li>
      <li><b>多条对称轴 → 优先看对称轴数量</b>（1、2、3、4……递增或递减）。</li>
      <li><b>方向和数量都没答案 → 看对称轴与原图形①线②面③点的关系</b>（轴是否与某条线重合、是否平分某个面、是否经过某个点）。</li>
      </PointList>
      <Callout variant="key">
      <b>多个规则图形要"拆分"看：</b>
      <PointList>
      <li><b>2~3 个规则图形"挨着"</b> → 考虑拆分，看<b>对称轴之间的位置关系</b>：平行、垂直、相交；</li>
      <li><b>2 个规则图形"内、外"</b> → 考虑拆分，看内外两层分别是什么属性（识别），甚至做运算。</li>
      </PointList>
      </Callout>
      <Callout variant="formula"><span className="formula">规则、美观 —— 对称性 —— 先识别 —— 后细化 —— 1条轴看方向｜多条轴看数量｜都没答案看与原图形（线/面/点）的关系</span></Callout>
      
      <Example>
        <ExampleHeader>📝 例题3 · 对称轴方向（2025 浙江）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 502 164.1" role="img" aria-label="题干五幅图形及其对称轴：正方形组依次为反斜对角线、竖直、正斜对角线；圆形组依次为反斜直径、竖直直径，第六幅为问号">
      <g transform="translate(16,0)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={16} y={30} width={66} height={66} /><rect x={90} y={30} width={66} height={66} /><rect x={164} y={30} width={66} height={66} />
              <rect x={250} y={30} width={66} height={66} /><rect x={324} y={30} width={66} height={66} /><rect x={398} y={30} width={66} height={66} />
            </g>
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <path d="M24,38 L74,88" /><path d="M58,88 L74,88 L74,72" />
              <path d="M123,30 L123,96 M90,63 L156,63" />
              <path d="M172,88 L222,38" /><path d="M172,52 L172,68 L188,68" />
              <circle cx={283} cy={63} r={30} /><path d="M283,33 L283,93 M283,63 L259,63" />
              <circle cx={357} cy={63} r={30} /><path d="M357,33 L357,93 M357,63 L336,42 M357,63 L378,42" />
              <text x={431} y={70} fontSize={30} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
            </g>
            <g stroke="#f59e0b" strokeWidth={3.4} opacity="0.75" fill="none">
              <path d="M20,34 L78,92" /><path d="M123,26 L123,100" /><path d="M168,92 L226,34" />
              <path d="M266,46 L300,80" /><path d="M357,26 L357,100" /><path d="M420,42 L442,64" />
            </g>
            <g fill="#6b7280" fontSize={11} textAnchor="middle">
              <text x={49} y={116} fill="#6b7280">反斜 \</text><text x={123} y={116} fill="#6b7280">竖直</text><text x={197} y={116} fill="#6b7280">正斜 /</text>
              <text x={283} y={116} fill="#6b7280">反斜 \</text><text x={357} y={116} fill="#6b7280">竖直</text><text x={6} y={116.0} fill="#10b981" textAnchor="start">正斜 /？</text>
            </g>
            <text x={230} y={140} fontSize={12} fill="#f59e0b" textAnchor="middle">对称轴方向：顺时针 45°（反斜 → 竖直 → 正斜 循环）</text>
          </g>
      </svg><figcaption>图：题干五幅图形（橙色为对称轴）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 406 129" role="img" aria-label="四个选项均为圆内分割图形，A竖直轴、B竖直轴、C水平轴、D正斜轴">
      <g transform="translate(0,10)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={72} y={12} width={66} height={66} /><rect x={154} y={12} width={66} height={66} />
              <rect x={236} y={12} width={66} height={66} /><rect x={318} y={12} width={66} height={66} />
              <circle cx={105} cy={45} r={30} /><path d="M105,15 L105,75 M105,45 L83,66 M105,45 L127,66" />
              <circle cx={187} cy={45} r={30} /><path d="M187,15 L187,75 M187,45 L165,22 M187,45 L209,22" />
              <circle cx={269} cy={45} r={30} /><path d="M239,45 L299,45" />
              <circle cx={351} cy={45} r={30} /><path d="M330,24 L372,66 M351,45 L330,24 M351,45 L372,66" />
              <path d="M330,24 L351,24" />
            </g>
            <g stroke="#f59e0b" strokeWidth={3.4} opacity="0.7" fill="none">
              <path d="M105,15 L105,75" /><path d="M187,15 L187,75" /><path d="M239,45 L299,45" /><path d="M330,24 L372,66" />
            </g>
            <text x={105} y={94} fontSize={13} fill="#1f2937" textAnchor="middle">A</text>
            <text x={187} y={94} fontSize={13} fill="#1f2937" textAnchor="middle">B</text>
            <text x={269} y={94} fontSize={13} fill="#1f2937" textAnchor="middle">C</text>
            <text x={351} y={94} fontSize={13} fill="#1f2937" textAnchor="middle">D</text>
            <text x={351.0} y={70.0} fontSize={15} fill="#10b981" textAnchor="middle">✓</text>
          </g>
      </svg><figcaption>选项 A / B / C / D（橙色为对称轴）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>五幅图都是"1 条对称轴"的图形，方向不好数数量，就<b>看对称轴方向</b>：第 1、2、3 幅（正方形组）依次是"反斜 \ → 竖直 → 正斜 /"，即<b>顺时针旋转 45°</b>；第 4、5 幅（圆形组）重复同一循环："反斜 \ → 竖直"，所以第 6 幅应为<b>正斜 /</b>。选项中 A、B 为竖直轴，C 为水平轴，只有 D 的对称轴是正斜 "/"。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      <Example>
        <ExampleHeader>📝 例题4 · 对称轴数量（2025 江苏）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使图形呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 480 157.4" role="img" aria-label="题干五幅图形对称轴数量依次为六、五、四、三、二，第六幅为问号">
      <g transform="translate(6,19.3)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={16} y={30} width={66} height={66} /><rect x={90} y={30} width={66} height={66} /><rect x={164} y={30} width={66} height={66} />
              <rect x={238} y={30} width={66} height={66} /><rect x={312} y={30} width={66} height={66} /><rect x={386} y={30} width={66} height={66} />
              <path d="M49,31 L75,76 L23,76 Z" /><path d="M49,95 L23,50 L75,50 Z" />
              <path d="M123,42 L142,52 L144,74 L129,88 L107,88 L92,74 L94,52 Z" />
              <rect x={173} y={39} width={48} height={48} /><circle cx={197} cy={63} r={24} />
              <circle cx={271} cy={63} r={30} /><path d="M271,33 L297,78 L245,78 Z" />
              <path d="M345,33 L353,55 L375,63 L353,71 L345,93 L337,71 L315,63 L337,55 Z" />
              <text x={419} y={70} fontSize={28} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
            </g>
            <g fill="#f59e0b" fontSize={13} textAnchor="middle">
              <text x={49} y={22} fill="#f59e0b">6</text><text x={123} y={22} fill="#f59e0b">5</text><text x={197} y={22} fill="#f59e0b">4</text>
              <text x={271} y={22} fill="#f59e0b">3</text><text x={345} y={22} fill="#f59e0b">2</text><text x={419} y={22} fill="#f59e0b">1</text>
            </g>
            <text x={49} y={114} fontSize={11} fill="#6b7280" textAnchor="middle">六角星</text>
            <text x={123} y={114} fontSize={11} fill="#6b7280" textAnchor="middle">正五边形</text>
            <text x={197} y={114} fontSize={11} fill="#6b7280" textAnchor="middle">正方形+内切圆</text>
            <text x={271} y={114} fontSize={11} fill="#6b7280" textAnchor="middle">圆+内接三角形</text>
            <text x={345} y={114} fontSize={11} fill="#6b7280" textAnchor="middle">四角星</text>
            <text x={419} y={114} fontSize={11} fill="#10b981" textAnchor="middle">?</text>
            <text x={230} y={14} fontSize={12} fill="#f59e0b" textAnchor="middle">对称轴数量</text>
          </g>
      </svg><figcaption>图：题干五幅图形（上方数字为对称轴数量）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 413.5 139.4" role="img" aria-label="四个选项：两个交叉线段、圆加水平弦、矩形内蝴蝶结、三叶片，对称轴数量分别为二、一、二、三">
      <g transform="translate(0,10)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={72} y={12} width={66} height={66} /><rect x={154} y={12} width={66} height={66} />
              <rect x={236} y={12} width={66} height={66} /><rect x={318} y={12} width={66} height={66} />
              <path d="M80,20 L130,70 M130,20 L80,70 M105,20 L105,70" />
              <circle cx={187} cy={45} r={30} /><path d="M160,58 L214,58" />
              <path d="M244,20 L294,20 L294,70 L244,70 Z" /><path d="M269,45 C255,26 244,30 244,45 C244,60 255,64 269,45 C283,26 294,30 294,45 C294,60 283,64 269,45 Z" />
              <path d="M351,45 C333,22 366,14 369,38 C371,15 403,25 386,45 C404,62 372,74 369,50 C365,74 333,68 351,45 Z" />
            </g>
            <g fill="#f59e0b" fontSize={12} textAnchor="middle">
              <text x={105} y={94} fill="#f59e0b">2</text><text x={187} y={94} fill="#f59e0b">1</text>
              <text x={269} y={94} fill="#f59e0b">2</text><text x={351} y={94} fill="#f59e0b">3</text>
            </g>
            <text x={105.0} y={104.4} fontSize={13} fill="#1f2937" textAnchor="middle">A</text>
            <text x={187.0} y={104.4} fontSize={13} fill="#1f2937" textAnchor="middle">B</text>
            <text x={269.0} y={104.4} fontSize={13} fill="#1f2937" textAnchor="middle">C</text>
            <text x={351.0} y={104.4} fontSize={13} fill="#1f2937" textAnchor="middle">D</text>
            <text x={187.0} y={68.0} fontSize={15} fill="#10b981" textAnchor="middle">✓</text>
          </g>
      </svg><figcaption>选项 A / B / C / D（橙色数字为对称轴数量）</figcaption></figure>
          <ExampleAnswer><b>解析：</b>每幅图都有<b>多条对称轴</b>，方向不易描述，转看<b>对称轴数量</b>：六角星 6 条 → 正五边形 5 条 → 正方形（含内切圆）4 条 → 圆内接三角形 3 条 → 四角星 2 条，依次递减 1。所以问号处应有 <b>1 条</b>对称轴。A（两交叉线段）2 条、C（矩形内蝴蝶结）2 条、D（三叶片）3 条，只有 B（圆 + 一条水平弦）只有 1 条竖直对称轴。<br /><span className="correct">答案：B</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      
      <Example>
        <ExampleHeader>📝 例题5 · 对称轴细化·内外拆分（2023 国考）</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>从所给的四个选项中，选择最合适的一个填入问号处，使之呈现一定的规律性：</ExampleQuestion>
          <figure className="fig"><svg viewBox="0 0 480 148.5" role="img" aria-label="题干五幅图形均由一个轴对称外框和一个内部中心对称小图形组成，第六幅为问号">
      <g transform="translate(6,0)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={16} y={30} width={66} height={66} /><rect x={90} y={30} width={66} height={66} /><rect x={164} y={30} width={66} height={66} />
              <rect x={238} y={30} width={66} height={66} /><rect x={312} y={30} width={66} height={66} /><rect x={386} y={30} width={66} height={66} />
              <path d="M49,38 L73,86 L25,86 Z" /><path d="M42,70 L58,70 L54,82 L38,82 Z" />
              <path d="M123,40 L132,60 L152,60 L136,73 L142,92 L123,80 L104,92 L110,73 L94,60 L114,60 Z" />
              <path d="M123,60 L136,55 L140,66 L127,71 Z" />
              <path d="M176,56 L188,56 L188,72 L232,72 L232,86 L188,86 L188,88 L176,88 L176,72 L196,72 L196,72 Z" stroke="none" />
              <path d="M176,58 L198,58 L198,72 L232,72 M232,72 L232,84 L198,84 L198,70 L176,70 Z" stroke="none" />
              <path d="M186,58 L198,58 L198,72 L232,72 L232,84 L198,84 L198,70 L186,70 Z" />
              <path d="M274,90 A26,26 0 0 1 274,40 L274,90 Z" />
              <circle cx={266} cy={56} r={3} /><circle cx={281} cy={70} r={3} />
              <path d="M262,66 L285,50 M262,76 L285,60" strokeWidth={1.6} />
              <path d="M336,60 C336,44 356,44 356,60 M336,60 L336,86 L356,86 L356,60 M340,72 L352,72 M340,72 L346,78 M340,72 L346,66 M352,72 L346,78 M352,72 L346,66" />
              <text x={419} y={70} fontSize={28} fill="#1f2937" textAnchor="middle" fontWeight="bold">?</text>
            </g>
            <g fill="#2563eb" fontSize={11} textAnchor="middle">
              <text x={49} y={112} fill="#2563eb">外：轴对称</text><text x={123} y={112} fill="#2563eb">外：轴对称</text><text x={197} y={112} fill="#2563eb">外：轴对称</text>
              <text x={271} y={112} fill="#2563eb">外：轴对称</text><text x={345} y={112} fill="#2563eb">外：轴对称</text>
              <text x={49.0} y={124.4} fill="#7c3aed">内：中心对称</text><text x={123.0} y={124.4} fill="#7c3aed">内：中心对称</text><text x={197.0} y={124.4} fill="#7c3aed">内：中心对称</text>
              <text x={271.0} y={124.4} fill="#7c3aed">内：中心对称</text><text x={345.0} y={124.4} fill="#7c3aed">内：中心对称</text>
            </g>
          </g>
      </svg><figcaption>图：题干五幅图形（每幅＝轴对称外框 ＋ 中心对称内芯）</figcaption></figure>
          <figure className="fig"><svg viewBox="0 0 406 132.5" role="img" aria-label="四个选项：双向箭头、半圆内折线、非轴对称扇形加圆、等腰直角三角形内折线">
      <g transform="translate(0,7.5)">
            <g stroke="#1f2937" strokeWidth={2} fill="none">
              <rect x={72} y={16} width={66} height={66} /><rect x={154} y={16} width={66} height={66} />
              <rect x={236} y={16} width={66} height={66} /><rect x={318} y={16} width={66} height={66} />
              <path d="M105,49 L86,34 L86,44 L124,44 L124,34 L105,49 Z M105,49 L124,64 L124,54 L86,54 L86,64 Z" />
              <path d="M187,78 A30,30 0 0 1 187,18 Z" /><path d="M187,78 L157,78 A30,30 0 0 1 187,18" stroke="none" />
              <path d="M157,78 L187,78 M187,78 A30,30 0 0 1 187,18 L157,78" stroke="none" />
              <path d="M157,78 L187,78 A30,30 0 0 0 157,48" stroke="none" />
              <path d="M187,78 L217,78" stroke="none" />
              <path d="M187,78 A30,30 0 0 1 187,18 L187,78 Z" />
              <path d="M175,60 L175,72 L186,66 L192,72 L198,60 L186,66 Z" strokeWidth={1.6} />
              <path d="M269,20 L269,78 L302,78 A33,33 0 0 0 269,20 Z" />
              <circle cx={281} cy={62} r={7} />
              <path d="M351,20 L351,78 M351,20 L384,20 L351,78 Z" />
              <path d="M356,32 L368,32 L364,40 L374,40 L368,48" strokeWidth={1.6} />
            </g>
            <text x={105} y={100} fontSize={13} fill="#1f2937" textAnchor="middle">A</text>
            <text x={187} y={100} fontSize={13} fill="#1f2937" textAnchor="middle">B</text>
            <text x={269} y={100} fontSize={13} fill="#1f2937" textAnchor="middle">C</text>
            <text x={351} y={100} fontSize={13} fill="#1f2937" textAnchor="middle">D</text>
            <text x={351.0} y={80.0} fontSize={15} fill="#10b981" textAnchor="middle">✓</text>
          </g>
      </svg><figcaption>选项 A / B / C / D</figcaption></figure>
          <ExampleAnswer><b>解析：</b>题干每幅图都是<b>一个轴对称外框</b>（等腰三角形、五角星、左箭头、半圆、"浴缸形"）里面套着<b>一个中心对称的小图形</b>（平行四边形、Z 形折线、小箭头、"%"、双向箭头）。<b>外轴对称、内中心对称</b>是本题的规律。<br />A 只有一层双向箭头，没有"内外两层"结构；B 内部是 W 形折线，不是中心对称图形；C 外部"扇形"两条直角边长短不等，整体不是轴对称图形（干扰项）；D 外部为等腰直角三角形（轴对称），内部是与题干同类的中心对称折线。<br /><span className="correct">答案：D</span></ExampleAnswer>
        </ExampleBody>
      </Example>
      </Block>
    </>
  )
}
