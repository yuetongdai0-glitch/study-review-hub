import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion, PointList } from '@/components/content'
import { Memo, Mnemonic } from '../mem'

/**
 * 四、重大专题速览（会议 · 文件 · 周年）
 *
 * @returns 该节正文。
 */
export default function Sz3(): ReactElement {
  return (
    <>
      <Callout variant="key">专题题的错误选项<b>几乎全是“串台”</b>：把一号文件的词安到经济工作会议上，把“长征 90”安到“抗战 80”上。本节把<b>专题名与专属关键词</b>一一对应。</Callout>
      <Memo title="专题速览：三类归档，一眼定位" sub="看到题干里的专题名，先判断属于会议、文件还是周年，再对号找专属关键词。">
        <Mnemonic
          title="三个会议各管一年"
          hot
          verse={<>中央经济工作会议管<em>明年经济</em>，中央农村工作会议管<em>三农</em>，两会管<em>年度目标</em>。</>}
          note={<>经济工作会议在<b>年底</b>开、定<b>次年</b>基调（财政/货币政策取向就在这里）；农村工作会议定三农重点；两会审议<b>政府工作报告</b>，公布 GDP、CPI、就业三个数。</>}
        />
        <Mnemonic
          title="三份文件各管一域"
          verse={<>一号文件管<em>三农</em>，十五五建议管<em>五年</em>，新质生产力意见管<em>产业</em>。</>}
          note={<>一号文件连续多年聚焦三农；十五五建议是<b>规划建议</b>（不是规划纲要）；新质生产力对应“科技创新和产业创新深度融合”。</>}
        />
        <Mnemonic
          title="三个周年别串"
          verse={<>抗战 <em>80</em>（2025）、长征 <em>90</em>（2026）、建党 <em>105</em>（2026）。</>}
          note={<>算法：1945+80、1936+90、1921+105。周年题最常把“90”和“80”对调，或把长征写成“胜利 80 周年”。</>}
        />
      </Memo>

      <Block>
        <BlockTitle>1. 会议类：经济工作会议 · 农村工作会议 · 两会</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>专题</th><th>定位</th><th>专属关键词</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="专题"><b>中央经济工作会议</b></td><td data-label="定位">年底召开，部署<b>次年</b>经济工作</td><td data-label="专属关键词">宏观调控取向（财政政策 / 货币政策）、扩大内需、新质生产力、防范化解重点领域风险</td></tr>
            <tr><td data-label="专题"><b>中央农村工作会议</b></td><td data-label="定位">年底召开，部署次年<b>三农</b>工作</td><td data-label="专属关键词">粮食安全、耕地保护、乡村振兴、农民增收、学习运用“千万工程”经验</td></tr>
            <tr><td data-label="专题"><b>2026 年全国两会</b></td><td data-label="定位">3 月，审议<b>政府工作报告</b></td><td data-label="专属关键词">GDP 增速目标、CPI 目标、城镇新增就业、赤字率；“十五五”开局之年</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="warn"><b>“两会”不等于“党代会”：</b>两会＝<b>全国人大</b>＋<b>全国政协</b>；政府工作报告由<b>国务院总理</b>向全国人大作，不是总书记或政协主席作。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题22 · 谁作政府工作报告</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于 2026 年全国两会，下列说法正确的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 政府工作报告由国务院总理向全国人大作</li>
              <li><b>B.</b> 政府工作报告由全国政协主席作</li>
              <li><b>C.</b> 两会即党的全国代表大会</li>
              <li><b>D.</b> 两会每年 10 月召开</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查全国两会的构成、召开时间与议程主体：A 项准确，国务院作为最高国家权力机关的执行机关，由总理向全国人大作政府工作报告。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">B 错，全国政协主席作全国政协常委会工作报告；C 错，两会是指全国人大与全国政协会议，不是党的全国代表大会；D 错，全国两会固定在每年 <b>3 月</b>召开。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 A 项正确。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 文件类：一号文件 · 十五五 · 新质生产力 · 党建思想</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>文件 / 专题</th><th>主体 / 定位</th><th>专属关键词</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="文件 / 专题"><b>中央一号文件</b></td><td data-label="主体 / 定位">连续聚焦<b>三农</b></td><td data-label="专属关键词"><b>粮食安全 + 乡村振兴 + 农民增收</b>；看到“三农”“耕地”“种业”先想它</td></tr>
            <tr><td data-label="文件 / 专题"><b>“十五五”规划建议</b></td><td data-label="主体 / 定位">党的全会通过（<b>建议 ≠ 纲要</b>）</td><td data-label="专属关键词">建议由<b>党的全会</b>通过，纲要由<b>全国人大</b>批准（最高频设错点）</td></tr>
            <tr><td data-label="文件 / 专题"><b>《加快农业农村现代化“十五五”规划》</b></td><td data-label="主体 / 定位">农业农村五年专项规划</td><td data-label="专属关键词">与中央一号文件互为表里，落细五年农业农村目标</td></tr>
            <tr><td data-label="文件 / 专题"><b>新质生产力</b></td><td data-label="主体 / 定位">产业与科技核心命题</td><td data-label="专属关键词">特点是<b>创新</b>、关键在<b>质优</b>、本质是<b>先进生产力</b>；科技创新与产业创新深度融合</td></tr>
            <tr><td data-label="文件 / 专题"><b>习近平党建思想</b></td><td data-label="主体 / 定位">管党治党指导思想</td><td data-label="专属关键词">与《求是》“管党治党”系列文章同源</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="tip"><b>“建议 / 纲要 / 规划”三级别：</b>党的全会 → <b>建议</b>；国务院编制并提请全国人大批准 → <b>纲要</b>；部委/地方 → <b>专项/地方规划</b>。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题23 · 建议与纲要</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>关于“十五五”规划，下列说法正确的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 《建议》由全国人民代表大会审议通过</li>
              <li><b>B.</b> 《建议》由党的中央全会通过，《纲要》由全国人大批准</li>
              <li><b>C.</b> 《建议》就是《纲要》</li>
              <li><b>D.</b> 五年规划由国务院单独决定，无需人大批准</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查五年规划制定流程中党政机关职责分工：先由党的中央全会审议通过《建议》，再由国务院据此编制《纲要》提请全国人大审查批准，B 项正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">A 错，《建议》由党的中央全会通过；C 错，《建议》与《纲要》制定主体与效力层次均不同；D 错，国民经济和社会发展五年规划纲要须经<b>全国人大</b>审查批准。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 B 项正确。<span className="ans-pill">答案：B</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>3. 周年类：抗战 80 · 长征 90 · 建党 105</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>周年</th><th>时间</th><th>必背事实</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="周年"><b>抗战胜利 80 周年</b></td><td data-label="时间">2025 年 9 月 3 日</td><td data-label="必背事实"><b>14 年</b>抗战（1931—1945）；<b>九一八</b>是起点、<b>七七事变</b>是全民族抗战起点；<b>9 月 3 日</b>为胜利纪念日</td></tr>
            <tr><td data-label="周年"><b>长征胜利 90 周年</b></td><td data-label="时间">2026 年 10 月</td><td data-label="必背事实">1936 年 10 月<b>三大主力会师</b>（甘肃会宁、将台堡）；1934 年 10 月出发；<b>遵义会议</b>是生死攸关的转折点</td></tr>
            <tr><td data-label="周年"><b>建党 105 周年</b></td><td data-label="时间">2026 年 7 月 1 日</td><td data-label="必背事实">1921 年<b>中共一大</b>（上海→嘉兴南湖）；<b>伟大建党精神</b>：坚持真理、坚守理想，践行初心、担当使命，不怕牺牲、英勇斗争，对党忠诚、不负人民</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="warn"><b>两个“起点”别混：</b>九一八事变＝<b>中国局部抗战</b>与 14 年抗战的<b>起点</b>；七七事变＝<b>全民族抗战</b>的起点。选项常把“全民族抗战开始”安到九一八上。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题24 · 长征与抗战</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>下列关于党史事件的表述，正确的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 长征胜利 90 周年对应的标志性事件是三大主力会师</li>
              <li><b>B.</b> 九一八事变标志着全民族抗战的开始</li>
              <li><b>C.</b> 遵义会议是长征的起点</li>
              <li><b>D.</b> 建党 105 周年对应 2025 年</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查重大党史纪念周年及标志性节点：1936 年 10 月红军三大主力会师标志长征胜利结束，至 2026 年恰为 90 周年，A 项正确。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">B 错，九一八事变（1931）是局部抗战和 14 年抗战的起点，<b>七七事变</b>（1937）才是全民族抗战的起点；C 错，长征起点是 1934 年 10 月从瑞金等地出发，遵义会议是生死攸关的转折点；D 错，1921+105＝<b>2026 年</b>。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">只有 A 项正确。<span className="ans-pill">答案：A</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>4. 2026 新年贺词：一张成绩单 + 一个定位</BlockTitle>
        <PointList>
          <li>发表时间：<b>2025 年 12 月 31 日</b>。定调：<b>2025 年是“十四五”收官之年</b>，<b>2026 年是“十五五”开局之年</b>。</li>
          <li><b>经济总量</b>：连续跨越新关口，<b>预计达到 140 万亿元</b>。</li>
          <li><b>纪念</b>：隆重纪念<b>中国人民抗日战争暨世界反法西斯战争胜利 80 周年</b>；<b>设立台湾光复纪念日</b>。</li>
          <li><b>科技与工程</b>：人工智能大模型、<b>芯片自主研发新突破</b>、<b>天问二号</b>开启“追星”之旅、<b>雅下水电工程</b>开工、首艘<b>电磁弹射型航母</b>正式入列、人形机器人、无人机。</li>
          <li><b>民生</b>：新就业群体权益保障、<b>适老化改造</b>、<b>育儿家庭每月多 300 元补贴</b>。</li>
          <li><b>外交与开放</b>：<b>上合组织天津峰会</b>、<b>全球妇女峰会</b>、<b>海南自贸港全岛封关运作</b>、宣布新一轮<b>国家自主贡献</b>、继“三大倡议”后提出<b>全球治理倡议</b>。</li>
          <li><b>港澳台</b>：出席<b>全运会</b>开幕式（粤港澳三地）；“一国两制”；祖国统一的历史大势不可阻挡。</li>
          <li><b>党建</b>：贯彻<b>中央八项规定精神</b>学习教育；继续回答好延安<b>“窑洞之问”</b>。</li>
        </PointList>
        <Callout variant="warn"><b>新年贺词 ≠ 政府工作报告：</b>贺词讲<b>成绩与信心</b>（如“140 万亿元”总量预计），报告讲<b>预期指标与政策任务</b>（如 GDP 增速目标）。<br /><b>通用做题顺序：</b>先认<b>场合</b>（哪场会/哪份文件），再认<b>对象</b>（三农/经济/党建/外交），前两步就能排除多数串台项。</Callout>
      </Block>
      <Example>
        <ExampleHeader>📝 例题25 · 场合与对象要对应</ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>下列“场合—内容”对应<b>不正确</b>的是（　）。</ExampleQuestion>
          <ExampleOptions>
            <ul className="ex-opts ex-opts-1">
              <li><b>A.</b> 中央一号文件——三农工作</li>
              <li><b>B.</b> 中央经济工作会议——次年经济工作基调</li>
              <li><b>C.</b> 新年贺词——公布 GDP 增速目标</li>
              <li><b>D.</b> 全国卫生与健康大会——健康中国建设</li>
            </ul>
          </ExampleOptions>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step"><span className="st-k">定位</span><div className="st-v">考查重大会议、文件与核心主题的对应关系；A、B、D 均准确匹配各自领域的专题定位。</div></div>
              <div className="ex-step"><span className="st-k st-warn">排错</span><div className="st-v">C 错：年度 GDP 增速、赤字率、就业等预期目标在每年 3 月全国两会的<b>《政府工作报告》</b>中公布；新年贺词只回顾过去一年总量成绩并作新年展望，不公布增速目标。</div></div>
              <div className="ex-step"><span className="st-k st-ans">结论</span><div className="st-v">对应不正确的是 C 项。<span className="ans-pill">答案：C</span></div></div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <div className="jingle">
        <div className="jt">专题速览 · 一句话总结</div>
        <b>会议看“管什么”、文件看“谁通过”、周年看“加多少”；先认场合再认对象，最后才核细节。</b>
      </div>
    </>
  )
}
