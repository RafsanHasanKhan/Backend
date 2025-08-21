import globals from 'globals';
import pluginJs from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierConfig from 'eslint-config-prettier';
import eslintPluginPrettier from 'eslint-plugin-prettier';

export default [
  {
    ignores: ['dist/**', 'node_modules/**', 'build/**'],
  },
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        process: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      prettier: eslintPluginPrettier,
    },
    rules: {
      ...pluginJs.configs.recommended.rules,
      ...tseslint.configs.recommended.rules,
      ...prettierConfig.rules,

      // Variables
      'no-var': 'error', // 🚫 Disallow var
      'prefer-const': 'error', // ✅ Encourage const
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }], // Unused vars not allowed (except _var)
      'no-undef': 'error', // Disallow undeclared variables

      // Code quality
      'no-unused-expressions': 'error',
      eqeqeq: ['error', 'always'], // Always === !==
      'no-duplicate-imports': 'error',
      'no-multi-spaces': 'error',
      'no-empty': ['error', { allowEmptyCatch: true }],

      // Console & debugging
      'no-console': 'warn', // Warn only
      'no-debugger': 'error',

      // Code style & best practices
      curly: ['error', 'all'],
      'default-case': 'error',
      'arrow-body-style': ['error', 'as-needed'],
      'prefer-template': 'error',
      'object-shorthand': 'error',
      'no-trailing-spaces': 'error',
      semi: ['error', 'always'], // ✅ Matches Prettier
      quotes: ['error', 'single', { avoidEscape: true }], // ✅ Matches Prettier
      'comma-dangle': ['error', 'always-multiline'],

      // Import order
      'sort-imports': [
        'error',
        { ignoreCase: true, ignoreDeclarationSort: true },
      ],
    },
  },
];
