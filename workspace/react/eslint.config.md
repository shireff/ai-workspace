# ESLint Config Reference

Production-ready ESLint flat config for React 19 + TypeScript.

---

## eslint.config.mjs

```js
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // TypeScript — enforce strict patterns
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/consistent-type-imports": ["error", { prefer: "type-imports" }],

      // React — modern patterns only
      "react/function-component-definition": ["error", { namedComponents: "function-declaration" }],
      "react-hooks/exhaustive-deps": "warn",
      "react/no-array-index-key": "warn",

      // General
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "prefer-const": "error",
    },
  },
];

export default eslintConfig;
```

---

## Key Rules Explained

| Rule | Why |
|---|---|
| `no-explicit-any: error` | Forces strong typing throughout |
| `no-unused-vars: error` | Removes dead code automatically |
| `consistent-type-imports` | Keeps type-only imports separate — cleaner runtime |
| `react-hooks/exhaustive-deps` | Prevents stale closure bugs |
| `no-console: warn` | Console logs don't reach production |
