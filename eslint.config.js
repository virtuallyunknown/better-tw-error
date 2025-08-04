// import js from '@eslint/js'
// import reactHooks from 'eslint-plugin-react-hooks'
// import reactRefresh from 'eslint-plugin-react-refresh'
// import { globalIgnores } from 'eslint/config'
// import globals from 'globals'
// import tseslint from 'typescript-eslint'

// export default tseslint.config([
//     globalIgnores(['dist']),
//     {
//         files: ['**/*.{ts,tsx}'],
//         extends: [
//             js.configs.recommended,
//             tseslint.configs.recommended,
//             reactHooks.configs['recommended-latest'],
//             reactRefresh.configs.vite,
//         ],
//         languageOptions: {
//             ecmaVersion: 2020,
//             globals: globals.browser,
//         },
//     },
// ])

// eslint.config.js
import eslintParserTypeScript from "@typescript-eslint/parser";
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss";

export default [
    {
        files: ["**/*.{ts,tsx,cts,mts}"],
        languageOptions: {
            parser: eslintParserTypeScript,
            parserOptions: {
                project: true
            }
        }
    },
    {
        files: ["**/*.{jsx,tsx}"],
        languageOptions: {
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                }
            }
        },
        plugins: {
            "better-tailwindcss": eslintPluginBetterTailwindcss
        },
        rules: {
            // enable all recommended rules to report a warning
            ...eslintPluginBetterTailwindcss.configs["recommended-warn"].rules,
            // enable all recommended rules to report an error
            ...eslintPluginBetterTailwindcss.configs["recommended-error"].rules,

            // or configure rules individually
            "better-tailwindcss/enforce-consistent-line-wrapping": ["warn", { printWidth: 100 }]
        },
        settings: {
            "better-tailwindcss": {
                // tailwindcss 3: the path to the tailwind config file (eg: `tailwind.config.js`)
                tailwindConfig: "tailwind.config.js",
            }
        }
    }
];