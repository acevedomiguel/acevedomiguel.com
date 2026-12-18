jest.mock("../lib/seo/ContentOptimizer", () => ({
	ContentOptimizer: jest.fn().mockImplementation(() => ({
		organizeResumeContent: jest.fn((data) => data),
		generateFreshnessIndicators: jest.fn(),
	})),
}));

jest.mock("../lib/seo/TechnicalSEO", () => ({
	TechnicalSEO: jest.fn().mockImplementation(() => ({
		generateRobotsTxt: jest.fn(),
	})),
}));

const mockAsPath = jest.fn(() => "/projects?foo=1#bar");

jest.mock("next/router", () => ({
	useRouter: () => ({ asPath: mockAsPath() }),
}));

jest.mock("next/head", () => ({
	__esModule: true,
	default: function MockHead({ children }: { children: React.ReactNode }) {
		return <div data-testid="head">{children}</div>;
	},
}));

import { render } from "@testing-library/react";
import Meta from "./meta";

describe("Meta", () => {
	beforeEach(() => {
		mockAsPath.mockReturnValue("/projects?foo=1#bar");
		document.head.innerHTML = "";
	});

	it("renders normalized trailing-slash canonical, meta tags, JSON-LD, and optional preload", () => {
		const { container } = render(
			<Meta pageType="projects" preloadProfileImage />,
		);
		const root = container.querySelector('[data-testid="head"]') ?? document.head;
		const query = (selector: string) =>
			root.querySelector(selector) ?? document.head.querySelector(selector);

		const canonical = query('link[rel="canonical"]');
		expect(canonical).toHaveAttribute(
			"href",
			"https://acevedomiguel.com/projects/",
		);

		const robots = query('meta[name="robots"]');
		expect(robots).toHaveAttribute("content", "index, follow");

		const ldJson = query('script[type="application/ld+json"]');
		expect(ldJson).toBeInTheDocument();

		const preload = query('link[rel="preload"]');
		expect(preload).toHaveAttribute("href", "/profile.webp");
	});

	it("keeps root canonical URL without duplicating slashes", () => {
		mockAsPath.mockReturnValue("/");
		const { container } = render(<Meta pageType="home" />);
		const canonical =
			container.querySelector('link[rel="canonical"]') ??
			document.head.querySelector('link[rel="canonical"]');

		expect(canonical).toHaveAttribute("href", "https://acevedomiguel.com/");
	});

	it("emits noindex, follow and omits canonical and JSON-LD when noIndex is true", () => {
		mockAsPath.mockReturnValue("/404");
		const { container } = render(<Meta pageType="generic" noIndex />);
		const query = (selector: string) =>
			container.querySelector(selector) ?? document.head.querySelector(selector);

		expect(query('link[rel="canonical"]')).toBeNull();
		expect(query('script[type="application/ld+json"]')).toBeNull();
		expect(query('meta[name="robots"]')).toHaveAttribute(
			"content",
			"noindex, follow",
		);
		expect(query('meta[name="googlebot"]')).toHaveAttribute(
			"content",
			"noindex, follow",
		);
	});
});
