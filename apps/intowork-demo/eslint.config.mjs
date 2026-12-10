import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

// eslint-config-next 16 ships flat configs, so the scaffold's FlatCompat wrapper
// (which needed the uninstalled @eslint/eslintrc) is no longer required.
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-empty-object-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: false,
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^(_|ignore)',
        },
      ],
    },
  },
  {
    // Verbatim port of the nobs-cms UI (DECISIONS.md D21). Its source repo predates these
    // rules; they stay visible as warnings rather than forcing behaviour changes in the port.
    files: ['src/components/ui/**', 'src/components/site/**'],
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
      'react/no-children-prop': 'warn',
    },
  },
  globalIgnores([
    '.next/**',
    'src/payload-types.ts',
    'src/payload-generated-schema.ts',
    'src/app/(payload)/admin/importMap.js',
    'media/**',
  ]),
])

export default eslintConfig
