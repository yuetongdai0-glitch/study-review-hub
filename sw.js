/* 由 vite/studyHubBuild.ts 生成，请勿手工修改。build=2.0.4-43ad6559 */
const BUILD = "2.0.4-43ad6559"
const CACHE = 'study-hub-' + BUILD
const PRECACHE_URLS = ["./","./apple-touch-icon.png","./assets/ChoiceSheet-a22hlgJ_.js","./assets/ExamSheet-B8az4ZnG.js","./assets/ReadingPage-CJJ2vKTx.js","./assets/ReadingPage-rNgwksca.css","./assets/antd-AQzudUWU.js","./assets/book-open-BPSzoTBy.js","./assets/chevron-left-DjkNKy21.js","./assets/clipboard-copy-CFuYHG1R.js","./assets/eraser-BdjkSgOC.js","./assets/favicon-C-IDsUmN.ico","./assets/index-6ZsHSeau.css","./assets/index-8oylm0Tu.js","./assets/index-B3CqZe_e.css","./assets/index-B6vEBKsX.js","./assets/index-BC3-XF_b.js","./assets/index-BNBmMabe.css","./assets/index-BZ-pD8OP.css","./assets/index-BqGICU5m.js","./assets/index-BrNAEcg1.css","./assets/index-BsCOgKGE.js","./assets/index-BxrK8T4F.js","./assets/index-ByHyClTA.css","./assets/index-C2uFhwdu.js","./assets/index-C6xQIMgb.js","./assets/index-CCybSW-5.css","./assets/index-CUJhDEGA.css","./assets/index-CkzkNApS.js","./assets/index-CxsHJKe-.js","./assets/index-D14sizuZ.js","./assets/index-D87N9K9K.css","./assets/index-DZ5e4QwC.css","./assets/index-Dit3L5la.js","./assets/index-DizU23KF.js","./assets/index-Dj0km2pK.css","./assets/index-DwAwv-ab.js","./assets/index-Dzb986WU.js","./assets/index-G4VG5oVP.css","./assets/index-IEllqrlq.js","./assets/index-Onuk6Wju.css","./assets/index-P_8mei_9.css","./assets/index-a2PZzt8t.js","./assets/index-q1f9muYv.js","./assets/index-tQTvHkAW.js","./assets/jszip.min-D31sYF15.js","./assets/jszip.min-WoJ8w-oE.js","./assets/pdf-CcZYcL52.js","./assets/pdf.worker.min-C5wbI99M.js","./assets/pdf.worker.min-yatZIOMy.mjs","./assets/react-ConpWw9m.js","./assets/rotate-cw-PyM36bUo.js","./data/cd-challenge/bianxi.json","./data/cd-challenge/case.json","./data/cd-challenge/plan.json","./index.html","./manifest.webmanifest","./pwa-192.png","./pwa-512.png"]

/** 将可能的 redirected 响应重建为干净响应，避免导航模式 manual 下报 ERR_FAILED。 */
async function cleanResponse(response) {
  if (!response || !response.redirected) return response
  const body = await response.blob()
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  })
}

/** 按路径（去除查询参数）构造统一缓存键，避免 _build 参数导致缓存未命中。 */
function cacheKeyFor(urlOrReq) {
  const raw = typeof urlOrReq === 'string' ? urlOrReq : urlOrReq.url
  const u = new URL(raw, self.location.href)
  u.search = ''
  u.hash = ''
  return new Request(u.href, { method: 'GET' })
}

/** 分批容错预缓存，确保断网也能打开所有尚未访问过的懒加载科目。 */
async function precacheAll() {
  const cache = await caches.open(CACHE)
  const batchSize = 8
  for (let i = 0; i < PRECACHE_URLS.length; i += batchSize) {
    const batch = PRECACHE_URLS.slice(i, i + batchSize)
    await Promise.allSettled(
      batch.map(async (rel) => {
        try {
          const target = new URL(rel, self.registration.scope)
          const key = cacheKeyFor(target.href)
          const existing = await cache.match(key)
          if (existing) return
          const fetchUrl = new URL(target.href)
          if (rel === './' || rel.endsWith('.html') || rel.endsWith('.json') || rel.endsWith('.webmanifest')) {
            fetchUrl.searchParams.set('_build', BUILD)
          }
          const resp = await fetch(fetchUrl.href, { cache: 'no-store', credentials: 'same-origin' })
          if (resp.ok && (resp.type === 'basic' || resp.type === 'default')) {
            const clean = await cleanResponse(resp)
            await cache.put(key, clean.clone())
          }
        } catch {
          // 单项预缓存失败静默跳过，绝不阻断 SW 安装。
        }
      })
    )
  }
}

