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

	it("renders Links, LLMs.txt, and Last Updated when provided", () => {
		render(<Sitemap lastUpdated="December 18, 2026" />);

		expect(screen.getByRole("link", { name: "Links" })).toHaveAttribute(
			"href",
			"/links",
		);
		expect(screen.getByRole("link", { name: "LLMs.txt" })).toHaveAttribute(
			"href",
			"/llms.txt",
		);
		expect(screen.getByText("Last Updated")).toBeInTheDocument();
		expect(screen.getByText("December 18, 2026")).toBeInTheDocument();
	});

	it("populates lastUpdated in getStaticProps", async () => {
		const { getStaticProps } = await import("../../pages/sitemap");
		const result = await getStaticProps(
			{} as Parameters<typeof getStaticProps>[0],
		);

		expect(result).toMatchObject({
			props: { lastUpdated: expect.any(String) },
		});
	});
});
