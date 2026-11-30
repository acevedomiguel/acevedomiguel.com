import type React from "react";

interface ResumeSectionProps {
	title?: string;
	children: React.ReactNode;
	className?: string;
}

/**
 * ResumeSection component provides consistent content organization
 * with clean section separation and typography hierarchy matching homepage patterns.
 *
 * Features:
 * - Uses mb-6 spacing for section separation (matching homepage)
 * - Applies consistent typography hierarchy
 * - Optional section title with text-xl font-semibold styling
 * - Clean, minimal styling without borders or backgrounds
 */
const ResumeSection: React.FC<ResumeSectionProps> = ({
	title,
	children,
	className = "",
}) => {
	return (
		<section className={`resume-section ${className}`}>
			{title && (
				<h2 className="mb-4 text-lg font-semibold sm:text-xl">{title}</h2>
			)}
			{children}
		</section>
	);
};

export default ResumeSection;
