import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, PointList } from '@/components/content'

/**
 * 三步记词法 + 六大误用陷阱
 *
 * @returns 该节正文。
 */
export default function S1(): ReactElement {
  return (
    <>
      <Callout variant="key">
              <b>这一页怎么用：</b>把雨菲《高频 800 词》的两份底稿合成一本书的样子——<br />
              <b>① 29 讲词群（722 个成语，每词一句例句）</b>：按语义分讲，同一考点的词排在一起；<br />
              <b>② 16 组辨析精讲（64 组易混词）</b>：每组 = 一句话区别 → 侧重表 → 例句对照 → <b>一道题</b>；<br />
              <b>③ 补遗词群 6 个板块（341 个词 / 组）</b>：把只在索引里出现过的词，逐个补上释义与例句；<br />
              <b>④ 高频 62 题专练</b>：从 200 组里挑最高频的，每题一个判据；<br />
              <b>⑤ 全书总索引</b>：<b>成语辨析 200 组 + 实词 60 组 + 比喻词 10 组</b>，一组一行「一句话锁死」；<br />
              <b>⑥ 18 组实词</b>与<b>望文生义 24 例</b>：只讲搭配、只列真义。<br />
              <b>辨析组已经详讲过的词，词群里只留一个跳转入口，不重复说。</b>
            </Callout>
      
            <Block>
              <BlockTitle>1. 三步记词法（每一讲、每一组都照这个顺序走）</BlockTitle>
              <PointList>
                <li><b>第一步：先记「一句话区别」。</b>只回答一个问题——<b>这几个词的差别到底在哪个字上</b>。
                  例：潜移默化＝<b>变了</b>；耳濡目染＝<b>染上了</b>；耳闻目睹＝<b>知道了</b>。</li>
                <li><b>第二步：记一句例句，不记释义。</b>释义是抽象概括，例句是具体场景。考场上你回忆起来的永远是场景。</li>
                <li><b>第三步：用例题反查。</b>做完先别看答案，先问自己「这题考的是<b>侧重</b>还是<b>对象</b>还是<b>褒贬</b>」，再对答案。</li>
              </PointList>
              <Callout variant="tip">
                <b>复习节奏：</b>一天 1 讲词群 + 1 个辨析精讲组（约 25 词 + 4 组词 + 1 题），30 天走完一遍；
                第二遍只看<b>橙色「一句话区别」</b>与<b>「200 组索引」</b>；第三遍只刷<b>例题</b>。
              </Callout>
            </Block>
      
            <Block>
              <BlockTitle>2. 六大误用陷阱（辨析题的六个出题口）</BlockTitle>
              <DataTable>
                <thead><tr><th>陷阱</th><th>怎么考</th><th>典型例子</th></tr></thead>
                <tbody>
                <tr><td data-label="陷阱">望文生义</td><td data-label="怎么考">按字面理解，与真义相反</td><td data-label="典型例子">七月流火（天气转凉）、差强人意（大体满意）、不刊之论（不能改动）、空穴来风（事出有因）</td></tr>
                <tr><td data-label="陷阱">褒贬误用</td><td data-label="怎么考">贬词褒用 / 褒词贬用</td><td data-label="典型例子">无所不至（贬）、处心积虑（贬）、叹为观止（褒）、蔚然成风（褒）</td></tr>
                <tr><td data-label="陷阱">对象误用</td><td data-label="怎么考">适用对象不对</td><td data-label="典型例子">汗牛充栋（只指书）、豆蔻年华（只指少女）、相敬如宾（只指夫妻）、罄竹难书（只指罪恶）</td></tr>
                <tr><td data-label="陷阱">语义重复</td><td data-label="怎么考">与句中某词意思重叠</td><td data-label="典型例子">「更加弥足珍贵」「被人贻笑大方」「让人望其项背」</td></tr>
                <tr><td data-label="陷阱">语法不合</td><td data-label="怎么考">不及物、不能带宾语</td><td data-label="典型例子">「望其项背」多用于否定；「相形见绌」后不能带宾语；「首当其冲」不能当「首先」</td></tr>
                <tr><td data-label="陷阱">谦敬错位</td><td data-label="怎么考">敬辞用于自己 / 谦辞用于他人</td><td data-label="典型例子">蓬荜生辉（谦）、抛砖引玉（谦）、鼎力相助（敬）</td></tr>
                </tbody>
              </DataTable>
            </Block>
      
            <Block>
              <BlockTitle>3. 例题怎么看：原题 vs 仿题</BlockTitle>
              <DataTable>
                <thead><tr><th>标题写法</th><th>含义</th><th>用法</th></tr></thead>
                <tbody>
                <tr><td data-label="标题写法">真题 + 年份地区</td><td data-label="含义">往年<b>公考原题</b>，题目与选项按原卷</td><td data-label="用法">先按考场节奏做，做完再对解析；这类题的选项设置最「毒」</td></tr>
                <tr><td data-label="标题写法">真题改编 · 同考点仿题</td><td data-label="含义">按同一考点<b>改写</b>的仿题，题干换了、考点没换</td><td data-label="用法">用来「定点练」，专治某一个词的错用</td></tr>
                </tbody>
              </DataTable>
              <Callout variant="tip">
                <b>答案与解析默认收起</b>：题干和选项一直摆着，先自己选，选完再点「查看答案与解析」对照——
                上来就读解析，等于白做。<br />
                全页共 <b>176 道例题</b>：29 讲各 1 道（29）+ 16 组辨析各 4 道（64）+ 实词 18 道 + 望文生义 2 道 +
                综合 1 道 + <b>高频 62 题专练</b>（62），另有 6 个补遗板块供查漏。
                其中 <b>9 道是公考原卷</b>（2020 国考副省级、2018 年 421 联考、2021 山东、2021 广西联考、2021 黑龙江、2019 吉林、2018 广东 等），
                其余为同考点仿题。
              </Callout>
            </Block>
      
            <Block>
              <BlockTitle>4. 本页结构（58 个板块 · 176 道例题）</BlockTitle>
              <DataTable>
                <thead><tr><th>部分</th><th>内容</th><th>怎么练</th></tr></thead>
                <tbody>
                <tr><td data-label="部分">词群 · 29 讲</td><td data-label="内容"><b>722 个成语</b>，每词一句例句（另有 115 条跳转索引）</td><td data-label="怎么练">先遮住释义，只看例句猜词；猜错再回头看释义</td></tr>
                <tr><td data-label="部分">辨析精讲 · 16 组</td><td data-label="内容"><b>64 组易混成语</b>，每组一句区别 + 侧重表 + 例句 + 一题</td><td data-label="怎么练">读完区别立刻做题，做完再读一遍区别</td></tr>
                <tr><td data-label="部分">补遗词群 · 6 板块</td><td data-label="内容"><b>341 个词 / 组</b>：学习认知、数量变化、处境对错、实词比喻词、成语剩余、实词剩余组</td><td data-label="怎么练">只在索引里出现过的词，这里补齐例句</td></tr>
                <tr><td data-label="部分">高频 62 题</td><td data-label="内容">从 200 组里挑最高频的，每题一个判据</td><td data-label="怎么练">掐时间刷，错题只记一句错因</td></tr>
                <tr><td data-label="部分">总索引 · 200 组</td><td data-label="内容">原书辨析篇<b>完整 200 组</b>，一组一行「一句话锁死」</td><td data-label="怎么练">遮住右列自测；能说出区别就算过</td></tr>
                <tr><td data-label="部分">总索引 · 实词 60 组</td><td data-label="内容">实词篇完整 60 组 + 比喻类词语 10 组</td><td data-label="怎么练">按「跟人还是跟物」判</td></tr>
                <tr><td data-label="部分">实词 · 18 组</td><td data-label="内容">54 个高频实词，按「搭配」分组</td><td data-label="怎么练">背搭配，不背意思</td></tr>
                <tr><td data-label="部分">望文生义 · 24 例</td><td data-label="内容">最容易按字面理解的成语速查表</td><td data-label="怎么练">考前 10 分钟扫一遍</td></tr>
                </tbody>
              </DataTable>
              <div className="memo">
                <b>一句话总纲：</b>辨析题的答案，八成不在「意思」，而在<b>侧重、对象、褒贬、搭配</b>这四把尺子上。
                拿不准的时候，不要想「这个词什么意思」，而要想「<b>这个词能不能这样用</b>」。
              </div>
            </Block>
    </>
  )
}
