import posthog from "posthog-js";
import { portfolioLogger } from "../../lib/posthog-logs";

const posthogConfigured = Boolean(
	process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN &&
		process.env.NEXT_PUBLIC_POSTHOG_HOST,
);

/**
 * The single "Download PDF" link for the resume. A real link (not a button)
 * that downloads rather than opening a tab, with a 44px tap target so it stays
 * comfortable on touch. Rendered beside the name by `ProfileHeading`.
 */
export default function DownloadLink() {
	return (
		<a
			href="/resume.pdf"
			download="Acevedo_Miguel_Resume.pdf"
			onClick={() => {
				if (posthogConfigured) {
					posthog.capture("resume_downloaded", { source: "resume" });
				}
				portfolioLogger.resumeDownloadRequested("resume");
			}}
			className="resume-ui inline-flex min-h-11 shrink-0 items-center text-sm text-sky-900 underline transition-colors hover:text-sky-700"
			title="Download my resume as a PDF"
		>
			Download PDF
		</a>
	);
}
