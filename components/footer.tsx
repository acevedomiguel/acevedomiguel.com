import Link from "next/link";

const SOCIAL_LINKS = [
	{
		name: "LinkedIn",
		href: "https://www.linkedin.com/in/acevedomiguel/",
	},
	{
		name: "GitHub",
		href: "https://github.com/acevedomiguel",
	},
	{
		name: "Codeberg",
		href: "https://codeberg.org/acevedomiguel",
	},
	{
		name: "GitLab",
		href: "https://gitlab.com/acevedomiguel/",
	},
	{
		name: "Stack Overflow",
		href: "https://stackoverflow.com/users/599036/miguel-angel-acevedo",
	},
	{
		name: "Instagram",
		href: "https://www.instagram.com/acevedomiguel/",
	},
];

/**
 * Site footer. Follows the approved design: the network names as centred text
 * on the same 768px column as the top bar and the page content, plus the link
 * to the /links hub that nothing else on the site points at.
 *
 * It carries `editorial-ui` but deliberately not `editorial-page`: that wrapper
 * exists for prose and its link colour would repaint these links.
 */
export const Footer = () => {
	return (
		<footer
			className="editorial-ui mt-10 border-t border-gray-200"
			role="contentinfo"
		>
			<div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
				<nav
					aria-label="Social media links"
					className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:gap-x-6"
				>
					{SOCIAL_LINKS.map(({ name, href }) => (
						<a
							key={name}
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex min-h-11 items-center text-[13px] text-gray-500 transition-colors hover:text-gray-900"
						>
							{name}
							<span className="sr-only">(opens in a new tab)</span>
						</a>
					))}

					<Link
						href="/links"
						className="inline-flex min-h-11 items-center text-[13px] text-gray-700 transition-colors hover:text-gray-900"
					>
						All links
					</Link>
				</nav>
			</div>
		</footer>
	);
};

export default Footer;
