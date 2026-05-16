import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tseslint from "typescript-eslint";
import importX from "eslint-plugin-import-x";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    plugins: { "import-x": importX },
    rules: {
      "import-x/no-default-export": "error",
      "import-x/no-self-import": "error",
      "import-x/no-cycle": "error",
    },
  },
  {
    files: [
      "src/app/**/{page,layout,loading,error,not-found,template,default,route}.{ts,tsx}",
      "src/middleware.ts",
      "src/i18n/request.ts",
      "next.config.ts",
      "postcss.config.mjs",
      "eslint.config.ts",
    ],
    rules: { "import-x/no-default-export": "off" },
  },
  {
    files: ["**/*.d.ts"],
    rules: {
      "import-x/no-default-export": "off",
      "@typescript-eslint/no-empty-object-type": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "node_modules/**",
    "next-env.d.ts",
    "pnpm-lock.yaml",
    "postcss.config.mjs",
  ]),
]);
