import { defineConfig } from "eslint/config";
import eslint from "@eslint/js";
// import tseslint from "typescript/eslint";
import eslintPluginPrettier from "eslint-plugin-prettier";
import eslintPluginVue from "eslint-plugin-vue";
import globals from "globals";
import eslintConfigPrettier from "eslint-config-prettier/flat";

const ignores = ["**/dist/**", "**/node_modules/**", "**/*.d.ts", "scripts/**"];

// export default defineConfig(
//   {
//     ignores,
//     extends: [
//       eslint.configs.recommended,
//       ...tseslint.configs.recommended,
//       eslintConfigPrettier,
//     ],
//     plugins: {
//       prettier: eslintConfigPrettier,
//     },
//     parser: "@typescript-eslint/parser",
//     languageOptions: {
//       ecmaVersion: 2020,
//       sourceType: "module",
//       parser: tseslint,
//     },
//     rules: {
//       "no-var": "error",
//     },
//   },
//   {
//     ignores,
//     files: ["projects/**/src/**/*.{js,ts,vue,jsx,tsx}"],
//     extends:[
//         ...eslintPluginVue.configs["flat/recommended"],
//         eslintPluginPrettier
//     ],
//     languageOptions: {
//         globals:{
//             ...globals.browser,
//         }
//     }
//   },
// );

export default defineConfig([
  {
    ignores: ignores,
    extends: [
      eslint.configs.recommended,
      //   ...tseslint.configs.recommended,
      eslintConfigPrettier,
    ],
    plugins: {
      prettier: eslintConfigPrettier,
    },
    rules: {
      // 自定义规则
      "no-var": "error",
    },
    // parser: "@typescript-eslint/parser",
    // languageOptions: {
    //   ecmaVersion: 2020,
    //   sourceType: "module",
    //   parser: tseslint,
    // },
  },
  //   js.configs.recommended,
  ...eslintPluginVue.configs["flat/recommended"],
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
]);
