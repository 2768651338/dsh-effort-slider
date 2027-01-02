/**
 * dsh-effort-slider 构建配置：宿主 half（ESM lib/index.js，通用档位供给）+
 * 浏览器 half（CJS lib/client.js）。
 * 浏览器 half 复用官方外部插件约定：经典脚本 + window.__ModuleLoader__.load 工厂；
 * 平台模块（react / react-dom / react-jsx-runtime）走 externals；
 * CSS Modules 由 lightningcss 内联并在工厂执行时注入 <style data-plugin>。
 */

import { readFile } from 'node:fs/promises'
import { basename, dirname, relative, resolve as resolvePath } from 'node:path'
import type { UserConfig } from 'tsdown'
import { transform } from 'lightningcss'

const ID = 'dsh-effort-slider'
// DSH loads the client by its distribution package name. Scope the CSS tag to
// the same name too: a legacy unscoped plugin may share the UI row id and leave
// a style tag behind without sharing this package's stylesheet.
const manifest = JSON.parse(await readFile(resolvePath('package.json'), 'utf8')) as { name: string; version: string }
const PACKAGE_NAME = manifest.name

/** 浏览器 externals：shell 共享的冻结模块表（本插件仅依赖这三个平台种子）。 */
const CLIENT_EXTERNALS: readonly string[] = [
  'react',
  'react-dom',
  'react-dom/client',
  'react/jsx-runtime',
]

/** CSS 虚拟模块前后缀：避开 tsdown 自身的 css 管线。 */
const CSS_VIRTUAL_PREFIX = '\0dsh-effort-css:'
const CSS_VIRTUAL_SUFFIX = '.mjs'
/** 图片虚拟模块前后缀：`?inline` 导入在构建时内联为 data URL，发布包无需另带资源目录。 */
const IMAGE_VIRTUAL_PREFIX = '\0dsh-effort-image:'
const IMAGE_VIRTUAL_SUFFIX = '.mjs'
const INLINE_IMAGE_TYPES: Readonly<Record<string, string>> = {
  '.webp': 'image/webp',
  '.png': 'image/png',
}

/** 解析虚拟 CSS id 对应的物理文件。 */
function sourceAssetPath(source: string, importer: string | undefined): string {
  return resolvePath(dirname(importer ?? ''), source)
}

/** Keep generated CSS module names and source maps independent of the checkout path. */
function stableAssetId(filePath: string): string {
  const stable = relative(process.cwd(), filePath).replaceAll('\\', '/')
  if (stable === '..' || stable.startsWith('../')) {
    throw new Error(`CSS asset is outside the project: ${filePath}`)
  }
  return stable
}

