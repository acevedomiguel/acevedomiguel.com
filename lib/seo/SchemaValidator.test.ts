import { SchemaValidator } from "./SchemaValidator";

describe("SchemaValidator", () => {
	const validator = new SchemaValidator();

	it("validates valid schemas including ProfilePage, ContactPage, CollectionPage, and WebSite", () => {
		const res = validator.validateMultipleSchemas([
			{
				"@context": "https://schema.org",
				"@type": "Person",
				name: "Miguel",
				jobTitle: "Cloud Architect",
				email: "me@acevedomiguel.com",
				url: "https://acevedomiguel.com",
				description: "Cloud Architect",
				image: "https://acevedomiguel.com/og-image.png",
			},
			{
				"@context": "https://schema.org",
				"@type": "ProfilePage",
				name: "Resume",
				url: "https://acevedomiguel.com/resume/",
			},
			{
				"@context": "https://schema.org",
				"@type": "ContactPage",
				name: "Contact",
				url: "https://acevedomiguel.com/contact/",
			},
			{
				"@context": "https://schema.org",
				"@type": "CollectionPage",
				name: "Projects",
				url: "https://acevedomiguel.com/projects/",
			},
			{
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@context": "https://schema.org",
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: "/",
					},
				],
			},
		]);

		expect(res.errors).toEqual([]);
		expect(res.isValid).toBe(true);
	});

	it("reports basic structure errors, unknown type warnings, and respects allowWarnings=false", () => {
		expect(validator.validateSchema(null).isValid).toBe(false);

		const badContext = validator.validateSchema({
			"@context": "http://example.com",
			"@type": "CustomThing",
		});
		expect(badContext.errors).toContain(
			'Invalid @context value. Expected "https://schema.org"',
		);
		expect(badContext.warnings[0]).toContain("Unknown schema type: CustomThing");

		const noContextOrType = validator.validateSchema({});
		expect(noContextOrType.errors).toEqual([
			"Missing required @context property",
			"Missing required @type property",
		]);

		const suppressed = validator.validateSchema(
			{
				"@context": "https://schema.org",
				"@type": "Organization",
				name: "Acme",
			},
			{ allowWarnings: false },
		);
		expect(suppressed.isValid).toBe(true);
		expect(suppressed.warnings).toEqual([]);
	});

	it("validates URLs, nested schemas, and special requirements", () => {
		const res = validator.validateSchema(
			{
				"@context": "https://schema.org",
				"@type": "Person",
				name: "Miguel",
				jobTitle: "Architect",
				email: "not-an-email",
				url: "not-a-url",
				sameAs: ["https://github.com/acevedomiguel", "bad-url"],
				worksFor: [
					{
						"@context": "https://schema.org",
						"@type": "Organization",
						name: "",
					},
				],
				author: {
					"@context": "https://schema.org",
					"@type": "Organization",
					name: "Acme",
				},
			},
			{ validateUrls: true },
		);

		expect(res.isValid).toBe(false);
		expect(res.errors).toContain("Invalid email format in Person schema");
		expect(res.errors).toContain(
			'Nested schema "worksFor[0]": Missing required field "name" for Organization schema',
		);
		expect(res.warnings).toEqual(
			expect.arrayContaining([
				"Invalid URL in url: not-a-url",
				"Invalid URL in sameAs[1]: bad-url",
			]),
		);

		const badWork = validator.validateSchema({
			"@context": "https://schema.org",
			"@type": "WorkExperience",
			name: "Eng",
			employer: { "@type": "Organization", name: "Acme" },
			startDate: "2024-01-01",
			endDate: "2023-01-01",
		});
		expect(badWork.errors).toContain(
			"Invalid date range: endDate must be after startDate",
		);

		const badBreadcrumbs = validator.validateSchema({
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: "Home", item: "/" },
				{ "@type": "ListItem", position: 3, name: "Skip", item: "/skip/" },
			],
		});
		expect(badBreadcrumbs.errors).toContain(
			"BreadcrumbList positions must be sequential starting from 1",
		);
	});

	it("creates fallback schemas for known and unknown types", () => {
		expect(validator.createFallbackSchema({}, "Person")).toEqual({
			"@context": "https://schema.org",
			"@type": "Person",
			name: "Unknown Person",
			jobTitle: "Professional",
		});
		expect(validator.createFallbackSchema({}, "Organization")).toEqual({
			"@context": "https://schema.org",
			"@type": "Organization",
			name: "Unknown Organization",
		});
		expect(validator.createFallbackSchema({}, "WorkExperience")).toEqual({
			"@context": "https://schema.org",
			"@type": "WorkExperience",
			name: "Work Experience",
			employer: {
				"@type": "Organization",
				name: "Unknown Company",
			},
		});
		expect(validator.createFallbackSchema({}, "Thing")).toEqual({
			"@context": "https://schema.org",
			"@type": "Thing",
		});
	});
});
