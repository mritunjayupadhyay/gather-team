// @ts-check
const base = require('../../eslint.base.js');

module.exports = [
  ...base,
  {
    rules: {
      // NestJS resolves constructor-injected dependencies via emitted
      // design:paramtypes metadata, which requires a real (non type-only)
      // import of the class.
      '@typescript-eslint/consistent-type-imports': 'off',
    },
  },
];
