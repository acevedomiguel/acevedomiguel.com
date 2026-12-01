import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProfileHeading from "./profile-heading";
import { PROFILE } from "../lib/profile";
import { loadResumeData } from "../lib/loadResume";

describe("ProfileHeading", () => {
	it("renders the name as the page h1 with the shared type styles", () => {
		render(<ProfileHeading name="Jane Doe" role="Engineer" />);

		const heading = screen.getByRole("heading", { level: 1 });

		expect(heading).toHaveTextContent("Jane Doe");
		expect(heading).toHaveClass(
			"mb-1.5",
			"text-[26px]",
			"sm:text-[30px]",
			"font-semibold",
			"leading-[1.15]",
		);
	});

	it("passes an id through so a section can label itself with the h1", () => {
		render(<ProfileHeading id="page-title" name="Jane Doe" role="Engineer" />);

		expect(screen.getByRole("heading", { level: 1 })).toHaveAttribute(
			"id",
			"page-title",
		);
	});

	it("renders the role as a UI-typed line, not body prose", () => {
		render(<ProfileHeading name="Jane Doe" role="Engineer" />);

		const role = screen.getByText("Engineer");

		expect(role.tagName).toBe("P");
		expect(role).toHaveClass(
			"profile-role",
			"mb-5",
			"text-sm",
			"sm:text-[15px]",
			"font-medium",
		);
	});

	it("renders a supplied action on the same row as the name, aligned right", () => {
		render(
			<ProfileHeading
				name="Jane Doe"
				role="Engineer"
				action={<a href="/resume.pdf">Download PDF</a>}
			/>,
		);

		const heading = screen.getByRole("heading", { level: 1 });
		const action = screen.getByRole("link", { name: "Download PDF" });
		const row = heading.parentElement;

		expect(row).toBe(action.parentElement);
		expect(row).toHaveClass("flex", "items-start", "justify-between");
	});

	it("renders no wrapper row when there is no action", () => {
		render(<ProfileHeading name="Jane Doe" role="Engineer" />);

		const heading = screen.getByRole("heading", { level: 1 });
		const role = screen.getByText("Engineer");

		// Without an action the h1 and role are direct siblings (no flex wrapper).
		expect(heading.parentElement).toBe(role.parentElement);
		expect(heading.parentElement).not.toHaveClass("justify-between");
	});

	/**
	 * The homepage has no data source of its own, so PROFILE duplicates the resume
	 * JSON by hand. This is the guard that keeps the two from drifting again —
	 * "and" versus "&" is exactly how this bug started.
	 */
	it("keeps the homepage constants in step with the resume data", () => {
		const resume = loadResumeData();

		expect(PROFILE.name).toBe(resume.basics.name);
		expect(PROFILE.role).toBe(resume.basics.label);
	});
});
