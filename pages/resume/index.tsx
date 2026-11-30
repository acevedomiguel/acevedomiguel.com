import type { GetStaticProps } from "next";
import Head from "next/head";
import posthog from "posthog-js";
import Container from "../../components/container";
import Layout from "../../components/layout";
import Resume from "../../components/resume";
import type { ResumeData } from "../../types/resumedata";
import { portfolioLogger } from "../../lib/posthog-logs";

const posthogConfigured = Boolean(
	process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN &&
		process.env.NEXT_PUBLIC_POSTHOG_HOST
);

type ResumePageProps = {
	resume: ResumeData;
};

export default function Index({ resume }: ResumePageProps) {
	return (
		<Layout pageType="resume">
			<Head>
				<title>
					Resume - Acevedo Miguel | Cloud Architect & DevOps Engineer
				</title>
			</Head>
			<Container>
				<main id="main-content" className="pt-4">
					<article>
						<header className="resume-page mx-auto mb-6 max-w-3xl px-4 sm:px-6">
							{/* Minimalistic Download Section */}
							<div className="mb-3 flex flex-col sm:flex-row sm:justify-end">
								<div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 text-sm resume-ui">
									<span className="text-gray-500 mb-2 sm:mb-0">Download:</span>
									<div className="flex items-center space-x-3">
										<a
											href="/resume.pdf"
											download="Acevedo_Miguel_Resume.pdf"
											onClick={() => {
												if (posthogConfigured) {
												posthog.capture("resume_downloaded", { source: "resume" });
											}
												portfolioLogger.resumeDownloadRequested("resume");
											}}
											className="text-sky-900 hover:text-sky-700 underline transition-colors"
											title="Download PDF resume"
										>
											PDF
										</a>
										<span className="text-gray-300">|</span>
										<a
											href="/resume.pdf"
											target="_blank"
											rel="noopener noreferrer"
											className="text-sky-900 hover:text-sky-700 underline transition-colors"
											title="View PDF resume in new tab"
										>
											View
										</a>
									</div>
								</div>
							</div>
						</header>

						<Resume data={resume} />
					</article>
				</main>
			</Container>
		</Layout>
	);
}

export const getStaticProps: GetStaticProps<ResumePageProps> = async () => {
	const { loadResumeData } = await import("../../lib/loadResume");
	return {
		props: {
			resume: loadResumeData(),
		},
	};
};
