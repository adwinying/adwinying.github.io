import js from "@eslint/js";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import astro from "eslint-plugin-astro";
import { importX } from "eslint-plugin-import-x";
import prettier from "eslint-plugin-prettier/recommended";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  prettier,
  {
    plugins: { "import-x": importX },
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver()],
    },
    rules: {
      // TypeScript already reports these
      "no-undef": "off",
      // separate import types from regular imports
      "@typescript-eslint/consistent-type-imports": "error",
      // suppress unused vars errors for astro Prop types
      "@typescript-eslint/no-unused-vars": [
        "error",
        { varsIgnorePattern: "Props" },
      ],
      // enforce import sort order
      "import-x/order": [
        "error",
        {
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: false },
        },
      ],
    },
  },
]);
