import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Frame, Memo, Mnemonic } from '../mem'

/**
 * 十、物理常识
 *
 * @returns 该节正文。
 */
export default function S11(): ReactElement {
  return (
    <>
      <Callout variant="key">物理题的题干永远是「生活现象」，选项永远是「物理原理」。所以只要能把现象<b>归类</b>（力学 / 热学 / 光学 / 声学），大半题就能做。</Callout>
      <Memo title="物理五块：一个现象对一条原理" sub="物理题永远是「生活现象 → 物理原理」。所以不要背公式，背「现象归到哪一块」。">
        <Frame
          cells={[
            { k: '力学', v: '牛顿三定律 · 浮力 · 压强', hot: true },
            { k: '简单机械', v: '杠杆 · 滑轮' },
            { k: '热学', v: '物态变化 · 传热三方式' },
            { k: '光', v: '直线 · 反射 · 折射 · 散射' },
            { k: '声', v: '三要素 · 超声次声' },
          ]}
          caption="五块里力学出题最多，热学的「物态变化六种」最好背（吸热放热一一对应）。"
        />
        <Mnemonic
          title="牛顿三定律"
          verse={<>一<em>惯性</em>，二<em>F=ma</em>，三<em>作用反作用</em>。</>}
          note={<>惯性只与<b>质量</b>有关、与速度无关（最爱设的坑：说「速度越大惯性越大」即错）；作用力与反作用力<b>作用在两个物体上</b>，不能抵消。</>}
        />
        <Mnemonic
          title="物态变化六种"
          hot
          verse={<>熔化升华<em>吸热</em>，凝固凝华液化<em>放热</em>；汽化有两种：蒸发与沸腾。</>}
          note={<>记法：<b>往「更活跃」方向变＝吸热</b>（固→液→气），往「更不活跃」＝放热。汽化两形式区别：蒸发<b>任何温度、只在表面、平缓</b>；沸腾<b>达沸点、内外同时、剧烈</b>。</>}
        />
        <Mnemonic
          title="光的三类四现象"
          verse={<>直线（影、日食）、反射（镜、倒影）、折射（筷子弯、海市蜃楼）、散射（天蓝、朝霞）。</>}
          note={<>「杯弓蛇影」是<b>反射</b>不是折射；「池水变浅」是<b>折射</b>。红外线＝热效应（遥控、热成像）；紫外线＝杀菌验钞促维 D。<b>红黄光波长大、穿透强，所以用于警示（尾灯雾灯）</b>。</>}
        />
        <Mnemonic
          title="声音三要素"
          verse={<>音调<em>频率</em>，响度<em>振幅</em>，音色<em>材料结构</em>。</>}
          note={<>「闻其声知其人」＝音色；「震耳欲聋」＝响度；「男高音」＝音调。人耳可听 20 Hz–20 kHz；超声＞20 kHz（测距清洗碎石 B 超），次声＜20 Hz（灾害预警核爆监测）。</>}
        />
      </Memo>
      
            <Block>
              <BlockTitle>1. 力学基础</BlockTitle>
              <PointList>
                <li>牛顿第一定律（<b>惯性定律</b>）：不受外力时保持静止或匀速直线运动。</li>
                <li>惯性只与<b>质量</b>有关，与速度无关；质量越大惯性越大。</li>
                <li><b>牛顿第二定律</b>：a 与 F 成正比、与 m 成反比；<b>第三定律</b>：作用力与反作用力<b>大小相等、方向相反、同一直线</b>。</li>
                <li><b>万有引力</b>：与质量乘积成正比，与距离<b>平方成反比</b>。</li>
                <li>压强＝压力 ÷ 受力面积；<b>流速越大压强越小</b>（飞机升力、龙卷风「吸」物、站台黄线）。</li>
                <li>摩擦力方向与<b>相对运动（趋势）方向相反</b>；减小摩擦：变滑动为滚动、减小压力、减小粗糙度（轴承上油）。</li>
                <li><b>超重</b>：有<b>向上</b>的加速度；<b>失重</b>：有<b>向下</b>的加速度；太空中一切物体处于失重。</li>
                <li>浮力＝排开液体所受重力（阿基米德原理）；浮力＞重力上浮，＝悬浮/漂浮，＜下沉。</li>
                <li>发动机熄火后，车会继续向前滑行一段距离，因此需要保持车距、限速行驶。</li>
                <li>流体中流速越大的位置，压强越小；流速越小的位置，压强越大。大气压是大气产生的压强，随高度的升高而降低。</li>
                <li>举重运动员手上涂防滑粉可通过增大接触面的粗糙程度来增大摩擦力。</li>
                <li><b>重力</b>由于地球的吸引而使物体受到的力叫做重力。重力的方向竖直向下。当物体做向上加速运动或向下减速运动时，物体均处于超重状态，即不管物体如何运动，只要具有向上的加速度，物体就处于超重状态。</li>
              </PointList>
              <Callout variant="tip"><b>一句话判「惯性」：</b>刹车前倾、绊倒前扑、拍打衣服除尘、纸飞机离手继续飞——都是惯性；「球滚一会儿停下」是摩擦阻力，不是惯性。</Callout>
            </Block>
            <Example>
              <ExampleHeader>📝 例题55 · 力学（小黑母题）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>下列现象蕴含的科学常识正确的是：</ExampleQuestion>
                <ExampleOptions>A.湿袜子粘在脚上很难脱，是大气压把袜子压在脚上<br />B.如坐针毡是因为压力一定时受力面积与压强成正比<br />C.书包背带做得宽是为了增大受力面积、减小压力<br />D.空间站附近的「太空压力」比地球正常大气压大</ExampleOptions>
                <ExampleAnswer><b>解析：</b>B 错，受力面积与压强成<b>反比</b>；C 错，是减小<b>压强</b>，压力不变；D 错，太空接近<b>真空</b>。<br /><span className="correct">答案：A</span></ExampleAnswer>
              </ExampleBody>
            </Example>
      
            <Block>
              <BlockTitle>2. 杠杆与简单机械</BlockTitle>
              <PointList>
                <li>平衡条件：<b>F₁L₁ = F₂L₂</b>。</li>
                <li><b>省力杠杆</b>（动力臂＞阻力臂）：撬棍、扳手、钳子、开瓶器、指甲剪、铡刀、手推车。</li>
                <li><b>费力杠杆</b>（动力臂＜阻力臂）：镊子、筷子、汤勺、鱼竿、船桨、理发剪、起重机吊臂、扫帚。</li>
                <li><b>等臂杠杆</b>：天平、跷跷板、定滑轮。</li>
                <li>省力必费距离，费力必省距离——「省力又省距离」的杠杆不存在。</li>
              </PointList>
            </Block>
            <Example>
              <ExampleHeader>📝 例题56 · 杠杆（小黑母题）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>下列生活用品中属于省力杠杆的是：①铡刀 ②钓鱼竿 ③镊子 ④手推车</ExampleQuestion>
                <ExampleOptions>A.①②　B.②③　C.②④　D.①④</ExampleOptions>
                <ExampleAnswer><b>解析：</b>铡刀、手推车动力臂长，省力；钓鱼竿、镊子动力臂短，费力。<br /><span className="correct">答案：D</span></ExampleAnswer>
              </ExampleBody>
            </Example>
      
            <Block>
              <BlockTitle>3. 物态变化与热学</BlockTitle>
              <DataTable>
                <thead><tr><th>变化</th><th>方向</th><th>吸 / 放热</th><th>例子</th></tr></thead><tbody>
                <tr><td data-label="变化">熔化</td><td className="nowrap" data-label="方向">固 → 液</td><td data-label="吸 / 放热">吸热</td><td data-label="例子">冰化成水</td></tr>
                <tr><td data-label="变化">凝固</td><td className="nowrap" data-label="方向">液 → 固</td><td data-label="吸 / 放热">放热</td><td data-label="例子">水结冰</td></tr>
                <tr><td data-label="变化">汽化</td><td className="nowrap" data-label="方向">液 → 气</td><td data-label="吸 / 放热">吸热</td><td data-label="例子">酒精挥发、沸腾</td></tr>
                <tr><td data-label="变化">液化</td><td className="nowrap" data-label="方向">气 → 液</td><td data-label="吸 / 放热">放热</td><td data-label="例子">雨、露、雾、眼镜起雾</td></tr>
                <tr><td data-label="变化">升华</td><td className="nowrap" data-label="方向">固 → 气</td><td data-label="吸 / 放热">吸热</td><td data-label="例子">樟脑丸变小、灯丝变细</td></tr>
                <tr><td data-label="变化">凝华</td><td className="nowrap" data-label="方向">气 → 固</td><td data-label="吸 / 放热">放热</td><td data-label="例子">霜、雪、雾凇</td></tr>
              </tbody></DataTable>
              <PointList>
                <li>汽化两形式：<b>蒸发</b>（任何温度、只在表面、平缓）与<b>沸腾</b>（达到沸点、内部与表面同时、剧烈）。</li>
                <li>沸点随气压降低而降低（高原水不开、高压锅）。</li>
                <li>传热三方式：<b>热传导</b>（固体接触）、<b>热对流</b>（流体宏观流动）、<b>热辐射</b>（电磁波，可在真空中传播）。</li>
                <li><b>分子热运动</b>：温度越高越剧烈；扩散现象（闻到香味、腌菜入味）。</li>
                <li><b>热胀冷缩</b>：路面留缝、夏天电线略下垂、水银体温计、煮熟鸡蛋冷水浸泡易剥壳。</li>
              </PointList>
            </Block>
            <Example>
              <ExampleHeader>📝 例题57 · 物态变化（小黑母题）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>下列物态变化对应正确的是：</ExampleQuestion>
                <ExampleOptions>A.蜡烛燃烧——熔化——放热<br />B.水变成水蒸气——液化——吸热<br />C.冰棍周围冒「白气」——凝华——放热<br />D.衣柜中的樟脑丸变小——升华——吸热</ExampleOptions>
                <ExampleAnswer><b>解析：</b>A 燃烧是化学变化；B 是<b>汽化</b>；C「白气」是水蒸气<b>液化</b>成的的小水滴。<br /><span className="correct">答案：D</span></ExampleAnswer>
              </ExampleBody>
            </Example>
      
            <Block>
              <BlockTitle>4. 光</BlockTitle>
              <PointList>
                <li>电磁波谱（波长由长到短）：无线电波 → 红外线 → 可见光 → 紫外线 → X 射线 → γ 射线。</li>
                <li><b>可见光</b>：红橙黄绿青蓝紫（波长递减、频率递增）。</li>
                <li><b>红外线</b>：热效应强，用于遥控器、感应门、热成像、红外测温。</li>
                <li><b>紫外线</b>：杀菌消毒、验钞、促进维生素 D 合成；过量有害。</li>
                <li>红、黄光波长长、穿透力强，故用于警示（尾灯、雾灯）。</li>
                <li><b>直线传播</b>：影子、小孔成像、日食月食、激光准直。</li>
                <li><b>反射</b>：镜子、水中倒影、潜望镜、杯弓蛇影。</li>
                <li><b>折射</b>：筷子弯折、池水变浅、海市蜃楼、彩虹、凸透镜。</li>
                <li><b>散射</b>：天空蓝、朝霞晚霞、丁达尔现象。</li>
                <li>透镜面镜：<b>凸透镜会聚</b>（放大镜、老花镜、照相机）；<b>凹透镜发散</b>（近视镜）；<b>凸面镜发散</b>（后视镜、转弯镜）；<b>凹面镜会聚</b>（手电筒反光罩、太阳灶）。</li>
                <li><b>漫反射</b>：平行光射到粗糙表面（如电影银幕），反射光会射向四面八方。</li>
                <li><b>凹面镜</b>：对光线有会聚作用，主要用于手电筒/车灯反光罩、太阳灶等。</li>
              </PointList>
            </Block>
            <Example>
              <ExampleHeader>📝 例题58 · 光学（小黑母题）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>下列属于光的折射现象的是：①猪八戒照镜子 ②从鱼缸侧面看鱼发现鱼变大 ③装满水的泳池底部看起来很浅 ④坐井观天所见甚小</ExampleQuestion>
                <ExampleOptions>A.①②　B.②③　C.①③　D.③④</ExampleOptions>
                <ExampleAnswer><b>解析：</b>①反射；④直线传播；②③均为折射（鱼缸/水层相当于透镜）。<br /><span className="correct">答案：B</span></ExampleAnswer>
              </ExampleBody>
            </Example>
      
            <Block>
              <BlockTitle>5. 声</BlockTitle>
              <PointList>
                <li>声音由物体<b>振动</b>产生；传播<b>需要介质</b>，真空不能传声。</li>
                <li>三要素：<b>音调</b>（频率决定）、<b>响度</b>（振幅决定）、<b>音色</b>（材料与结构决定）。</li>
                <li>「闻其声知其人」＝音色；「震耳欲聋」＝响度；「男高音」＝音调。</li>
                <li><b>声速</b>：固体 ＞ 液体 ＞ 气体（金属中最快）。</li>
                <li>人耳可听：<b>20 Hz ~ 20 kHz</b>；声音强度用<b>分贝（dB）</b>衡量。</li>
                <li><b>超声波（＞20 kHz）</b><br /><b>特点</b>：方向性好、能量集中，对固体和液体穿透力强；传播距离短、受介质影响大、对气体穿透差。<br /><b>应用</b>：测距、测速、清洗、焊接、碎石、杀菌消毒、B 超、声呐。</li>
                <li><b>次声波（＜20 Hz）</b><br /><b>特点</b>：传播远、不易衰减，各种介质中穿透力都强，能绕过障碍物发生衍射；方向性差、难以聚焦，易与人体器官共振，危害大。<br /><b>应用</b>：灾害预警、核爆监测。</li>
              </PointList>
            </Block>
            <Example>
              <ExampleHeader>📝 例题59 · 声学（小黑母题）</ExampleHeader>
              <ExampleBody>
                <ExampleQuestion>下列关于声音的说法错误的是：</ExampleQuestion>
                <ExampleOptions>A.声音在固体中的传播速度大于在液体中<br />B.超声波方向性好，可用于碎石、清洗、测距<br />C.声音的传播与温度和介质有关<br />D.「高音刺耳」是因为声音的响度发生了变化</ExampleOptions>
                <ExampleAnswer><b>解析：</b>D 错。「高音」指<b>音调</b>高（频率高），不是响度。<br /><span className="correct">答案：D</span></ExampleAnswer>
              </ExampleBody>
            </Example>
    </>
  )
}
