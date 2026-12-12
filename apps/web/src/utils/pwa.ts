/**
 * PWA Service Worker 注册与更新协调。
 *
 * 仅在网页生产构建中运行（本地 dev 与 Capacitor 原生壳均跳过），
 * 离线或浏览器不支持时全部静默降级，绝不抛未捕获异常。
 */
import { isNativeApp } from '@/utils/nativeUpdater'

type SwActivatedListener = (buildId: string) => void

let registrationPromise: Promise<ServiceWorkerRegistration | null> | null = null
const listeners = new Set<SwActivatedListener>()
let messageBound = false

/** 判断当前环境是否应启用 PWA Service Worker。 */
export function isPwaSupported(): boolean {
  return (
    import.meta.env.PROD &&
    !__STUDY_HUB_MOBILE__ &&
    !isNativeApp() &&
    typeof window !== 'undefined' &&
    'serviceWorker' in navigator
  )
}

/** 订阅新构建 SW 激活通知（由 sw.js activate 广播）。 */
export function onPwaSwActivated(listener: SwActivatedListener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** 触发一次静默 SW 更新检查（离线时静默跳过）。 */
export async function checkPwaSwUpdate(): Promise<void> {
  if (!isPwaSupported() || !navigator.onLine) return
  try {
    const reg = await (registrationPromise ?? navigator.serviceWorker.getRegistration(import.meta.env.BASE_URL))
    if (reg) await reg.update()
  } catch {
    // 弱网或离线时忽略检查失败，避免控制台红字报错。
  }
}

/**
 * 注册站点 Service Worker 并绑定后台静默更新检查。
 * 多次调用安全幂等。
 */
export function registerPwaServiceWorker(): void {
  if (!isPwaSupported() || registrationPromise) return

  if (!messageBound) {
    messageBound = true
    navigator.serviceWorker.addEventListener('message', (event) => {
      const data = event.data as { type?: string; buildId?: string } | null
      if (data?.type === 'STUDY_HUB_SW_ACTIVATED' && data.buildId) {
        listeners.forEach((fn) => fn(data.buildId!))
      }
    })
  }

  const swUrl = `${import.meta.env.BASE_URL}sw.js`
  registrationPromise = navigator.serviceWorker
    .register(swUrl, {
      scope: import.meta.env.BASE_URL,
      updateViaCache: 'none',
    })
    .then((reg) => {
      // 若已有等待中的新 SW，立即通知接管。
      if (reg.waiting) {
        reg.waiting.postMessage({ type: 'STUDY_HUB_SKIP_WAITING' })
      }
      reg.addEventListener('updatefound', () => {
        const installing = reg.installing
        if (!installing) return
        installing.addEventListener('statechange', () => {
          if (installing.state === 'installed' && navigator.serviceWorker.controller) {
            installing.postMessage({ type: 'STUDY_HUB_SKIP_WAITING' })
          }
        })
      })
      return reg
    })
    .catch(() => null)

  // 切回前台或恢复联网时静默检查 sw.js 是否有新构建。
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void checkPwaSwUpdate()
    }
  })
  window.addEventListener('online', () => {
    void checkPwaSwUpdate()
  })
}
