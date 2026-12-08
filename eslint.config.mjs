import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Long-form prose in the research posts uses plain apostrophes and quotes.
  { rules: { "react/no-unescaped-entities": "off" } },
  // Vendored Magic UI components keep their upstream structure.
  { files: ["components/ui/terminal.tsx", "components/ui/number-ticker.tsx"], rules: { "react-hooks/set-state-in-effect": "off" } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".superpowers/**",
    ".scratch/**",
    ".capy-incoming/**",
    "docs/**",
  ]),
]);

export default eslintConfig;
