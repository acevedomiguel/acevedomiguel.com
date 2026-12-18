import { render, screen } from "@testing-library/react";
import WorkExperience from "./WorkExperience";

interface RoleOverrides {
	name?: string;
	position?: string;
	startDate?: string;
	endDate?: string;
	summary?: string;
	highlights?: string[];
	location?: string;
}

const role = (overrides: RoleOverrides = {}) => ({
	name: "Company",
	position: "Engineer",
	startDate: "Jan 2020",
	endDate: "Dec 2021",
	summary: "",
	highlights: ["Did a thing"],
	location: "Hong Kong",
	...overrides,
});

const renderedOrder = (container: HTMLElement) =>
	Array.from(container.querySelectorAll("article")).map(
		(article) => article.querySelector("span.resume-ui")?.textContent,
	);

describe("WorkExperience", () => {
	it("puts the ongoing role first", () => {
		const { container } = render(
			<WorkExperience
				work={[
					role({ name: "Finished", startDate: "Jan 2015", endDate: "Dec 2021" }),
					role({ name: "Ongoing", startDate: "Jan 2022", endDate: "Present" }),
				]}
			/>,
		);

		expect(renderedOrder(container)).toEqual([
			"Ongoing • Hong Kong",
			"Finished • Hong Kong",
		]);
	});

	it("breaks a tie on the end date with the later start date", () => {
		const { container } = render(
			<WorkExperience
				work={[
					role({ name: "Older Start", startDate: "Jan 2015" }),
					role({ name: "Newer Start", startDate: "Jun 2018" }),
				]}
			/>,
		);

		expect(renderedOrder(container)).toEqual([
			"Newer Start • Hong Kong",
			"Older Start • Hong Kong",
		]);
	});

	it("falls back to the company name when the role has no location", () => {
		render(
			<WorkExperience work={[role({ name: "Remote Co", location: "" })]} />,
		);

		expect(screen.getAllByText("Remote Co").length).toBeGreaterThan(0);
	});

	it("renders the summary and every highlight", () => {
		render(
			<WorkExperience
				work={[
					role({
						summary: "Kept the lights on",
						highlights: ["Shipped a thing", "Fixed a thing"],
					}),
				]}
			/>,
		);

		expect(screen.getByText("Kept the lights on")).toBeInTheDocument();
		expect(screen.getAllByRole("listitem")).toHaveLength(2);
	});

	it("renders exactly one h3 heading per work item", () => {
		render(
			<WorkExperience
				work={[
					role({ name: "Company A", position: "Lead" }),
					role({ name: "Company B", position: "Engineer", startDate: "Jan 2018", endDate: "Dec 2019" }),
				]}
			/>,
		);

		expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
	});
});
