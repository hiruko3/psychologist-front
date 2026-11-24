// Karma configuration file — ajoute la gestion des seuils de couverture de code.
// Documentation : https://karma-runner.github.io/latest/config/configuration-file.html

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage'),
    ],
    client: {
      jasmine: {},
      clearContext: false,
    },
    jasmineHtmlReporter: {
      suppressAll: true,
    },
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage/psychologist'),
      subdir: '.',
      reporters: [
        { type: 'html' },
        { type: 'text-summary' },
        // Génère coverage-summary.json, utilisé par l'agent Code-Reviewer
        // pour vérifier automatiquement les seuils de couverture avant commit.
        { type: 'json-summary' },
      ],
      // Seuils minimaux de couverture : la commande `ng test --code-coverage`
      // échoue (exit code != 0) si l'un de ces seuils n'est pas atteint.
      check: {
        global: {
          statements: 90,
          branches: 90,
          functions: 90,
          lines: 90
        },
      },
    },
    reporters: ['progress', 'kjhtml'],
    browsers: ['ChromeHeadless'],
    restartOnFileChange: true,
  });
};


