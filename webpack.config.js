import path from "node:path";

import HtmlWebpackPlugin from "html-webpack-plugin";

import babelConfig from "./babel.config.json" with { type: "json" };

const { dirname } = import.meta;

export default {
	entry: path.resolve(dirname, "src", "index.tsx"),
	output: {
		path: path.resolve(dirname, "dist"),
		filename: "bundle.[contenthash:8].js",
		clean: true,
	},
	resolve: {
		extensions: [".ts", ".tsx", ".js"],
	},
	module: {
		rules: [
			{
				test: /\.css$/,
				use: ["style-loader", "css-loader"],
			},
			{
				test: /\.[jt]sx?$/,
				exclude: /node_modules/,
				use: {
					loader: "babel-loader",
					options: {
						cacheDirectory: true,
						...babelConfig,
					},
				},
			},
		],
	},
	devServer: {
		historyApiFallback: true,
		hot: true,
		port: 3000,
		static: path.resolve(dirname, "public"),
	},
	devtool: "eval-source-map",
	plugins: [
		new HtmlWebpackPlugin({
			template: path.resolve(dirname, "public", "index.html"),
		}),
	],
};
