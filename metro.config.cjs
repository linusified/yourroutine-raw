// metro.config.cjs
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withNativeWind } = require("nativewind/metro");
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

module.exports = withNativeWind(mergeConfig(defaultConfig, {
  watchFolders: [
    path.join(__dirname, 'src'),
  ],
  resolver: {
    // prefer sbmodern -> react-native -> main when resolving package entry points
    resolverMainFields: ['sbmodern', 'react-native', 'main'],

    // alias $ -> <projectRoot>/src
    extraNodeModules: {
      $: path.join(__dirname, 'src'),
    },

    // include TS/TSX alongside whatever Metro already supports
    sourceExts: [
      ...((defaultConfig && defaultConfig.resolver && defaultConfig.resolver.sourceExts) || []),
      'ts',
      'tsx',
      'jsx',
      'js',
    ],
  },
}), { input: "./src/global.css" });
