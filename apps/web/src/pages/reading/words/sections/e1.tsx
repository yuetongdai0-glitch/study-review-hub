import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable } from '@/components/content'

/**
 * 补遗一 · 学习与认知（40 词）
 *
 * @returns 该节正文。
 */
export default function S31(): ReactElement {
  return (
    <>
      <Callout variant="key">
              这一组词在辨析索引里只出现过一句话，但<b>真题里以单选、双空形式单独考</b>的频率很高。记法：先看它考的是<b>态度</b>（认真、坚持）、<b>感受</b>（体会、领略），还是<b>专注程度</b>（沉浸、沉溺）。
            </Callout>
      
            <Block>
              <BlockTitle>词表（词 / 释义与侧重 / 例句）</BlockTitle>
              <DataTable>
                <thead><tr><th>词</th><th>释义与侧重</th><th>例句</th></tr></thead>
                <tbody>
                <tr><td data-label="词">一丝不苟</td><td data-label="释义与侧重">做事认真细致，一点也不马虎</td><td data-label="例句">核对账目要一丝不苟，一个小数点都不能错。</td></tr>
                <tr><td data-label="词">锲而不舍</td><td data-label="释义与侧重">不停地雕刻，比喻有恒心、有毅力</td><td data-label="例句">他锲而不舍地投了三十七次稿，终于发表。</td></tr>
                <tr><td data-label="词">坚韧不拔</td><td data-label="释义与侧重">意志坚强、不可动摇</td><td data-label="例句">治沙人靠坚韧不拔的意志，把黄沙变成了林带。</td></tr>
                <tr><td data-label="词">实事求是</td><td data-label="释义与侧重">按照事物的实际情况办事，不夸大不缩小</td><td data-label="例句">汇报要实事求是，不能只报喜不报忧。</td></tr>
                <tr><td data-label="词">谨言慎行</td><td data-label="释义与侧重">说话谨慎、行动小心</td><td data-label="例句">身居要职更应谨言慎行。</td></tr>
                <tr><td data-label="词">小心翼翼</td><td data-label="释义与侧重">举动十分谨慎，一点不敢疏忽</td><td data-label="例句">他小心翼翼地捧着那件瓷器。</td></tr>
                <tr><td data-label="词">身临其境</td><td data-label="释义与侧重">亲身到了那个境地</td><td data-label="例句">这段描写太真实，读者仿佛身临其境。</td></tr>
                <tr><td data-label="词">设身处地</td><td data-label="释义与侧重">设想自己处在别人的地位或境遇中</td><td data-label="例句">处理投诉要设身处地想想群众的难处。</td></tr>
                <tr><td data-label="词">感同身受</td><td data-label="释义与侧重">如同亲身受到一样，多表示体谅与感激</td><td data-label="例句">对受灾群众的处境，我们感同身受。</td></tr>
                <tr><td data-label="词">将心比心</td><td data-label="释义与侧重">拿自己的心去比照别人的心，指换位体谅</td><td data-label="例句">将心比心，谁家没有老人孩子。</td></tr>
                <tr><td data-label="词">推己及人</td><td data-label="释义与侧重">用自己的心思去推想别人的心思</td><td data-label="例句">推己及人，是儒家处理人际关系的起点。</td></tr>
                <tr><td data-label="词">体会</td><td data-label="释义与侧重">体验领会（多指精神、意味）</td><td data-label="例句">工作三年，他才体会到「基层」两个字的重量。</td></tr>
                <tr><td data-label="词">体味</td><td data-label="释义与侧重">仔细品味、体会（多指滋味、意境）</td><td data-label="例句">这句诗要慢慢体味，才觉出余韵。</td></tr>
                <tr><td data-label="词">体察</td><td data-label="释义与侧重">体验观察（多指情况、情绪）</td><td data-label="例句">干部要常下去体察民情。</td></tr>
                <tr><td data-label="词">感悟</td><td data-label="释义与侧重">有所感触而领悟（多指道理）</td><td data-label="例句">这场病让他对「健康」有了新的感悟。</td></tr>
                <tr><td data-label="词">感觉</td><td data-label="释义与侧重">客观事物的个别特性在人脑中的反映</td><td data-label="例句">我感觉今天的风向变了。</td></tr>
                <tr><td data-label="词">感触</td><td data-label="释义与侧重">跟外界事物接触而引起的思想情绪</td><td data-label="例句">看了老照片，他感触很深。</td></tr>
                <tr><td data-label="词">领会</td><td data-label="释义与侧重">领悟理解（多指意图、精神）</td><td data-label="例句">要准确领会文件精神，不能层层加码。</td></tr>
                <tr><td data-label="词">领略</td><td data-label="释义与侧重">了解事物的意义，也指欣赏风光</td><td data-label="例句">在黄山住了三天，才领略到「云海」二字。</td></tr>
                <tr><td data-label="词">沉浸</td><td data-label="释义与侧重">全神贯注于某种境界（多含褒义）</td><td data-label="例句">他沉浸在实验数据里，忘了下班。</td></tr>
                <tr><td data-label="词">沉迷</td><td data-label="释义与侧重">深深地迷恋（多含贬义）</td><td data-label="例句">沉迷短视频，一刷就是半夜。</td></tr>
                <tr><td data-label="词">沉溺</td><td data-label="释义与侧重">陷入不良境地而不能自拔（贬）</td><td data-label="例句">沉溺于过去的成绩，就迈不开下一步。</td></tr>
                <tr><td data-label="词">沉醉</td><td data-label="释义与侧重">深深地陶醉（多指美好的事物）</td><td data-label="例句">他沉醉在那段旋律里，久久没说话。</td></tr>
                <tr><td data-label="词">琢磨</td><td data-label="释义与侧重">反复思考、推敲（zuó mo）</td><td data-label="例句">这句台词他琢磨了整整一周。</td></tr>
                <tr><td data-label="词">捉摸</td><td data-label="释义与侧重">猜测、预料（多用于否定）</td><td data-label="例句">他的脾气实在难以捉摸。</td></tr>
                <tr><td data-label="词">领会贯通</td><td data-label="释义与侧重">（同融会贯通，见辨析六）</td><td data-label="例句">把各章打通，才能领会贯通。</td></tr>
                <tr><td data-label="词">心无二用</td><td data-label="释义与侧重">心思不能同时用在两处</td><td data-label="例句">心无二用，边开会边回消息，两头都做不好。</td></tr>
                <tr><td data-label="词">业精于勤</td><td data-label="释义与侧重">学业靠勤奋才能精深</td><td data-label="例句">业精于勤，荒于嬉，这话现在仍然管用。</td></tr>
                <tr><td data-label="词">不耻下问</td><td data-label="释义与侧重">向学问不如自己的人请教也不觉得丢脸</td><td data-label="例句">老教授不耻下问，连学生的实验记录都一页页看。</td></tr>
                <tr><td data-label="词">不厌其烦</td><td data-label="释义与侧重">不嫌烦琐，耐心地做（褒）</td><td data-label="例句">她反反复复地教，从不厌其烦。</td></tr>
                <tr><td data-label="词">不厌其详</td><td data-label="释义与侧重">不嫌详细，越详细越好</td><td data-label="例句">说明书写得不厌其详，连螺丝型号都标了。</td></tr>
                <tr><td data-label="词">不胜其烦</td><td data-label="释义与侧重">烦琐得使人受不了（贬）</td><td data-label="例句">推销电话一天七八个，他不胜其烦，换了号。</td></tr>
                <tr><td data-label="词">不耻最后</td><td data-label="释义与侧重">不因落在后面而感到羞耻</td><td data-label="例句">不耻最后，只要坚持跑完就是胜利。</td></tr>
                <tr><td data-label="词">温故知新</td><td data-label="释义与侧重">复习旧知识而获得新的理解</td><td data-label="例句">温故知新，老教材年年读都有新发现。</td></tr>
                <tr><td data-label="词">照猫画虎</td><td data-label="释义与侧重">照着猫的样子画老虎，比喻只学表面</td><td data-label="例句">照猫画虎地学标杆，学到的只是形式。</td></tr>
                <tr><td data-label="词">如法炮制</td><td data-label="释义与侧重">照着现成的办法做</td><td data-label="例句">别人成功的路子，不能简单如法炮制。</td></tr>
                <tr><td data-label="词">生吞活剥</td><td data-label="释义与侧重">比喻生硬地搬用别人的理论、经验</td><td data-label="例句">把国外理论生吞活剥，难免水土不服。</td></tr>
                <tr><td data-label="词">一知半解</td><td data-label="释义与侧重">知道得不全面、理解得不透彻</td><td data-label="例句">一知半解就急着发言，最容易被问住。</td></tr>
                <tr><td data-label="词">好为人师</td><td data-label="释义与侧重">喜欢以教育者自居（贬）</td><td data-label="例句">不懂就少说，别好为人师。</td></tr>
                <tr><td data-label="词">不学无术</td><td data-label="释义与侧重">没有学问、没有本领（贬）</td><td data-label="例句">不学无术还想混过去，迟早露馅。</td></tr>
                </tbody>
              </DataTable>
            </Block>
    </>
  )
}
