// Enhanced next-sitemap configuration with SEO optimizations

const commitSha = process.env.CF_PAGES_COMMIT_SHA;
const project = process.env.CF_PAGES_PROJECT_NAME;
const branch = process.env.CF_PAGES_BRANCH;
const isPreview = Boolean(branch && branch !== "main" && commitSha && project);

const siteUrl = isPreview
	? `https://${commitSha}.${project}.pages.dev`
	: "https://acevedomiguel.com";

const customPriorities = {
	"/": 1.0,
	"/resume": 0.9,
	"/projects": 0.8,
	"/contact": 0.7,
	"/links": 0.6,
	"/sitemap": 0.5,
};

const customChangeFreq = {
	"/": "monthly",
	"/resume": "monthly",
	"/projects": "monthly",
	"/contact": "yearly",
	"/links": "yearly",
	"/sitemap": "yearly",
};

module.exports = {
	siteUrl,
	generateRobotsTxt: false,
	generateIndexSitemap: false,
	outDir: "out",
	sitemapSize: 7000,
	changefreq: "monthly",
	priority: 0.7,
	exclude: [
		"/api/*",
		"/admin/*",
		"/_next/*",
		"/404",
		"/404/*",
		"/500",
		"/resume/print",
		"/resume/print/*",
	],
	transform: async (config, path) => {
		const normalized = path === "/" ? "/" : path.replace(/\/+$/, "");
		const loc = normalized === "/" ? "/" : `${normalized}/`;

		return {
			loc,
			changefreq: customChangeFreq[normalized] || config.changefreq,
			priority: customPriorities[normalized] || config.priority,
			lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
		};
	},
};
