import type { ReactElement } from 'react'

/**
 * 速记口诀：考前 5 分钟速扫 33555、264111、逻辑填空四维度与终极原则。
 *
 * @returns 该节正文。
 */
export default function S10(): ReactElement {
  return (
    <>
      <p className="sec-desc">
        <b>使用方式：</b>考前 5 分钟快速通览全表，把「文段结构抓手」「选项排错尺子」与「逻辑填空四维」一次性调出。
      </p>

      <div className="framework-box" data-label="中心理解 · 33555">
        <table>
          <thead>
            <tr>
              <th>代号</th>
              <th>内容</th>
              <th>速记要点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>3</b></td>
              <td data-label="内容">三类文段</td>
              <td data-label="速记要点">说理选对策/观点、科普选中性客观、新闻突出一个「新」</td>
            </tr>
            <tr>
              <td><b>3</b></td>
              <td data-label="内容">三个关键信息</td>
              <td data-label="速记要点">高频词定主题、主体必须一致、首句定全文方向</td>
            </tr>
            <tr>
              <td><b>5</b></td>
              <td data-label="内容">五种引出话题</td>
              <td data-label="速记要点">开门见山、转折对比、背景略读、由大引小、设问引出</td>
            </tr>
            <tr>
              <td><b>5</b></td>
              <td data-label="内容">五种对策表达</td>
              <td data-label="速记要点">祈使建议、禁止型、逻辑关联词、必要条件、语义表对策</td>
            </tr>
            <tr>
              <td><b>5</b></td>
              <td data-label="内容">五种行文结构</td>
              <td data-label="速记要点">后对策、前对策、总分/分总、并列/大并列、二层结构</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="framework-box" data-label="选项分析 · 264111">
        <table>
          <thead>
            <tr>
              <th>代号</th>
              <th>内容</th>
              <th>速记要点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>2</b></td>
              <td data-label="内容">两出处（不选）</td>
              <td data-label="速记要点">重点前/否定层（转折前、「不是…而是…」的「不是」）、例子/论证/背景</td>
            </tr>
            <tr>
              <td><b>6</b></td>
              <td data-label="内容">六有误（排错）</td>
              <td data-label="速记要点">片面、杂糅、下定义、绝对化、无中生有、本身有误</td>
            </tr>
            <tr>
              <td><b>4</b></td>
              <td data-label="内容">四大类（选对）</td>
              <td data-label="速记要点">历程看时间轴、区别看双主语、原因看果因、具体看「12345」层次</td>
            </tr>
            <tr>
              <td><b>1</b></td>
              <td data-label="内容">一正确</td>
              <td data-label="速记要点">并列结构优先选「A 且 B」概括全面项</td>
            </tr>
            <tr>
              <td><b>1</b></td>
              <td data-label="内容">一比较</td>
              <td data-label="速记要点">都能对应时，具体精准优于空泛万能</td>
            </tr>
            <tr>
              <td><b>1</b></td>
              <td data-label="内容">一验证</td>
              <td data-label="速记要点">二选一纠结时，按选项反推文段结构检验</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="framework-box" data-label="逻辑填空 · 四维度">
        <table>
          <thead>
            <tr>
              <th>维度</th>
              <th>核心抓手</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>词义辨析</b></td>
              <td data-label="核心抓手">固定搭配 + 程度轻重 + 感情色彩 + 语法主被动 + 主体数量</td>
            </tr>
            <tr>
              <td><b>词句对应</b></td>
              <td data-label="核心抓手">深层逻辑呼应（因果/递进/转折/解释），不机械找字面重复</td>
            </tr>
            <tr>
              <td><b>揣摩意图</b></td>
              <td data-label="核心抓手">作者想表达什么态度 + 对象自身具备什么本质属性</td>
            </tr>
            <tr>
              <td><b>实用技巧</b></td>
              <td data-label="核心抓手">比喻一致 + 语体色彩得体 + 熟语成语提示 + 从易空入手</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="framework-box" data-label="考场终极纪律">
        <ul className="check">
          <li><b>词语积累是根本，技巧只是提速工具。</b></li>
          <li><b>重在理解逻辑对应，不靠「读着顺口」盲选。</b></li>
          <li><b>优先看正确选项为何贴合语境，少钻干扰项死胡同。</b></li>
          <li><b>遇到生词务必查词典释义与地道例句，不能只看简短解析。</b></li>
          <li><b>保持客观理性、对比择优，不带主观脑补解题！</b></li>
        </ul>
      </div>

      <div className="summary-foot">先定结构抓重心，再凭逻辑排硬伤，二选一对比择优！</div>
    </>
  )
}
