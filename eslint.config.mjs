import next from "eslint-config-next/core-web-vitals";

const config = [
	...next,
	{
		ignores: ["coverage/**", ".swc/**"],
	},
	{
		rules: {
			"@next/next/no-img-element": "off",
			"@next/next/no-html-link-for-pages": "off",
		},
	},
];

export default config;
