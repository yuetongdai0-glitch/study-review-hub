import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleQuestion, PointList } from '@/components/content'

/**
 * 第 9 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S9Part3(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>6. 平面拼合 · 俄罗斯方块</BlockTitle>
        <p><b>什么是"俄罗斯方块"？</b>不同形状和个数的方块，拼接在一起。考场上分两种出题形式。</p>
        <Callout variant="key">
          <p><b>出题形式一：拼接成选项。</b>解密：① 优先代入大的 ② 贴边拼。考场思路：优先不旋转（简单）。</p>
          <p><b>出题形式二：拼接成"规则图案"（没有提示）。</b>题干一般问"下列选项中最符合所给图形规律的是"。解密：优先考虑"规则图案"。</p>
        </Callout>
        <PointList>
          <li><b>优先代入大的：</b>先把块数最多、最"长"的那一块放进去，剩下的空位形状就唯一了。</li>
          <li><b>贴边拼：</b>小块尽量贴着大块的边、贴着外轮廓拼，不要悬空。</li>
          <li><b>数方块：</b>先数每块和选项的格子数——总数对不上直接排除，这是最快的排除法。</li>
        </PointList>
      
        <Example>
          <ExampleHeader>📝 例题11 · 俄罗斯方块（顺序规律 · 2022 广东）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列选项中最符合所给图形规律的是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 493 137" role="img" aria-label="两组图形，右边一组最后一格为问号">
      <g transform="translate(12,8)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}>
                <rect x={10} y={14} width={73} height={82} /><rect x={83} y={14} width={73} height={82} /><rect x={156} y={14} width={73} height={82} />
                <rect x={240} y={14} width={73} height={82} /><rect x={313} y={14} width={73} height={82} /><rect x={386} y={14} width={73} height={82} />
              </g>
              <g fill="#9ca3af" stroke="#4b5563" strokeWidth={1.4}>
                <rect x={31.5} y={32} width={15} height={15} /><rect x={46.5} y={32} width={15} height={15} />
                <rect x={31.5} y={47} width={15} height={15} /><rect x={46.5} y={47} width={15} height={15} />
                <rect x={31.5} y={62} width={15} height={15} /><rect x={46.5} y={62} width={15} height={15} />
                <rect x={104.5} y={40} width={15} height={15} /><rect x={119.5} y={40} width={15} height={15} />
                <rect x={104.5} y={55} width={15} height={15} />
                <rect x={192.5} y={40} width={15} height={15} />
                <rect x={177.5} y={55} width={15} height={15} /><rect x={192.5} y={55} width={15} height={15} />
                <rect x={235.5} y={25} width={15} height={15} />
                <rect x={235.5} y={40} width={15} height={15} /><rect x={250.5} y={40} width={15} height={15} />
                <rect x={235.5} y={55} width={15} height={15} /><rect x={250.5} y={55} width={15} height={15} /><rect x={265.5} y={55} width={15} height={15} />
                <rect x={235.5} y={70} width={15} height={15} /><rect x={250.5} y={70} width={15} height={15} /><rect x={265.5} y={70} width={15} height={15} /><rect x={280.5} y={70} width={15} height={15} />
                <rect x={338.5} y={32} width={15} height={15} />
                <rect x={323.5} y={47} width={15} height={15} /><rect x={338.5} y={47} width={15} height={15} />
                <rect x={323.5} y={62} width={15} height={15} />
              </g>
              <text x={422} y={66} fill="#1f2937" fontSize={30} textAnchor="middle">?</text>
              <text x={150.0} y={104.9} fill="#6b7280" fontSize={11} textAnchor="middle">①=②+③（6=3+3）</text>
              <text x={340.0} y={104.9} fill="#6b7280" fontSize={11} textAnchor="middle">④=⑤+⑥（10=4+?）</text>
            </g>
      </svg><figcaption>图：题干图形（左一组 3 图，右一组前两图 + 问号）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 469 147" role="img" aria-label="四个选项">
      <g transform="translate(12,8)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}>
                <rect x={10} y={14} width={95} height={82} /><rect x={120} y={14} width={95} height={82} />
                <rect x={230} y={14} width={95} height={82} /><rect x={340} y={14} width={95} height={82} />
              </g>
              <g fill="#9ca3af" stroke="#4b5563" strokeWidth={1.4}>
                <rect x={27.5} y={40} width={15} height={15} /><rect x={42.5} y={40} width={15} height={15} /><rect x={57.5} y={40} width={15} height={15} /><rect x={72.5} y={40} width={15} height={15} />
                <rect x={27.5} y={55} width={15} height={15} /><rect x={57.5} y={55} width={15} height={15} />
                <rect x={160} y={40} width={15} height={15} /><rect x={175} y={40} width={15} height={15} />
                <rect x={145} y={55} width={15} height={15} /><rect x={160} y={55} width={15} height={15} />
                <rect x={270} y={32} width={15} height={15} />
                <rect x={255} y={47} width={15} height={15} /><rect x={270} y={47} width={15} height={15} />
                <rect x={255} y={62} width={15} height={15} /><rect x={270} y={62} width={15} height={15} /><rect x={285} y={62} width={15} height={15} />
                <rect x={372} y={25} width={15} height={15} /><rect x={387} y={25} width={15} height={15} />
                <rect x={387} y={40} width={15} height={15} /><rect x={387} y={55} width={15} height={15} /><rect x={387} y={70} width={15} height={15} />
              </g>
              <text x={56.0} y={104.4} fill="#ef4444" fontSize={13} textAnchor="middle">A</text>
              <text x={166.0} y={104.4} fill="#1f2937" fontSize={13} textAnchor="middle">B</text>
              <text x={276.0} y={104.4} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={376.0} y={104.4} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="48,112 53,117 66,102" fill="none" stroke="#ef4444" strokeWidth={3} />
            </g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>先数方块：<br />
            <b>第一组：</b>图1 是 2×3 的方块（6 格）= 图2（3 格 "L"）+ 图3（3 格 "S"）——<strong>图1 由后两图拼合而成</strong>。<br />
            <b>第二组：</b>图4 是阶梯形，从上到下是 1、2、3、4 格，共 <b>10 格</b>；图5 是 4 格的 "S" 形；所以问号处应该是 <b>6 格</b>。<br />
            四个选项中：B 是 4 格、D 是 5 格、C 是 6 格但形状是"台阶"补不进剩余区域，只有 <b>A</b> 是 6 格（上一行 4 格 + 下面 2 格），正好把图5 填进去后凑成图4 的阶梯形 ⇒ 选 A。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题12 · 俄罗斯方块（拼接成选项 · 2022 江苏）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下边四个图形中，只有一个是由上边的四个图形拼合（只能通过上、下、左、右平移）而成的，请把它找出来。</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 494 131" role="img" aria-label="上边四个方块图形">
      <g transform="translate(12,12)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}>
                <rect x={10} y={10} width={105} height={80} /><rect x={125} y={10} width={105} height={80} />
                <rect x={240} y={10} width={105} height={80} /><rect x={355} y={10} width={105} height={80} />
              </g>
              <g fill="#9ca3af" stroke="#4b5563" strokeWidth={1.4}>
                <rect x={38} y={28} width={15} height={15} /><rect x={53} y={28} width={15} height={15} />
                <rect x={23} y={43} width={15} height={15} /><rect x={38} y={43} width={15} height={15} />
                <rect x={158} y={28} width={15} height={15} /><rect x={173} y={28} width={15} height={15} />
                <rect x={158} y={43} width={15} height={15} /><rect x={173} y={43} width={15} height={15} />
                <rect x={268} y={28} width={15} height={15} />
                <rect x={268} y={43} width={15} height={15} /><rect x={283} y={43} width={15} height={15} /><rect x={298} y={43} width={15} height={15} />
                <rect x={386} y={20} width={15} height={15} /><rect x={401} y={20} width={15} height={15} />
                <rect x={401} y={35} width={15} height={15} /><rect x={401} y={50} width={15} height={15} /><rect x={401} y={65} width={15} height={15} />
              </g>
              <text x={62.0} y={94.9} fill="#6b7280" fontSize={11} textAnchor="middle">① 4 格</text>
              <text x={177.0} y={94.9} fill="#6b7280" fontSize={11} textAnchor="middle">② 4 格</text>
              <text x={292.0} y={94.9} fill="#6b7280" fontSize={11} textAnchor="middle">③ 4 格</text>
              <text x={407.0} y={94.9} fill="#6b7280" fontSize={11} textAnchor="middle">④ 5 格</text>
            </g>
      </svg><figcaption>图：题干四个方块图形（合计 17 格）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 494 139" role="img" aria-label="四个选项">
      <g transform="translate(12,12)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}>
                <rect x={10} y={10} width={105} height={80} /><rect x={125} y={10} width={105} height={80} />
                <rect x={240} y={10} width={105} height={80} /><rect x={355} y={10} width={105} height={80} />
              </g>
              <g fill="#9ca3af" stroke="#4b5563" strokeWidth={1.2}>
                <rect x={24} y={18} width={13} height={13} /><rect x={37} y={18} width={13} height={13} /><rect x={50} y={18} width={13} height={13} /><rect x={63} y={18} width={13} height={13} /><rect x={76} y={18} width={13} height={13} />
                <rect x={24} y={31} width={13} height={13} /><rect x={37} y={31} width={13} height={13} /><rect x={50} y={31} width={13} height={13} /><rect x={63} y={31} width={13} height={13} /><rect x={76} y={31} width={13} height={13} />
                <rect x={24} y={44} width={13} height={13} /><rect x={37} y={44} width={13} height={13} /><rect x={50} y={44} width={13} height={13} /><rect x={63} y={44} width={13} height={13} /><rect x={76} y={44} width={13} height={13} />
                <rect x={24} y={57} width={13} height={13} /><rect x={37} y={57} width={13} height={13} />
                <rect x={150} y={20} width={13} height={13} /><rect x={163} y={20} width={13} height={13} /><rect x={176} y={20} width={13} height={13} /><rect x={189} y={20} width={13} height={13} />
                <rect x={150} y={33} width={13} height={13} /><rect x={163} y={33} width={13} height={13} /><rect x={176} y={33} width={13} height={13} />
                <rect x={150} y={46} width={13} height={13} /><rect x={163} y={46} width={13} height={13} />
                <rect x={150} y={59} width={13} height={13} />
                <rect x={265} y={20} width={13} height={13} /><rect x={278} y={20} width={13} height={13} />
                <rect x={291} y={20} width={13} height={13} /><rect x={265} y={33} width={13} height={13} />
                <rect x={265} y={46} width={13} height={13} /><rect x={278} y={46} width={13} height={13} />
                <rect x={265} y={59} width={13} height={13} />
                <rect x={378} y={24} width={13} height={13} /><rect x={391} y={24} width={13} height={13} /><rect x={404} y={24} width={13} height={13} /><rect x={417} y={24} width={13} height={13} />
                <rect x={378} y={37} width={13} height={13} /><rect x={391} y={37} width={13} height={13} /><rect x={404} y={37} width={13} height={13} />
                <rect x={378} y={50} width={13} height={13} /><rect x={391} y={50} width={13} height={13} />
              </g>
              <text x={56.0} y={94.4} fill="#ef4444" fontSize={13} textAnchor="middle">A</text>
              <text x={176.0} y={94.4} fill="#1f2937" fontSize={13} textAnchor="middle">B</text>
              <text x={286.0} y={94.4} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={406.0} y={94.4} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="48,100 53,105 66,90" fill="none" stroke="#ef4444" strokeWidth={3} />
            </g>
      </svg><figcaption>图：选项 A / B / C / D（示意）</figcaption></figure>
            <ExampleAnswer><b>解析：</b>四块合计 4+4+4+5 = <b>17 个小方块</b>，所以正确选项的格子总数必须是 17 格。<br />
            <b>优先代入大的：</b>先把 ④（5 格的"7"形）放进去贴边，再依次把 ③（L 形）、①（S 形）、②（2×2）贴着它拼，最后正好铺满，不留空格也不越界。<br />
            B、C、D 的格子总数与缺口形状和这四块对不上（要么少格、要么多出无法用四块填补的突出部分）⇒ 选 A。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题13 · 俄罗斯方块（规则图案 · 2022 广东）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列选项中最符合所给图形规律的是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 442 271" role="img" aria-label="三行三列共九个格子，每格一个小方块图形，最后一格为问号">
      <g transform="translate(0,2)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}>
                <rect x={30} y={20} width={130} height={70} /><rect x={160} y={20} width={130} height={70} /><rect x={290} y={20} width={130} height={70} />
                <rect x={30} y={90} width={130} height={70} /><rect x={160} y={90} width={130} height={70} /><rect x={290} y={90} width={130} height={70} />
                <rect x={30} y={160} width={130} height={70} /><rect x={160} y={160} width={130} height={70} /><rect x={290} y={160} width={130} height={70} />
              </g>
              <g fill="#9ca3af" stroke="#4b5563" strokeWidth={1.3}>
                <rect x={50} y={35} width={12} height={12} /><rect x={62} y={35} width={12} height={12} /><rect x={74} y={35} width={12} height={12} /><rect x={86} y={35} width={12} height={12} />
                <rect x={50} y={47} width={12} height={12} /><rect x={50} y={59} width={12} height={12} />
                <rect x={224} y={47} width={12} height={12} />
                <rect x={331} y={47} width={12} height={12} /><rect x={343} y={47} width={12} height={12} /><rect x={355} y={47} width={12} height={12} />
                <rect x={65} y={105} width={12} height={12} /><rect x={77} y={105} width={12} height={12} />
                <rect x={65} y={117} width={12} height={12} /><rect x={65} y={129} width={12} height={12} />
                <rect x={200} y={105} width={12} height={12} /><rect x={212} y={105} width={12} height={12} />
                <rect x={212} y={117} width={12} height={12} /><rect x={212} y={129} width={12} height={12} />
                <rect x={340} y={117} width={12} height={12} /><rect x={352} y={117} width={12} height={12} />
                <rect x={50} y={175} width={12} height={12} /><rect x={62} y={175} width={12} height={12} />
                <rect x={62} y={187} width={12} height={12} /><rect x={62} y={199} width={12} height={12} />
                <rect x={200} y={175} width={12} height={12} /><rect x={212} y={175} width={12} height={12} />
              </g>
              <g fill="#fff" stroke="#4b5563" strokeWidth={1.3}>
                <rect x={200} y={47} width={12} height={12} /><rect x={212} y={47} width={12} height={12} />
                <rect x={340} y={105} width={12} height={12} /><rect x={352} y={105} width={12} height={12} />
                <rect x={50} y={187} width={12} height={12} />
                <rect x={212} y={187} width={12} height={12} />
              </g>
              <text x={355} y={200} fill="#1f2937" fontSize={26} textAnchor="middle">?</text>
              <text x={230} y={245} fill="#6b7280" fontSize={11} textAnchor="middle">每行方块总数：12 格（6+3+3 / 4+4+4 / 5+3+?）</text>
            </g>
      </svg><figcaption>图：题干九宫格图形（示意，白格为原图中的浅色格）</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 494 147" role="img" aria-label="四个选项">
      <g transform="translate(12,8)">
              <g fill="none" stroke="#9ca3af" strokeWidth={1}>
                <rect x={10} y={14} width={105} height={82} /><rect x={125} y={14} width={105} height={82} />
                <rect x={240} y={14} width={105} height={82} /><rect x={355} y={14} width={105} height={82} />
              </g>
              <g fill="#9ca3af" stroke="#4b5563" strokeWidth={1.4}>
                <rect x={42} y={30} width={15} height={15} />
                <rect x={42} y={45} width={15} height={15} /><rect x={57} y={45} width={15} height={15} /><rect x={72} y={45} width={15} height={15} />
                <rect x={175} y={30} width={15} height={15} /><rect x={190} y={30} width={15} height={15} />
                <rect x={160} y={45} width={15} height={15} /><rect x={175} y={45} width={15} height={15} />
                <rect x={287} y={30} width={15} height={15} />
                <rect x={272} y={45} width={15} height={15} /><rect x={287} y={45} width={15} height={15} /><rect x={302} y={45} width={15} height={15} />
                <rect x={392} y={30} width={15} height={15} /><rect x={407} y={30} width={15} height={15} />
                <rect x={392} y={45} width={15} height={15} />
                <rect x={412} y={62} width={15} height={15} />
              </g>
              <rect x={407} y={30} width={15} height={15} fill="#fff" />
              <text x={56.0} y={104.4} fill="#ef4444" fontSize={13} textAnchor="middle">A</text>
              <text x={176.0} y={104.4} fill="#1f2937" fontSize={13} textAnchor="middle">B</text>
              <text x={286.0} y={104.4} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={406.0} y={104.4} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="48,112 53,117 66,102" fill="none" stroke="#ef4444" strokeWidth={3} />
            </g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>这道题没有提示，按老师的解密——<strong>优先考虑"规则图案"</strong>，最快的是<strong>数方块</strong>：<br />
            第一行：6 + 3 + 3 = 12 格；第二行：4 + 4 + 4 = 12 格；第三行：5 + 3 + <b>?</b> = 12 ⇒ 问号处应为 <b>4 格</b>。<br />
            四个选项都接近 4 格，再看形状：A 是"上面 1 格、下面一横 3 格"的 L 形，与 ③、⑤ 一样能和上一图拼成规则图案；B（S 形）、C（T 形）拼上去会多出突角；D 的两块是分开的（图形不连通），不符合"拼接成规则图案" ⇒ 选 A。<br /><span className="correct">答案：A</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Callout variant="tip"><b>「俄罗斯方块」小结：</b>形式一（拼接成选项）用"优先代入大的 + 贴边拼"，考场优先不旋转；形式二（找规律）先数方块，再往"规则图案"上凑。</Callout>
      </Block>
      <Block>
        <BlockTitle>7. 折叠：本质上考查"对称性"</BlockTitle>
        <p><b>折叠题怎么来的？</b>把一张纸对折、再对折，剪一刀，展开后是什么？——纸上的折痕就是<strong>对称轴</strong>，剪口会被"镜像"复制若干次。</p>
        <Callout variant="key"><p><b>解密：</b>本质上考查<strong>对称性</strong>。</p></Callout>
        <PointList>
          <li><b>数清折了几次：</b>折 n 次，剪口就被复制 2ⁿ 份（四折就是 4 份），出现的位置关于折痕对称。</li>
          <li><b>看清剪在哪儿：</b>剪在"纸边"上，展开后缺口就在轮廓上（窗花边缘断开）；剪在"纸中间"，展开后是内部的镂空。（这是选项之间最常见的差异）</li>
          <li><b>对称轴方向：</b>折痕是横的、竖的还是斜的，决定了展开后图案的对称方向。</li>
          <li><b>易错点：</b>只看图的"像不像"，不数折痕／不看剪口是否落在纸边。</li>
        </PointList>
      
        <Example>
          <ExampleHeader>📝 例题14 · 折叠（对称性 · 2020 广东）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>下列 4 张纸条，沿折痕能折断出如图所示图形的是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 480 117" role="img" aria-label="目标图形：由若干直线段围成的图形">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="150,25 205,60 150,95 95,60" />
                <polygon points="205,25 260,60 205,95 150,60" />
                <path d="M95,60 L150,25 M150,60 L205,25 M260,60 L205,95 M205,60 L150,95" />
              </g>
              <g fill="none" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 4">
                <line x1={95} y1={60} x2={150} y2={25} /><line x1={150} y1={60} x2={205} y2={25} />
                <line x1={205} y1={95} x2={260} y2={60} /><line x1={205} y1={60} x2={150} y2={95} />
              </g>
              <text x={300} y={46} fill="#ef4444" fontSize={12}>红色虚线 = 折痕（图形的边）</text>
              <text x={300} y={68} fill="#2563eb" fontSize={12}>共 6 段，依次折 5 次</text>
            </svg><figcaption>图：要折断出来的图形</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 466 150" role="img" aria-label="四张纸条，折痕位置不同">
      <g transform="translate(14,8)">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={30} y={14} width={400} height={16} />
                <line x1={120} y1={14} x2={100} y2={30} /><line x1={210} y1={14} x2={190} y2={30} />
                <line x1={300} y1={14} x2={280} y2={30} /><line x1={390} y1={14} x2={370} y2={30} />
                <rect x={30} y={44} width={400} height={16} />
                <line x1={130} y1={44} x2={118} y2={60} /><line x1={230} y1={44} x2={218} y2={60} />
                <line x1={330} y1={44} x2={318} y2={60} />
                <rect x={30} y={74} width={400} height={16} />
                <line x1={90} y1={74} x2={70} y2={90} /><line x1={150} y1={74} x2={130} y2={90} />
                <line x1={230} y1={74} x2={210} y2={90} /><line x1={300} y1={74} x2={280} y2={90} />
                <line x1={370} y1={74} x2={350} y2={90} />
                <rect x={30} y={104} width={400} height={16} />
                <line x1={180} y1={104} x2={160} y2={120} /><line x1={260} y1={104} x2={240} y2={120} />
                <line x1={340} y1={104} x2={320} y2={120} />
              </g>
              <text x={12} y={26} fill="#1f2937" fontSize={12}>A</text>
              <text x={12} y={56} fill="#1f2937" fontSize={12}>B</text>
              <text x={12} y={86} fill="#ef4444" fontSize={12}>C</text>
              <text x={12} y={116} fill="#1f2937" fontSize={12}>D</text>
              <polyline points="8,88 12,93 24,80" fill="none" stroke="#ef4444" strokeWidth={3} />
            </g>
      </svg><figcaption>图：选项 A / B / C / D 四张纸条</figcaption></figure>
            <ExampleAnswer><b>解析：</b>纸条沿<strong>折痕</strong>折起来折断，每一段折痕就是图形的一条边，所以：<strong>纸条被折痕分成的段数、每段的长度，必须与目标图形的边数和边长一一对应</strong>。<br />
            量下来图形由 6 段组成（含 5 处转角），且各段长短不同；A、B、D 三张纸条的折痕数量／间距与图形边长对不上（有的段过长、有的段数不符）。<br />
            C 的折痕位置与图形的 6 条边一一对应，能依次折出该图形 ⇒ 选 C。<br /><span className="correct">答案：C</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题15 · 折叠（对称性 · 2024 广东）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>如图所示，正方形卡片沿对角线折叠两次后得到一个三角形，沿着虚线裁剪后，再展开卡片，则展开的图形最有可能是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 440 147" role="img" aria-label="折叠过程与裁剪位置">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="30,65 90,25 150,65 90,105" />
                <line x1={30} y1={65} x2={150} y2={65} stroke="#6b7280" strokeDasharray="4 4" />
                <line x1={90} y1={25} x2={90} y2={105} stroke="#6b7280" strokeDasharray="4 4" />
                <polygon points="190,105 190,25 270,105" />
                <line x1={190} y1={25} x2={230} y2={105} stroke="#6b7280" strokeDasharray="4 4" />
                <polygon points="330,105 330,25 410,105" />
                <path d="M330,70 Q342,78 330,88" stroke="#ef4444" strokeDasharray="5 4" />
              </g>
              <text x={90} y={122} fill="#2563eb" fontSize={12} textAnchor="middle">正方形</text>
              <text x={230} y={122} fill="#2563eb" fontSize={12} textAnchor="middle">折一次</text>
              <text x={370} y={122} fill="#2563eb" fontSize={12} textAnchor="middle">折两次后沿虚线剪</text>
            </svg><figcaption>图：折叠两次与裁剪位置</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 424.6 143" role="img" aria-label="四个选项">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <path d="M36,46 Q30,60 36,74 Q30,86 44,92 Q58,98 72,92 Q86,86 80,74 Q86,60 80,46 Q86,34 72,28 Q58,22 44,28 Q30,34 36,46 Z" />
                <path d="M146,46 Q140,58 148,66 Q140,74 146,86 Q156,94 170,92 Q184,90 186,78 Q192,66 186,56 Q180,44 170,36 Q158,30 148,36 Q142,40 146,46 Z" />
                <path d="M256,42 Q252,60 260,74 Q252,88 266,94 Q282,98 292,88 Q300,76 294,64 Q300,48 292,36 Q280,26 266,30 Q254,34 256,42 Z" />
                <path d="M366,46 Q360,58 368,68 Q360,78 368,90 Q378,98 392,94 Q404,88 400,76 Q406,62 398,50 Q392,36 380,32 Q368,30 366,46 Z" />
              </g>
              <text x={58} y={114} fill="#1f2937" fontSize={13} textAnchor="middle">A</text>
              <text x={168} y={114} fill="#ef4444" fontSize={13} textAnchor="middle">B</text>
              <text x={278} y={114} fill="#1f2937" fontSize={13} textAnchor="middle">C</text>
              <text x={388} y={114} fill="#1f2937" fontSize={13} textAnchor="middle">D</text>
              <polyline points="160,116 165,121 178,106" fill="none" stroke="#ef4444" strokeWidth={3} />
            </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>正方形沿对角线折两次，剩下的是一个小三角形，剪口在<strong>折痕边</strong>上。展开时剪口会被"镜像"复制到正方形的四条边上，位置关于两条对角线<strong>对称</strong>。<br />
            按对称性还原：剪口落在轮廓上，展开后应是四条边中部都出现同样的小缺口，且关于两条对角线对称。<br />
            A：缺口位置不对称（只有两个角有）；C：缺口偏在一侧；D：缺口的形状／数量与剪口不符。<br />
            B：四处缺口的位置、形状关于两条对角线完全对称，与"折两次剪一刀"的结果一致 ⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Example>
          <ExampleHeader>📝 例题16 · 折叠（对称性 · 2025 四川）</ExampleHeader>
          <ExampleBody>
            <ExampleQuestion>将一长方形纸沿左图虚线折叠后，沿右图虚线修剪，得到的窗花是：</ExampleQuestion>
            <figure className="fig"><svg viewBox="0 0 444 151.6" role="img" aria-label="长方形纸沿虚线折叠后修剪">
      <g transform="translate(0,2)">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="30,30 40,20 60,20 60,110 40,110 30,100" />
                <polygon points="60,20 70,30 90,30 90,100 70,100 60,110" />
                <polygon points="90,30 100,20 120,20 120,110 100,110 90,100" />
                <polygon points="120,20 130,30 150,30 150,100 130,100 120,110" />
                <polygon points="150,30 160,20 180,20 180,110 160,110 150,100" />
              </g>
              <g stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 4">
                <line x1={60} y1={20} x2={60} y2={110} /><line x1={90} y1={35} x2={90} y2={105} />
                <line x1={120} y1={20} x2={120} y2={110} /><line x1={150} y1={35} x2={150} y2={105} />
              </g>
              <text x={105.0} y={124.6} fill="#2563eb" fontSize={12} textAnchor="middle">沿虚线折叠</text>
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <polygon points="290,20 306,20 306,110 290,110" />
                <path d="M296,40 Q304,56 296,72" stroke="#ef4444" strokeDasharray="5 4" />
                <path d="M296,72 Q304,88 296,100" stroke="#ef4444" strokeDasharray="5 4" />
              </g>
              <text x={298.0} y={124.6} fill="#2563eb" fontSize={12} textAnchor="middle">沿虚线修剪</text>
              <polygon points="400,20 420,20 420,110 400,110" fill="none" stroke="#1f2937" strokeWidth={2} />
              <line x1={410} y1={20} x2={410} y2={110} stroke="#6b7280" strokeWidth={1.4} strokeDasharray="4 4" />
              <text x={410.0} y={124.6} fill="#2563eb" fontSize={12} textAnchor="middle">展开</text>
            </g>
      </svg><figcaption>图：折叠与修剪过程</figcaption></figure>
            <figure className="fig"><svg viewBox="0 0 454 228" role="img" aria-label="四个窗花选项">
      <g transform="translate(12,8)">
              <g fill="none" stroke="#1f2937" strokeWidth={2}>
                <rect x={30} y={14} width={390} height={14} />
                <path d="M60,28 Q60,44 74,44 Q88,44 88,28" stroke="#ef4444" strokeWidth={2.5} />
                <path d="M130,28 Q130,44 144,44 Q158,44 158,28" stroke="#ef4444" strokeWidth={2.5} />
                <path d="M200,28 Q200,44 214,44 Q228,44 228,28" stroke="#ef4444" strokeWidth={2.5} />
                <path d="M270,28 Q270,44 284,44 Q298,44 298,28" stroke="#ef4444" strokeWidth={2.5} />
                <path d="M340,28 Q340,44 354,44 Q368,44 368,28" stroke="#ef4444" strokeWidth={2.5} />
                <rect x={30} y={66} width={390} height={14} />
                <path d="M60,66 Q60,80 74,80 Q88,80 88,66 M130,66 Q130,80 144,80 Q158,80 158,66 M200,66 Q200,80 214,80 Q228,80 228,66 M270,66 Q270,80 284,80 Q298,80 298,66 M340,66 Q340,80 354,80 Q368,80 368,66" stroke="#ef4444" strokeWidth={2.5} />
                <path d="M46,52 L46,66 M46,80 L46,94" stroke="#ef4444" strokeWidth={2.5} />
                <path d="M404,52 L404,66 M404,80 L404,94" stroke="#ef4444" strokeWidth={2.5} />
                <rect x={30} y={118} width={390} height={14} />
                <path d="M60,132 Q60,146 74,146 Q88,146 88,132 M130,132 Q130,146 144,146 Q158,146 158,132 M200,132 Q200,146 214,146 Q228,146 228,132" stroke="#2563eb" strokeWidth={2.5} />
                <rect x={30} y={170} width={390} height={14} />
                <path d="M120,184 Q120,198 134,198 Q148,198 148,184 M200,184 Q200,198 214,198 Q228,198 228,184 M280,184 Q280,198 294,198 Q308,198 308,184" stroke="#2563eb" strokeWidth={2.5} />
              </g>
              <text x={14} y={26} fill="#1f2937" fontSize={12}>A</text>
              <text x={14} y={78} fill="#ef4444" fontSize={12}>B</text>
              <text x={14} y={130} fill="#1f2937" fontSize={12}>C</text>
              <text x={14} y={182} fill="#1f2937" fontSize={12}>D</text>
              <polyline points="10,80 14,85 26,72" fill="none" stroke="#ef4444" strokeWidth={3} />
            </g>
      </svg><figcaption>图：选项 A / B / C / D</figcaption></figure>
            <ExampleAnswer><b>解析：</b>折叠后剪的这一刀，剪口是<strong>穿到纸边</strong>的（虚线从纸的中部一直连到边上），展开以后这些缺口会对称地出现在<strong>上下两条边上</strong>，把纸边"咬"出豁口，而不是只在中间镂空。<br />
            数折痕：折叠后纸上有 4 条折痕，剪口会被对称复制成多份，位置必须与折痕的间隔一致。<br />
            A：缺口没有连到纸边（只在纸的中间，剪法不符）；C：只有 3 份且方向不对称；D：份数与折痕数不符（少了两组）。<br />
            B：缺口穿过纸边、份数与折痕一致，且左右对称 ⇒ 选 B。<br /><span className="correct">答案：B</span></ExampleAnswer>
          </ExampleBody>
        </Example>
      
        <Callout variant="tip"><b>「折叠」小结：</b>解密就是两个字——<strong>对称</strong>。做题三步：①数折了几次（剪口被复制 2ⁿ 份）；②看剪口是在纸边还是纸中间；③按折痕方向做镜像对称。</Callout>
      </Block>
    </>
  )
}
