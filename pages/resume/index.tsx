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
							<div className="mb-3 flex justify-end">
								<a
									href="/resume.pdf"
									download="Acevedo_Miguel_Resume.pdf"
									onClick={() => {
										if (posthogConfigured) {
											posthog.capture("resume_downloaded", { source: "resume" });
										}
										portfolioLogger.resumeDownloadRequested("resume");
									}}
									className="resume-ui inline-flex min-h-9 items-center text-sm text-sky-900 underline transition-colors hover:text-sky-700"
									title="Download my resume as a PDF"
								>
									Download PDF
								</a>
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
