const mockCapture = jest.fn();

jest.mock("posthog-js", () => ({
	__esModule: true,
	default: {
		capture: (...args: unknown[]) => mockCapture(...args),
	},
}));

const callbacks: Array<(metric: unknown) => void> = [];

jest.mock("web-vitals", () => ({
	onCLS: (cb: (m: unknown) => void) => callbacks.push(cb),
	onINP: (cb: (m: unknown) => void) => callbacks.push(cb),
	onFCP: (cb: (m: unknown) => void) => callbacks.push(cb),
	onLCP: (cb: (m: unknown) => void) => callbacks.push(cb),
	onTTFB: (cb: (m: unknown) => void) => callbacks.push(cb),
}));

describe("web-vitals", () => {
	const originalEnv = process.env;

	beforeEach(() => {
		jest.resetModules();
		callbacks.length = 0;
		mockCapture.mockReset();
		sessionStorage.clear();
		process.env = { ...originalEnv };
	});

	afterEach(() => {
		process.env = originalEnv;
		jest.restoreAllMocks();
	});

	it("registers all 5 web-vitals listeners and stores metrics in sessionStorage", async () => {
		const { initWebVitals, getWebVitals } = await import("./web-vitals");
		initWebVitals();

		expect(callbacks).toHaveLength(5);

		callbacks[0]({
			name: "CLS",
			value: 0.01,
			rating: "good",
			delta: 0.01,
			id: "v1",
		});

		const stored = getWebVitals();
		expect(stored.CLS).toMatchObject({
			value: 0.01,
			rating: "good",
			delta: 0.01,
		});
		expect(mockCapture).not.toHaveBeenCalled();
	});

	it("forwards metrics to PostHog when configured and handles capture errors safely", async () => {
		process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN = "phc_test";
		process.env.NEXT_PUBLIC_POSTHOG_HOST = "https://us.i.posthog.com";

		const { initWebVitals, getWebVitals } = await import("./web-vitals");
		initWebVitals();

		callbacks[3]({
			name: "LCP",
			value: 800,
			rating: "good",
			delta: 800,
			id: "v2",
		});

		expect(mockCapture).toHaveBeenCalledWith("web_vital", {
			name: "LCP",
			value: 800,
			rating: "good",
			delta: 800,
			id: "v2",
		});

		mockCapture.mockImplementationOnce(() => {
			throw new Error("network");
		});
		expect(() =>
			callbacks[1]({
				name: "INP",
				value: 50,
				rating: "good",
				delta: 50,
				id: "v3",
			}),
		).not.toThrow();
		expect(getWebVitals().INP.value).toBe(50);
	});

	it("logs metrics in development mode", async () => {
		(process.env as Record<string, string | undefined>).NODE_ENV =
			"development";
		const logSpy = jest.spyOn(console, "log").mockImplementation(() => undefined);

		const { initWebVitals } = await import("./web-vitals");
		initWebVitals();

		callbacks[2]({
			name: "FCP",
			value: 400,
			rating: "good",
			delta: 400,
			id: "v4",
		});

		expect(logSpy).toHaveBeenCalledWith("[Web Vitals] FCP:", {
			value: 400,
			rating: "good",
			delta: 400,
		});
	});
});
