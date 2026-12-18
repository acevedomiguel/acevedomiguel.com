import Image from "next/image";
import type { Project } from "../lib/projects";
import { formatProjectDate } from "../lib/projects";

const ExternalArrow = () => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		className="h-3.5 w-3.5 shrink-0 text-gray-500 transition-colors group-hover:text-sky-900"
	>
		<path d="M7 17 17 7" />
		<path d="M8 7h9v9" />
	</svg>
);

interface ProjectItemProps {
	project: Project;
	/** `featured` is the larger home treatment; `list` is the compact row. */
	variant?: "featured" | "list";
	className?: string;
}

/**
 * One project row. Used by both the homepage (featured) and `/projects/`
 * (list), so image, link, date and type labels stay identical between them.
 * Render inside a `<ul>`.
 */
export default function ProjectItem({
	project,
	variant = "list",
	className = "",
}: ProjectItemProps) {
	const featured = variant === "featured";
	const Heading = featured ? "h3" : "h2";

	return (
		<li className={className}>
			<a
				href={project.href}
				target="_blank"
				rel="noopener noreferrer"
				className={`group flex items-start ${
					featured ? "gap-4 sm:gap-5" : "gap-3.5 sm:gap-4"
				}`}
			>
				<span
					className={`h-[84px] w-[140px] ${
						featured ? "sm:h-[105px] sm:w-[168px]" : "sm:h-[75px] sm:w-[120px]"
					} shrink-0 overflow-hidden rounded-[5px] border border-gray-200 bg-[#0b0e14] sm:rounded-md`}
				>
					<Image
						src={project.image}
						alt={`${project.title} screenshot`}
						aria-hidden="true"
						width={featured ? 168 : 120}
						height={featured ? 105 : 75}
						className="h-full w-full object-cover object-top"
					/>
				</span>

				<span className="block min-w-0">
					<Heading className="editorial-ui flex items-center gap-1.5 text-[14.5px] font-semibold text-gray-900 transition-colors group-hover:text-sky-900 sm:text-[15px]">
						{project.title}
						<ExternalArrow />
						<span className="sr-only">(opens in a new tab)</span>
					</Heading>

					<span className="mt-1 block text-[14.5px] leading-[1.5] text-gray-600 sm:text-[15px]">
						{project.description}
					</span>

					<span className="editorial-ui mt-1.5 block text-[12.5px] text-gray-500 sm:text-[13px]">
						{project.type} &middot; {formatProjectDate(project.date)}
					</span>
				</span>
			</a>
		</li>
	);
}
