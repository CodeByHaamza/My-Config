import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

export default [
  // img/ et 3D/ contiennent des assets bruts téléchargés (pages NVIDIA
  // sauvegardées avec leur JS minifié, zips de modèles) — pas notre code.
  { ignores: ['dist', 'node_modules', 'img', '3D', 'public'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node, ...globals.vitest },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    // Les scènes React Three Fiber posent des props three.js (args, position,
    // metalness...) que le plugin react prend pour des attributs DOM inconnus.
    files: ['src/components/*Model3D.jsx'],
    rules: { 'react/no-unknown-property': 'off' },
  },
];
