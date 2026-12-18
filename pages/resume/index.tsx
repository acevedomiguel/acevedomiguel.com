import type { GetStaticProps } from "next";
import Head from "next/head";
import Container from "../../components/container";
import Layout from "../../components/layout";
import Resume from "../../components/resume";
import type { ResumeData } from "../../types/resumedata";

type ResumePageProps = {
	resume: ResumeData;
};

export default function Index({ resume }: ResumePageProps) {
	return (
		<Layout pageType="resume">
			<Head>
				<title>
					Resume — Miguel Angel Acevedo | Cloud Architect &amp; DevOps
				</title>
			</Head>
			<Container>
				<main id="main-content" className="pt-10">
					<article>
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
