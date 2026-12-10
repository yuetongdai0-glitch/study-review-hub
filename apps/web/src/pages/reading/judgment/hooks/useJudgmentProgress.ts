import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'study-hub:judgment:progress:v1'

export type ProgressItem = {
  id: string
  stage: string
  label: string
}

export const PROGRESS_ITEMS: ProgressItem[] = [
  { id: 'core', stage: '地基', label: '底层心法：严谨性 / 形式性 / 核心词“有些”' },
  { id: 'm1-props', stage: '模块一', label: '1.1–1.4 基础命题：直言 / 联言 / 选言 / 假言（翻译 + 逆否 + 矛盾）' },
  { id: 'm1-contra', stage: '模块一', label: '1.5 直接找矛盾：知假求真 / 知真求假（单句与多句串联）' },
  { id: 'm1-comp', stage: '模块一', label: '1.6 综合推理：确定信息 → 数量限定 → 假设四种情况 / 二难推理' },
  { id: 'm1-truth', stage: '模块一', label: '1.7 真假话：反对秒杀 / 冠军模型 / 半对半错 / 一找二绕三回' },
  { id: 'm1-syl', stage: '模块一', label: '1.8 三段论：结论型画图法 + 前提型四条排除 / 拆分结论 / 句式转换' },
  { id: 'm1-plain', stage: '模块一', label: '1.9 朴素逻辑：列表 / 连线 / 画图 / 假设 + 六大套路题型' },
  { id: 'm1-multi', stage: '模块一', label: '1.10–1.11 一拖N（有序/无序/代入/蒙猜）+ 万金油排除代入法' },
  { id: 'm2-base', stage: '模块二', label: '2.1–2.2 加强削弱底层框架 + 因果论证五大武器与边界条件' },
  { id: 'm2-model', stage: '模块二', label: '2.3–2.4 十一种论证模型秒杀 + 一般型兜底策略' },
  { id: 'm2-sub', stage: '模块二', label: '2.5 四大小题型：前提 / 解释 / 结论 / 评价型（含九大谬误）' },
  { id: 'm3-def', stage: '模块三', label: '3.1–3.2 定义判断：八大要点 + 多定义策略 + 快读技巧' },
  { id: 'cheat', stage: '冲刺', label: '口诀速记卡能不看书完整默写' },
  { id: 'workflow', stage: '冲刺', label: '考场做题顺序与时间预算已完成真题套卷演练' },
]

function readChecked(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object') return parsed as Record<string, boolean>
  } catch {
    // 忽略本地存储异常
  }
  return {}
}

/**
 * 判断推理学习进度持久化 Hook。
 *
 * @returns 已勾选状态、统计与操作方法。
 */
export function useJudgmentProgress() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => readChecked())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
    } catch {
      // 忽略写入失败
    }
  }, [checked])

  const toggle = useCallback((id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const reset = useCallback(() => {
    setChecked({})
  }, [])

  const doneCount = PROGRESS_ITEMS.filter((item) => checked[item.id]).length
  const totalCount = PROGRESS_ITEMS.length
  const percent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0

  return {
    items: PROGRESS_ITEMS,
    checked,
    doneCount,
    totalCount,
    percent,
    toggle,
    reset,
  }
}
