import type { ResumeData } from "../../types/resumedata";
import Certifications from "./Certifications";
import Languages from "./Languages";
import PersonalInfo from "./PersonalInfo";
import Skills from "./skills";
import WorkExperience from "./WorkExperience";

interface ResumeProps {
	data: ResumeData;
}

const Resume = ({ data }: ResumeProps) => {
	return (
		<div className="resume-page resume-content mx-auto max-w-3xl px-4 pb-12 sm:px-6">
			<header>
				<PersonalInfo basics={data.basics} />
			</header>

			<section>
				<WorkExperience work={data.work} />
			</section>

			<section>
				<Skills skills={data.skills} />
			</section>

			<section>
				<Certifications certifications={data.certifications} />
			</section>

			<section>
				<Languages languages={data.languages} />
			</section>
		</div>
	);
};

export default Resume;