self.addEventListener('install', (event) => {
  // 先缓存核心入口，再后台容错预缓存全部懒加载分包，完成后立即接管。
  event.waitUntil(
    precacheAll().finally(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(
        names.filter((name) => name.startsWith('study-hub-') && name !== CACHE).map((name) => caches.delete(name))
      )
      await self.clients.claim()
      const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      for (const client of clients) {
        client.postMessage({ type: 'STUDY_HUB_SW_ACTIVATED', buildId: BUILD })
      }
    })()
  )
})

self.addEventListener('message', (event) => {
  const data = event.data || {}
  if (data.type === 'STUDY_HUB_SKIP_WAITING') {
    event.waitUntil(self.skipWaiting())
    return
  }
  if (data.type === 'STUDY_HUB_CLEAR') {
    event.waitUntil(
      (async () => {
        const names = await caches.keys()
        await Promise.all(names.map((name) => caches.delete(name)))
        if (event.source) event.source.postMessage({ type: 'STUDY_HUB_CLEARED' })
      })()
    )
  }
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.endsWith('/sw.js')) return

  const isVersion = url.pathname.endsWith('/version.json') || url.pathname.endsWith('/app-version.json')
  const isDocument =
    request.mode === 'navigate' || url.pathname.endsWith('/') || /\.html?$/i.test(url.pathname)
  const isDataJson = url.pathname.includes('/data/') && url.pathname.endsWith('.json')

  // 1) 版本清单永不走缓存：保证更新提示及时准确。
  if (isVersion) {
    event.respondWith(
      fetch(request, { cache: 'no-store', credentials: 'same-origin' })
    )
    return
  }

  // 2) HTML 导航：网络优先（穿透 CDN）+ 离线自动回退缓存入口，彻底消除离线白屏与 ERR_FAILED。
  if (isDocument) {
    const fresh = new URL(url.href)
    fresh.searchParams.set('_build', BUILD)
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE)
        const docKey = cacheKeyFor(new URL('./index.html', self.registration.scope).href)
        try {
          const response = await fetch(fresh.href, { cache: 'no-store', credentials: 'same-origin' })
          if (response.ok) {
            const clean = await cleanResponse(response)
            await cache.put(docKey, clean.clone())
            return clean
          }
          const fallback = (await cache.match(docKey)) || (await cache.match(cacheKeyFor(self.registration.scope)))
          if (fallback) return fallback
          return response
        } catch {
          const fallback = (await cache.match(docKey)) || (await cache.match(cacheKeyFor(self.registration.scope)))
          if (fallback) return fallback
          return new Response('<!doctype html><meta charset="utf-8"><title>离线模式</title><body style="font-family:sans-serif;padding:24px">当前处于离线状态，且本地尚未缓存该页面，请联网后打开一次首页即可离线使用全部内容。</body>', {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          })
        }
      })()
    )
    return
  }

  // 3) 题库 JSON：网络优先 + _build 穿透，断网自动回退缓存。
  if (isDataJson) {
    const fresh = new URL(url.href)
    fresh.searchParams.set('_build', BUILD)
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE)
        const key = cacheKeyFor(request)
        try {
          const response = await fetch(fresh.href, { cache: 'no-store', credentials: 'same-origin' })
          if (response.ok && (response.type === 'basic' || response.type === 'default')) {
            await cache.put(key, response.clone())
          }
          return response
        } catch {
          const hit = await cache.match(key)
          if (hit) return hit
          return new Response('[]', { status: 503, headers: { 'Content-Type': 'application/json' } })
        }
      })()
    )
    return
  }

  // 4) 其余静态资源（带哈希 JS/CSS/图片/清单）：缓存优先，未命中再联网并落盘。
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const key = cacheKeyFor(request)
      const hit = (await cache.match(key)) || (await cache.match(request))
      if (hit) return hit
      try {
        const response = await fetch(request, { credentials: 'same-origin' })
        if (response.ok && (response.type === 'basic' || response.type === 'default')) {
          await cache.put(key, response.clone())
        }
        return response
      } catch {
        return new Response('', { status: 503 })
      }
    })()
  )
})
