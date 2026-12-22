import { dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { FlatCompat } from "@eslint/eslintrc"

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) })

const config = [
  { ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts", ".claude/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  // CommonJS file, so its plugin has to be loaded with require().
  { files: ["tailwind.config.js"], rules: { "@typescript-eslint/no-require-imports": "off" } },
]

export default config
