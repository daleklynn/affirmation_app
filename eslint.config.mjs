import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // We rely on useEffect to hydrate client state from localStorage.
      // This is the standard Next.js static-export pattern; the new React
      // rule flags it as a cascading render even though it's intentional.
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);

export default eslintConfig;
