import { render, screen, within } from "@testing-library/react";
import Index from "./index";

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

	it("offers the resume action first and contact second", () => {
		render(<Index />);

		const main = within(screen.getByRole("main"));
		const actions = main
			.getAllByRole("link")
			.filter((link) => ["View resume", "Contact me"].includes(link.textContent ?? ""));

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

	it("renders Areas of expertise exactly once", () => {
		render(<Index />);

		expect(screen.getAllByText("Areas of expertise")).toHaveLength(1);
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
