/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  
  // Искать тесты ТОЛЬКО в src/validate/
  roots: ['<rootDir>/src'],
  testMatch: ['**/src/validate/**/*.test.ts'],
  
  // Игнорировать системные и сторонние папки
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/.vscode/',
    '<rootDir>/dist/',
    '<rootDir>/AppData/',
    '<rootDir>/Downloads/',
    '<rootDir>/Telegram Desktop/',
  ],
  
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        useESM: true,
        tsconfig: 'tsconfig.app.json',
      },
    ],
  },
};
