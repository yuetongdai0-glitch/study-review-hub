import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout } from '@/components/content'

/**
 * 第 10 节 · 第 3 部分
 *
 * @returns 该分节正文。
 */
export default function S10Part3(): ReactElement {
  return (
    <>
            <Block>
        <BlockTitle>补充1. 题面勘误 · 两处印刷错误（《超大杯图推【错误纠正】》）</BlockTitle>
        <p>超大杯单独发过一页《错误纠正》，通篇只有两条，但两条都是<strong>图形本身印错了</strong>的硬伤——不是你不会推，是题目坏了。这两条必须记住，否则会一直怀疑自己的判断。</p>
        <p><b>勘误一（梯度刷题六 · 第五套第21题 · P59）：</b>选项印刷错误，"少了数字"，四个选项里的 1/2/3/4 没印出来。原题选项应为 <b>A.1　B.2　C.3　D.4</b>。题干是「以下 4 个图形中，在图中选择两个点并用直线连接后，能成为轴对称图形的有几个」。</p>
        <p><b>勘误二（梯度刷题三 · 第16题 · P26）：</b>第 <b>⑥</b> 幅图<b>缺了个外框</b>。⑥ 原本应当和 ①③④ 一样带一个正方（梯）形外框；外框一缺，"有框 / 无框"这条规律就被破坏了，所以很多人怎么数都对不上。</p>
        <Callout variant="key">考场经验：遇到"六个图里五个都带外框、偏偏就一个不带"，先怀疑是不是印错了，不要硬凑规律。<br />外框是高频切入点——框点、框内面、框内线、框的边数，都属于"外框类"考法。</Callout>
        <figure className="fig"><svg viewBox="0 0 450.5 161" role="img" aria-label="第六幅图缺失外框示意图">
      <g transform="translate(0,1)">
          <text x={90} y={34} fontSize={13} fill="#1f2937" textAnchor="middle">③ 有外框</text>
          <text x={230} y={34} fontSize={13} fill="#1f2937" textAnchor="middle">④ 有外框</text>
          <text x={370} y={34} fontSize={13} fill="#ef4444" textAnchor="middle">⑥ 缺外框</text>
          <rect x={55} y={46} width={70} height={70} fill="none" stroke="#1f2937" strokeWidth={1.8} />
          <polygon points="70,58 110,58 90,74" fill="none" stroke="#2563eb" strokeWidth={1.8} />
          <polygon points="70,104 110,104 90,88" fill="none" stroke="#2563eb" strokeWidth={1.8} />
          <rect x={195} y={46} width={70} height={70} fill="none" stroke="#1f2937" strokeWidth={1.8} />
          <rect x={215} y={66} width={30} height={30} fill="none" stroke="#2563eb" strokeWidth={1.8} />
          <rect x={335} y={46} width={70} height={70} fill="none" stroke="#ef4444" strokeWidth={1.6} strokeDasharray="5 4" />
          <polygon points="352,108 392,108 384,62 360,62" fill="none" stroke="#1f2937" strokeWidth={1.8} />
          <path d="M367,78 a7,7 0 1,0 0,14" fill="none" stroke="#2563eb" strokeWidth={1.6} />
          <path d="M379,78 a7,7 0 1,1 0,14" fill="none" stroke="#2563eb" strokeWidth={1.6} />
          <text x={90} y={136} fontSize={11.5} fill="#6b7280" textAnchor="middle">矩形框内 上▽下△</text>
          <text x={230} y={136} fontSize={11.5} fill="#6b7280" textAnchor="middle">矩形框内 小矩形</text>
          <text x={370} y={136} fontSize={11.5} fill="#ef4444" textAnchor="middle">梯形内 2 段弧（无框）</text>
        </g>
      </svg><figcaption>图：③④ 为原样，⑥ 的外框被漏印（红色虚线为应补上的外框）</figcaption></figure>
      </Block>
            <Block>
        <BlockTitle>补充2. 图推总框架 · 三句定位法（"完全一样 / 部分一样 / 完全不一样"）</BlockTitle>
        <p>刘义恒讲课反复用的一句话是"<b>没有思路，用宏观；直接定位，用微观</b>"。宏观靠的就是下面这三句：拿到一组图，第一眼只判断"图与图之间像不像"。</p>
        <p><b>第一句 · 完全一样</b>（每一幅都由相同图案组成，只是位置变了）→ 直接进<b>位置</b>：平移、旋转、翻转；如果逐幅比对发现"每次只动一点点"，就是<b>相邻比较</b>。</p>
        <p><b>第二句 · 部分一样</b>（有相同的图案/线条，也有不同的）→ 进<b>样式</b>：黑白运算、加减同异；如果相同图案被"抓"出来了，就是<b>标记</b>。</p>
        <p><b>第三句 · 完全不一样</b>（图案各异、很凌乱）→ 依次看<b>属性</b>（对称 → 曲直 → 开闭）、<b>数量</b>（面 → 笔画 → 点 → 线 → 元素 → 直角）、<b>图形间位置</b>。</p>
        <Callout variant="key">口诀：<b>先看像不像 → 一样走位置、半像走样式、全不像走属性/数量</b>。<br />第二道筛子：<b>只有交点/香蕉状</b>→想笔画、点、面、线；<b>多端点</b>→想一笔画；<b>日字、田字、圆相切</b>→一笔画特征图；<b>直角三角形、十字架、矩形外框</b>→想直角。</Callout>
        <figure className="fig"><svg viewBox="0 0 464 219.1" role="img" aria-label="图推三句定位框架图">
      <g transform="translate(2,5.1)">
          <text x={85} y={30} fontSize={13} fill="#2563eb" textAnchor="middle">完全一样</text>
          <text x={230} y={30} fontSize={13} fill="#10b981" textAnchor="middle">部分一样</text>
          <text x={375} y={30} fontSize={13} fill="#f59e0b" textAnchor="middle">完全不一样</text>
          <rect x={20} y={42} width={130} height={150} rx={6} fill="none" stroke="#2563eb" strokeWidth={1.4} />
          <rect x={165} y={42} width={130} height={150} rx={6} fill="none" stroke="#10b981" strokeWidth={1.4} />
          <rect x={310} y={42} width={130} height={150} rx={6} fill="none" stroke="#f59e0b" strokeWidth={1.4} />
          <text x={30} y={70} fontSize={11.5} fill="#1f2937">位置</text>
          <text x={38} y={92} fontSize={11.5} fill="#6b7280">平移（内 / 外）</text>
          <text x={38} y={114} fontSize={11.5} fill="#6b7280">旋转 · 翻转</text>
          <text x={30} y={136} fontSize={11.5} fill="#1f2937">相邻比较</text>
          <text x={175} y={70} fontSize={11.5} fill="#1f2937">样式（运算）</text>
          <text x={183} y={92} fontSize={11.5} fill="#6b7280">黑白运算</text>
          <text x={183} y={114} fontSize={11.5} fill="#6b7280">加减同异</text>
          <text x={175} y={136} fontSize={11.5} fill="#1f2937">标记</text>
          <text x={320} y={70} fontSize={11.5} fill="#1f2937">属性</text>
          <text x={330} y={92} fontSize={11} fill="#6b7280">对称 · 曲直 · 开闭</text>
          <text x={320} y={114} fontSize={11.5} fill="#1f2937">数量</text>
          <text x={330} y={136} fontSize={11} fill="#6b7280">面 · 线 · 点 · 笔画</text>
          <text x={330} y={158} fontSize={11} fill="#6b7280">元素 · 直角</text>
          <text x={320} y={180} fontSize={11.5} fill="#1f2937">图形间位置</text>
        </g>
      </svg><figcaption>图：三句定位法 → 对应考点分支</figcaption></figure>
      </Block>
    </>
  )
}
