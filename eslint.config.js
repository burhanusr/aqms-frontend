export default [
  ...tanstackConfig,
  {
    rules: {
      '@typescript-eslint/array-type': ['error', { default: 'array' }],
    },
  },
]
