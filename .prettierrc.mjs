import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

/** @type {import("prettier").Config} */
const config = {
    endOfLine: "lf",
    semi: true,
    singleQuote: false,
    tabWidth: 4,
    trailingComma: "es5",
    printWidth: 80,
    plugins: [require.resolve("prettier-plugin-tailwindcss")],
    tailwindStylesheet: "src/app/globals.css",
    tailwindFunctions: ["cn", "cva"],
};

export default config;
