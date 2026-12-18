jest.mock("./ContentOptimizer", () => ({
	ContentOptimizer: jest.fn().mockImplementation(() => ({
		organizeResumeContent: jest.fn((data) => data),
		generateFreshnessIndicators: jest.fn((lastModified: Date) => {
			const daysSinceUpdate = Math.floor(
				(Date.now() - lastModified.getTime()) / (1000 * 60 * 60 * 24),
			);
			return {
				indicator: daysSinceUpdate > 90 ? "Needs update" : "Recent",
				isRecent: daysSinceUpdate <= 30,
				daysSinceUpdate,
			};
		}),
	})),
}));

jest.mock("./TechnicalSEO", () => ({
	TechnicalSEO: jest.fn().mockImplementation(() => ({
		generateRobotsTxt: jest.fn(() => "User-agent: *\nAllow: /"),
	})),
}));

import { BreadcrumbNavigation } from "./BreadcrumbNavigation";
import { SEOManager } from "./SEOManager";

describe("SEOManager", () => {
	const manager = new SEOManager();

	it("includes alternateName and authoritative sameAs profiles in Person schema", () => {
		const result = manager.generatePageSEO({
			pageType: "home",
			canonicalUrl: "https://acevedomiguel.com/",
		});

		const schemas = JSON.parse(result.structuredData);
		const person = schemas.find(
			(s: { "@type": string }) => s["@type"] === "Person",
		);

		expect(person).toBeDefined();
		expect(person.name).toBe("Acevedo Miguel Angel");
		expect(person.alternateName).toEqual(
			expect.arrayContaining(["Miguel Acevedo", "Miguel Angel Acevedo"]),
		);
		expect(person.sameAs).toEqual(
			expect.arrayContaining([
				"https://www.linkedin.com/in/acevedomiguel/",
				"https://github.com/acevedomiguel",
				"https://stackoverflow.com/users/599036/miguel-angel-acevedo",
			]),
		);
	});

	it("uses og:type 'profile' only for the resume page and 'website' elsewhere", () => {
		const getOgType = (
			pageType: "home" | "resume" | "contact" | "projects" | "generic",
		) => {
			const result = manager.generatePageSEO({ pageType });
			return result.metaTags.find((tag) => tag.property === "og:type")?.content;
		};

		expect(getOgType("home")).toBe("website");
		expect(getOgType("projects")).toBe("website");
		expect(getOgType("contact")).toBe("website");
		expect(getOgType("generic")).toBe("website");
		expect(getOgType("resume")).toBe("profile");
	});

	it("sets noindex, follow and omits structured data when noIndex is true", () => {
		const result = manager.generatePageSEO({
			pageType: "generic",
			title: "404 — Page Not Found",
			description: "Not found",
			noIndex: true,
		});

		expect(result.metaTags.find((t) => t.name === "robots")?.content).toBe(
			"noindex, follow",
		);
		expect(result.metaTags.find((t) => t.name === "googlebot")?.content).toBe(
			"noindex, follow",
		);
		expect(result.structuredData).toBe("");
		expect(result.validation.isValid).toBe(true);
	});

	it("emits ProfilePage, ContactPage, and CollectionPage schemas for their respective pages", () => {
		const resumeSchema = JSON.parse(
			manager.generatePageSEO({
				pageType: "resume",
				canonicalUrl: "https://acevedomiguel.com/resume/",
			}).structuredData,
		);
		expect(resumeSchema["@type"]).toBe("ProfilePage");

		const contactSchema = JSON.parse(
			manager.generatePageSEO({
				pageType: "contact",
				canonicalUrl: "https://acevedomiguel.com/contact/",
			}).structuredData,
		);
		expect(contactSchema["@type"]).toBe("ContactPage");
		expect(contactSchema.mainEntity.contactPoint["@type"]).toBe("ContactPoint");

		const projectsSchemas = JSON.parse(
			manager.generatePageSEO({
				pageType: "projects",
				canonicalUrl: "https://acevedomiguel.com/projects/",
			}).structuredData,
		);
		const collection = projectsSchemas.find(
			(s: { "@type": string }) => s["@type"] === "CollectionPage",
		);
		expect(collection).toBeDefined();
		expect(collection.mainEntity["@type"]).toBe("ItemList");
		expect(collection.mainEntity.itemListElement.length).toBeGreaterThan(0);
	});

	it("uses fallback canonical URLs when canonicalUrl is omitted for resume, contact, and projects", () => {
		const resume = JSON.parse(
			manager.generateStructuredData({ pageType: "resume" }),
		);
		expect(resume.url).toBe("https://acevedomiguel.com/resume/");

		const contact = JSON.parse(
			manager.generateStructuredData({ pageType: "contact" }),
		);
		expect(contact.url).toBe("https://acevedomiguel.com/contact/");

		const projects = JSON.parse(
			manager.generateStructuredData({ pageType: "projects" }),
		);
		expect(projects[1].url).toBe("https://acevedomiguel.com/projects/");
	});

	it("handles explicit structuredData (workExperience, organization, contactPoint, breadcrumbs)", () => {
		const result = manager.generatePageSEO({
			pageType: "resume",
			canonicalUrl: "https://acevedomiguel.com/resume/",
			additionalMeta: [{ name: "custom", content: "val" }],
			structuredData: {
				workExperience: [
					{
						"@type": "WorkExperience",
						name: "Cloud Lead",
						description: "Built platform",
						startDate: "2022-01",
						employer: { "@type": "Organization", name: "Tensor Energy" },
						jobLocation: {
							"@type": "Place",
							address: {
								"@type": "PostalAddress",
								addressLocality: "Hong Kong",
								addressCountry: "HK",
							},
						},
						skills: ["AWS"],
					},
				],
				organization: [{ "@type": "Organization", name: "Tensor Energy" }],
				contactPoint: {
					"@type": "ContactPoint",
					contactType: "Professional",
					email: "me@acevedomiguel.com",
				},
				breadcrumbs: [{ name: "Home", url: "https://acevedomiguel.com/", position: 1 }],
			},
		});

		const schemas = JSON.parse(result.structuredData);
		const types = schemas.map((s: { "@type": string }) => s["@type"]);
		expect(types).toEqual([
			"Person",
			"WorkExperience",
			"Organization",
			"ContactPoint",
			"BreadcrumbList",
		]);
		expect(result.metaTags.find((t) => t.name === "custom")?.content).toBe(
			"val",
		);
	});

	it("validates SEO config lengths and required fields", () => {
		expect(
			manager.validateSEOConfig({ pageType: "" as "home" }).isValid,
		).toBe(false);

		const warningsResult = manager.validateSEOConfig({
			pageType: "home",
			title: "A".repeat(65),
			description: "B".repeat(165),
		});
		expect(warningsResult.isValid).toBe(true);
		expect(warningsResult.warnings).toHaveLength(2);

		const validResult = manager.validateSEOConfig({
			pageType: "home",
			title: "Short title",
			description: "Short description",
		});
		expect(validResult.isValid).toBe(true);
		expect(validResult.warnings).toHaveLength(0);
	});

	it("generates resume, contact, and home SEO presets", () => {
		const resumeSEO = manager.generateResumeSEO({
			basics: { name: "Miguel", label: "Architect", email: "m@example.com" },
			work: [
				{
					name: "Acme",
					position: "Lead",
					startDate: "2020-01",
					endDate: "Present",
					location: "Hong Kong",
				},
			],
			skills: [{ name: "Cloud", keywords: ["AWS"] }],
		});
		expect(resumeSEO.canonicalUrl).toBe("https://acevedomiguel.com/resume");

		const contactSEO = manager.generateContactSEO();
		expect(contactSEO.canonicalUrl).toBe("https://acevedomiguel.com/contact");

		const homeSEO = manager.generateHomeSEO();
		expect(homeSEO.canonicalUrl).toBe("https://acevedomiguel.com");
	});

	it("checks data consistency across updates", () => {
		const same = manager.maintainDataConsistency(
			{ name: "A", email: "a@b.com", jobTitle: "Eng", work: [1] },
			{ name: "A", email: "a@b.com", jobTitle: "Eng", work: [1] },
		);
		expect(same.isConsistent).toBe(true);
		expect(same.recommendations).toHaveLength(0);

		const changed = manager.maintainDataConsistency(
			{ name: "A", email: "a@b.com", jobTitle: "Eng", work: [1] },
			{ name: "B", email: "c@d.com", jobTitle: "Lead", work: [1, 2] },
		);
		expect(changed.isConsistent).toBe(false);
		expect(changed.inconsistencies).toHaveLength(2);
		expect(changed.recommendations).toHaveLength(2);
	});

	it("evaluates content freshness", () => {
		const recent = manager.generateContentFreshness(new Date());
		expect(recent.shouldUpdate).toBe(false);
		expect(recent.isRecent).toBe(true);

		const oldDate = new Date(Date.now() - 120 * 24 * 60 * 60 * 1000);
		const stale = manager.generateContentFreshness(oldDate);
		expect(stale.shouldUpdate).toBe(true);
		expect(stale.isRecent).toBe(false);
	});

	it("processes external links with rel=noopener noreferrer while skipping internal and existing rel", () => {
		const html = [
			'<a href="https://github.com/acevedomiguel">GH</a>',
			'<a href="https://www.acevedomiguel.com/resume/">Internal</a>',
			'<a href="https://example.com" rel="nofollow">Existing</a>',
		].join(" ");

		const processed = manager.processExternalLinks(html);
		expect(processed).toContain(
			'<a href="https://github.com/acevedomiguel" rel="noopener noreferrer">GH</a>',
		);
		expect(processed).toContain(
			'<a href="https://www.acevedomiguel.com/resume/">Internal</a>',
		);
		expect(processed).toContain(
			'<a href="https://example.com" rel="nofollow">Existing</a>',
		);
	});

	it("delegates generateRobotsTxt and builds sitemap config", async () => {
		expect(manager.generateRobotsTxt()).toContain("User-agent: *");
		const cfg = manager.generateSitemapConfig() as {
			siteUrl: string;
			additionalPaths: () => Promise<Array<{ loc: string }>>;
		};
		expect(cfg.siteUrl).toBe("https://acevedomiguel.com");
		const paths = await cfg.additionalPaths();
		expect(paths.map((p) => p.loc)).toEqual(["/", "/resume", "/contact"]);
	});

	it("produces SEO recommendations for title, description, keywords, and freshness", () => {
		const emptyRecs = manager.getSEORecommendations({
			title: "",
			description: "",
			keywords: [],
			path: "/",
			lastModified: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000),
		});
		expect(emptyRecs).toEqual([
			"Add a page title",
			"Add a meta description",
			"Add relevant keywords",
			"Consider updating content - it has been more than 3 months since last update",
		]);

		const shortRecs = manager.getSEORecommendations({
			title: "Too short",
			description: "Too short desc",
			keywords: Array.from({ length: 12 }, (_, i) => `kw${i}`),
			path: "/",
		});
		expect(shortRecs).toEqual([
			"Consider making the title longer (30-60 characters)",
			"Consider making the description longer (120-160 characters)",
			"Consider reducing the number of keywords (focus on 5-10 most relevant)",
		]);

		const longRecs = manager.getSEORecommendations({
			title: "A".repeat(65),
			description: "B".repeat(165),
			keywords: ["cloud"],
			path: "/",
		});
		expect(longRecs).toEqual([
			"Consider shortening the title (under 60 characters)",
			"Consider shortening the description (under 160 characters)",
		]);
	});
});

