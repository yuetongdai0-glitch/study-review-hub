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
 * 生成 Service Worker 源码。
 *
 * @param buildId 构建号。
 * @returns worker 代码。
 */
function workerSource(buildId: string): string {
  return `/* 由 vite/studyHubBuild.ts 生成，请勿手工修改。build=${buildId} */
const BUILD = ${JSON.stringify(buildId)}
const CACHE = 'study-hub-' + BUILD

self.addEventListener('install', () => {
  // 有新构建立即接管，不让用户停在旧版本上。
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // 缓存桶按构建号命名：换构建 = 换桶，旧桶整体丢弃。
      const names = await caches.keys()
      await Promise.all(
        names.filter((name) => name.startsWith('study-hub-') && name !== CACHE).map((name) => caches.delete(name))
      )
      await self.clients.claim()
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

  const isDocument =
    request.mode === 'navigate' || url.pathname.endsWith('/') || /\\.html?$/i.test(url.pathname)
  const isManifest = url.pathname.endsWith('/version.json') || url.pathname.endsWith('/app-version.json')
  const isDataJson = url.pathname.includes('/data/') && url.pathname.endsWith('.json')

  /*
   * HTML 与清单永不落盘。GitHub Pages 会给 HTML 打 max-age=600，
   * 只靠 no-store 不够，这里再拼一个随构建变化的参数，让 CDN 在换构建后必然回源。
   *
   * 关键坑：目录路径（如 /tools/scratchpad）会被 Pages 301 跳到带斜杠的地址，
   * fetch 跟随重定向后拿到的是 redirected 响应；而页面导航请求的 redirect 模式是
   * manual，**用 redirected 响应回复导航会被浏览器判成 ERR_FAILED**（表现为
   * 「第一次能进、点刷新就崩」）。所以这里必须把重定向响应重建成干净的 Response。
   */
  if (isDocument || isManifest) {
    const fresh = new URL(url.href)
    fresh.searchParams.set('_build', BUILD)
    event.respondWith(
      (async () => {
        const response = await fetch(fresh.href, { cache: 'no-store', credentials: 'same-origin' })
        if (!response.redirected) return response
        // redirected 响应不能再直接回给导航请求：克隆正文并丢弃重定向标记。
        const body = await response.blob()
        return new Response(body, {
          status: response.status,
          statusText: response.statusText,
          headers: response.headers,
        })
      })()
    )
    return
  }

  // public/data 下的题库 JSON 不带内容哈希：网络优先并拼 _build 穿透 CDN 缓存，离线时回退本构建缓存。
  if (isDataJson) {
    const fresh = new URL(url.href)
    fresh.searchParams.set('_build', BUILD)
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE)
        try {
          const response = await fetch(fresh.href, { cache: 'no-store', credentials: 'same-origin' })
          if (response.ok && response.type === 'basic') await cache.put(request, response.clone())
          return response
        } catch {
          const hit = await cache.match(request)
          if (hit) return hit
          throw new Error('Offline and no cached data')
        }
      })()
    )
    return
  }

  // 其余静态资源：本构建缓存内 cache-first；文件名自带内容哈希，跨构建不会串。
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const hit = await cache.match(request)
      if (hit) return hit
      const response = await fetch(request)
      if (response.ok && response.type === 'basic') await cache.put(request, response.clone())
      return response
    })()
  )
})
`
}

/**
 * 站点构建插件。
 *
 * 职责：
 * 1. 构建完成后按产物内容算构建号（内容不变 → 构建号不变）。
 * 2. 产出 version.json 与 sw.js（缓存策略见 worker 源码注释）。
 * 3. 为每个业务路由写一份 index.html，让 GitHub Pages 直接刷新二级路由也返回 200。
 *
 * @returns Vite 插件。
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
  // App 内（Capacitor）资源在包根，不生成路由副本也不注册 SW。
  const isMobile = options.mobile
  /*
   * 构建号在 generateBundle 里算出，但那一刻 Vite 还没把 index.html 放进 bundle
   * （它自己的 html 插件晚一步执行），所以占位符要留到 writeBundle 落盘后再替换。
   */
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
      // 构建号由产物内容与 public 静态数据共同决定：改题库 JSON 也会生成新构建号并刷新 SW 缓存桶。
      const hash = createHash('sha256')
      for (const key of Object.keys(bundle).sort()) {
        const item = bundle[key]
        if (item.type === 'chunk') hash.update(item.code)
        else if (item.fileName !== 'version.json' && item.fileName !== 'sw.js') {
          hash.update(typeof item.source === 'string' ? item.source : Buffer.from(item.source))
        }
      }
      for (const file of await collectPublicFiles(publicDir)) {
        hash.update(relative(publicDir, file))
        hash.update(await readFile(file))
      }
      buildId = `${version}-${hash.digest('hex').slice(0, 8)}`

      // 尽力而为：如果此时 index.html 已在 bundle 里（Vite 版本差异），就地替换。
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
            htmlCache: 'no-store',
            assetCache: 'immutable-per-build',
          },
          null,
          2,
        )}\n`,
      })

      // App 内不需要 Service Worker（内容随包发布，更新走应用内更新）。
      if (!isMobile) this.emitFile({ type: 'asset', fileName: 'sw.js', source: workerSource(buildId) })

      // 路由级 HTML 副本在 writeBundle 阶段落盘（此时资源清单已确定）。
      this.emitFile({
        type: 'asset',
        fileName: '.routes.json',
        source: JSON.stringify({ buildId, routes: readRoutePaths(), mobile: isMobile }),
      })
    },

    async writeBundle() {
      const raw = await readFile(join(outDir, 'index.html'), 'utf8')
      // 真正落盘后替换构建号：这是唯一能保证生效的时机。
      const html = raw.replace('__BUILD_ID__', buildId)
      if (html !== raw) await writeFile(join(outDir, 'index.html'), html)

      const manifest = JSON.parse(await readFile(join(outDir, '.routes.json'), 'utf8')) as {
        routes: string[]
        mobile: boolean
      }

      /*
       * 路由副本只对网页宿主有用（GitHub Pages 不会给未知路径回退到 index.html）。
       * App 里是 file:// 直读包内文件，HashRouter 也不需要副本，多写反而增大包体。
       */
      if (!manifest.mobile) {
        for (const route of manifest.routes) {
          const target = join(outDir, route.replace(/^\//, ''), 'index.html')
          await mkdir(dirname(target), { recursive: true })
          await writeFile(target, html)
        }

        // 旧路径 /pages/<route>/ 也留一份，保证历史书签直达不 404（页面内会做重定向）。
        for (const route of manifest.routes) {
          const name = route.replace('/tools/', '').replace(/^\//, '')
          const target = join(outDir, 'pages', name, 'index.html')
          await mkdir(dirname(target), { recursive: true })
          await writeFile(target, html)
        }
      }

      // .routes.json 只是构建期中间产物，不对外发布。
      const { rm } = await import('node:fs/promises')
      await rm(join(outDir, '.routes.json'), { force: true })
    },
  }
}
