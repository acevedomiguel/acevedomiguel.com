import { render, screen, within } from "@testing-library/react";
import Index from "../../pages/index";
import { PROFILE } from "../../lib/profile";

jest.mock("../../components/meta", () => () => null);

jest.mock("next/router", () => ({
	useRouter: () => ({ pathname: "/", asPath: "/", query: {}, push: jest.fn() }),
}));

describe("Homepage", () => {
	it("shows a single visible h1 carrying the full name", () => {
		render(<Index />);

		const headings = screen.getAllByRole("heading", { level: 1 });

		expect(headings).toHaveLength(1);
		expect(headings[0]).toHaveTextContent("Acevedo Miguel Angel");
		expect(headings[0]).not.toHaveClass("sr-only");
	});

	it("shows the role line from the shared profile constants", () => {
		render(<Index />);

		const role = screen.getByText(PROFILE.role);

		expect(role.tagName).toBe("P");
		expect(role).toHaveClass("profile-role");
	});

	it("offers the resume action first and contact second", () => {
		render(<Index />);

		const main = within(screen.getByRole("main"));
		const actions = main
			.getAllByRole("link")
			.filter((link) =>
				["View resume", "Contact me"].includes(link.textContent ?? ""),
			);

		expect(actions.map((link) => link.textContent)).toEqual([
			"View resume",
			"Contact me",
		]);
		expect(actions[0]).toHaveAttribute("href", "/resume");
		expect(actions[1]).toHaveAttribute("href", "/contact");
	});

	it("no longer pushes a PDF download from the homepage", () => {
		render(<Index />);

		expect(screen.queryByText(/download resume/i)).not.toBeInTheDocument();
	});

	it("shows exactly one selected project on the homepage", () => {
		render(<Index />);

		const section = screen.getByRole("region", { name: "Working on" });
		const links = within(section)
			.getAllByRole("link")
			.filter(
				(link) =>
					link.textContent?.includes("Cuota") ||
					link.textContent?.includes("DashBurn") ||
					link.textContent?.includes("Burn Blocks"),
			);

		expect(links).toHaveLength(1);
	});

	it("features Cuota, linking to its public page", () => {
		render(<Index />);

		const section = screen.getByRole("region", { name: "Working on" });
		const link = within(section).getByRole("link", { name: /Cuota/ });

		expect(link).toHaveAttribute(
			"href",
			"https://acevedomiguel.github.io/cuota-core/",
		);
	});

	it("shows the featured project's type and date", () => {
		render(<Index />);

		const section = within(
			screen.getByRole("region", { name: "Working on" }),
		);

		expect(section.getByText("Software · November 2026")).toBeInTheDocument();
	});

	it("opens the featured project in a new tab without handing over the opener", () => {
		render(<Index />);

		const section = screen.getByRole("region", { name: "Working on" });
		const link = within(section).getByRole("link", { name: /Cuota/ });

		expect(link).toHaveAttribute("target", "_blank");
		expect(link.getAttribute("rel")).toContain("noopener");
	});

	it("gives the featured project screenshot descriptive alt text", () => {
		render(<Index />);

		expect(screen.getByAltText("Cuota screenshot")).toBeInTheDocument();
	});

	it("carries a one-line description for the featured project", () => {
		render(<Index />);

		const section = within(
			screen.getByRole("region", { name: "Working on" }),
		);

		expect(
			section.getByText(
				"A self-hosted app for two people that splits shared expenses in proportion to their incomes.",
			),
		).toBeInTheDocument();
	});

	it("links to the full projects page", () => {
		render(<Index />);

		const section = within(
			screen.getByRole("region", { name: "Working on" }),
		);

		expect(
			section.getByRole("link", { name: "View all projects" }),
		).toHaveAttribute("href", "/projects");
	});

	it("anchors the Working on section for deep links", () => {
		const { container } = render(<Index />);

		expect(container.querySelector("#selected-work")).toBeInTheDocument();
	});

	it("renders Working on before Areas of expertise", () => {
		render(<Index />);

		const selectedWork = screen.getByRole("region", { name: "Working on" });
		const expertise = screen.getByRole("heading", {
			name: "Areas of expertise",
		});

		expect(
			selectedWork.compareDocumentPosition(expertise) &
				Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
	});

	it("renders Areas of expertise exactly once", () => {
		render(<Index />);

		expect(screen.getAllByText("Areas of expertise")).toHaveLength(1);
	});

	it("lists the revised expertise categories and items in order", () => {
		render(<Index />);

		const section = screen.getByRole("region", { name: "Areas of expertise" });
		const items = within(section)
			.getAllByRole("listitem")
			.map((item) => item.textContent);

		expect(items).toEqual([
			"Serverless & Event-Driven Architecture",
			"IoT Platforms & Device Integration",
			"Multi-Region, High-Availability Systems",
			"CI/CD Pipeline Design & Optimization",
			"Infrastructure as Code (CDK & Terraform)",
			"Observability & Production Operations",
		]);
	});

	it("drops the vague expertise phrases", () => {
		render(<Index />);

		for (const phrase of [
			"Serverless Architecture Patterns",
			"Zero-Touch CI/CD",
			"Technical Governance",
			"Modernization Roadmaps",
			"Security Hardening",
		]) {
			expect(screen.queryByText(phrase)).not.toBeInTheDocument();
		}
	});

	it("has no Background section", () => {
		render(<Index />);

		expect(
			screen.queryByRole("heading", { name: /background/i }),
		).not.toBeInTheDocument();
	});

	it("closes with an open-to-work line and an email link", () => {
		render(<Index />);

		const closing = screen.getByRole("region", { name: "Work with me" });

		expect(closing).toHaveTextContent(/open to work/i);
		expect(
			within(closing).getByRole("link", { name: "me@acevedomiguel.com" }),
		).toHaveAttribute("href", "mailto:me@acevedomiguel.com");
	});
});
