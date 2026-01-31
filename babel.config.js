module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }], // Enables NativeWind JSX transform
      "nativewind/babel", // Required for className processing
    ],
    plugins: ["react-native-reanimated/plugin"], // Keep this LAST!
  };
};
