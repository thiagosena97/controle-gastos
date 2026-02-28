module.exports = {
  projects: [
    {
      displayName: 'core',
      testMatch: [
        '<rootDir>/spec/domain/**/*.spec.ts',
        '<rootDir>/spec/application/**/*.spec.ts',
      ],
      transform: {
        '^.+\\.[jt]sx?$': 'babel-jest',
      },
      moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/$1',
        '^@domain/(.*)$': '<rootDir>/src/domain/$1',
        '^@application/(.*)$': '<rootDir>/src/application/$1',
        '^@shared/(.*)$': '<rootDir>/src/shared/$1',
      },
      moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
    },
    {
      displayName: 'rn',
      preset: 'jest-expo',
      testMatch: [
        '<rootDir>/spec/presentation/**/*.spec.ts',
        '<rootDir>/spec/presentation/**/*.spec.tsx',
        '<rootDir>/spec/infrastructure/**/*.spec.ts',
      ],
      transformIgnorePatterns: [
        'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|nativewind)',
      ],
      moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/$1',
        '^@domain/(.*)$': '<rootDir>/src/domain/$1',
        '^@application/(.*)$': '<rootDir>/src/application/$1',
        '^@infrastructure/(.*)$': '<rootDir>/src/infrastructure/$1',
        '^@presentation/(.*)$': '<rootDir>/src/presentation/$1',
        '^@shared/(.*)$': '<rootDir>/src/shared/$1',
      },
      moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
    },
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/infrastructure/**',
  ],
  coverageDirectory: 'coverage',
};
