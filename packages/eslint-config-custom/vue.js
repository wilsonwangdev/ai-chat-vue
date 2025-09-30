import js from "@eslint/js";
import vue from "eslint-plugin-vue";
import typescript from "typescript-eslint";

/**
 * ESLint flat config for Vue 3 + TypeScript projects
 */
export default [
  js.configs.recommended,
  ...typescript.configs.recommended,
  ...vue.configs["flat/recommended"],
  {
    files: ["**/*.{js,mjs,cjs,ts,vue}"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      parserOptions: {
        parser: typescript.parser,
      },
    },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "vue/multi-word-component-names": "off",
      "vue/no-v-html": "off",
    },
  },
  {
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: {
        parser: typescript.parser,
        extraFileExtensions: [".vue"],
      },
    },
  },
  {
    ignores: [
      "node_modules/",
      "dist/",
      ".nuxt/",
      ".output/",
      ".vitepress/dist/",
      ".vitepress/cache/",
      "**/*.md",
    ],
  },
];
