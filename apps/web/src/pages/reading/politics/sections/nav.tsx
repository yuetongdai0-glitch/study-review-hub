import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, PointList } from '@/components/content'

/**
 * 资料地图 + 考情 + 三遍法
 *
 * @returns 该节正文。
 */
export default function S1(): ReactElement {
  return (
    <>
      <Callout variant="key">
        <b>一句话总纲：</b>常识不是「背得多」，而是<b>背得准</b>。本模块所有结论整合自《理论讲练》《消化清单》《排坑手册》核心体系，凡是易「偷换关键词」的考点，都在<b>二十一、易混排坑对照表</b>集中列出。<br />
        <b>时政拓展：</b>「十五五」规划建议、2026 政府工作报告与全年时政热点已独立为站内<b>「时政」</b>模块，可与本模块联动复习。
      </Callout>
      <Block>
        <BlockTitle>1. 资料地图：各模块怎么配合用</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>资料</th><th>体量</th><th>用法</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="资料">《理论讲练》政治理论&amp;常识判断</td><td data-label="体量">292 页</td><td data-label="用法"><b>主教材</b>：考点精析 → 母题特训，按本模块顺序通读</td></tr>
            <tr><td data-label="资料">《消化清单》</td><td data-label="体量">167 页</td><td data-label="用法"><b>填空自测</b>：同一考点挖空，检验是否真记住（可切上方「自测模式」）</td></tr>
            <tr><td data-label="资料">《排坑手册》政治理论</td><td data-label="体量">28 页</td><td data-label="用法"><b>最高性价比</b>：全是「错一个词」的判断题，考前集中看 <b>二十一</b></td></tr>
            <tr><td data-label="资料">笔记 1–21 / 政治理论笔记 1–10</td><td data-label="体量">框架板书</td><td data-label="用法">各节开头「记忆卡」已提炼框架图，适合二轮回忆</td></tr>
            <tr><td data-label="资料">专项提升笔记 1–4 / 政治专项提升笔记 1–2</td><td data-label="体量">补漏专训</td><td data-label="用法"><b>补漏专用</b>：含做题法、党史冷门会议、宪法细节、许可四分、财产犯罪四分 → 已收进 <b>二十三</b></td></tr>
            <tr><td data-label="资料">十五五规划建议 / 2026 两会 / 一号文件 / 农业农村现代化规划</td><td data-label="体量">政策专题</td><td data-label="用法">→ 已归入独立<b>「时政」</b>模块（主题·根本目的·总抓手 + 2030/2035 指标）</td></tr>
            <tr><td data-label="资料">2026 时政热点 + 抗战胜利 80 周年专题</td><td data-label="体量">时政与冲刺</td><td data-label="用法">→ 时政归入<b>「时政」</b>模块 + 抗战两阶段收进 <b>七、近现代与党史</b></td></tr>
            <tr><td data-label="资料">各科刷题卷（文史/科技/法律/经济地理/习思想/马原）</td><td data-label="体量">专题刷题</td><td data-label="用法">三轮刷题，错题回填对应章节与排坑表</td></tr>
          </tbody>
        </DataTable>
      </Block>
      <Block>
        <BlockTitle>2. 考情：常识到底考什么、怎么给分</BlockTitle>
        <PointList>
          <li><b>国考（副省/地市）常识判断 20 题</b>，政治理论（2025 年起单列）约 10 题，常识判断约 10 题。</li>
          <li><b>事业单位 / 公基</b>：政治理论 + 法律 + 文史 + 科技 + 经济地理，题量更大、更偏记忆。</li>
          <li><b>命题趋势</b>：① 政治理论重「原文关键词」；② 法律重「数字与主体」；③ 科技重「生活解释」；④ 文史重「顺序与对应」。</li>
          <li><b>性价比排序</b>（同样 1 小时，提分从高到低）：政治理论 ＞ 法律 ＞ 科技生活 ＞ 经济 ＞ 地理 ＞ 文学。</li>
        </PointList>
        <Callout variant="tip">常识不设「不会就算」的题：<b>四个选项里至少两个能靠关键词排除</b>，「背关键词」比「背整段」重要得多。</Callout>
      </Block>
      <Block>
        <BlockTitle>3. 三遍法：本页怎么带你学</BlockTitle>
        <PointList>
          <li><b>第一遍（框架 · 3 天）</b>：只看每个模块的<b>加粗结论</b>与表格，目标是「知道有哪几块、每块的骨架」。</li>
          <li><b>第二遍（排坑 · 7 天）</b>：切换顶部「自测模式」做每节例题，错题立刻回看上面对应条文，并在 <b>二十一</b> 的对照表里标重点。</li>
          <li><b>第三遍（数字 · 3 天）</b>：只背 <b>二十、数字速记</b> 与 <b>二十一、排坑表</b>，这两节是全页的「考前 30 分钟」；<b>二十三</b> 的做题法在考前再过一遍。</li>
          <li><b>第四遍（时政 · 1 天）</b>：进入站内<b>「时政」</b>模块，按「事件 + 关键词」定位，不背整段。</li>
          <li><b>每天固定动作</b>：新学 1 节 → 当天例题全做 → 睡前合上页面口述 5 个核心关键词。</li>
        </PointList>
      </Block>
      <Block>
        <BlockTitle>4. 背什么、不背什么（重要）</BlockTitle>
        <DataTable>
          <thead>
            <tr className="thead-row"><th>必须精确背</th><th>理解即可</th></tr>
          </thead>
          <tbody>
            <tr><td data-label="必须精确背">「第一/唯一/根本/核心/前提/标志」这类定位词</td><td data-label="理解即可">政策背景、意义阐述、大段论述</td></tr>
            <tr><td data-label="必须精确背">法律里的年龄、期限、数额、主体</td><td data-label="理解即可">法条原文的修饰语</td></tr>
            <tr><td data-label="必须精确背">历史事件的<b>顺序</b>与<b>人物—作品</b>对应</td><td data-label="理解即可">事件细节过程</td></tr>
            <tr><td data-label="必须精确背">科技原理的「一句话解释」</td><td data-label="理解即可">公式推导</td></tr>
          </tbody>
        </DataTable>
        <Callout variant="warn">最容易失分的地方不是「没背过」，而是<b>把 A 的定位词安到 B 头上</b>（如「根本领导制度」与「根本政治制度」）。这正是排坑表存在的意义。</Callout>
      </Block>
    </>
  )
}
