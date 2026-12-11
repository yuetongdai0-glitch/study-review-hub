import type { ReactElement } from 'react'
import { Block, BlockTitle, Callout, DataTable, PointList } from '@/components/content'
import { MacroPriorityBoard, QuestionFormsBoard } from '../components/VisualBoards'

/**
 * 总览 · 学习地图（3+3 体系 + 出题形式总览 + 15 秒优先级决策板）
 *
 * @returns 该节正文。
 */
export default function S1(): ReactElement {
  return (
    <>
      <Block>
        <BlockTitle>1. 一句话记住“3+3”与考场 15 秒定位</BlockTitle>
        <Callout variant="key">
          拿到一道图推，先问自己一句 —— <b>“图形像不像？”</b>
          <br />
          · <b>像</b>（有一样的图案）→ 看 <b>位置 / 样式 / 标记</b>（3 类）；
          <br />
          · <b>不像</b>（没有一样的图案）→ 看 <b>属性 / 数量 / 图形间位置</b>（3 类）。
          <br />
          <b>3 + 3 = 两条大道、六个路口、三十多个考点。</b>
        </Callout>
        <QuestionFormsBoard />
        <MacroPriorityBoard />
        <DataTable>
          <thead>
            <tr>
              <th>分支</th>
              <th>什么时候走</th>
              <th>往下看什么</th>
              <th>本页章节</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="分支">位置规律</td>
              <td data-label="什么时候走">图形<b>完全一样</b>（或个数递增）</td>
              <td data-label="往下看什么">平移 / 旋转 / 翻转 / 蜗牛与贪吃蛇 / 相邻比较</td>
              <td data-label="本页章节"><a href="#s1">一</a></td>
            </tr>
            <tr>
              <td data-label="分支">样式规律</td>
              <td data-label="什么时候走">图形<b>部分一样</b>（线条、轮廓重合）</td>
              <td data-label="往下看什么">加减同异（优先猜求异）/ 黑白运算</td>
              <td data-label="本页章节"><a href="#s2">二</a></td>
            </tr>
            <tr>
              <td data-label="分支">标记</td>
              <td data-label="什么时候走">图上有<b>1~3 个小黑点、箭头、特殊线条</b></td>
              <td data-label="往下看什么">标记点 / 标记线 / 功能元素连线</td>
              <td data-label="本页章节"><a href="#s2">二</a></td>
            </tr>
            <tr>
              <td data-label="分支">属性规律</td>
              <td data-label="什么时候走">图形<b>各不相同</b>、规则或含 1/2、2/3 曲线</td>
              <td data-label="往下看什么">对称性（大哥）/ 曲直性（二哥）/ 开闭性</td>
              <td data-label="本页章节"><a href="#s3">三</a></td>
            </tr>
            <tr>
              <td data-label="分支">图形间位置</td>
              <td data-label="什么时候走">图形<b>极简（2~4个）、极繁或 1黑+多白</b></td>
              <td data-label="往下看什么">相离 / 包含 / 相交（前置到数量前排查）</td>
              <td data-label="本页章节"><a href="#s3">三</a></td>
            </tr>
            <tr>
              <td data-label="分支">数量规律</td>
              <td data-label="什么时候走">图形<b>很乱</b>、无对称无曲线比例</td>
              <td data-label="往下看什么">面 → 笔画 → 点 → 线 → 元素 → 直角</td>
              <td data-label="本页章节"><a href="#s4">四</a> <a href="#s5">五</a></td>
            </tr>
            <tr>
              <td data-label="分支">空间类</td>
              <td data-label="什么时候走">出现<b>立体图、展开图、剖面</b></td>
              <td data-label="往下看什么">六面体 / 四面体 / 三视图 / 截面 / 立体拼合</td>
              <td data-label="本页章节"><a href="#s6">六</a> <a href="#s7">七</a> <a href="#s8">八</a></td>
            </tr>
            <tr>
              <td data-label="分支">特殊题型</td>
              <td data-label="什么时候走">不规则轮廓、平面拼合、折纸</td>
              <td data-label="往下看什么">公共边排除 / 找最大面与标记 / 平移拼合</td>
              <td data-label="本页章节"><a href="#s9">九</a></td>
            </tr>
            <tr>
              <td data-label="分支">夸夸刷拔高</td>
              <td data-label="什么时候走"><b>2025—2026 新考法与混淆辨析</b></td>
              <td data-label="往下看什么">变色加密 / 首尾线 / 一排一考点 / 复合与提速</td>
              <td data-label="本页章节"><a href="#s11">十一</a></td>
            </tr>
          </tbody>
        </DataTable>
      </Block>
      <Block>
        <BlockTitle>2. 复习路线</BlockTitle>
        <PointList>
          <li><b>第 1 步 · 打底</b>：先学<a href="#s1">位置</a>与<a href="#s2">样式</a>—— 这两类最直观、最容易上手，也是“像”分支的全部。</li>
          <li><b>第 2 步 · 主力</b>：<a href="#s4">数量（面 / 线 / 点）</a>是图推考得最多的一块，必须刷透；接着补<a href="#s5">笔画、元素、直角</a>。</li>
          <li><b>第 3 步 · 属性与黑白块</b>：<a href="#s3">属性规律与图形关系</a>优先级最高（对称轴是大哥），考场想不出规律时第一时间回看它。</li>
          <li><b>第 4 步 · 立体与特殊</b>：<a href="#s6">六面体 + 四面体</a>年年必考，<a href="#s7">三视图与截面</a>、<a href="#s8">立体拼合</a>、<a href="#s9">不规则与平面拼合</a>紧随其后。</li>
          <li><b>第 5 步 · 串讲与拔高</b>：用<a href="#s10">思维导图总复盘</a>打通框架，再刷<a href="#s11">夸夸刷 8 讲新考点精选</a>拿下 2025—2026 命题新变式。</li>
        </PointList>
        <Callout variant="tip">
          本页完整融合<b>刘义恒 3+2 命题思维 10 讲 + 91 页个人笔记 + 夸夸刷 8 讲</b>，
          每道例题均标注真题年份与省份，图形全部手绘为高清晰矢量图（手机端一屏多组对比，放大不失真）。
        </Callout>
      </Block>
    </>
  )
}
