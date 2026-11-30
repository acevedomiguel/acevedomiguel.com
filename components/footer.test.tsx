import { render, screen, within } from "@testing-library/react";
import Footer from "./footer";

jest.mock("next/router", () => ({
	useRouter: () => ({
		pathname: "/",
		asPath: "/",
		query: {},
		push: jest.fn(),
		prefetch: jest.fn(),
	}),
}));

const socialNames = [
	/^LinkedIn/,
	/^GitHub/,
	/^Codeberg/,
	/^GitLab/,
	/^Stack Overflow/,
	/^Instagram/,
];

describe("Footer", () => {
	it("lists every network as text, then the links hub", () => {
		render(<Footer />);

		const nav = screen.getByRole("navigation", { name: "Social media links" });
		const labels = within(nav)
			.getAllByRole("link")
			.map((link) =>
				(link.textContent ?? "").replace("(opens in a new tab)", "").trim(),
			);

		expect(labels).toEqual([
			"LinkedIn",
			"GitHub",
			"Codeberg",
			"GitLab",
			"Stack Overflow",
			"Instagram",
			"All links",
		]);
	});

	it("points each network at its profile and opens it safely", () => {
		render(<Footer />);

		expect(screen.getByRole("link", { name: /^LinkedIn/ })).toHaveAttribute(
			"href",
			"https://www.linkedin.com/in/acevedomiguel/",
		);
		expect(
			screen.getByRole("link", { name: /^Stack Overflow/ }),
		).toHaveAttribute(
			"href",
			"https://stackoverflow.com/users/599036/miguel-angel-acevedo",
		);

		for (const name of socialNames) {
			const link = screen.getByRole("link", { name });
			expect(link).toHaveAttribute("target", "_blank");
			expect(link.getAttribute("rel")).toContain("noopener");
		}
	});

	it("links to the /links hub, which nothing else on the site points at", () => {
		render(<Footer />);

		const hub = screen.getByRole("link", { name: "All links" });

		// The static export emits /links/ because next.config.js sets trailingSlash.
		expect(hub).toHaveAttribute("href", "/links");
		expect(hub).not.toHaveAttribute("target");
	});

	it("gives every link a 44px target", () => {
		render(<Footer />);

		const nav = screen.getByRole("navigation", { name: "Social media links" });

		for (const link of within(nav).getAllByRole("link")) {
			expect(link).toHaveClass("min-h-11");
		}
	});

	it("keeps the contentinfo landmark and the hairline", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");

		expect(footer).toHaveAttribute("role", "contentinfo");
		expect(footer).toHaveClass("border-t", "border-gray-200");
	});

	it("does not carry the prose wrapper that would repaint its links", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");

		expect(footer).toHaveClass("editorial-ui");
		expect(footer).not.toHaveClass("editorial-page");
	});

	it("shares the content column with the top bar", () => {
		const { container } = render(<Footer />);
		const inner = container.querySelector("footer > div");

		expect(inner).toHaveClass("mx-auto", "max-w-3xl", "px-4", "sm:px-6");
	});
});
