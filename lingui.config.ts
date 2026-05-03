import { defineConfig } from "@lingui/cli";
import { formatter } from "@lingui/format-po";

export default defineConfig({
	catalogs: [
		{
			path: "<rootDir>/src/locales/{locale}/messages",
			include: ["<rootDir>/src/**/*.{ts,tsx}"],
		},
	],
	compileNamespace: "ts",
	format: formatter({
		customHeaderAttributes: {
			"X-Crowdin-SourceKey": "msgstr",
		},
		lineNumbers: false,
	}),
	locales: ["en", "es"],
	orderBy: "origin",
	sourceLocale: "en",
});
