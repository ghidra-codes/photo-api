import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
	{
		ignores: ["**/_*.ts", "dist"],
	},
	...tseslint.config(eslint.configs.recommended, tseslint.configs.recommended, {
		rules: {
			...tseslint.configs.recommended.rules,
			"@typescript-eslint/no-empty-object-type": "off",
		},
	}),
];
