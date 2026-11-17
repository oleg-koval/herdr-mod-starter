import js from "@eslint/js";

const pureDomain = [
  "VariableDeclaration[kind!='const']",
  "AssignmentExpression",
  "UpdateExpression",
  "UnaryExpression[operator='delete']",
  "CallExpression[callee.property.name=/^(push|pop|shift|unshift|splice|sort|reverse|fill|copyWithin|set|add|delete|clear)$/]",
  "ImportDeclaration[source.value=/\\.\\./]",
];

export default [
  {
    ignores: [
      "node_modules/**",
      "evidence/**",
      "**/*.d.ts",
      "**/jsconfig.json",
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: { ecmaVersion: "latest", sourceType: "module" },
    rules: {
      "max-lines": ["error", 300],
      "max-depth": ["error", 3],
      "max-lines-per-function": ["warn", { max: 25, skipBlankLines: true }],
      "no-var": "error",
      "prefer-const": "error",
    },
  },
  {
    files: ["mods/*/domain/**/*.js"],
    rules: {
      "no-restricted-syntax": ["error", ...pureDomain],
      "no-restricted-globals": ["error", "fetch", "Date", "process", "console"],
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^(?!\\.)",
              message: "Domain imports stay local and pure.",
            },
          ],
        },
      ],
    },
  },
];
