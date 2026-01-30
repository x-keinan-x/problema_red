// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require('path')

module.exports = {
  root: true,
  extends: ['custom'],
  settings: {
    tailwindcss: {
      config: path.join(__dirname, './tailwind.config.js'),
    },
  },
  ignorePatterns: ['*.tsbuildinfo'],
}
