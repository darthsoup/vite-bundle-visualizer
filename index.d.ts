type Options = {
  help?: boolean,
  template?: 'treemap' | 'treemap-3d' | 'sunburst' | 'network',
  output?: string,
  open?: boolean,
  config?: string,
}

declare const start: (options: Options) => Promise<void>

export default start;
