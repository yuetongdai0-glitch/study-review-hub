import type { ReactElement } from 'react'
import { Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleOptions, ExampleQuestion, SubPoint } from '@/components/content'
import { ScalingDiagram } from '../components/Diagrams'

/**
 * 一、加减乘除速算（融合 2025 第一讲 + 中午加课乘除放缩 + 总结课除法三分法）
 *
 * @returns 该节正文。
 */
export default function S2(): ReactElement {
  return (
    <>
      <div className="section-lead">
        资料分析里每一道题最后都要落成“<b>一次加减乘除</b>”。这一步不快，后面所有方法都白搭。
        本节严格按 2025 第一讲 + 中午加课的“加 → 减 → 乘 → 除”四则速算体系整理，并配<b>乘除放缩矢量图</b>。
      </div>

      <h4>1. 加法 · 尾数法</h4>
      <SubPoint>
        <b>做法：</b>多个数字精确求和或求差时，从“尾数”入手，为保证精确与速度，<b>一般观察末两位</b>。
        <br /><b>前提：</b>题干与选项的数据都<b>非常精确</b>。选项写成“4.9 万 / 2.1 万”这种近似值时不能用尾数法。选项末位都是 5 时，必须用<b>两位</b>尾数。
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 1 · 尾数法</div>
        <ExampleBody>
          <ExampleQuestion>2014~2017 年各年末全国残疾人康复机构数量分别为 6914、7111、7858、8334 个。求这四年之和。</ExampleQuestion>
          <ExampleOptions><span>A. 29576</span><span>B. 30217</span><span>C. 33418</span><span>D. 36439</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> 题干与选项都是精确值 → 只看末位：4+1+8+4 = 17，末位是 <b>7</b>，只有 B 符合。<br />
            <span className="correct">答案：B. 30217</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
      <Example>
        <div className="example-tag">📖 例题 2 · 尾数法（两位尾数）｜2019 安徽特岗</div>
        <ExampleBody>
          <ExampleQuestion>
            2011 年外国来华商标申请量排名前 10 的国家或地区申请量分别为：26060、19715、6318、5588、3796、3461、3243、2865、2124、2085 件。求这 10 个之和。
          </ExampleQuestion>
          <ExampleOptions><span>A. 75255</span><span>B. 75525</span><span>C. 76215</span><span>D. 79585</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> 选项末位<b>全是 5</b> → 用两位尾数，两两相加：60+15=75、18+88=106、96+61=157、43+65=108、24+85=109；<br />
            末两位相加 75+06+57+08+09 = 155 → 末两位为 <b>55</b>。<br />
            <span className="correct">答案：A. 75255</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>2. 加法 · 高位叠加法</h4>
      <SubPoint>
        <b>做法：</b>和小学列竖式<b>正好相反</b>——从高位加起，错位书写（像下楼梯）。
        <br /><b>使用时机：</b>非精确求和，或<b>没有选项可以参考</b>时。抓住主要矛盾，随时可以停。
      </SubPoint>
      <figure className="fig">
        <svg viewBox="0 0 460 240" role="img" aria-label="高位叠加法示意：六个数从百位开始逐位相加，再组合成总和">
          <text x={20} y={24} fontSize={14} fontWeight="700" fill="#1d4ed8">高位叠加：从高位加起，错位书写</text>
          <text x={32} y={56} fontSize={14.5} fill="#1e293b" fontFamily="monospace">809</text>
          <text x={32} y={78} fontSize={14.5} fill="#1e293b" fontFamily="monospace">497</text>
          <text x={32} y={100} fontSize={14.5} fill="#1e293b" fontFamily="monospace">754</text>
          <text x={32} y={122} fontSize={14.5} fill="#1e293b" fontFamily="monospace">759</text>
          <text x={32} y={144} fontSize={14.5} fill="#1e293b" fontFamily="monospace">666</text>
          <text x={32} y={166} fontSize={14.5} fill="#1e293b" fontFamily="monospace">861</text>
          <line x1={26} y1={176} x2={114} y2={176} stroke="#3b82f6" strokeWidth={1.5} />
          <text x={144} y={58} fontSize={13.5} fill="#475569">百位：8+4+7+7+6+8 = 40</text>
          <text x={144} y={82} fontSize={13.5} fill="#475569">十位：0+9+5+5+6+6 = 31</text>
          <text x={144} y={106} fontSize={13.5} fill="#475569">个位：9+7+4+9+6+1 = 36</text>
          <line x1={140} y1={120} x2={432} y2={120} stroke="#cbd5e1" strokeWidth={1} />
          <text x={144} y={150} fontSize={14.5} fontWeight="700" fill="#047857">40×100 + 31×10 + 36</text>
          <text x={144} y={178} fontSize={15} fontWeight="700" fill="#047857">= 4000 + 310 + 36 = 4346</text>
          <text x={20} y={216} fontSize={12} fill="#64748b">每一次只做一位加法，心算量最小；算到能区分选项就能停</text>
        </svg>
        <figcaption>图 1｜高位叠加法：从最高位逐层叠，随时可停（例：4346）</figcaption>
      </figure>
      <Example>
        <div className="example-tag">📖 例题 3 · 高位叠加｜2025 湖北选调</div>
        <ExampleBody>
          <ExampleQuestion>
            2023 年 11 月～2024 年 11 月某类资管产品月度备案数量（支）：809、497、754、759、666、861……问 2024 年上半年共备案多少支。
          </ExampleQuestion>
          <ExampleOptions><span>A. 不到 4400 支</span><span>B. 4400～4500 支</span><span>C. 4500～4600 支</span><span>D. 超过 4600 支</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> 百位 40、十位 31、个位 36 → 4000+310+36 = <b>4346</b> 支 → 不到 4400 支。<br />
            <span className="correct">答案：A</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>3. 减法 · 分段法与基准值法</h4>
      <SubPoint>
        <b>分段法：</b>把三位/四位减法<b>分成两段</b>，尽量不借位；实在要借位用负数代替（如 <code>743−268</code> 拆 <code>48</code> 与 <code>−5</code> → <code>475</code>），省去抄数时间。<br />
        <b>基准值法：</b>两数都靠近整百时绕开整百算——<code>721 − 688 = 21 + 12 = 33</code>。<br />
        <b>实战用法：</b>比较“增量是否超过 500”时，<b>只看前三位</b>；前三位正好相等再看后两位够不够减。
      </SubPoint>
      <Example>
        <div className="example-tag">📖 例题 4 · 分段法｜2023 国考</div>
        <ExampleBody>
          <ExampleQuestion>
            2021 年 6～12 月各月末光纤用户数（万户）：6 月 47968、7 月 48416、8 月 48921、9 月 49643、10 月 50077、11 月 50466、12 月 50551。
            问 2021 年下半年增量超过 500 万户的月份有几个。
          </ExampleQuestion>
          <ExampleOptions><span>A. 2</span><span>B. 3</span><span>C. 4</span><span>D. 5</span></ExampleOptions>
          <ExampleAnswer>
            <b>解</b> 7 月：484−479=5，后两位 16−68 不够减 → 不足；8 月：489−484=5，21−16 够减 → 超过 ✓；9 月：496−489=7 &gt; 5 → 超过 ✓；10~12 月均不足。<br />
            <span className="correct">答案：A. 2 个（8 月、9 月）</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>4. 乘法 · 小分互换法 &amp; 拆分法（包子法）</h4>
      <Callout variant="formula">
        <div className="formula">小分互换：50%=1/2　33.3%=1/3　25%=1/4　20%=1/5　16.7%=1/6　14.3%=1/7　12.5%=1/8　11.1%=1/9</div>
        拆分法（巧用“1% 就是一个包子”）：45%=50%−5%、55%=50%+5%、95%=1−5%、103%=100%+3%；乘 5/25/125 = 除 2/4/8。
      </Callout>
      <Example>
        <div className="example-tag">📖 例题 5 · 小分互换 + 乘法拆分</div>
        <ExampleBody>
          <ExampleQuestion>口算：① 784 × 25%　② 632 × 12.5%　③ 62851 × 97.2%</ExampleQuestion>
          <ExampleAnswer>
            <b>解</b> ① 784÷4 = <b>196</b>；② 632÷8 = <b>79</b>；③ 留三位 628×(1−2.8%) ≈ 628−17.6 ≈ <b>61091</b>。<br />
            <span className="correct">答案：196、79、61091</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>5. 乘法 · 放缩法（“此消彼长”）</h4>
      <SubPoint>
        <b>2025 第一讲 &amp; 中午加课核心心法：</b>乘法讲究“<b>此消彼长</b>”——把其中一个数缩 p% 凑整百，另一个数同步放 p%，乘积误差极小！
        记住老师原话：“胆大心细，艺高才胆大，平时大胆练，误差极小！”
      </SubPoint>
      <ScalingDiagram
        mode="mul"
        origA="416"
        origB="424"
        changeA="−16（约 −4%）"
        changeB="+17（约 +4%）"
        newA="400"
        newB="441"
        result="176400"
        caption="图 2｜乘法“此消彼长”放缩（2025 课后答疑原例）：416 减 4% 变整百 400，424 加 4% 变 441，精确值 176384，误差不到万分之一"
      />
      <Example>
        <div className="example-tag">📖 例题 6 · 乘法放缩实战</div>
        <ExampleBody>
          <ExampleQuestion>口算：① 212 × 332　② 782 × 617　③ 568 × 330</ExampleQuestion>
          <ExampleAnswer>
            <ScalingDiagram
              compact
              mode="mul"
              origA="212"
              origB="332"
              changeA="+21（+10%）"
              changeB="−32（−10%）"
              newA="233"
              newB="300"
              result="69900"
            />
            ② 782 × 600 × (1+3%) ≈ <b>483300</b>（精确 482494）；③ 568 × 300 × (1+10%) ≈ <b>187400</b>（精确 187440）。<br />
            <span className="correct">答案：约 7.0 万、48.3 万、18.7 万</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>6. 除法 · 拆分法 &amp; 同向放缩法</h4>
      <SubPoint>
        <b>除法拆分（专攻部分÷整体/比重）：</b>分子在分母 50% 附近先拆 50%；接近 1 先拆 100%；分子很小拆 10%/5%/1%。<br />
        <b>除法放缩（同向加减，比例不变）：</b>分母凑整百/整千，分子按<b>同样百分比</b>同步加减！
      </SubPoint>
      <ScalingDiagram
        mode="div"
        origA="858"
        origB="981"
        changeA="+17（约 +2%）"
        changeB="+19（约 +2%）"
        newA="875"
        newB="1000"
        result="87.5%"
        caption="图 3｜除法“同向放缩”：分母 981 加 19（+2%）凑 1000，分子 858 同步加 2%（+17）变 875，一步出 87.5%（精确 87.46%）"
      />
      <Example>
        <div className="example-tag">📖 例题 7 · 除法拆分 + 同向放缩</div>
        <ExampleBody>
          <ExampleQuestion>口算：① 47598 ÷ 89894（拆分）　② 356 ÷ 986（放缩）　③ 850 ÷ 1031（放缩）</ExampleQuestion>
          <ExampleAnswer>
            <b>① 拆分：</b>留三位 475÷898 → 449/898=50%，余 26÷898≈2.9% → <b>52.9%</b>。<br />
            <ScalingDiagram
              compact
              mode="div"
              origA="850"
              origB="1031"
              changeA="−25（−3%）"
              changeB="−31（−3%）"
              newA="825"
              newB="1000"
              result="82.5%"
            />
            <b>② 放缩：</b>(356+5)/(986+14) = 361/1000 = <b>36.1%</b>。<br />
            <span className="correct">答案：52.9%、36.1%、82.5%</span>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <h4>7. 2025 速算总纲：资料分析“除法三分法”</h4>
      <Callout variant="key">
        <b>第一讲 + 总结课核心结论：</b>资料分析里的所有除法，只分<b>三大类</b>，对号入座绝不迷茫：<br />
        ① <b>基期 / 增量类</b>（<code>B÷(1+R)</code> 等）→ <b>415 份数法 / 假设分配法</b>；<br />
        ② <b>比重 / 占比类</b>（分子小分母大，三除三 / 三除四 / 三除五）→ <b>拆分法 / 同向放缩法</b>；<br />
        ③ <b>不规则除法</b>（平均数、倍数等）→ <b>直接直除（分子保三位，要舍同舍、要进同进，不需要四舍五入！）</b>
      </Callout>
      <div className="tw">
        <DataTable>
          <thead><tr><th className="nowrap">除法类别</th><th className="nowrap">首选方法</th><th>操作铁律</th></tr></thead>
          <tbody>
            <tr><td data-label="除法类别" className="nowrap">① 求 A、X（基期/增量）</td><td data-label="首选方法" className="nowrap">415 / 假设分配</td><td data-label="操作铁律">R 像分数走 415，不像或 R&lt;10% 走假设分配</td></tr>
            <tr><td data-label="除法类别" className="nowrap">② 比重（部分÷整体）</td><td data-label="首选方法" className="nowrap">拆分 / 同向放缩</td><td data-label="操作铁律">50%/100% 起步拆，或分母凑整百/千同向放缩</td></tr>
            <tr><td data-label="除法类别" className="nowrap">③ 平均数 / 倍数</td><td data-label="首选方法" className="nowrap">直除</td><td data-label="操作铁律">分子保三位（三除三/四/五），要舍同舍、要进同进</td></tr>
          </tbody>
        </DataTable>
      </div>
    </>
  )
}
