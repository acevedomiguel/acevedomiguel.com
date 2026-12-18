import { StructuredDataGenerator } from "./StructuredDataGenerator";

describe("StructuredDataGenerator", () => {
	const generator = new StructuredDataGenerator();

	const basePerson = {
		"@type": "Person" as const,
		name: "Acevedo Miguel Angel",
		jobTitle: "Cloud Architect",
		description: "20+ years in cloud",
		url: "https://acevedomiguel.com",
		image: "https://acevedomiguel.com/og-image.png",
		email: "me@acevedomiguel.com",
		address: {
			"@type": "PostalAddress" as const,
			addressLocality: "Kowloon",
			addressCountry: "HK",
		},
		sameAs: ["https://github.com/acevedomiguel"],
		knowsAbout: ["AWS"],
	};

	it("generates Person schema with and without alternateName and throws on missing required fields", () => {
		const withoutAlt = generator.generatePersonSchema(basePerson);
		expect(withoutAlt.alternateName).toBeUndefined();

		const withAlt = generator.generatePersonSchema({
			...basePerson,
			alternateName: ["Miguel Acevedo"],
		});
		expect(withAlt.alternateName).toEqual(["Miguel Acevedo"]);

		expect(() =>
			generator.generatePersonSchema({ ...basePerson, name: "" }),
		).toThrow("Person schema requires name and jobTitle");
	});

	it("generates WorkExperience schemas, defaults jobLocation, and handles non-array input", () => {
		expect(
			generator.generateWorkExperienceSchema(null as never),
		).toEqual([]);

		const result = generator.generateWorkExperienceSchema([
			{
				"@type": "WorkExperience",
				name: "Lead",
				description: "",
				startDate: "2022-01",
				employer: { "@type": "Organization", name: "Tensor Energy" },
				jobLocation: undefined as never,
				skills: undefined as never,
			},
			{
				"@type": "WorkExperience",
				name: "",
				description: "Filtered out",
				startDate: "2020-01",
				employer: { "@type": "Organization", name: "Skip" },
				jobLocation: undefined as never,
				skills: [],
			},
		]);

		expect(result).toHaveLength(1);
		expect(result[0].jobLocation.address.addressCountry).toBe("Unknown");
		expect(result[0].skills).toEqual([]);
	});

	it("generates Organization, ContactPoint, Website, and Breadcrumb schemas", () => {
		expect(() =>
			generator.generateOrganizationSchema({ "@type": "Organization", name: "" }),
		).toThrow("Organization schema requires name");
		expect(
			generator.generateOrganizationSchema({
				"@type": "Organization",
				name: "Tensor Energy",
			}).name,
		).toBe("Tensor Energy");

		expect(() =>
			generator.generateContactPointSchema({
				"@type": "ContactPoint",
				contactType: "",
			}),
		).toThrow("ContactPoint schema requires contactType");
		expect(
			generator.generateContactPointSchema({
				"@type": "ContactPoint",
				contactType: "Professional",
			}).availableLanguage,
		).toEqual(["en", "es"]);

		expect(() =>
			generator.generateWebsiteSchema({
				name: "",
				url: "",
				description: "",
				author: basePerson,
			}),
		).toThrow("Website schema requires name and url");

		expect(generator.generateBreadcrumbSchema([]).itemListElement).toEqual([]);
		expect(
			generator.generateBreadcrumbSchema([
				{ name: "Home", url: "https://acevedomiguel.com/", position: 1 },
			]).itemListElement,
		).toHaveLength(1);
	});

	it("generates ProfilePage, ContactPage, and CollectionPage schemas (SoftwareApplication & CreativeWork)", () => {
		const profile = generator.generateProfilePageSchema({
			url: "https://acevedomiguel.com/resume/",
			name: "Resume",
			description: "Resume page",
			person: basePerson,
		});
		expect(profile["@type"]).toBe("ProfilePage");

		const contact = generator.generateContactPageSchema({
			url: "https://acevedomiguel.com/contact/",
			name: "Contact",
			description: "Contact page",
			person: basePerson,
			contactPoint: {
				"@type": "ContactPoint",
				contactType: "Professional",
				email: "me@acevedomiguel.com",
			},
		});
		expect(contact["@type"]).toBe("ContactPage");
		expect(contact.mainEntity.contactPoint.contactType).toBe("Professional");

		const collection = generator.generateProjectsCollectionSchema({
			url: "https://acevedomiguel.com/projects/",
			name: "Projects",
			description: "Projects list",
			projects: [
				{
					title: "Cuota",
					description: "Expense splitter",
					href: "https://example.com/cuota",
					date: "2026-11-26",
					type: "Software",
				},
				{
					title: "Sensor Node",
					description: "ESP32 board",
					href: "https://example.com/sensor",
					date: "2026-10-01",
					type: "Hardware",
				},
			],
		});
		expect(collection.mainEntity.itemListElement[0].item["@type"]).toBe(
			"SoftwareApplication",
		);
		expect(collection.mainEntity.itemListElement[1].item["@type"]).toBe(
			"CreativeWork",
		);
	});

	it("converts resume JSON to WorkExperience and Person schemas", () => {
		expect(generator.convertResumeToWorkExperience(null)).toEqual([]);

		const work = generator.convertResumeToWorkExperience({
			work: [
				{
					name: "Tensor Energy",
					position: "Cloud Lead",
					startDate: "Jan 2022",
					endDate: "Present",
					location: "Hong Kong",
					highlights: ["Built platform"],
					stack: ["AWS"],
				},
				{
					name: "Remote Co",
					position: "Dev",
					startDate: "Jan 2018",
					endDate: "Dec 2019",
					location: "Remote",
				},
				{
					startDate: "2015",
				},
			],
		});

		expect(work[0].endDate).toBeUndefined();
		expect(work[0].jobLocation.address.addressCountry).toBe("HK");
		expect(work[1].jobLocation.address.addressCountry).toBe("Remote");
		expect(work[2].jobLocation.address.addressCountry).toBe("Unknown");

		const person = generator.convertResumeToPersonSchema({
			basics: {
				name: "Miguel",
				label: "Architect",
				email: "m@example.com",
				location: { city: "Kowloon", countryCode: "HK" },
				profiles: [{ url: "https://github.com/acevedomiguel" }],
			},
			skills: [
				{ name: "Cloud", keywords: ["AWS", "Kubernetes"] },
				{ name: "More", keywords: ["AWS"] },
			],
		});
		expect(person.knowsAbout).toEqual(["AWS", "Kubernetes"]);

		const emptyPerson = generator.convertResumeToPersonSchema({});
		expect(emptyPerson.name).toBe("Unknown");
		expect(emptyPerson.knowsAbout).toEqual([]);
	});

	it("validates structured data basics", () => {
		expect(generator.validateStructuredData({}).isValid).toBe(false);

		const personErrors = generator.validateStructuredData({
			"@context": "https://schema.org",
			"@type": "Person",
		});
		expect(personErrors.errors).toEqual([
			"Person schema missing required name property",
			"Person schema missing required jobTitle property",
		]);
		expect(personErrors.warnings).toEqual([
			"Person schema missing email property",
		]);

		const workErrors = generator.validateStructuredData({
			"@context": "https://schema.org",
			"@type": "WorkExperience",
		});
		expect(workErrors.errors).toEqual([
			"WorkExperience schema missing required name property",
			"WorkExperience schema missing required employer name",
		]);
		expect(workErrors.warnings).toEqual([
			"WorkExperience schema missing startDate",
		]);
	});
});
