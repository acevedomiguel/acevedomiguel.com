import { render, screen } from "@testing-library/react";
import Sitemap from "../../pages/sitemap";

jest.mock("../../components/meta", () => () => null);

// Breadcrumbs pulls the whole lib/seo tree into the coverage run; it isn't what
// this test is about.
jest.mock("../../components/Breadcrumbs", () => () => null);

jest.mock("next/router", () => ({
	useRouter: () => ({
		pathname: "/sitemap",
		asPath: "/sitemap",
		query: {},
		push: jest.fn(),
	}),
}));

describe("Sitemap page", () => {
	it("uses the shared page-title typography for the heading", () => {
		render(<Sitemap />);

		expect(
			screen.getByRole("heading", { level: 1, name: "Site Map" }),
		).toHaveClass("text-[26px]", "sm:text-[30px]");
	});
});
