/** CSS Modules 类型声明（构建时由 tsdown 的 lightningcss 插件内联并产出类名映射）。 */
declare module '*.module.css' {
  const classes: Record<string, string>
  export default classes
}

/** `?inline` 图片导入：由 tsdown.config.ts 的图片插件在构建时转为 data URL。 */
declare module '*.webp?inline' {
  const dataUrl: string
  export default dataUrl
}

declare module '*.png?inline' {
  const dataUrl: string
  export default dataUrl
}
