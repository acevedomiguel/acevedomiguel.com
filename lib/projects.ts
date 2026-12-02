/**
 * The single source of truth for the Projects section.
 *
 * Both the homepage (one featured project) and `/projects/` (the full
 * newest-first list) read from here. Adding a project, changing which project
 * is featured, or introducing a new `type` is a data-only change: no component,
 * route or type definition needs editing.
 */

export interface Project {
	/** Stable identifier, unique across the list. */
	id: string;
	title: string;
	description: string;
	href: string;
	image: string;
	/** ISO 8601 calendar date (YYYY-MM-DD). Drives newest-first ordering. */
	date: string;
	/** Free-form label such as "Software" or "Hardware". */
	type: string;
	/** Exactly one project may be featured; the homepage shows that one. */
	featured?: boolean;
}

export const PROJECTS: Project[] = [
	{
		id: "burnblocks",
		title: "Burn Blocks",
		description:
			"Shared read-only Go libraries and a CLI for Kimi Code, OpenRouter and DeepSeek usage, credits and estimated runway.",
		href: "https://acevedomiguel.github.io/burnblocks/",
		image: "/images/projects/burnblocks.png",
		date: "2026-11-26",
		type: "Software",
	},
	{
		id: "cuota",
		title: "Cuota",
		description:
			"A self-hosted app for two people that splits shared expenses in proportion to their incomes.",
		href: "https://acevedomiguel.github.io/cuota-core/",
		image: "/images/projects/cuota.png",
		date: "2026-11-26",
		type: "Software",
		featured: true,
	},
	{
		id: "dashburn",
		title: "DashBurn",
		description:
			"A read-only terminal dashboard that shows Kimi Code quota and OpenRouter credits side by side.",
		href: "https://acevedomiguel.github.io/dashburn/",
		image: "/images/projects/dashburn.png",
		date: "2026-11-24",
		type: "Software",
	},
];

/**
 * Newest first. ISO dates compare lexicographically, and `Array.prototype.sort`
 * is stable, so projects that share a date keep their order in `PROJECTS`.
 */
export function sortProjectsNewestFirst(
	projects: Project[] = PROJECTS,
): Project[] {
	return [...projects].sort((a, b) => {
		if (a.date < b.date) return 1;
		if (a.date > b.date) return -1;
		return 0;
	});
}

/** The project the homepage features, or `undefined` if none is marked. */
export function getFeaturedProject(
	projects: Project[] = PROJECTS,
): Project | undefined {
	return projects.find((project) => project.featured);
}

const MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

/**
 * Render an ISO date as "November 2026". Parsed by hand rather than through
 * `Date` so the output is deterministic and independent of the local timezone.
 */
export function formatProjectDate(iso: string): string {
	const [year, month] = iso.split("-");
	const monthName = MONTHS[Number(month) - 1];
	return monthName ? `${monthName} ${year}` : year;
}
