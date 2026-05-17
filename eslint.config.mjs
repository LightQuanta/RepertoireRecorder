import antfu from '@antfu/eslint-config'

export default antfu({
  // Enable stylistic formatting rules
  stylistic: true,

  // TypeScript and Vue are auto-detected by the package,
  // but we explicitly enable them for clarity
  typescript: true,
  vue: true,

  // Disable JSON and YAML support (not needed for this project)
  jsonc: false,
  yaml: false,

  // Enable formatters for CSS (UnoCSS)
  formatters: {
    css: true,
  },
}, {
  // Custom rules
  rules: {
    // Allow console in development (userscript context)
    'no-console': 'warn',
  },
})