describe("BreadcrumbNavigation", () => {
	const nav = new BreadcrumbNavigation();

	it("emits trailing-slash URLs in BreadcrumbNavigation for non-root paths", () => {
		const { breadcrumbs, structuredData } = nav.generateReactBreadcrumbProps(
			"/sitemap/",
			"generic",
		);

		expect(breadcrumbs).toEqual([
			{ name: "Home", url: "/", position: 1 },
			{ name: "Sitemap", url: "/sitemap/", position: 2 },
		]);

		const schema = JSON.parse(structuredData);
		expect(schema.itemListElement[1].item).toBe(
			"https://acevedomiguel.com/sitemap/",
		);
	});

	it("returns only Home on root path and empty HTML for <= 1 item", () => {
		const crumbs = nav.generateBreadcrumbs({ currentPath: "/" });
		expect(crumbs).toEqual([{ name: "Home", url: "/", position: 1 }]);
		expect(nav.generateBreadcrumbHTML(crumbs)).toBe("");
	});

	it("formats known and kebab/snake-case segments and truncates beyond maxItems", () => {
		const formatted = nav.generateBreadcrumbs({
			currentPath: "/resume/my-custom_page",
		});
		expect(formatted.map((b) => b.name)).toEqual([
			"Home",
			"Resume",
			"My Custom Page",
		]);

		const truncated = nav.generateBreadcrumbs({
			currentPath: "/a/b/c/d/e",
			config: { maxItems: 3 },
		});
		expect(truncated).toHaveLength(3);
		expect(truncated.map((b) => b.position)).toEqual([1, 2, 3]);
		expect(truncated[0].name).toBe("Home");
		expect(truncated[2].name).toBe("E");
	});

	it("generates HTML breadcrumbs with custom separator and respects page configs", () => {
		const html = nav.generateBreadcrumbHTML(
			[
				{ name: "Home", url: "/", position: 1 },
				{ name: "Projects", url: "/projects/", position: 2 },
			],
			"›",
		);
		expect(html).toContain('aria-label="Breadcrumb"');
		expect(html).toContain("›");
		expect(html).toContain('aria-current="page">Projects</span>');

		expect(nav.getPageBreadcrumbConfig("home").showHome).toBe(false);
		expect(nav.getPageBreadcrumbConfig("resume").maxItems).toBe(3);
		expect(nav.getPageBreadcrumbConfig("contact").maxItems).toBe(3);
		expect(nav.getPageBreadcrumbConfig("unknown").maxItems).toBe(5);
	});
});
