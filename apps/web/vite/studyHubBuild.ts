import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'

const here = dirname(fileURLToPath(import.meta.url))
const webRoot = resolve(here, '..')

/**
 * 从 routePaths.ts 提取全部业务路由。
 *
 * @returns 形如 ['/quantitative', '/tools/scratchpad'] 的路径数组。
 * @remarks 以源码为唯一事实来源，避免构建脚本另维护一份路由清单后与页面脱节。
 */
function readRoutePaths(): string[] {
  const source = readFileSync(join(webRoot, 'src/router/routePaths.ts'), 'utf8')
  const matches = source.matchAll(/^\s{2}\w+:\s*'([^']+)'/gm)
  const paths = [...matches].map((item) => item[1])
  return paths.filter((path) => path.startsWith('/'))
}

/**
 * 生成离线可用且及时更新的 PWA Service Worker 源码。
 *
 * 策略设计：
 * 1. 安装期静默预缓存整站入口、所有路由懒加载 chunk 与题库 JSON（分批容错，单项失败绝不阻断安装）。
 * 2. HTML 导航与题库 JSON 走「网络优先 + _build 穿透 CDN + 离线回退缓存」：有网秒拿最新，断网零白屏。
 * 3. 带内容哈希的 JS/CSS/图标走「缓存优先 + 联网回填」：跨构建按桶隔离，新构建激活即清理旧桶。
 * 4. version.json 始终直连网络（no-store），确保版本检测及时准确。
 *
 * @param buildId 构建号。
 * @param precacheUrls 预缓存相对路径列表。
 * @returns worker 代码。
 */
function workerSource(buildId: string, precacheUrls: string[]): string {
  return `/* 由 vite/studyHubBuild.ts 生成，请勿手工修改。build=${buildId} */
const BUILD = ${JSON.stringify(buildId)}
const CACHE = 'study-hub-' + BUILD
const PRECACHE_URLS = ${JSON.stringify(precacheUrls)}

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
    request.mode === 'navigate' || url.pathname.endsWith('/') || /\\.html?$/i.test(url.pathname)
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
`
}

/**
 * 收集 public 目录下全部文件路径。
 */
async function collectPublicFiles(dir: string): Promise<string[]> {
  if (!dir || !existsSync(dir)) return []
  const entries = await readdir(dir, { withFileTypes: true })
  const files: string[] = []
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await collectPublicFiles(full)))
    else if (entry.isFile()) files.push(full)
  }
  return files.sort()
}

export function studyHubBuild(options: { base: string; mobile: boolean }): Plugin {
  let outDir = 'dist'
  let publicDir = ''
  let version = '0.0.0'
  const isMobile = options.mobile
  let buildId = ''

  return {
    name: 'study-hub-build',
    apply: 'build',

    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
      publicDir = config.publicDir
      const pkg = JSON.parse(readFileSync(join(config.root, 'package.json'), 'utf8')) as { version?: string }
      version = pkg.version ?? '0.0.0'
    },

    async generateBundle(_options, bundle) {
      const hash = createHash('sha256')
      const precacheSet = new Set<string>(['./', './index.html'])

      for (const key of Object.keys(bundle).sort()) {
        const item = bundle[key]
        if (item.type === 'chunk') {
          hash.update(item.code)
          precacheSet.add(`./${item.fileName}`)
        } else if (item.fileName !== 'version.json' && item.fileName !== 'sw.js' && item.fileName !== '.routes.json') {
          hash.update(typeof item.source === 'string' ? item.source : Buffer.from(item.source))
          if (item.fileName !== 'index.html') precacheSet.add(`./${item.fileName}`)
        }
      }

      for (const file of await collectPublicFiles(publicDir)) {
        const rel = relative(publicDir, file).split('\\').join('/')
        hash.update(rel)
        hash.update(await readFile(file))
        precacheSet.add(`./${rel}`)
      }

      buildId = `${version}-${hash.digest('hex').slice(0, 8)}`

      const htmlAsset = bundle['index.html']
      if (htmlAsset && htmlAsset.type === 'asset') {
        htmlAsset.source = String(htmlAsset.source).replace('__BUILD_ID__', buildId)
      }

      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: `${JSON.stringify(
          {
            app: 'study-hub',
            version,
            buildId,
            builtAt: new Date().toISOString(),
            htmlCache: 'network-first-offline-fallback',
            assetCache: 'precache-and-immutable-per-build',
          },
          null,
          2,
        )}\n`,
      })

      if (!isMobile) {
        this.emitFile({
          type: 'asset',
          fileName: 'sw.js',
          source: workerSource(buildId, [...precacheSet].sort()),
        })
      }

      this.emitFile({
        type: 'asset',
        fileName: '.routes.json',
        source: JSON.stringify({ buildId, routes: readRoutePaths(), mobile: isMobile }),
      })
    },

    async writeBundle() {
      const raw = await readFile(join(outDir, 'index.html'), 'utf8')
      const html = raw.replace('__BUILD_ID__', buildId)
      if (html !== raw) await writeFile(join(outDir, 'index.html'), html)

      const manifest = JSON.parse(await readFile(join(outDir, '.routes.json'), 'utf8')) as {
        routes: string[]
        mobile: boolean
      }

      if (!manifest.mobile) {
        for (const route of manifest.routes) {
          const target = join(outDir, route.replace(/^\//, ''), 'index.html')
          await mkdir(dirname(target), { recursive: true })
          await writeFile(target, html)
        }

        for (const route of manifest.routes) {
          const name = route.replace('/tools/', '').replace(/^\//, '')
          const target = join(outDir, 'pages', name, 'index.html')
          await mkdir(dirname(target), { recursive: true })
          await writeFile(target, html)
        }
      }

      const { rm } = await import('node:fs/promises')
      await rm(join(outDir, '.routes.json'), { force: true })
    },
  }
}
