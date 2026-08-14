module.exports = {
  root: true,
  extends: ["universe/native"],
  ignorePatterns: ["/dist/*"],
  rules: {
    "import/order": "off",
    "react-hooks/exhaustive-deps": "warn",
  },
};
