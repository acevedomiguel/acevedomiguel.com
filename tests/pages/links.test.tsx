import { render, screen } from "@testing-library/react";
import LinksPage from "../../pages/links";

jest.mock("../../components/meta", () => () => null);

jest.mock("next/router", () => ({
	useRouter: () => ({
		pathname: "/links",
		asPath: "/links",
		query: {},
		push: jest.fn(),
	}),
}));

jest.mock("next-themes", () => ({
	useTheme: () => ({ theme: "system", setTheme: jest.fn() }),
}));

describe("Links page", () => {
	it("uses the shared page-title typography for the heading", () => {
		render(<LinksPage />);

		expect(
			screen.getByRole("heading", { level: 1, name: "Acevedo Miguel" }),
		).toHaveClass("text-[26px]", "sm:text-[30px]");
	});
});
