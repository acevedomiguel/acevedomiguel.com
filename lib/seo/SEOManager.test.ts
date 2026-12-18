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
		const person = schemas.find((s: { "@type": string }) => s["@type"] === "Person");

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
		const getOgType = (pageType: "home" | "resume" | "contact" | "projects" | "generic") => {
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

	it("emits trailing-slash URLs in BreadcrumbNavigation for non-root paths", () => {
		const nav = new BreadcrumbNavigation();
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
});
