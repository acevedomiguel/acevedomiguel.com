import { readFileSync } from "fs";
import { join } from "path";

/**
 * Guards the dark palette defined in `styles/index.css`.
 *
 * The whole theme is CSS custom properties, so a bad ramp edit produces no type
 * error and no failing render — only unreadable text. These tests read the
 * stylesheet directly and assert WCAG AA contrast on the dark tokens, and that
 * `.theme-light` (used to pin /resume/print) resets every token `.dark` sets.
 */
const css = readFileSync(join(__dirname, "index.css"), "utf8");

/** Extracts `--custom-property: value;` pairs from the first `selector {` block. */
function variablesIn(selector: string): Record<string, string> {
	const marker = `${selector} {`;
	const start = css.indexOf(marker);
	if (start === -1) {
		throw new Error(`Selector not found in styles/index.css: ${selector}`);
	}
	const open = css.indexOf("{", start);
	const close = css.indexOf("}", open);
	const body = css.slice(open + 1, close);

	const vars: Record<string, string> = {};
	for (const match of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
		vars[match[1]] = match[2].trim();
	}
	return vars;
}

function relativeLuminance(hex: string): number {
	const value = hex.replace("#", "");
	const [r, g, b] = [0, 2, 4].map(
		(offset) => parseInt(value.slice(offset, offset + 2), 16) / 255,
	);
	const channel = (c: number) =>
		c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(a: string, b: string): number {
	const [lighter, darker] = [relativeLuminance(a), relativeLuminance(b)].sort(
		(x, y) => y - x,
	);
	return (lighter + 0.05) / (darker + 0.05);
}

const dark = variablesIn(".dark");
const AA_NORMAL_TEXT = 4.5;

describe("dark theme palette", () => {
	it.each([
		["--color-gray-900", "--color-canvas", "body / heading text"],
		["--color-gray-800", "--color-canvas", "body copy"],
		["--color-gray-700", "--color-canvas", "secondary text"],
		["--color-gray-600", "--color-canvas", "muted text"],
		["--color-gray-500", "--color-canvas", "subtle text"],
		["--color-link", "--color-canvas", "inline links"],
		["--color-gray-700", "--color-surface", "text on cards"],
		["--color-gray-500", "--color-surface", "muted text on cards"],
		["--color-accent-fg", "--color-accent", "primary button label"],
	])("%s on %s (%s) meets AA", (fg, bg) => {
		expect(contrastRatio(dark[fg], dark[bg])).toBeGreaterThanOrEqual(
			AA_NORMAL_TEXT,
		);
	});

	it("keeps surfaces distinguishable from the canvas", () => {
		// Cards must not dissolve into the page background.
		expect(dark["--color-surface"]).not.toBe(dark["--color-canvas"]);
		expect(dark["--color-surface-muted"]).not.toBe(dark["--color-canvas"]);
	});
});

describe(".theme-light", () => {
	it("resets every token that .dark sets, so /resume/print is fully re-pinned", () => {
		const light = variablesIn(".theme-light");
		const notReset = Object.keys(dark).filter((name) => !(name in light));

		expect(notReset).toEqual([]);
	});
});
