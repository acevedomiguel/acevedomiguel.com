import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeToggle from "./theme-toggle";

const mockSetTheme = jest.fn();
let mockTheme: string | undefined = "system";

jest.mock("next-themes", () => ({
	useTheme: () => ({ theme: mockTheme, setTheme: mockSetTheme }),
}));

beforeEach(() => {
	mockSetTheme.mockClear();
	mockTheme = "system";
});

describe("ThemeToggle", () => {
	it("starts on System (the default) and offers Light next", () => {
		render(<ThemeToggle />);

		const button = screen.getByRole("button", {
			name: "Theme: system. Switch to light mode.",
		});

		expect(button).toHaveAttribute("title", "Theme: system");
	});

	it("offers Dark next when the stored preference is Light", () => {
		mockTheme = "light";
		render(<ThemeToggle />);

		expect(
			screen.getByRole("button", {
				name: "Theme: light. Switch to dark mode.",
			}),
		).toBeInTheDocument();
	});

	it("offers System next when the stored preference is Dark", () => {
		mockTheme = "dark";
		render(<ThemeToggle />);

		expect(
			screen.getByRole("button", {
				name: "Theme: dark. Switch to system mode.",
			}),
		).toBeInTheDocument();
	});

	it("treats an unknown stored value as System", () => {
		mockTheme = "solarized";
		render(<ThemeToggle />);

		expect(
			screen.getByRole("button", {
				name: "Theme: system. Switch to light mode.",
			}),
		).toBeInTheDocument();
	});

	it.each([
		["system", "light"],
		["light", "dark"],
		["dark", "system"],
	] as const)("cycles %s → %s on click", async (from, to) => {
		mockTheme = from;
		const user = userEvent.setup();
		render(<ThemeToggle />);

		await user.click(screen.getByRole("button"));

		expect(mockSetTheme).toHaveBeenCalledWith(to);
	});
});
