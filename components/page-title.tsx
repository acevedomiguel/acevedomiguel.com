interface PageTitleProps {
	children: React.ReactNode;
	/** Optional id so a section can point `aria-labelledby` at the title. */
	id?: string;
	className?: string;
}

/**
 * The page <h1>, shared by every page so the title size, typography and colour
 * cannot drift apart. The values mirror the name line on the homepage
 * (`ProfileHeading`); colour is inherited from `.editorial-page` (gray-800), the
 * same as the homepage name.
 */
export default function PageTitle({ children, id, className = "" }: PageTitleProps) {
	const classes = [
		"text-[26px]",
		"leading-[1.15]",
		"font-semibold",
		"tracking-[-0.012em]",
		"sm:text-[30px]",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<h1 id={id} className={classes}>
			{children}
		</h1>
	);
}
