/// <reference path="../../node_modules/mux-embed/dist/types/mux-embed.d.ts" />

declare module '*.css' {
  const content: Record<string, string>
  export default content
}

declare module '*.svg' {
  const content: any
  export default content
}

declare module '*.png' {
  const content: any
  export default content
}

declare module '*.jpg' {
  const content: any
  export default content
}

declare module '*.webp' {
  const content: any
  export default content
}
