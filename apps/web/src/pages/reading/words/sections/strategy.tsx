import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, Example, ExampleAnswer, ExampleBody, ExampleHeader, ExampleOptions, ExampleQuestion } from '@/components/content'

/**
 * 考场三步辨词法（逻辑填空落笔前的 30 秒）
 *
 * @returns 该节正文。
 */
export default function S58(): ReactElement {
  return (
    <>
      <Callout variant="key">
              <b>第一步：找提示。</b>空处附近一定有一个词、一个分句、一个冒号在「解释」它。
              看到「没有宣传、没有推广」→ 悄然兴起；看到「已成为」→ 当务之急；看到「难以」→ 望其项背。
              <b>空处的答案，永远藏在前后的语境里，不在你的记忆里。</b>
            </Callout>
      
            <Block>
              <BlockTitle>1. 三步辨词法</BlockTitle>
              <DataTable>
                <thead><tr><th>步骤</th><th>动作</th><th>示例</th></tr></thead>
                <tbody>
                <tr><td data-label="步骤">① 找提示</td><td data-label="动作">圈出与空处呼应的词、分句、标点</td><td data-label="示例">「没有宣传，没有推广」→ 指向「悄然」</td></tr>
                <tr><td data-label="步骤">② 定维度</td><td data-label="动作">判断命题人在考哪把尺子：<b>侧重 / 对象 / 褒贬 / 搭配 / 语法</b></td><td data-label="示例">「汗牛充栋」形容商品 → 对象错</td></tr>
                <tr><td data-label="步骤">③ 排干扰</td><td data-label="动作">先排「对象不对」「褒贬不对」的，再比「侧重」</td><td data-label="示例">剩两个近义词时，看<b>谁能带宾语、谁只能作定语</b></td></tr>
                </tbody>
              </DataTable>
              <div className="memo">
                <b>考场口诀：</b>先看搭配对不对，再看对象配不配，最后才比意思近不近。
                <b>八成错题，死在前两步，而不是「不认识这个词」。</b>
              </div>
            </Block>
      
            <Block>
              <BlockTitle>2. 高频「一句口诀」总表（考前 10 分钟扫）</BlockTitle>
              <DataTable>
                <thead><tr><th>易混组</th><th>一句话锁死</th></tr></thead>
                <tbody>
                <tr><td data-label="易混组">潜移默化 / 耳濡目染</td><td data-label="一句话锁死">变了 / 染上了</td></tr>
                <tr><td data-label="易混组">走马观花 / 浮光掠影</td><td data-label="一句话锁死">看得快 / 印象浅</td></tr>
                <tr><td data-label="易混组">层出不穷 / 此消彼长</td><td data-label="一句话锁死">不断出新 / 一涨一落</td></tr>
                <tr><td data-label="易混组">方兴未艾 / 悄然兴起</td><td data-label="一句话锁死">势头正盛 / 无声无息</td></tr>
                <tr><td data-label="易混组">一蹴而就 / 一劳永逸</td><td data-label="一句话锁死">一步就成 / 一劳永逸（都多用于否定）</td></tr>
                <tr><td data-label="易混组">大相径庭 / 截然相反</td><td data-label="一句话锁死">差得远 / 正相反</td></tr>
                <tr><td data-label="易混组">别出心裁 / 独树一帜</td><td data-label="一句话锁死">构思巧 / 风格独立</td></tr>
                <tr><td data-label="易混组">迫在眉睫 / 当务之急</td><td data-label="一句话锁死">形容词 / 名词（作宾语）</td></tr>
                <tr><td data-label="易混组">好大喜功 / 贪大求全</td><td data-label="一句话锁死">爱立大功 / 贪大而全</td></tr>
                <tr><td data-label="易混组">因地制宜 / 因势利导</td><td data-label="一句话锁死">按地点 / 顺趋势</td></tr>
                <tr><td data-label="易混组">望其项背 / 望尘莫及</td><td data-label="一句话锁死">只否定 / 可肯定</td></tr>
                <tr><td data-label="易混组">汗牛充栋 / 琳琅满目</td><td data-label="一句话锁死">只指书 / 多指商品</td></tr>
                <tr><td data-label="易混组">相辅相成 / 相得益彰</td><td data-label="一句话锁死">缺一不可 / 1+1 大于 2</td></tr>
                <tr><td data-label="易混组">本末倒置 / 舍本逐末</td><td data-label="一句话锁死">摆错了 / 主动弃</td></tr>
                <tr><td data-label="易混组">寅吃卯粮 / 杀鸡取卵</td><td data-label="一句话锁死">透支未来 / 毁掉根基</td></tr>
                <tr><td data-label="易混组">泰然自若 / 随遇而安</td><td data-label="一句话锁死">临事不乱 / 到哪都能安</td></tr>
                <tr><td data-label="易混组">猝不及防 / 措手不及</td><td data-label="一句话锁死">事太突然 / 人应对不上</td></tr>
                <tr><td data-label="易混组">实至名归 / 众望所归</td><td data-label="一句话锁死">名副其实 / 人心所向</td></tr>
                <tr><td data-label="易混组">言传身教 / 耳提面命</td><td data-label="一句话锁死">说做一致 / 当面叮嘱</td></tr>
                <tr><td data-label="易混组">启用 / 起用</td><td data-label="一句话锁死">对物 / 对人</td></tr>
                </tbody>
              </DataTable>
            </Block>
      
      <Example>
                <ExampleHeader>综合演练 · 真题改编 · 同考点仿题（三空）</ExampleHeader>
                <ExampleBody>
                  <ExampleQuestion>基层治理千头万绪，最难的是把政策「翻译」成群众听得懂的话。有的干部开会时口若悬河，走进院子就____；有的文件写得工工整整，落到具体一户就____。说到底，治理能力不是纸面上写出来的，而是在一次次面对面商量、一件件琐碎事务里____出来的。</ExampleQuestion>
                  <ExampleOptions><span>A. 无话可说　水土不服　耳濡目染</span><span>B. 手足无措　难以为继　潜移默化</span><span>C. 无言以对　无从下手　一蹴而就</span><span>D. 语塞词穷　难见成效　日积月累</span></ExampleOptions>
                  <ExampleAnswer><b>答案：<span className="correct">D</span></b><br />解析：这是一道综合演练题，三空分别考<b>搭配、程度、侧重点</b>，正好把前面几组的判据串起来。<br />第一空，与「口若悬河」相对，指<b>说不出话</b>，「语塞词穷」语义最贴；「无话可说」是「没什么想说的」，与「不会说」不同；「手足无措」指慌张，不是「说不出」；「无言以对」多指<b>被人问住</b>，语境不合。<br />第二空，「文件写得工整」与「落到一户」对比，说的是<b>看似可行、实际不见效果</b>，「难见成效」最准；「水土不服」多指<b>外来事物不适应本地</b>，对象是人和制度，此处是「方法落地」；「难以为继」指<b>撑不下去</b>，程度过重；「无从下手」指<b>不知从何处开始</b>，与「文件已写好」矛盾。<br />第三空，与「一次次」「一件件」呼应，强调<b>长期积累</b>，用「日积月累」；「耳濡目染」要求<b>用眼看耳听</b>，句中说的是「商量、办事」，不是「看听」；「潜移默化」是<b>方式状语</b>（潜移默化地影响），放在「从……里____出来」中作谓语不合；「一蹴而就」与「一次次」直接矛盾。<br /><b>这道题的正确率不在词认得多少，而在有没有按「搭配 → 对象 → 侧重点」的顺序排。</b></ExampleAnswer>
                </ExampleBody>
              </Example>
      
            
            <Block>
              <BlockTitle>3. 复习与时间安排</BlockTitle>
              <Callout variant="tip">
                <b>逻辑填空单题 40～50 秒。</b>超过 1 分钟还在两个选项间犹豫，说明这题的考点你没抓住，先选一个标记，回头再看。<br />
                <b>每天固定 20 分钟：</b>2 个积累讲（8～10 词）+ 2 个辨析组（含 2 道题）。<br />
                <b>每三天回滚一次：</b>只翻「一句话区别」那一行，能一眼说出差别就算过；说不出的，把那组例句重读一遍。<br />
                <b>错题只记一句话：</b>「我错在把 A 当成了 B」，不要抄整道题。
              </Callout>
              <Callout variant="key">
                <b>复盘表怎么填：</b>每组辨析后面留一行，做错就写「<b>错因维度</b>」——
                是<b>对象</b>（如把汗牛充栋用于商品）、<b>褒贬</b>（如把粉墨登场当褒义）、
                <b>语法</b>（如给相形见绌带宾语）、还是<b>侧重</b>（如把一劳永逸当一蹴而就）。
                维度一归类，你会发现自己的错题其实只有两三类，针对性补两三天就能提上来。
              </Callout>
            </Block>
      
            <Block>
              <BlockTitle>4. 这一页没覆盖到的部分怎么办</BlockTitle>
              <Callout variant="tip">
                雨菲《高频成语 800》原书共 <b>200 组辨析 + 实词篇</b>（约 592 页）。本页已把其中<b>最高频、最容易混</b>的
                32 组辨析、约 160 个积累词、10 组实词、24 个望文生义陷阱完整落地，并把「一词语一句例句、一组词一道题」的结构固定下来。<br />
                后续补录时，只需在对应板块按同样结构追加：<b>一句话区别 → 侧重表 → 例句对照 → 例题</b>，页面风格与检索会自动生效。
              </Callout>
            </Block>
    </>
  )
}
