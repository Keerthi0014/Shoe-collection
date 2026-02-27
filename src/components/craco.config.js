module.exports = {
    webpack: {
      configure: (webpackConfig) => {
        // Exclude node_modules from source-map-loader
        webpackConfig.module.rules.forEach((rule) => {
          if (rule.enforce === 'pre' && Array.isArray(rule.use) && rule.use.includes('source-map-loader')) {
            rule.exclude = /node_modules/;
          }
        });
        // Suppress html5-qrcode source map warnings
        webpackConfig.ignoreWarnings = webpackConfig.ignoreWarnings || [];
        webpackConfig.ignoreWarnings.push({
          module: /html5-qrcode/,
          message: /Failed to parse source map/,
        });
        return webpackConfig;
      },
    },
  };