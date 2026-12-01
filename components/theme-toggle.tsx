import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import type { IconType } from "react-icons";
import { FaDesktop, FaMoon, FaSun } from "react-icons/fa";

/** The three states the toggle cycles through. */
type ThemeMode = "system" | "light" | "dark";

/** System (default) → Light → Dark → System. */
const NEXT_MODE: Record<ThemeMode, ThemeMode> = {
	system: "light",
	light: "dark",
	dark: "system",
};

const MODE_LABEL: Record<ThemeMode, string> = {
	system: "system",
	light: "light",
	dark: "dark",
};

const MODE_ICON: Record<ThemeMode, IconType> = {
	system: FaDesktop,
	light: FaSun,
	dark: FaMoon,
};

const isThemeMode = (value: string | undefined): value is ThemeMode =>
	value === "system" || value === "light" || value === "dark";

/**
 * True only after hydration. `next-themes` reads `localStorage` during the first
 * client render, so its value is unknown while the server renders. Gating the
 * icon on this keeps the server and first client render identical (no hydration
 * mismatch); React then re-renders with the real preference.
 */
const noopSubscribe = () => () => {};
const mounted = () => true;
const notMounted = () => false;

/**
 * A single circular button that cycles System → Light → Dark → System.
 * The stored preference is what `next-themes` persists in `localStorage`.
 */
export default function ThemeToggle() {
	const { theme, setTheme } = useTheme();
	const isMounted = useSyncExternalStore(
		noopSubscribe,
		mounted,
		notMounted,
	);

	const mode: ThemeMode = isMounted && isThemeMode(theme) ? theme : "system";
	const nextMode = NEXT_MODE[mode];
	const Icon = MODE_ICON[mode];

	return (
		<button
			type="button"
			onClick={() => setTheme(nextMode)}
			className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-surface text-gray-700 transition-colors hover:border-gray-300 hover:text-gray-900"
			title={`Theme: ${MODE_LABEL[mode]}`}
			aria-label={`Theme: ${MODE_LABEL[mode]}. Switch to ${MODE_LABEL[nextMode]} mode.`}
		>
			<Icon className="h-4 w-4" aria-hidden="true" />
		</button>
	);
}
