import vueConfig from "eslint-config-custom/vue.js";

export default [
  ...vueConfig,
  {
    files: ["**/*.{js,mjs,cjs,ts,vue,md}"],
    rules: {
      // Add docs-specific rules here
    },
  },
];
