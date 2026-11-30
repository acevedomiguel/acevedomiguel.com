import { useState } from "react";
import type React from "react";
import ResumeSection from "./ResumeSection";

interface WorkItem {
	name: string;
	position: string;
	url?: string;
	startDate: string;
	endDate?: string;
	summary?: string;
	highlights: string[];
	location?: string;
	stack?: string[];
}

interface WorkExperienceProps {
	work: WorkItem[];
}

/** Most recent first, by end date and then start date. */
const sortWork = (work: WorkItem[]): WorkItem[] => {
	const parseDate = (dateStr?: string): Date =>
		!dateStr || dateStr === "Present" ? new Date() : new Date(dateStr);

	return [...work].sort((a, b) => {
		const aEnd = parseDate(a.endDate);
		const bEnd = parseDate(b.endDate);
		if (aEnd.getTime() !== bEnd.getTime()) {
			return bEnd.getTime() - aEnd.getTime();
		}
		return parseDate(b.startDate).getTime() - parseDate(a.startDate).getTime();
	});
};

const Chevron = ({ open }: { open: boolean }) => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		className={`mt-1.5 h-4 w-4 shrink-0 text-gray-500 transition-transform ${
			open ? "rotate-180" : ""
		}`}
	>
		<path d="m6 9 6 6 6-6" />
	</svg>
);

/**
 * One role. On desktop the heading is plain text and every bullet is visible.
 * Below 640px the role, company and dates row becomes a button that toggles the
 * bullets, because eleven open roles make the page very long on a phone.
 */
const RoleEntry = ({ role, listId }: { role: WorkItem; listId: string }) => {
	const [isOpen, setIsOpen] = useState(false);

	const dates = `${role.startDate} - ${role.endDate || "Present"}`;
	const where = role.location ? `${role.name} • ${role.location}` : role.name;

	return (
		<article className="mb-6 last:mb-0">
			<div className="hidden sm:block">
				<h3 className="mb-1 text-[15.5px] font-semibold">{role.position}</h3>
				<div className="mb-2.5 flex items-baseline justify-between gap-3">
					<span className="resume-ui text-[13.5px] font-medium text-gray-900">
						{where}
					</span>
					<span className="resume-meta resume-ui whitespace-nowrap">{dates}</span>
				</div>
			</div>

			<h3 className="sm:hidden">
				<button
					type="button"
					aria-expanded={isOpen}
					aria-controls={listId}
					onClick={() => setIsOpen((open) => !open)}
					className="flex min-h-11 w-full items-start justify-between gap-3 py-1 text-left"
				>
					<span className="block">
						<span className="block text-[15px] font-semibold">
							{role.position}
						</span>
						<span className="resume-ui mt-0.5 block text-[13.5px] font-medium text-gray-900">
							{where}
						</span>
						<span className="resume-meta resume-ui block">{dates}</span>
					</span>
					<Chevron open={isOpen} />
				</button>
			</h3>

			{role.summary && <p className="mb-3">{role.summary}</p>}

			{role.highlights && role.highlights.length > 0 && (
				<ul
					id={listId}
					className={`${isOpen ? "block" : "hidden"} list-disc space-y-1.5 pl-5 sm:block`}
				>
					{role.highlights.map((highlight) => (
						<li key={highlight}>{highlight}</li>
					))}
				</ul>
			)}
		</article>
	);
};

const WorkExperience: React.FC<WorkExperienceProps> = ({ work }) => {
	const sortedWork = sortWork(work);

	return (
		<ResumeSection title="Professional Experience">
			{sortedWork.map((role, index) => (
				<RoleEntry
					key={`${role.name}-${role.position}-${index}`}
					role={role}
					listId={`role-${index}-highlights`}
				/>
			))}
		</ResumeSection>
	);
};

export default WorkExperience;
