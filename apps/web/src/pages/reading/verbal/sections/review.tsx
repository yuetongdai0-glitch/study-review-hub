import type { ReactElement } from 'react'
import { Card } from '@/components/content'

/**
 * 复盘方法：刷题与复盘的时间分配、分题型复盘动作及二次重做策略。
 *
 * @returns 该节正文。
 */
export default function S9(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>核心纪律：</b>做题与复盘时间比控制在 <b>1:2 ～ 1:3</b>。复盘不是核对对错就结束，而是把每一道题的“结构定位”与“选项设错点”走通。
      </p>

      <div className="highlight">
        <strong>建议配比：</strong>片段阅读 20 题复盘约 30～60 分钟；逻辑填空 20 题复盘约 1.5～2 小时（查清选项全部近义词）。
      </div>

      <Card>
        <div className="card-title">一、片段阅读复盘四步</div>
        <ul className="check">
          <li><b>还原结构：</b>用句号划斜线重新分层，检验自己当时套的结构对不对。</li>
          <li><b>定位设错：</b>标记自己选错的干扰项具体犯了“两出处”还是“六有误”的哪一条。</li>
          <li><b>存疑查原文：</b>答案拿不准时回看题干关键句与主体是否一致，不硬背解析。</li>
          <li><b>舍弃烂题：</b>明显牵强或争议过大的偏题怪题果断跳过，不消耗情绪。</li>
        </ul>
      </Card>

      <Card>
        <div className="card-title">二、逻辑填空复盘四步</div>
        <ul className="check">
          <li><b>全选项吃透：</b>不仅搞懂正确选项，要把 4 个选项里的生词和干扰词都查明白。</li>
          <li><b>近义词对比建库：</b>把题里同组近义词按“侧重 / 对象 / 褒贬 / 搭配”记进自己的辨析本。</li>
          <li><b>记例句不背抽象释义：</b>查词典里的地道例句，记住这个词在什么语境下自然出现。</li>
          <li><b>定期回滚：</b>高频错词隔天只看“一句话区别”快速过一遍。</li>
        </ul>
      </Card>

      <Card>
        <div className="card-title">三、错题归因与“盲改二刷法”</div>
        <table>
          <thead>
            <tr>
              <th>环节</th>
              <th>具体做法</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>错因分类</b></td>
              <td data-label="具体做法">区分是“粗心看漏设问/否定词”“结构找偏”还是“词义/搭配没掌握”。</td>
            </tr>
            <tr>
              <td><b>抓核心拉分题</b></td>
              <td data-label="具体做法">正确率 <b>30%～60%</b> 的中高难度题最拉差距，当成母题重点琢磨；极低正确率偏题少纠结。</td>
            </tr>
            <tr>
              <td><b>盲改二刷法</b></td>
              <td data-label="具体做法">第一遍只核对“哪几题错了”，先不看答案；换思路重选一次后再对解析，对比两次思考差异，把正确路径固化下来。</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </>
  )
}
