import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Index from "../../pages/resume/index";
import { loadResumeData } from "../../lib/loadResume";

jest.mock("../../components/meta", () => () => null);

jest.mock("next/router", () => ({
	useRouter: () => ({
		pathname: "/resume",
		asPath: "/resume",
		query: {},
		push: jest.fn(),
	}),
}));

const resume = loadResumeData();

describe("Resume page", () => {
	it("shows the full name under the shared top bar", () => {
		render(<Index resume={resume} />);

		expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
			"Acevedo Miguel Angel",
		);
		expect(
			screen.getByRole("navigation", { name: "Primary" }),
		).toBeInTheDocument();
	});

	it("offers one quiet download link, not a pair of links or a button", () => {
		render(<Index resume={resume} />);

		const link = screen.getByRole("link", { name: "Download PDF" });

		expect(link).toHaveAttribute("href", "/resume.pdf");
		expect(link).toHaveAttribute("download", "Acevedo_Miguel_Resume.pdf");
		expect(screen.queryByRole("link", { name: "View" })).not.toBeInTheDocument();
		expect(screen.queryByRole("link", { name: "PDF" })).not.toBeInTheDocument();
	});

	it("places the download link on the name's row, right-aligned, with nothing above it", () => {
		render(<Index resume={resume} />);

		const heading = screen.getByRole("heading", { level: 1 });
		const link = screen.getByRole("link", { name: "Download PDF" });
		const row = heading.parentElement;

		expect(row).toBe(link.parentElement);
		expect(row).toHaveClass("justify-between");
		// The link is no longer in a standalone header row above the name.
		expect(row?.previousElementSibling).toBeNull();
	});

	it("starts the page with the same top spacing as the other content pages", () => {
		const { container } = render(<Index resume={resume} />);

		// No standalone download row above the name, so the page container owns
		// the gap under the top bar (home and projects use py-10).
		expect(container.querySelector("main")).toHaveClass("pt-10");
	});

	it("shows the full address, city and region, like the contact page", () => {
		render(<Index resume={resume} />);

		expect(screen.getByText("Kowloon, Hong Kong")).toBeInTheDocument();
	});

	it("renders every role from the resume data", () => {
		render(<Index resume={resume} />);

		expect(screen.getAllByText(resume.work[0].position).length).toBeGreaterThan(0);
		expect(
			screen.getAllByText(new RegExp(resume.work[0].name)).length,
		).toBeGreaterThan(0);
		expect(screen.getAllByText(/Tensor Energy/).length).toBeGreaterThan(0);
	});

	it("gives every role a collapse control, closed to begin with", () => {
		render(<Index resume={resume} />);

		expect(screen.getAllByRole("button", { expanded: false })).toHaveLength(
			resume.work.length,
		);
	});

	it("wires each control to a bullet list of its own", () => {
		const { container } = render(<Index resume={resume} />);

		const toggles = screen.getAllByRole("button", { expanded: false });
		const totalHighlights = resume.work.reduce(
			(sum, role) => sum + role.highlights.length,
			0,
		);

		let counted = 0;

		for (const toggle of toggles) {
			const list = container.querySelector(
				`#${toggle.getAttribute("aria-controls")}`,
			);
			expect(list).toBeInTheDocument();
			counted += within(list as HTMLElement).getAllByRole("listitem").length;
		}

		expect(counted).toBe(totalHighlights);
	});

	it("expands a role on the first tap and collapses it on the second", async () => {
		const user = userEvent.setup();
		const { container } = render(<Index resume={resume} />);

		const toggle = screen.getAllByRole("button", { expanded: false })[0];
		const list = container.querySelector(
			`#${toggle.getAttribute("aria-controls")}`,
		) as HTMLElement;

		expect(list).toHaveClass("hidden");

		await user.click(toggle);

		expect(toggle).toHaveAttribute("aria-expanded", "true");
		expect(list).not.toHaveClass("hidden");

		await user.click(toggle);

		expect(toggle).toHaveAttribute("aria-expanded", "false");
		expect(list).toHaveClass("hidden");
	});

	it("leaves the bullets visible on desktop without any interaction", () => {
		const { container } = render(<Index resume={resume} />);

		const list = container.querySelector("#role-0-highlights") as HTMLElement;

		// sm:block overrides the collapsed state from 640px up.
		expect(list).toHaveClass("sm:block");
		expect(within(list).getAllByRole("listitem").length).toBeGreaterThan(0);
	});

	it("keeps the section names the design settled on", () => {
		render(<Index resume={resume} />);

		expect(
			screen.getByRole("heading", { name: "Professional Experience" }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { name: "Areas of Expertise" }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { name: "Languages" }),
		).toBeInTheDocument();
	});

	it("loads the resume data at build time", async () => {
		const { getStaticProps } = await import("../../pages/resume/index");

		const result = await getStaticProps(
			{} as Parameters<typeof getStaticProps>[0],
		);

		expect(result).toMatchObject({
			props: { resume: { basics: { name: "Acevedo Miguel Angel" } } },
		});
	});
});
