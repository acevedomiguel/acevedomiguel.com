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

	it("lists DashBurn and Burn Blocks, each linking to its public page", () => {
		render(<Index />);

		const section = screen.getByRole("region", { name: "Selected work" });
		const links = within(section).getAllByRole("link");

		expect(links).toHaveLength(2);

		expect(links[0]).toHaveAccessibleName(/DashBurn/);
		expect(links[0]).toHaveAttribute(
			"href",
			"https://acevedomiguel.github.io/dashburn/",
		);

		expect(links[1]).toHaveAccessibleName(/Burn Blocks/);
		expect(links[1]).toHaveAttribute(
			"href",
			"https://acevedomiguel.github.io/burnblocks/",
		);
	});

	it("opens each project in a new tab without handing over the opener", () => {
		render(<Index />);

		const section = screen.getByRole("region", { name: "Selected work" });

		for (const link of within(section).getAllByRole("link")) {
			expect(link).toHaveAttribute("target", "_blank");
			expect(link.getAttribute("rel")).toContain("noopener");
		}
	});

	it("carries a one-line description per project", () => {
		render(<Index />);

		const section = within(
			screen.getByRole("region", { name: "Selected work" }),
		);

		expect(
			section.getByText(
				"A read-only terminal dashboard that shows Kimi Code quota and OpenRouter credits side by side.",
			),
		).toBeInTheDocument();
		expect(
			section.getByText(
				"Shared read-only Go libraries and a CLI for Kimi Code, OpenRouter and DeepSeek usage, credits and estimated runway.",
			),
		).toBeInTheDocument();
	});

	it("anchors the section so the top bar Projects link resolves", () => {
		const { container } = render(<Index />);

		expect(container.querySelector("#selected-work")).toBeInTheDocument();
	});

	it("renders Selected work before Areas of expertise", () => {
		render(<Index />);

		const selectedWork = screen.getByRole("region", { name: "Selected work" });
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
			"Cloud Cost Optimization",
			"Technical Leadership & Mentoring",
			"Platform Modernization",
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
