import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import ThemeToggle from "./theme-toggle";
import { PROFILE } from "../lib/profile";

const NAV_LINKS = [
	{ href: "/resume", label: "Resume" },
	{ href: "/projects", label: "Projects" },
	{ href: "/contact", label: "Contact" },
] as const;

/** next.config.js sets trailingSlash, so compare paths without their trailing slash. */
const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

/**
 * True when `href` points at the page currently rendered. Hash links and the
 * home link never count as the current page here.
 */
const isCurrentPage = (href: string, pathname: string) => {
	const [path] = href.split("#");
	if (!path || path === "/") {
		return false;
	}

	const target = normalize(path);
	const here = normalize(pathname);
	return here === target || here.startsWith(`${target}/`);
};

export default function Nav() {
	const { pathname } = useRouter();
	const onHome = normalize(pathname) === "/";

	return (
		<header className="bg-surface border-b border-gray-200">
			<div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4 sm:h-[62px] sm:gap-4 sm:px-6">
				<Link
					href="/"
					className="inline-flex min-h-11 items-center rounded-sm"
					title="Acevedo Miguel Angel"
					aria-label="Acevedo Miguel Angel — home"
					aria-current={onHome ? "page" : undefined}
				>
					{/* The signature is a black monochrome SVG (fill:#000000), so it
					    simply inverts on dark surfaces. Revisit if it gains colour. */}
					<Image
						src="/signature.svg"
						alt={PROFILE.name}
						width={152}
						height={25}
						priority
						className="h-auto w-[132px] sm:w-[152px] dark:invert"
					/>
				</Link>

				<div className="-mr-2 flex items-center gap-1 sm:-mr-3 sm:gap-2">
					<nav
						aria-label="Primary"
						className="flex items-center gap-1 sm:gap-2"
					>
						{NAV_LINKS.map(({ href, label }) => {
							const current = isCurrentPage(href, pathname);

							return (
								<Link
									key={href}
									href={href}
									aria-current={current ? "page" : undefined}
									className={`inline-flex min-h-11 items-center rounded-sm px-2 text-[12.5px] transition-colors sm:px-3 sm:text-[13.5px] ${
										current
											? "font-medium text-gray-900"
											: "text-gray-700 hover:text-gray-900"
									}`}
								>
									{label}
								</Link>
							);
						})}
					</nav>

					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}
