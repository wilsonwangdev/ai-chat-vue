import js from "@eslint/js";
import vue from "eslint-plugin-vue";
import typescript from "typescript-eslint";

/**
 * ESLint flat config for Nuxt 3 + TypeScript projects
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
      globals: {
        // Nuxt auto-imports
        $fetch: "readonly",
        useHead: "readonly",
        useSeoMeta: "readonly",
        useRoute: "readonly",
        useRouter: "readonly",
        useState: "readonly",
        useCookie: "readonly",
        useRuntimeConfig: "readonly",
        navigateTo: "readonly",
        definePageMeta: "readonly",
        defineEventHandler: "readonly",
        readBody: "readonly",
        setHeader: "readonly",
        sendStream: "readonly",
        createError: "readonly",
        getClientIP: "readonly",
      },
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
      "no-undef": "off", // TypeScript handles this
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
    ignores: ["node_modules/", "dist/", ".nuxt/", ".output/", "nuxt.config.ts"],
  },
];
