const mockMeta = jest.fn((_props: Record<string, unknown>) => null);

jest.mock("../../components/meta", () => ({
	__esModule: true,
	default: (props: Record<string, unknown>) => mockMeta(props),
}));

jest.mock("next/router", () => ({
	useRouter: () => ({
		pathname: "/404",
		asPath: "/404",
		query: {},
		push: jest.fn(),
	}),
}));

jest.mock("next-themes", () => ({
	useTheme: () => ({ theme: "system", setTheme: jest.fn() }),
}));

import { render, screen, within } from "@testing-library/react";
import Custom404 from "../../pages/404";

describe("404 page", () => {
	beforeEach(() => {
		mockMeta.mockClear();
	});

	it("passes noIndex=true to Meta and renders recovery navigation links", () => {
		render(<Custom404 />);

		expect(mockMeta).toHaveBeenCalledWith(
			expect.objectContaining({ noIndex: true }),
		);
		expect(
			screen.getByRole("heading", { level: 1, name: "404" }),
		).toBeInTheDocument();

		const main = within(screen.getByRole("main"));
		expect(
			main.getByRole("link", { name: /Homepage/i }),
		).toHaveAttribute("href", "/");
		expect(
			main.getByRole("link", { name: /Resume/i }),
		).toHaveAttribute("href", "/resume");
	});
});
