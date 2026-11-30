import type React from "react";
import ResumeSection from "./ResumeSection";

interface SkillItem {
	name: string;
	level?: string;
	keywords: string[];
}

interface SkillsProps {
	skills: SkillItem[];
}

/**
 * Skills component displays skills with clean list styling matching homepage patterns.
 * Uses simple text-based layout without complex styling elements.
 *
 * Features:
 * - Uses text-md sizing for content consistency with homepage
 * - Applies mb-3 spacing patterns from homepage
 * - Clean, minimal styling without borders or backgrounds
 * - Displays all skills categories and items clearly
 * - Simple comma-separated list format for easy scanning
 */
const Skills: React.FC<SkillsProps> = ({ skills }) => {
	return (
		<ResumeSection title="Areas of Expertise">
			<div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
				{skills.map((skill, index) => (
					<div key={`skill-${skill.name}-${index}`}>
						{/* Skill Category - matching homepage typography hierarchy */}
						<h3 className="mb-1.5 text-sm font-semibold">{skill.name}</h3>

						{/* Skills List - keywords stay comma separated so they read as one line */}
						<p>{skill.keywords.join(", ")}</p>
					</div>
				))}
			</div>
		</ResumeSection>
	);
};
export default Skills;
