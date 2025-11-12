// .prettierrc.js
// @ts-check

/** @type {import("prettier").Config} */
export default {
  semi: false,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'es5',

  plugins: ['prettier-plugin-tailwindcss'],
  tailwindFunctions: ['clsx', 'tv', 'cva'],
  tailwindAttributes: ['className', 'class'],
}
