import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { FrameChain, Memo, Mnemonic } from '../mem'

/**
 * 五、马克思主义政治经济学
 *
 * @returns 该节正文。
 */
export default function S6(): ReactElement {
  return (
    <>
      <Callout variant="key">政经的题几乎都围绕一句：<b>具体劳动创造使用价值，抽象劳动形成价值；价值量由社会必要劳动时间决定</b>。把这条主链记住，其余都是分支。</Callout>
      <Memo title="政经一条主链" sub="政经所有题都从这条链展开：商品 → 二因素 → 劳动二重性 → 价值量 → 货币 → 资本 → 剩余价值。">
        <FrameChain
          nodes={['商品', '使用价值 / 价值', '具体 / 抽象劳动', '社会必要劳动时间', '货币', '资本', '剩余价值']}
          caption="链条方向不能反：劳动二重性决定商品二因素；社会必要劳动时间决定价值量；货币是价值形式发展的结果；资本靠占有剩余价值增殖。"
        />
        <Mnemonic
          title="二因素 ↔ 二重性"
          hot
          verse={<>具体劳动造<em>使用价值</em>，抽象劳动成<em>价值</em>；同一劳动的两个方面，不是两种劳动。</>}
          note={<>劳动二重性学说是理解马克思主义政治经济学的<b>枢纽</b>。逻辑方向：<b>二重性决定二因素</b>，不是反过来。</>}
        />
        <Mnemonic
          title="价值量两句"
          verse={<>由<em>社会必要劳动时间</em>决定；与<em>社会劳动生产率</em>成反比。</>}
          note={<>与<b>个别</b>劳动生产率无关——个别企业提高效率，得到的是<b>超额剩余价值</b>。这是最常考的坑。</>}
        />
        <Mnemonic
          title="货币五职能"
          verse={<>价值尺度、流通手段、贮藏手段、支付手段、世界货币。</>}
          note={<>两个最基本＝价值尺度 + 流通手段。记忆钩子：<b>尺度只要观念，流通必须现实，贮藏必须足值金属，支付是赊账</b>。</>}
        />
        <Mnemonic
          title="剩余价值两种方法"
          verse={<>绝对＝延长<em>劳动日</em>；相对＝缩短<em>必要劳动时间</em>。</>}
          note={<>相对剩余价值靠<b>全社会</b>劳动生产率提高实现。剩余价值率 m′＝m ÷ v（÷可变资本，不是÷全部资本）；利润率 p′＝m ÷ (c+v)。</>}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 商品二因素与劳动二重性</BlockTitle>
        <PointList>
          <li>商品是<b>用来交换的、能满足人的某种需要的劳动产品</b>；二因素＝<b>使用价值 + 价值</b>。</li>
          <li><b>使用价值</b>：商品的有用性，是<b>自然属性</b>；<b>价值</b>：凝结在商品中的<b>无差别的一般人类劳动</b>，是<b>社会属性</b>，是商品最本质的因素。</li>
          <li>二者关系：<b>使用价值是价值的物质承担者</b>，没有合格的使用价值，价值不能实现；在商品交换中，无论买者还是卖者，使用价值和价值<b>二者不可兼得</b>，其对立外在表现为商品和货币的对立。</li>
          <li>劳动二重性：<b>具体劳动</b>创造使用价值，<b>抽象劳动</b>形成价值；二者是<b>同一劳动过程中不可分割的两个方面</b>（不是两种劳动）。</li>
          <li>逻辑顺序：<b>生产商品的劳动二重性决定商品的二因素</b>（不是反过来）。</li>
          <li><b>劳动二重性学说</b>是理解马克思主义政治经济学的<b>枢纽</b>。</li>
        </PointList>
        <Callout variant="warn">“有使用价值的东西就是商品”× —— 自给自足的粮食有使用价值但不是商品；商品必须同时是<b>劳动产品 + 用于交换</b>。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题26 · 商品二因素</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于商品二因素与劳动二重性，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 使用价值是商品的自然属性</li>
              <li><b>B.</b> 具体劳动创造商品的使用价值，抽象劳动形成商品的价值</li>
              <li><b>C.</b> 商品的二因素决定生产商品的劳动二重性</li>
              <li><b>D.</b> 劳动二重性学说是理解马克思主义政治经济学的枢纽</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查商品二因素与劳动二重性的因果关系；A、B、D 均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：把因果方向说反了。正确逻辑是<b>生产商品的劳动二重性决定商品的二因素</b>（具体劳动造使用价值，抽象劳动成价值）。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 价值量与价值规律</BlockTitle>
        <PointList>
          <li><b>社会必要劳动时间</b>：在现有的社会正常生产条件下、在社会平均的劳动熟练程度和劳动强度下制造某种使用价值所需要的劳动时间。</li>
          <li><b>劳动生产率</b>：劳动者生产使用价值的效率，可用单位时间内生产商品数量或单位商品耗费的劳动时间来测量。</li>
          <li>商品价值量由生产商品的<b>社会必要劳动时间</b>决定（不是个别劳动时间）。</li>
          <li>单位商品价值量与<b>社会劳动生产率成反比</b>；与个别劳动生产率无关（个别企业提高效率获得<b>超额剩余价值</b>）。</li>
          <li>价值规律：<b>价值决定价格，价格围绕价值上下波动</b>（不是价值围绕价格）。</li>
          <li><b>价值规律的作用</b>：自发调节资源配置、刺激技术进步与生产率提高、促进优胜劣汰。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题27 · 价值量</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于商品价值量，下列说法正确的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 由生产该商品的个别劳动时间决定</li>
              <li><b>B.</b> 与社会劳动生产率成正比</li>
              <li><b>C.</b> 由社会必要劳动时间决定</li>
              <li><b>D.</b> 价值围绕价格上下波动</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查价值量的决定因素及价值规律表现形式：C 项准确，商品的价值量由<b>社会必要劳动时间</b>决定。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，个别劳动时间不决定商品价值量；B 错，单位商品价值量与社会劳动生产率成<b>反比</b>（率高、耗时少、价值量小）；D 错，主从倒置，是<b>价格围绕价值</b>上下波动。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 C 项正确。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 货币的本质与职能</BlockTitle>
        <PointList>
          <li>货币是<b>固定地充当一般等价物的商品</b>；本质是<b>一般等价物</b>。</li>
          <li><b>五大职能</b>：价值尺度、流通手段、贮藏手段、支付手段、世界货币。</li>
          <li><b>两个最基本职能：价值尺度 + 流通手段</b>。</li>
          <li><b>价值尺度</b>：<b>只需要观念上的货币</b>（标价）；<b>流通手段</b>：<b>必须是现实的货币</b>（一手交钱一手交货）。</li>
          <li><b>贮藏手段</b>：必须是<b>足值的金属货币</b>；<b>支付手段</b>：赊购赊销、还债、租金、税金、工资（钱货时空分离）。</li>
          <li>货币产生后，商品交换从“物物交换”变为“商品—货币—商品”，<b>买和卖在时间与空间上分离</b>，产生了经济危机的可能性。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题28 · 货币职能</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于货币职能，下列说法错误的是：</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 价值尺度和流通手段是货币的两个最基本职能</li>
              <li><b>B.</b> 货币履行价值尺度职能时必须是现实的货币</li>
              <li><b>C.</b> 货币的本质是一般等价物</li>
              <li><b>D.</b> 支付手段可用于缴纳租金、税金和发放工资</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查货币的本质与五大职能特点；A（两大基本职能）、C（本质是一般等价物）、D（支付手段典型场景）均准确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">B 错：货币执行<b>价值尺度</b>职能（如商品标价）<b>只需观念上的货币</b>；执行<b>流通手段</b>职能时才必须是现实货币。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">错误的是 B 项。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 剩余价值与资本</BlockTitle>
        <PointList>
          <li><b>剩余价值</b>是雇佣工人创造的、被资本家<b>无偿占有</b>的超过劳动力价值的那部分价值；体现<b>剥削与被剥削</b>关系。</li>
          <li><b>剩余价值规律是资本主义的基本规律</b>。</li>
          <li>绝对剩余价值：<b>必要劳动时间不变，延长劳动日</b>（或提高劳动强度）。</li>
          <li>相对剩余价值：<b>工作日不变，缩短必要劳动时间</b>，靠<b>全社会劳动生产率提高</b>实现。</li>
          <li><b>不变资本（c）＝生产资料</b>；<b>可变资本（v）＝劳动力</b>；划分依据是<b>在剩余价值生产中的不同作用</b>，目的是揭示<b>剩余价值的来源</b>和计算<b>剥削程度</b>（m/v）。</li>
          <li><b>剩余价值率</b> m′＝m ÷ v（剩余价值 ÷ 可变资本），反映资本家对工人的<b>剥削程度</b>；利润率 p′＝m ÷ (c + v)，掩盖了剥削来源。</li>
          <li><b>资本有机构成</b>：由<b>资本技术构成</b>（生产技术水平决定的生产资料和劳动力比例）决定并反映其变化的<b>资本价值构成</b>（不变资本与可变资本价值比例 c∶v）。</li>
          <li>资本积累 → 资本有机构成提高 → 相对过剩人口 → 两极分化。</li>
        </PointList>
      </Block>
      <Example>
        <ExampleHeader>📝 例题29 · 剩余价值</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于剩余价值，下列说法正确的有：<br />①剩余价值规律是资本主义的基本规律<br />②相对剩余价值以提高全社会劳动生产率为前提<br />③不变资本是以劳动力形态存在的那部分资本<br />④划分不变资本与可变资本为确定剥削程度提供了依据</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts">
              <li><b>A.</b> ①②③</li>
              <li><b>B.</b> ①②④</li>
              <li><b>C.</b> ②③④</li>
              <li><b>D.</b> ①③④</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查剩余价值生产方法及不变/可变资本划分：① 剩余价值规律是资本主义基本规律；② 相对剩余价值靠全社会劳动生产率提高实现；④ 划分 c 与 v 揭示了剥削来源与剥削率 m/v。①②④均正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">③ 错：<b>不变资本（c）是生产资料</b>，以<b>劳动力</b>形态存在并发生价值增殖的是<b>可变资本（v）</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">①②④表述正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
