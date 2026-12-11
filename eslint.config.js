import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const sizeRules = {
  'max-lines-per-function': ['error', { max: 10, skipBlankLines: true, skipComments: true }],
  'max-lines': ['error', { max: 80, skipBlankLines: true, skipComments: true }],
  'max-params': ['error', 3],
  'max-depth': ['error', 2],
  'max-nested-callbacks': ['error', 2],
  'max-statements': ['error', 8],
  complexity: ['error', 6],
};

const cleanRules = {
  eqeqeq: ['error', 'always'],
  curly: ['error', 'multi-line'],
  'no-else-return': ['error', { allowElseIf: false }],
  'no-nested-ternary': 'error',
  'no-param-reassign': ['error', { props: true }],
  'no-console': ['error', { allow: ['warn', 'error'] }],
  'no-implicit-coercion': 'error',
  'prefer-const': 'error',
  'object-shorthand': 'error',
  'prefer-template': 'error',
  'no-restricted-syntax': ['error', 'TSEnumDeclaration', 'ForInStatement', 'LabeledStatement'],
  '@typescript-eslint/no-magic-numbers': [
    'error',
    {
      ignore: [-1, 0, 1, 2],
      ignoreArrayIndexes: true,
      ignoreDefaultValues: true,
      ignoreTypeIndexes: true,
      ignoreNumericLiteralTypes: true,
      ignoreReadonlyClassProperties: true,
    },
  ],
};

const typeRules = {
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/no-non-null-assertion': 'error',
  '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
  '@typescript-eslint/consistent-type-imports': 'error',
  '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
  '@typescript-eslint/explicit-module-boundary-types': 'error',
  '@typescript-eslint/switch-exhaustiveness-check': 'error',
  '@typescript-eslint/strict-boolean-expressions': 'error',
};

export default defineConfig([
  globalIgnores(['.cache', 'dist', 'legacy', 'node_modules', 'scripts']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: { ...sizeRules, ...cleanRules, ...typeRules },
  },
  {
    files: ['**/*.test.{ts,tsx}', '**/*.testing.{ts,tsx}'],
    rules: {
      'max-lines-per-function': 'off',
      'max-lines': 'off',
      'max-statements': 'off',
      complexity: 'off',
      'max-nested-callbacks': 'off',
      '@typescript-eslint/no-magic-numbers': 'off',
    },
  },
  { files: ['**/*.generated.ts'], rules: { 'max-lines': 'off' } },
  {
    files: ['**/*.d.ts'],
    rules: {
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/consistent-indexed-object-style': 'off',
    },
  },
  { files: ['*.config.{js,ts}'], rules: { '@typescript-eslint/no-magic-numbers': 'off' } },
  prettier,
]);
