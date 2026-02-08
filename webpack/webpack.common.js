import path from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import TsconfigPathsPlugin from "tsconfig-paths-webpack-plugin";

export default {
    entry: path.resolve("src/index.tsx"),

    output: {
        path: path.resolve("dist"),
        filename: "bundle.js",
        clean: true,
    },

    resolve: {
        extensions: [".ts", ".tsx", ".js"],
        alias: {
            "@app": path.resolve("src/app"),
            "@shared": path.resolve("src/shared"),
        },
        plugins: [new TsconfigPathsPlugin()],
    },

    module: {
        rules: [
            {
                test: /\.tsx?$/,
                exclude: /node_modules/,
                use: {
                    loader: "ts-loader",
                    options: {
                        transpileOnly: true,
                    },
                },
            },
            {
                test: /\.module\.(scss|sass)$/,
                exclude: /node_modules/,
                use: [
                    {
                        loader: "style-loader",
                        options: {
                            esModule: true,
                        },
                    },
                    {
                        loader: "css-loader",
                        options: {
                            esModule: true,
                            modules: {
                                localIdentName: "[name]__[local]__[hash:base64:5]",
                                exportLocalsConvention: "camelCase",
                            },
                        },
                    },
                    {
                        loader: "sass-loader",
                        options: {
                            additionalData: `@use "@app/styles/variables" as *;`,
                            sassOptions: {
                                includePaths: [path.resolve("src")],
                            },
                        },
                    },
                ],
            },
            {
                test: /\.s[ac]ss$/,
                exclude: [/\.module\.s[ac]ss$/, /node_modules/],
                use: [
                    "style-loader",
                    "css-loader",
                    "sass-loader",
                ],
            },
            {
                test: /\.css$/,
                use: [
                    "style-loader",
                    "css-loader",
                ],
            },
        ],
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve("public/index.html"),
        }),
    ],
};
