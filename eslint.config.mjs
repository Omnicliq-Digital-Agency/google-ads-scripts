const services = [
  'AdsApp', 'AdsManagerApp', 'Logger', 'MailApp', 'MerchantApiDataSources', 'MerchantAccounts', 'MerchantDataSources',
  'SpreadsheetApp', 'UrlFetchApp', 'Utilities',
];

export default [{
  files: ['scripts/**/*.js', 'scripts/**/*.gs'],
  languageOptions: {
    ecmaVersion: 2022,
    sourceType: 'script',
    globals: Object.fromEntries(services.map(name => [name, 'readonly'])),
  },
  rules: {
    'no-undef': 'error',
    'no-unreachable': 'error',
    'no-dupe-keys': 'error',
    'no-const-assign': 'error',
    'no-global-assign': 'error',
    'no-func-assign': 'error',
    'no-dupe-args': 'error',
    'no-duplicate-case': 'error',
    'no-fallthrough': 'error',
    'valid-typeof': 'error',
  },
}];
