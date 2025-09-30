import vueConfig from "../eslint-config-custom/vue.js";

export default [
  ...vueConfig,
  {
    files: ["**/*.{js,mjs,cjs,ts,vue}"],
    rules: {
      // Add UI package-specific rules here
    },
  },
];
