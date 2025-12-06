import { defineConfig } from "eslint/config";
import perfectionist from "eslint-plugin-perfectionist";
import tseslint from "typescript-eslint";
import prettier from "eslint-plugin-prettier";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

export default defineConfig([
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.next/**",
      "**/build/**",
      "**/out/**",
      "**/coverage/**",
      "**/*.min.*",
      "**/*.map",
      "**/public/**",
      "**/static/**",
      "**/lib/**",
      "**/cjs/**",
      "**/esm/**",
      "**/es/**",
      "**/mjs/**",
      "**/tsbuildinfo.json",
      "**/package-lock.json",
      "**/yarn.lock",
      "**/pnpm-lock.yaml",
      "**/pnpm-lock.yml",
      "**/yarn-error.log",
      "**/npm-debug.log",
      "**/lerna-debug.log",
      "**/*.d.ts",
      "eslint.config.mjs",
    ],
  },

  // JS base config
  js.configs.recommended,

  // TypeScript configs
  ...tseslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,

  // Main project config
  {
    files: ["**/*.{ts,tsx,js,jsx}"],

    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: "./tsconfig.json",
        sourceType: "module",
        ecmaVersion: "latest",
      },
    },

    plugins: {
      perfectionist,
      prettier,
    },

    rules: {
      // Fix conflicting rule
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "error",

      // Prettier formatting
      "prettier/prettier": "error",

      //  perfectionist config
      "perfectionist/sort-imports": [
        "warn",
        {
          type: "line-length",
          order: "asc",
          fallbackSort: {
            type: "unsorted",
          },
          ignoreCase: true,
          specialCharacters: "keep",
          newlinesBetween: "always",
          groups: [
            ["builtin", "external"],
            "custom-primitives",
            "custom-utils",
            "internal",
            "parent",
            "sibling",
            "index",
            "object",
            "unknown",
            "custom-hooks",
            "custom-components",
            "custom-services",
          ],
          customGroups: {
            value: {
              "custom-hooks": "^@/hooks/.*",
              "custom-utils": "^@/utils/.*",
              "custom-components": "^@/components/.*",
              "custom-services": "^@/services/.*",
              "custom-primitives": "^@/primitives/.*",
            },
            type: {},
          },
          internalPattern: ["^@/.+"],
        },
      ],
    },
  },

  // FlatCompat for Next.js + TanStack Query + Prettier
  ...compat.extends(
    "next/core-web-vitals",
    "plugin:@tanstack/eslint-plugin-query/recommended",
    "plugin:prettier/recommended"
  ),
]);
