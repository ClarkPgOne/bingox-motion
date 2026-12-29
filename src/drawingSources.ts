export const files = import.meta.glob<string>('./effects/*.ts', {
  query: '?raw',
  import: 'default',
})
