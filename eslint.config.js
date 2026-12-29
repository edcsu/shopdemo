import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import vue from "eslint-plugin-vue";
import globals from "globals";

export default [
  { ignores: ["dist/**"] },
  js.configs.recommended,
  ...vue.configs["flat/essential"],
  prettier,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }
    }
  },
  {
    // Page components are fine with one-word names
    files: ["src/views/*.vue"],
    rules: { "vue/multi-word-component-names": "off" }
  },
  {
    files: ["tests/**/*.spec.js"],
    languageOptions: { globals: globals.vitest }
  }
];
