const js = require("@eslint/js");

module.exports = [
    js.configs.recommended,
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "commonjs",
            globals: {
                console: "readonly"
            }
        },
        rules: {
            "indent": ["error", 4],
            "semi": ["error", "always"],
            "quotes": ["error", "double"]
        }
    }
];