import Head from "next/head";
import Container from "../components/container";
import Layout from "../components/layout";
import AreaExpertise from "../components/area_expertise";

export default function Index() {
	return (
		<Layout pageType="home">
			<Head>
				<title>Acevedo Miguel Angel - Cloud Architect &amp; DevOps Engineer</title>
			</Head>
			<Container>
				<main id="main-content">
					<article className="editorial-page mx-auto max-w-3xl px-4 py-10 sm:px-6">
						<section aria-labelledby="page-title">
							<h1
								id="page-title"
								className="mb-1.5 text-[26px] leading-[1.15] font-semibold tracking-[-0.012em] sm:text-[30px]"
							>
								Acevedo Miguel Angel
							</h1>

							<p className="editorial-ui mb-4 text-sm font-medium text-gray-700 sm:text-[15px]">
								Cloud Architect and DevOps Engineer
							</p>

							<p className="mb-5">
								I design serverless, high-availability infrastructure, with over 20
								years across APAC. Today I am Cloud Lead &amp; IoT at Tensor Energy,
								building smart-energy platforms for the Japan market, and I work with
								teams in Singapore, the US, Europe and Japan from Hong Kong.
							</p>

							<div className="editorial-ui flex flex-col gap-2.5 sm:flex-row sm:gap-3">
								<a
									href="/resume"
									className="editorial-button-primary bg-sky-900 hover:bg-sky-700 text-white text-sm py-3 px-6 rounded-full transition-colors text-center"
									title="View my complete professional resume"
								>
									View resume
								</a>

								<a
									href="/contact"
									className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-sky-900 border border-sky-900 text-sm py-3 px-6 rounded-full transition-colors"
									title="Contact me about roles and projects"
								>
									Contact me
								</a>
							</div>
						</section>

						<section
							className="mt-9 border-t border-gray-200 pt-6"
							aria-labelledby="expertise"
						>
							<AreaExpertise />
						</section>

						<section
							className="mt-9 border-t border-gray-200 pt-6"
							aria-labelledby="work-with-me"
						>
							<h2
								id="work-with-me"
								className="editorial-ui mb-3.5 text-[16.5px] font-semibold sm:text-lg"
							>
								Work with me
							</h2>

							<p>
								I&apos;m open to work. DevOps, backend development and IoT projects
								are the best fit &mdash; email{" "}
								<a href="mailto:me@acevedomiguel.com">me@acevedomiguel.com</a>.
							</p>
						</section>
					</article>
				</main>
			</Container>
		</Layout>
	);
}
