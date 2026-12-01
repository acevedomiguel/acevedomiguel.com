import { render, screen } from "@testing-library/react";
import PageTitle from "./page-title";

describe("PageTitle", () => {
	it("renders an h1 with the shared page-title typography", () => {
		render(<PageTitle>Projects</PageTitle>);

		const h1 = screen.getByRole("heading", { level: 1 });

		expect(h1).toHaveTextContent("Projects");
		expect(h1).toHaveClass(
			"text-[26px]",
			"leading-[1.15]",
			"font-semibold",
			"tracking-[-0.012em]",
			"sm:text-[30px]",
		);
	});

	it("passes an id and extra classes through", () => {
		render(
			<PageTitle id="page-title" className="mb-4">
				Hello
			</PageTitle>,
		);

		const h1 = screen.getByRole("heading", { level: 1 });

		expect(h1).toHaveAttribute("id", "page-title");
		expect(h1).toHaveClass("mb-4");
	});
});
