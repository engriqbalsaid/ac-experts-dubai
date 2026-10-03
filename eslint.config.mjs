import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // The original theme CSS targets plain <img> tags; next/image would change the markup.
    rules: {
      "@next/next/no-img-element": "off",
      // Internal links are plain <a> on purpose: the theme's jQuery plugins
      // initialise once per page load (see `nav` in lib/site.ts).
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  // Original vendor scripts are served untouched.
  globalIgnores(["public/assets/**"]),
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
