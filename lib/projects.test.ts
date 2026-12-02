import {
	PROJECTS,
	formatProjectDate,
	getFeaturedProject,
	sortProjectsNewestFirst,
} from "./projects";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

describe("projects data", () => {
	it("gives every project a unique id", () => {
		const ids = PROJECTS.map((project) => project.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it("uses valid ISO calendar dates", () => {
		for (const project of PROJECTS) {
			expect(project.date).toMatch(ISO_DATE);
			expect(Number.isNaN(Date.parse(project.date))).toBe(false);
		}
	});

	it("ships at least two projects", () => {
		expect(PROJECTS.length).toBeGreaterThanOrEqual(2);
	});

	it("marks exactly one project as featured", () => {
		expect(PROJECTS.filter((project) => project.featured)).toHaveLength(1);
	});
});

describe("sortProjectsNewestFirst", () => {
	it("orders the seeded projects newest first", () => {
		expect(sortProjectsNewestFirst().map((project) => project.title)).toEqual([
			"Burn Blocks",
			"Cuota",
			"DashBurn",
		]);
	});

	it("keeps the data-file order when dates are equal", () => {
		const base = PROJECTS[0];
		const sameDate = [
			{ ...base, id: "first", title: "First", date: "2026-01-01" },
			{ ...base, id: "second", title: "Second", date: "2026-01-01" },
		];

		expect(sortProjectsNewestFirst(sameDate).map((project) => project.title)).toEqual([
			"First",
			"Second",
		]);
	});

	it("does not mutate the input array", () => {
		const input = [...PROJECTS];
		sortProjectsNewestFirst(input);

		expect(input.map((project) => project.id)).toEqual(
			PROJECTS.map((project) => project.id),
		);
	});
});

describe("getFeaturedProject", () => {
	it("returns the featured project", () => {
		expect(getFeaturedProject()?.title).toBe("Cuota");
	});

	it("returns undefined when nothing is featured", () => {
		expect(getFeaturedProject([])).toBeUndefined();
	});
});

describe("formatProjectDate", () => {
	it("renders an ISO date as a full month and year", () => {
		expect(formatProjectDate("2026-11-26")).toBe("November 2026");
	});
});