/** 宿主 half：ESM 库构建（pi-ai 通用档位供给）。 */
const libConfig: UserConfig = {
  name: ID,
  entry: { index: 'src/index.ts' },
  outDir: 'lib',
  format: ['esm'],
  platform: 'node',
  target: 'es2024',
  fixedExtension: false,
  dts: false,
  clean: false,
  deps: {
    neverBundle: [/^@deepseek-ai\//],
  },
}

/** 浏览器 half：CJS 工厂包 + 平台 externals + 内联 CSS。 */
const clientConfig: UserConfig = {
  name: ID + '/client',
  entry: { client: 'src/client/index.ts' },
  outDir: 'lib',
  format: 'cjs',
  platform: 'browser',
  dts: false,
  sourcemap: true,
  clean: false,
  deps: {
    neverBundle: [...CLIENT_EXTERNALS],
    alwaysBundle: (id: string) => (CLIENT_EXTERNALS.includes(id) ? false : true),
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production'),
    'import.meta.env.MODE': JSON.stringify(process.env.NODE_ENV ?? 'production'),
    'import.meta.env': JSON.stringify({ MODE: process.env.NODE_ENV ?? 'production' }),
    // 设置页页脚版本号直接取自 package.json，发版升版本时无需手改前端常量。
    '__EFFORT_SLIDER_VERSION__': JSON.stringify(manifest.version),
  },
  plugins: [{
    name: 'dsh-effort-slider-css-inline',
    resolveId(source: string, importer: string | undefined) {
      if (source.endsWith('?inline')) {
        const clean = source.slice(0, -'?inline'.length)
        const ext = clean.slice(clean.lastIndexOf('.')).toLowerCase()
        if (!(ext in INLINE_IMAGE_TYPES)) return null
        const abs = importer !== undefined ? sourceAssetPath(clean, importer) : clean
        return IMAGE_VIRTUAL_PREFIX + stableAssetId(abs) + IMAGE_VIRTUAL_SUFFIX
      }
      if (!source.endsWith('.module.css')) return null
      const abs = importer !== undefined ? sourceAssetPath(source, importer) : source
      return CSS_VIRTUAL_PREFIX + stableAssetId(abs) + CSS_VIRTUAL_SUFFIX
    },
    async load(virtualId: string) {
      if (virtualId.startsWith(IMAGE_VIRTUAL_PREFIX)) {
        const fileId = virtualId.slice(IMAGE_VIRTUAL_PREFIX.length, -IMAGE_VIRTUAL_SUFFIX.length)
        const filePath = resolvePath(fileId)
        this.addWatchFile(filePath)
        const ext = fileId.slice(fileId.lastIndexOf('.')).toLowerCase()
        const mime = INLINE_IMAGE_TYPES[ext]
        if (mime === undefined) throw new Error(`Unsupported inline image type: ${fileId}`)
        const bytes = await readFile(filePath)
        return 'export default ' + JSON.stringify(`data:${mime};base64,${bytes.toString('base64')}`) + ';'
      }
      if (!virtualId.startsWith(CSS_VIRTUAL_PREFIX)) return null
      const fileId = virtualId.slice(CSS_VIRTUAL_PREFIX.length, -CSS_VIRTUAL_SUFFIX.length)
      const filePath = resolvePath(fileId)
      this.addWatchFile(filePath)
      const source = await readFile(filePath)
      const { code, exports: cssExports } = transform({
        filename: fileId,
        code: source,
        cssModules: { pattern: '[hash]_[local]' },
        minify: true,
      })
      const classMap: Record<string, string> = {}
      // 键序必须排序：lightningcss 的 cssModules 导出顺序在构建间不稳定，
      // 不排序会让产物每次构建都不同，CI 的「产物新鲜度」检查恒红。
      for (const [local, exp] of Object.entries(cssExports ?? {}).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
        classMap[local] = exp.name
      }
      const cssBody = [
        'const css = ' + JSON.stringify(code.toString()) + ';',
        'const tagId = ' + JSON.stringify(PACKAGE_NAME + '/' + basename(filePath)) + ';',
        "if (typeof document !== 'undefined') {",
        "  let tag = document.querySelector('style[data-plugin-css=' + JSON.stringify(tagId) + ']');",
        '  if (tag === null) {',
        "    tag = document.createElement('style');",
        '    tag.dataset.plugin = ' + JSON.stringify(PACKAGE_NAME) + ';',
        '    tag.dataset.pluginCss = tagId;',
        '    document.head.appendChild(tag);',
        '  }',
        '  if (tag.textContent !== css) tag.textContent = css;',
        '}',
        'export default ' + JSON.stringify(classMap) + ';',
      ]
      return cssBody.join('\n')
    },
  }],
  outputOptions: {
    entryFileNames: 'client.js',
    sourcemapExcludeSources: true,
    banner: 'window.__ModuleLoader__.load({ id: ' + JSON.stringify(PACKAGE_NAME) + ', factory: (require) => {',
    footer: 'return module.exports; } });',
    intro: 'var module = { exports: {} }; var exports = module.exports;',
  },
}

export default [libConfig, clientConfig]
