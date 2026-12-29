export const files = import.meta.glob<string>('./effects/*.tsx', {
  query: '?raw',
  import: 'default',
})
