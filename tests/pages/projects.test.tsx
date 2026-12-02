import { render, screen, within } from "@testing-library/react";
import Projects from "../../pages/projects/index";
import { formatProjectDate, sortProjectsNewestFirst } from "../../lib/projects";

jest.mock("../../components/meta", () => () => null);

jest.mock("next/router", () => ({
	useRouter: () => ({
		pathname: "/projects",
		asPath: "/projects/",
		query: {},
		push: jest.fn(),
	}),
}));

const rows = () =>
	within(screen.getByRole("main")).getAllByRole("listitem");

describe("Projects page", () => {
	it("shows a single page heading", () => {
		render(<Projects />);

		const headings = screen.getAllByRole("heading", { level: 1 });

		expect(headings).toHaveLength(1);
		expect(headings[0]).toHaveTextContent("Projects");
	});

	it("uses the shared page-title typography, matching the homepage name", () => {
		render(<Projects />);

		expect(screen.getByRole("heading", { level: 1 })).toHaveClass(
			"text-[26px]",
			"leading-[1.15]",
			"font-semibold",
			"tracking-[-0.012em]",
			"sm:text-[30px]",
		);
	});

	it("lists every project", () => {
		render(<Projects />);

		expect(rows()).toHaveLength(sortProjectsNewestFirst().length);
	});

	it("orders the projects newest first", () => {
		render(<Projects />);

		const titles = rows().map((row) => row.textContent ?? "");

		expect(titles[0]).toContain("Burn Blocks");
		expect(titles[1]).toContain("Cuota");
		expect(titles[2]).toContain("DashBurn");
	});

	it("shows a visible type label and date on every project row", () => {
		render(<Projects />);

		for (const project of sortProjectsNewestFirst()) {
			const row = rows().find((item) =>
				item.textContent?.includes(project.title),
			);

			expect(row).toBeTruthy();
			expect(row).toHaveTextContent(
				`${project.type} · ${formatProjectDate(project.date)}`,
			);
		}
	});

	it("gives every project screenshot descriptive alt text", () => {
		render(<Projects />);

		for (const project of sortProjectsNewestFirst()) {
			expect(
				screen.getByAltText(`${project.title} screenshot`),
			).toBeInTheDocument();
		}
	});

	it("keeps the screenshot alt out of the link's accessible name", () => {
		render(<Projects />);

		for (const project of sortProjectsNewestFirst()) {
			const link = screen.getByRole("link", {
				name: new RegExp(project.title),
			});

			expect(link).toHaveAccessibleName(new RegExp(project.title));
			expect(link).not.toHaveAccessibleName(/screenshot/);
		}
	});

	it("links every project to its public page in a new tab", () => {
		render(<Projects />);

		for (const project of sortProjectsNewestFirst()) {
			const link = screen.getByRole("link", {
				name: new RegExp(project.title),
			});

			expect(link).toHaveAttribute("href", project.href);
			expect(link).toHaveAttribute("target", "_blank");
			expect(link.getAttribute("rel")).toContain("noopener");
		}
	});
});
