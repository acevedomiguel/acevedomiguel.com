import { render, screen } from "@testing-library/react";
import Index from "../../pages/contact/index";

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
});
