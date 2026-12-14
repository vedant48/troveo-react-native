const { withAppBuildGradle } = require('expo/config-plugins');

/**
 * Shortens CMake's buildStagingDirectory on Windows to avoid Ninja/CMake
 * hitting the 260-character MAX_PATH limit during release native builds.
 */
module.exports = function withShortCxxPath(config) {
  return withAppBuildGradle(config, (mod) => {
    if (
      mod.modResults.language === 'groovy' &&
      !mod.modResults.contents.includes('buildStagingDirectory')
    ) {
      mod.modResults.contents = mod.modResults.contents.replace(
        'android {',
        `android {\n    externalNativeBuild {\n        cmake {\n            buildStagingDirectory = file("D:/c")\n        }\n    }`,
      );
    }
    return mod;
  });
};
