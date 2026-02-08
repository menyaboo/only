import js from "@eslint/js";
import tsEslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import importPlugin from "eslint-plugin-import";

export default [
    js.configs.recommended,
    ...tsEslint.configs.recommended,

    {
        files: ["**/*.tsx"],
        plugins: {
            react,
            "react-hooks": reactHooks,
        },
        rules: {
            ...react.configs.recommended.rules,
            ...reactHooks.configs.recommended.rules,
            "react/react-in-jsx-scope": "off",
        },
        settings: {
            react: {
                version: "detect",
            },
        },
    },
    {
        plugins: {
            import: importPlugin,
        },
        rules: {
            "import/no-unresolved": "off",
        },
    },
    {
        ignores: ["dist", "node_modules"],
    },
];
