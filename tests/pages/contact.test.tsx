import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Index from "../../pages/contact/index";

jest.mock("../../components/meta", () => () => null);

/** jsdom exposes clipboard as a getter only, so define it instead of assigning. */
const setClipboard = (writeText: jest.Mock) => {
	Object.defineProperty(navigator, "clipboard", {
		value: { writeText },
		configurable: true,
	});
};

jest.mock("next/router", () => ({
	useRouter: () => ({
		pathname: "/contact",
		asPath: "/contact",
		query: {},
		push: jest.fn(),
	}),
}));

describe("Contact page", () => {
	it("no longer renders the Areas of expertise block", () => {
		render(<Index />);

		expect(screen.queryByText(/areas of expertise/i)).not.toBeInTheDocument();
	});

	it("keeps the contact grid", () => {
		render(<Index />);

		expect(
			screen.getByRole("link", { name: "me@acevedomiguel.com" }),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /6435-6936/ })).toBeInTheDocument();
		expect(screen.getByText(/kowloon, hong kong/i)).toBeInTheDocument();
	});

	it("uses the shared page-title typography for the heading", () => {
		render(<Index />);

		expect(
			screen.getByRole("heading", { level: 1, name: "Contact Me" }),
		).toHaveClass(
			"text-[26px]",
			"leading-[1.15]",
			"font-semibold",
			"tracking-[-0.012em]",
			"sm:text-[30px]",
		);
	});

	it("keeps the resume download section", () => {
		render(<Index />);

		expect(
			screen.getByRole("heading", { name: "Resume Download" }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: "View Online Resume" }),
		).toHaveAttribute("href", "/resume");
		expect(
			screen.getByRole("link", { name: /download resume \(pdf\)/i }),
		).toHaveAttribute("href", "/resume.pdf");
	});

	it("says Miguel is open to work instead of offering consulting", () => {
		render(<Index />);

		expect(screen.queryByText(/consult/i)).not.toBeInTheDocument();
		expect(screen.getByText(/open to work/i)).toBeInTheDocument();
	});

	it("copies the email address to the clipboard", async () => {
		const user = userEvent.setup();
		const writeText = jest.fn().mockResolvedValue(undefined);
		setClipboard(writeText);

		render(<Index />);

		await user.click(
			screen.getByRole("button", { name: "Copy email to clipboard" }),
		);

		expect(writeText).toHaveBeenCalledWith("me@acevedomiguel.com");
	});

	it("copies the phone number to the clipboard", async () => {
		const user = userEvent.setup();
		const writeText = jest.fn().mockResolvedValue(undefined);
		setClipboard(writeText);

		render(<Index />);

		await user.click(
			screen.getByRole("button", { name: "Copy phone to clipboard" }),
		);

		expect(writeText).toHaveBeenCalledWith("+85264356936");
	});

	it("keeps working when the clipboard is unavailable", async () => {
		const user = userEvent.setup();
		const failure = jest
			.spyOn(console, "error")
			.mockImplementation(() => undefined);
		setClipboard(jest.fn().mockRejectedValue(new Error("denied")));

		render(<Index />);

		await user.click(
			screen.getByRole("button", { name: "Copy email to clipboard" }),
		);

		expect(failure).toHaveBeenCalled();
		failure.mockRestore();
	});
});
