import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";
import i18next from "eslint-plugin-i18next";
import importX from "eslint-plugin-import-x";
import jsdoc from "eslint-plugin-jsdoc";
import unicorn from "eslint-plugin-unicorn";
import tseslint from "typescript-eslint";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    plugins: {
      "import-x": importX,
      unicorn,
      jsdoc,
      i18next,
    },
    rules: {
      "import-x/order": [
        "error",
        {
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
          groups: ["builtin", "external", "internal", "parent", "sibling", "index", "type"],
        },
      ],
      "import-x/no-default-export": "error",
      "import-x/no-self-import": "error",
      "import-x/no-cycle": "error",
      "unicorn/filename-case": [
        "error",
        {
          cases: { kebabCase: true, pascalCase: true },
          ignore: ["next-env\\.d\\.ts$"],
        },
      ],
      "unicorn/prevent-abbreviations": "off",
      "unicorn/no-null": "off",
      "jsdoc/require-jsdoc": [
        "warn",
        {
          publicOnly: true,
          require: { FunctionDeclaration: true, ClassDeclaration: true },
        },
      ],
      "i18next/no-literal-string": [
        "warn",
        {
          markupOnly: true,
          ignoreAttribute: ["aria-label", "data-testid", "className", "href", "src", "id", "role"],
        },
      ],
    },
  },
  {
    files: [
      "src/app/**/{page,layout,loading,error,not-found,template,default,route}.{ts,tsx}",
      "src/middleware.ts",
      "next.config.ts",
      "playwright.config.ts",
      "vitest.config.ts",
      "commitlint.config.ts",
      "knip.config.ts",
      "postcss.config.mjs",
      "eslint.config.ts",
    ],
    rules: {
      "import-x/no-default-export": "off",
      "jsdoc/require-jsdoc": "off",
    },
  },
  {
    // Ambient declaration files use `export default` to type CJS packages — that is correct TS idiom.
    files: ["src/types/**/*.d.ts"],
    rules: {
      "import-x/no-default-export": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "node_modules/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
    "pnpm-lock.yaml",
    "postcss.config.mjs",
  ]),
  prettier,
]);
