import { render, screen, within } from "@testing-library/react";
import Nav from "./nav";
import { PROFILE } from "../lib/profile";

const mockPathname = jest.fn((): string => "/");

jest.mock("next/router", () => ({
	useRouter: () => ({ pathname: mockPathname() }),
}));

jest.mock("next-themes", () => ({
	useTheme: () => ({ theme: "system", setTheme: jest.fn() }),
}));

beforeEach(() => {
	mockPathname.mockReturnValue("/");
});

describe("Nav", () => {
	it("renders the three navigation labels in order", () => {
		render(<Nav />);

		const nav = screen.getByRole("navigation", { name: "Primary" });
		const links = within(nav).getAllByRole("link");

		expect(links.map((link) => link.textContent)).toEqual([
			"Resume",
			"Projects",
			"Contact",
		]);
	});

	it("points each label at its destination", () => {
		render(<Nav />);

		const nav = screen.getByRole("navigation", { name: "Primary" });

		expect(within(nav).getByRole("link", { name: "Resume" })).toHaveAttribute(
			"href",
			"/resume",
		);
		expect(within(nav).getByRole("link", { name: "Projects" })).toHaveAttribute(
			"href",
			"/projects",
		);
		expect(within(nav).getByRole("link", { name: "Contact" })).toHaveAttribute(
			"href",
			"/contact",
		);
	});

	it("names the signature link so it works with a screen reader", () => {
		render(<Nav />);

		expect(
			screen.getByRole("link", { name: "Acevedo Miguel Angel — home" }),
		).toHaveAttribute("href", "/");
	});

	it("gives the signature image descriptive alt text", () => {
		render(<Nav />);

		expect(screen.getByAltText(PROFILE.name)).toBeInTheDocument();
	});

	it("keeps the signature ahead of the navigation in the DOM, matching the visual order", () => {
		render(<Nav />);

		const home = screen.getByRole("link", {
			name: "Acevedo Miguel Angel — home",
		});
		const nav = screen.getByRole("navigation", { name: "Primary" });

		expect(
			home.compareDocumentPosition(nav) & Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
	});

	it("marks the current page with aria-current", () => {
		mockPathname.mockReturnValue("/resume");
		render(<Nav />);

		expect(screen.getByRole("link", { name: "Resume" })).toHaveAttribute(
			"aria-current",
			"page",
		);
		expect(screen.getByRole("link", { name: "Contact" })).not.toHaveAttribute(
			"aria-current",
		);
	});

	it("matches a current page that has a trailing slash", () => {
		mockPathname.mockReturnValue("/contact/");
		render(<Nav />);

		expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
			"aria-current",
			"page",
		);
	});

	it("marks the home link on the homepage and leaves the Projects link alone", () => {
		render(<Nav />);

		expect(
			screen.getByRole("link", { name: "Acevedo Miguel Angel — home" }),
		).toHaveAttribute("aria-current", "page");
		expect(screen.getByRole("link", { name: "Projects" })).not.toHaveAttribute(
			"aria-current",
		);
	});

	it("marks the Projects link on the projects page", () => {
		mockPathname.mockReturnValue("/projects");
		render(<Nav />);

		expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
			"aria-current",
			"page",
		);
	});

	it("places the theme toggle after the navigation links", () => {
		render(<Nav />);

		const toggle = screen.getByRole("button", { name: /^Theme: system/ });
		const nav = screen.getByRole("navigation", { name: "Primary" });

		expect(toggle).toBeInTheDocument();
		expect(
			nav.compareDocumentPosition(toggle) & Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
	});
});
