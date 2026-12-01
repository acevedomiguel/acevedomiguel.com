import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DownloadLink from "./DownloadLink";
import { portfolioLogger } from "../../lib/posthog-logs";

jest.mock("posthog-js", () => ({
	__esModule: true,
	default: { capture: jest.fn() },
}));

jest.mock("../../lib/posthog-logs", () => ({
	portfolioLogger: { resumeDownloadRequested: jest.fn() },
}));

describe("DownloadLink", () => {
	it("renders a real link, not a button, that downloads the PDF", () => {
		render(<DownloadLink />);

		const link = screen.getByRole("link", { name: "Download PDF" });

		expect(link).toHaveAttribute("href", "/resume.pdf");
		expect(link).toHaveAttribute("download", "Acevedo_Miguel_Resume.pdf");
		expect(link).toHaveAttribute("title", "Download my resume as a PDF");
		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});

	it("keeps a 44px tap target", () => {
		render(<DownloadLink />);

		expect(screen.getByRole("link", { name: "Download PDF" })).toHaveClass(
			"min-h-11",
		);
	});

	it("records the download when clicked", async () => {
		const user = userEvent.setup();
		render(<DownloadLink />);

		await user.click(screen.getByRole("link", { name: "Download PDF" }));

		expect(portfolioLogger.resumeDownloadRequested).toHaveBeenCalledWith(
			"resume",
		);
	});

	it("captures the analytics event when PostHog is configured", async () => {
		process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN = "test-token";
		process.env.NEXT_PUBLIC_POSTHOG_HOST = "https://test-posthog.example";
		jest.resetModules();

		try {
			const user = userEvent.setup();
			const { default: FreshDownloadLink } = await import("./DownloadLink");
			const posthog = (await import("posthog-js")).default;

			render(<FreshDownloadLink />);
			await user.click(screen.getByRole("link", { name: "Download PDF" }));

			expect(posthog.capture).toHaveBeenCalledWith("resume_downloaded", {
				source: "resume",
			});
		} finally {
			delete process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
			delete process.env.NEXT_PUBLIC_POSTHOG_HOST;
		}
	});
});
