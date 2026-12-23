import eslint from '@eslint/js';
import angular from 'angular-eslint';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import layerBoundaries from './tools/eslint/layer-boundaries.mjs';

export default defineConfig([
  globalIgnores(['dist/', '.angular/', 'coverage/']),
  {
    files: ['src/**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.strict,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
      prettier,
    ],
    processor: angular.processInlineTemplates,
    plugins: { gympulse: { rules: { 'layer-boundaries': layerBoundaries } } },
    rules: {
      'gympulse/layer-boundaries': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      // Components are empty classes when the template needs no state.
      '@typescript-eslint/no-extraneous-class': ['error', { allowWithDecorator: true }],
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',
      '@angular-eslint/prefer-signals': 'error',
      '@angular-eslint/component-selector': [
        'error',
        { type: ['element', 'attribute'], prefix: 'app', style: 'kebab-case' },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'app', style: 'camelCase' },
      ],
    },
  },
  {
    files: ['src/app/**/*.ts'],
    ignores: ['**/*.service.ts', '**/*.spec.ts', 'src/app/core/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@angular/common/http',
              importNames: ['HttpClient', 'httpResource'],
              message: 'Call the API from a data-access *.service.ts file.',
            },
            {
              name: '@angular/forms',
              importNames: ['FormsModule'],
              message: 'Use reactive forms.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility, prettier],
    rules: { '@angular-eslint/template/prefer-control-flow': 'error' },
  },
]);
